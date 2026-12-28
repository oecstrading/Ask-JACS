import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import { enforceBackendEnvironmentIsolation } from "./environmentIsolation";

export type HardwareProtocol =
  | "lorawan_ttn"
  | "lorawan_chirpstack"
  | "esp32_http"
  | "shelly_wifi"
  | "tuya_wifi"
  | "mqtt_bridge";

export type ActuatorMode = "auto" | "manual_on" | "manual_off" | "e_stop";

export interface NormalizedTelemetry {
  protocol: HardwareProtocol;
  deviceId: string;
  tenantId: string;
  enterpriseId: string;
  timestamp: string;
  metrics: Record<string, number | boolean | string>;
  locationPrivacyMasked: boolean;
}

export interface AutomationSafetyInput {
  deviceTokenValid: boolean;
  eStopActive?: boolean;
  mode?: ActuatorMode;
  requestedAction: string;
  requestedDurationMinutes?: number;
  maxRunMinutesCap?: number;
  tankLevelPct?: number;
  minTankPct?: number;
  rainForecastMm?: number;
  rainSkipThresholdMm?: number;
  rainSkipEnabled?: boolean;
  humanConfirmed?: boolean;
}

export interface AutomationSafetyDecision {
  allowed: boolean;
  code: string;
  reason: string;
  clampedDurationMinutes?: number;
  requiresHumanConfirmation?: boolean;
}

const MARINE_FORBIDDEN_RE = /steer|helm|autopilot|engine_kill|navigate|rudder|throttle/i;
const HUMAN_GATE_ACTION_RE = /chemical|pesticide|fertigation_dose|publish_market|post_gl|disburse_loan/i;

/**
 * Strips raw GPS fields from any incoming sensor payload so exact farm/pasture/fishing coordinates are never exposed.
 */
function stripPrivateGps(obj: Record<string, unknown>): {
  clean: Record<string, number | boolean | string>;
  masked: boolean;
} {
  const clean: Record<string, number | boolean | string> = {};
  let masked = false;
  for (const [key, val] of Object.entries(obj || {})) {
    if (/^(lat|lng|lon|latitude|longitude|gps|coords|coordinates)$/i.test(key)) {
      masked = true;
      continue;
    }
    if (typeof val === "number" || typeof val === "boolean" || typeof val === "string") {
      clean[key] = val;
    }
  }
  return { clean, masked };
}

/**
 * Normalizes telemetry from LoRaWAN (TTN / ChirpStack), ESP32 JSON, Shelly Wi-Fi, and Tuya Wi-Fi relays into one canonical GFP envelope.
 */
export function normalizeHardwareTelemetryPayload(rawBody: Record<string, unknown>): NormalizedTelemetry {
  const body = rawBody && typeof rawBody === "object" ? rawBody : {};

  // 1. The Things Network (TTN v3 LoRaWAN Webhook)
  if (body.end_device_ids && typeof body.end_device_ids === "object" && body.uplink_message && typeof body.uplink_message === "object") {
    const devIds = body.end_device_ids as Record<string, unknown>;
    const uplink = body.uplink_message as Record<string, unknown>;
    const decoded = (uplink.decoded_payload || {}) as Record<string, unknown>;
    const { clean, masked } = stripPrivateGps(decoded);
    return {
      protocol: "lorawan_ttn",
      deviceId: String(devIds.device_id || "lora-ttn-unknown"),
      tenantId: String(body.tenantId || "slu-pilot"),
      enterpriseId: String(body.enterpriseId || "SLU-GRN-01"),
      timestamp: String(uplink.received_at || new Date().toISOString()),
      metrics: clean,
      locationPrivacyMasked: masked,
    };
  }

  // 2. ChirpStack LoRaWAN Webhook
  if (body.deviceInfo && typeof body.deviceInfo === "object" && body.object && typeof body.object === "object") {
    const info = body.deviceInfo as Record<string, unknown>;
    const { clean, masked } = stripPrivateGps(body.object as Record<string, unknown>);
    return {
      protocol: "lorawan_chirpstack",
      deviceId: String(info.devEui || info.deviceName || "lora-cs-unknown"),
      tenantId: String(info.tenantId || body.tenantId || "slu-pilot"),
      enterpriseId: String(body.enterpriseId || "SLU-GRN-01"),
      timestamp: String(body.time || new Date().toISOString()),
      metrics: clean,
      locationPrivacyMasked: masked,
    };
  }

  // 3. Shelly Wi-Fi Gen2/Gen3 Webhook (switch:0 / temperature:0 / humidity:0)
  if (body.shellyDeviceId || body.shelly || (body.params && typeof body.params === "object")) {
    const src = (body.params || body.metrics || body) as Record<string, unknown>;
    const flat: Record<string, unknown> = { ...src };
    if (src["switch:0"] && typeof src["switch:0"] === "object") {
      flat.relayOn = Boolean((src["switch:0"] as Record<string, unknown>).output);
    }
    const { clean, masked } = stripPrivateGps(flat);
    return {
      protocol: "shelly_wifi",
      deviceId: String(body.shellyDeviceId || body.src || body.deviceId || "shelly-unknown"),
      tenantId: String(body.tenantId || "slu-pilot"),
      enterpriseId: String(body.enterpriseId || "SLU-GRN-01"),
      timestamp: String(body.timestamp || new Date().toISOString()),
      metrics: clean,
      locationPrivacyMasked: masked,
    };
  }

  // 4. Tuya Wi-Fi Smart Relay / Sensor Webhook (status: [{ code, value }])
  if (Array.isArray(body.status) && body.status.length > 0) {
    const flat: Record<string, unknown> = {};
    for (const item of body.status) {
      if (item && typeof item === "object" && "code" in item) {
        const dp = item as Record<string, unknown>;
        flat[String(dp.code)] = dp.value;
      }
    }
    const { clean, masked } = stripPrivateGps(flat);
    return {
      protocol: "tuya_wifi",
      deviceId: String(body.devId || body.deviceId || "tuya-unknown"),
      tenantId: String(body.tenantId || "slu-pilot"),
      enterpriseId: String(body.enterpriseId || "SLU-GRN-01"),
      timestamp: String(body.timestamp || new Date().toISOString()),
      metrics: clean,
      locationPrivacyMasked: masked,
    };
  }

  // 5. ESP32 Direct HTTPS / MQTT Bridge JSON
  const rawMetrics = (body.metrics && typeof body.metrics === "object" ? body.metrics : body) as Record<string, unknown>;
  const { clean, masked } = stripPrivateGps(rawMetrics);
  return {
    protocol: body.protocol === "mqtt_bridge" ? "mqtt_bridge" : "esp32_http",
    deviceId: String(body.deviceId || "esp32-unknown"),
    tenantId: String(body.tenantId || "slu-pilot"),
    enterpriseId: String(body.enterpriseId || "SLU-GRN-01"),
    timestamp: String(body.timestamp || new Date().toISOString()),
    metrics: clean,
    locationPrivacyMasked: masked,
  };
}

/**
 * Enforces mandatory SIDS smallholder fail-safe hardware & governance interlocks before any actuator command is issued.
 */
export function evaluateAutomationRuleSafety(input: AutomationSafetyInput): AutomationSafetyDecision {
  if (!input.deviceTokenValid) {
    return {
      allowed: false,
      code: "UNAUTHORIZED_IOT_DEVICE",
      reason: "Missing or invalid device authentication token.",
    };
  }

  const action = String(input.requestedAction || "").trim().toLowerCase();
  if (!action) {
    return { allowed: false, code: "INVALID_ACTION", reason: "Requested automation action is empty." };
  }

  // Permanent marine safety boundary
  if (MARINE_FORBIDDEN_RE.test(action)) {
    return {
      allowed: false,
      code: "AUTONOMOUS_MARINE_CONTROL_PROHIBITED",
      reason: "Autonomous control of marine vessel steering, throttle, or navigation is permanently prohibited.",
    };
  }

  // Emergency Stop (E-STOP) master cutoff
  if (input.eStopActive || input.mode === "e_stop") {
    return {
      allowed: false,
      code: "EMERGENCY_STOP_ENGAGED",
      reason: "Farm Emergency Stop (E-STOP) is active. All pumps, valves, and relays are locked OFF until manual reset.",
    };
  }

  if (input.mode === "manual_off") {
    return {
      allowed: false,
      code: "MANUAL_OFF_OVERRIDE",
      reason: "Zone is switched to MANUAL OFF. Automated actuation is paused.",
    };
  }

  // Human-in-the-loop required for chemical dosing, marketplace publishing, or accounting
  if (HUMAN_GATE_ACTION_RE.test(action) && !input.humanConfirmed) {
    return {
      allowed: false,
      code: "HUMAN_CONFIRMATION_REQUIRED",
      reason: "Chemical dosing, marketplace publishing, and financial actions always require explicit farmer confirmation.",
      requiresHumanConfirmation: true,
    };
  }

  const isWateringAction = /drip|irrigat|valve|pump|mist/i.test(action);
  if (isWateringAction) {
    const minTank = typeof input.minTankPct === "number" ? input.minTankPct : 15;
    if (typeof input.tankLevelPct === "number" && input.tankLevelPct < minTank) {
      return {
        allowed: false,
        code: "LOW_TANK_DRY_RUN_BLOCKED",
        reason: `Rainwater tank is at ${input.tankLevelPct}% (< ${minTank}% dry-run safety floor). Pump/valve kept CLOSED.`,
      };
    }

    const rainThresh = typeof input.rainSkipThresholdMm === "number" ? input.rainSkipThresholdMm : 4;
    if (
      input.rainSkipEnabled !== false &&
      /drip|irrigat|valve/i.test(action) &&
      typeof input.rainForecastMm === "number" &&
      input.rainForecastMm >= rainThresh
    ) {
      return {
        allowed: false,
        code: "RAIN_SKIP_DEFERRED",
        reason: `Forecast rainfall (${input.rainForecastMm} mm >= ${rainThresh} mm) triggered automatic Rain-Skip water conservation.`,
      };
    }
  }

  const hardCap = Math.min(Math.max(Number(input.maxRunMinutesCap ?? 25), 1), 45);
  const requestedDur = Math.max(1, Number(input.requestedDurationMinutes ?? 15));
  const clampedDurationMinutes = Math.min(requestedDur, hardCap);

  return {
    allowed: true,
    code: clampedDurationMinutes < requestedDur ? "APPROVED_CLAMPED_MAX_RUN" : "APPROVED_SAFE_ACTUATION",
    reason:
      clampedDurationMinutes < requestedDur
        ? `Actuation approved and clamped to hard safety cap (${clampedDurationMinutes} min max-run timer).`
        : `Actuation "${action}" approved within SIDS fail-safe limits (${clampedDurationMinutes} min timer).`,
    clampedDurationMinutes,
  };
}

/**
 * HTTPS Cloud Function: Unified Open Hardware Webhook (LoRaWAN TTN/ChirpStack, ESP32, Shelly, Tuya).
 */
export const iotIngestTelemetry = onRequest({ cors: true }, async (req, res) => {
  if (!enforceBackendEnvironmentIsolation(req, res)) {
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed. Use POST." });
    return;
  }

  const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
  const headerToken = String(req.headers["x-gfp-device-token"] || body.deviceToken || "").trim();
  if (!headerToken || headerToken.length < 8) {
    res.status(401).json({ ok: false, code: "UNAUTHORIZED_IOT_DEVICE", error: "Valid x-gfp-device-token required." });
    return;
  }

  const normalized = normalizeHardwareTelemetryPayload(body);

  let safetyDecision: AutomationSafetyDecision | null = null;
  if (body.requestedAction) {
    safetyDecision = evaluateAutomationRuleSafety({
      deviceTokenValid: true,
      eStopActive: Boolean(body.eStopActive),
      mode: (body.mode as ActuatorMode) || "auto",
      requestedAction: String(body.requestedAction),
      requestedDurationMinutes: Number(body.requestedDurationMinutes ?? 15),
      maxRunMinutesCap: Number(body.maxRunMinutesCap ?? 25),
      tankLevelPct: typeof normalized.metrics.tankLevelPct === "number" ? normalized.metrics.tankLevelPct : undefined,
      rainForecastMm: typeof normalized.metrics.rainForecastMm === "number" ? normalized.metrics.rainForecastMm : undefined,
      rainSkipEnabled: body.rainSkipEnabled !== false,
      humanConfirmed: Boolean(body.humanConfirmed),
    });
  }

  try {
    await admin.firestore().collection("iotTelemetry").add({
      ...normalized,
      safetyDecision,
      ingestedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  } catch {
    // Non-fatal in sandbox/emulator environments without Firestore initialized
  }

  res.status(200).json({
    ok: true,
    protocol: normalized.protocol,
    deviceId: normalized.deviceId,
    locationPrivacyMasked: normalized.locationPrivacyMasked,
    metrics: normalized.metrics,
    safetyDecision,
    localFallbackHint: {
      maxRunMinutesCap: 25,
      minTankPct: 15,
      offlineAutonomousSafe: true,
    },
  });
});

/**
 * HTTPS Cloud Function: Edge Controller Command & Offline Rule Polling (ESP32 / LoRaWAN / Shelly / Tuya).
 */
export const iotPollCommands = onRequest({ cors: true }, async (req, res) => {
  if (!enforceBackendEnvironmentIsolation(req, res)) {
    return;
  }
  const token = String(req.headers["x-gfp-device-token"] || req.query.deviceToken || "").trim();
  const deviceId = String(req.query.deviceId || req.body?.deviceId || "").trim();
  if (!token || token.length < 8 || !deviceId) {
    res.status(401).json({ ok: false, code: "UNAUTHORIZED_IOT_DEVICE", error: "deviceId and x-gfp-device-token required." });
    return;
  }

  res.status(200).json({
    ok: true,
    deviceId,
    polledAt: new Date().toISOString(),
    eStopActive: false,
    commands: [],
    offlineFallbackRules: {
      irrigationMaxRunMinutes: 25,
      minTankLevelPct: 15,
      poultryMaxTempC: 30.5,
      poultryMaxNh3Ppm: 20,
      tilapiaMinDoMgL: 4.5,
      seamossTargetMaxMcPct: 18,
    },
  });
});
