// GFP-Grow, Finance Prosper — Smallholder Farm & Livestock Automation Hub (v4.4.0)
// Powered by The OECS AI Institute · Edge-First, Solar-First, Fail-Safe SIDS Automation
// Supports LoRaWAN (TTN/ChirpStack), ESP32, Shelly Wi-Fi & Tuya Wi-Fi relays with Credit Union Loan & Stage-5 Auto-Marketing hooks

const XCD_PER_USD = 2.7;

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const AUTOMATION_PRESETS = [
  {
    id: "veg_drip",
    icon: "💧",
    sector: "Green · Vegetables & Root Crops",
    name: "Vegetable Solar Drip Irrigation",
    protocol: "LoRaWAN / ESP32 Solar",
    actuatorName: "12V Latching Drip Solenoid Valve (Zone A)",
    metricLabel: "Soil Moisture",
    metricKey: "soilMoisturePct",
    unit: "%",
    min: 5,
    max: 85,
    step: 1,
    triggerRule: "Auto-water when Soil Moisture < 30% AND Rain < 4 mm AND Tank > 15% (Max 25 min)",
    kweyolAlert: "Tè-a sèk an Zone A. Valv dlo solè-a ouvè pou 18 minit.",
    enAlert: "Zone A soil moisture low. Solar drip valve opened safely for 18 min.",
  },
  {
    id: "greenhouse_climate",
    icon: "🏡",
    sector: "Green · Shade-House (Mauritius LoRaWAN Model)",
    name: "Greenhouse Heat, Shade & Fan Control",
    protocol: "LoRaWAN UG65 / UC1114",
    actuatorName: "Exhaust Fan + Motorized Shade Curtain",
    metricLabel: "Canopy Temp",
    metricKey: "canopyTempC",
    unit: "°C",
    min: 20,
    max: 42,
    step: 0.5,
    triggerRule: "Close shade & start exhaust fan when Canopy Temp > 31°C (Fertigation requires farmer tap)",
    kweyolAlert: "Sè-a tro cho! Vantilatè èk twèl lonbwaj-la fèmen otomatikman.",
    enAlert: "Greenhouse heat above 31°C. Shade curtain closed & exhaust fan activated.",
  },
  {
    id: "poultry_thi",
    icon: "🐔",
    sector: "Green · Broilers & Layers (THI + NH₃)",
    name: "Poultry Heat-Stress & Ammonia Control",
    protocol: "ESP32 / Shelly 4-Relay",
    actuatorName: "Coop Exhaust Fan + Cooling Misters (30s/3m)",
    metricLabel: "Coop Temp",
    metricKey: "coopTempC",
    unit: "°C",
    min: 22,
    max: 39,
    step: 0.5,
    secondaryLabel: "Ammonia (NH₃)",
    secondaryKey: "ammoniaPpm",
    secondaryUnit: "ppm",
    triggerRule: "Start fans & misters when Coop Temp > 30.5°C OR Ammonia NH₃ > 20 ppm (24/7 local offline backup)",
    kweyolAlert: "Chalè oben amonyak tro wo an pak poul-la! Vantilatè èk bwouya dlo koumansé.",
    enAlert: "Poultry heat/ammonia threshold reached. Exhaust ventilation & mist cooling engaged.",
  },
  {
    id: "livestock_security",
    icon: "🐐",
    sector: "Green · Cattle, Goats & Sheep",
    name: "Water Trough & Praedial Larceny Fence Guard",
    protocol: "LoRaWAN / Solar Node",
    actuatorName: "Trough Refill Solenoid + Fence/Gate Alarm",
    metricLabel: "Fence Voltage",
    metricKey: "fenceKv",
    unit: "kV",
    min: 0,
    max: 9,
    step: 0.2,
    secondaryLabel: "Trough Level",
    secondaryKey: "troughPct",
    secondaryUnit: "%",
    triggerRule: "Alert immediately if Electric Fence < 3.5 kV OR Trough < 20% (Auto-refill capped at 15 min)",
    kweyolAlert: "Atansyon! Kouran lantouraj-la tonbé oben dlo bèt-la ba. Vérifyé pak-la vit!",
    enAlert: "Livestock security/water alert: check fence voltage (<3.5 kV) or pasture trough level.",
  },
  {
    id: "tilapia_aerator",
    icon: "🐟",
    sector: "Blue · Freshwater Aquaculture",
    name: "Tilapia Pond Dissolved Oxygen Aerator",
    protocol: "ESP32 / LoRaWAN Waterproof",
    actuatorName: "Solar Paddlewheel Aerator Relay",
    metricLabel: "Dissolved Oxygen",
    metricKey: "doMgL",
    unit: "mg/L",
    min: 1.5,
    max: 9.0,
    step: 0.1,
    triggerRule: "Engage solar paddlewheel aerator immediately when Dissolved Oxygen < 4.5 mg/L",
    kweyolAlert: "Oksijèn an basin pwéson-an ba! Ponp lè solè-a koumansé pou sové tilapia-a.",
    enAlert: "Pond dissolved oxygen below 4.5 mg/L. Solar paddlewheel aerator engaged.",
  },
  {
    id: "seamoss_drying",
    icon: "🪸",
    sector: "Blue · Saint Lucia Sea Moss (BE-CLME+)",
    name: "Sea Moss Solar Drying & GMP Moisture Gate",
    protocol: "LoRaWAN / BLE Hygrometer",
    actuatorName: "Dehumidifier Fan + CTE-06 GMP Ready Flag",
    metricLabel: "Moisture Content",
    metricKey: "seamossMcPct",
    unit: "% MC",
    min: 10,
    max: 40,
    step: 0.5,
    triggerRule: "Signal GMP PASS & draft CTE-06 Traceability lot when moisture reaches ≤ 18% MC",
    kweyolAlert: "Seamoss-la sèk bon (≤18% MC)! Ou pé anrejistré lo CTE-06 èk enpwimé QR-la.",
    enAlert: "Sea Moss batch passed GMP drying gate (≤18% MC). Ready to log CTE-06 & print QR.",
  },
];

export const HARDWARE_KIT_TIERS = [
  {
    id: "tier1_drip",
    badge: "Tier 1 · Starter Solar",
    name: "Solar Drip Irrigation & Soil Kit",
    target: "Backyard & 0.25–1 acre vegetable / root-crop farmers",
    unitCostUsd: 165,
    annualSavingsUsd: 420,
    scaleUnitLabel: "Acres / Plots",
    defaultScale: 1,
    maxScale: 5,
    protocol: "ESP32 Solar + Wi-Fi/BLE (or LoRaWAN node)",
    bom: [
      "1× Solar ESP32 / LoRa Controller + IP66 Weatherproof Box + Manual AUTO/OFF/ON Switch",
      "2× IP68 Capacitive Soil Moisture Probes (anti-corrosion for volcanic clay)",
      "2× 12V Latching Drip Solenoid Valves + 1× Rainwater Tank Float Cutoff",
      "1× 20W Solar Panel + 12V LiFePO₄ Battery (4+ cloudy days autonomy)",
    ],
  },
  {
    id: "tier2_poultry_gh",
    badge: "Tier 2 · Climate Control",
    name: "Poultry Pen / Shade-House Climate Kit",
    target: "Broiler/Layer pens (200–2,000 birds) or protected greenhouses",
    unitCostUsd: 380,
    annualSavingsUsd: 1180,
    scaleUnitLabel: "Pens / Greenhouses",
    defaultScale: 1,
    maxScale: 4,
    protocol: "ESP32 + Shelly 4-Relay Wi-Fi / LoRaWAN + SMS/WhatsApp Alert",
    bom: [
      "1× SHT31 Temp/Humidity + MQ-135 Ammonia (NH₃) + Lux Sensor Pack",
      "1× 4-Channel DIN Relay Controller (Fans, Cooling Misters, Brooder/Layer Lights, Drinker Tank)",
      "1× Ultrasonic Drinker Tank Level Sensor + Physical E-STOP Switch",
      "1× 12V Battery UPS Backup (keeps ventilation alive during grid outages)",
    ],
  },
  {
    id: "tier3_postharvest",
    badge: "Tier 3 · Post-Harvest & Market",
    name: "Scale POS, Thermal QR & CoolBot Chiller Pack",
    target: "Commercial farms, hotels/supermarket suppliers & sea moss hubs",
    unitCostUsd: 650,
    annualSavingsUsd: 2150,
    scaleUnitLabel: "Packing Hubs",
    defaultScale: 1,
    maxScale: 3,
    protocol: "Bluetooth IP65 Scale + Thermal QR (US$0/yr) + CoolBot Wi-Fi Probe",
    bom: [
      "1× IP65 Washdown Bluetooth/USB Digital Scale (60 kg) linked directly to GFP POS",
      "1× Portable Direct Thermal Waterproof QR Label Printer + 5,000 synthetic labels",
      "1× CoolBot Chiller Controller + Dual Cold-Room Temp/Door Sensor (cuts spoilage up to 80%)",
      "1× Handheld Soil/Water pH + EC Tester for pre-plant calibration",
    ],
  },
  {
    id: "tier4_coop_lorawan",
    badge: "Tier 4 · Village / Co-op Shared",
    name: "Shared Co-op LoRaWAN Valley Gateway (20-Farm Share)",
    target: "Agricultural/Fishing Cooperatives or Ministries serving 15–40 farms (3–8 km radius)",
    unitCostUsd: 1950,
    annualSavingsUsd: 7800,
    scaleUnitLabel: "Valley Clusters",
    defaultScale: 1,
    maxScale: 3,
    protocol: "Outdoor Solar LoRaWAN Gateway (1 SIM for 20+ farms — US$0/mo per farmer!)",
    bom: [
      "1× Outdoor IP67 Solar LoRaWAN Gateway (Milesight/RAK/SenseCAP — 3–8 km valley coverage)",
      "1× Shared Parish Weather & Rain-Gauge Station (feeds automatic Rain-Skip to all farms)",
      "12× Starter LoRaWAN Soil/Temp/Trough/Fence Nodes (~US$85/farm amortized)",
      "Zero monthly SIM fees per farm — connects directly to GFP /iotIngestTelemetry",
    ],
  },
];

export const HARDWARE_PROTOCOL_TEMPLATES = {
  lorawan_ttn: {
    id: "lorawan_ttn",
    label: "📡 LoRaWAN (TTN / ChirpStack — Zero SIM Fee)",
    endpoint: "https://gfp-oecs.web.app/iotIngestTelemetry",
    summary: "Best for rural OECS valleys & cooperatives: 1 solar gateway covers 15–40 farms (3–8 km) with 2-year battery sensors and zero per-farm cellular data plans.",
    samplePayload: {
      end_device_ids: { device_id: "slu-lorawan-drip-01" },
      tenantId: "slu-blackbay-coop",
      enterpriseId: "SLU-GRN-01",
      deviceToken: "gfp-lora-demo-token-2026",
      requestedAction: "open_drip_valve_zone_a",
      requestedDurationMinutes: 18,
      uplink_message: {
        received_at: "2026-12-28T15:10:00Z",
        decoded_payload: {
          soilMoisturePct: 24,
          tankLevelPct: 68,
          rainForecastMm: 1.2,
          batteryV: 3.92,
          lat: 13.7412,
          lng: -60.9611,
        },
      },
    },
    codeSnippet: `// The Things Network / ChirpStack JS Payload Formatter -> POST /iotIngestTelemetry
function decodeUplink(input) {
  const b = input.bytes;
  return {
    data: {
      soilMoisturePct: b[0],
      tankLevelPct: b[1],
      canopyTempC: ((b[2] << 8) | b[3]) / 10,
      batteryV: (b[4] + 200) / 100
    }
  };
}
// Webhook Header: x-gfp-device-token: <YOUR_DEVICE_TOKEN>
// URL: https://gfp-oecs.web.app/iotIngestTelemetry`,
  },
  esp32_http: {
    id: "esp32_http",
    label: "🔌 ESP32 Solar Controller (Offline-First C++)",
    endpoint: "https://gfp-oecs.web.app/iotIngestTelemetry",
    summary: "US$12 microcontroller + IP68 soil/SHT31/NH₃ sensors + 12V latching valves. Executes watering & poultry cooling locally even with zero internet, syncing to GFP whenever Wi-Fi/4G returns.",
    samplePayload: {
      protocol: "esp32_http",
      deviceId: "slu-esp32-poultry-02",
      tenantId: "slu-laborie-farm",
      enterpriseId: "SLU-GRN-04",
      deviceToken: "gfp-esp32-demo-token-2026",
      requestedAction: "poultry_cooling_fan_mist",
      requestedDurationMinutes: 20,
      metrics: {
        coopTempC: 32.4,
        humidityPct: 78,
        ammoniaPpm: 23,
        tankLevelPct: 74,
        lat: 13.7521,
        lng: -60.9923,
      },
    },
    codeSnippet: `// GFP-Grow, Finance Prosper — ESP32 Offline Fail-Safe Solar Controller
const int HARD_MAX_RUN_MIN = 25; // Hardware safety cap: never drain cistern
const int MIN_TANK_PCT = 15;     // Dry-run cutoff
void loopFailSafe(int soilPct, int tankPct, bool eStop) {
  if (eStop || tankPct < MIN_TANK_PCT) { digitalWrite(VALVE_PIN, LOW); return; }
  if (soilPct < 30 && runMinutes < HARD_MAX_RUN_MIN) {
    digitalWrite(VALVE_PIN, HIGH); // Runs locally even if internet is DOWN!
  } else {
    digitalWrite(VALVE_PIN, LOW);
  }
  postJsonToGfp("https://gfp-oecs.web.app/iotIngestTelemetry", deviceToken);
}`,
  },
  shelly_wifi: {
    id: "shelly_wifi",
    label: "⚡ Shelly Gen2/Gen3 Wi-Fi Smart Relay",
    endpoint: "https://gfp-oecs.web.app/iotIngestTelemetry",
    summary: "Plug-and-play US$18–$38 UL/CE certified DIN-rail Wi-Fi relays for poultry exhaust fans, layer lights, chiller alarms, and greenhouse misting pumps.",
    samplePayload: {
      shellyDeviceId: "shellypro4pm-slu-gh01",
      tenantId: "slu-blackbay-coop",
      enterpriseId: "SLU-GRN-01",
      deviceToken: "gfp-shelly-demo-token-2026",
      requestedAction: "greenhouse_exhaust_fan",
      requestedDurationMinutes: 30,
      params: {
        "switch:0": { output: true },
        canopyTempC: 33.1,
        humidityPct: 81,
        tankLevelPct: 80,
      },
    },
    codeSnippet: `// Shelly Gen2/Gen3 Script (Built-In Local Failsafe + GFP Webhook)
Shelly.call("HTTP.POST", {
  url: "https://gfp-oecs.web.app/iotIngestTelemetry",
  headers: { "x-gfp-device-token": "gfp-shelly-demo-token-2026" },
  body: JSON.stringify({
    shellyDeviceId: "shellypro4pm-slu-gh01",
    requestedAction: "greenhouse_exhaust_fan",
    params: { canopyTempC: 33.1, humidityPct: 81 }
  })
});`,
  },
  tuya_wifi: {
    id: "tuya_wifi",
    label: "📲 Tuya Wi-Fi / Zigbee Smart Valve & Sensor",
    endpoint: "https://gfp-oecs.web.app/iotIngestTelemetry",
    summary: "Widely available across Caribbean hardware stores & Amazon (US$25–$60 smart hose valves, temp/humidity pucks, and door sensors) bridged cleanly into GFP.",
    samplePayload: {
      devId: "tuya-valve-slu-09",
      tenantId: "slu-dennery-farm",
      enterpriseId: "SLU-GRN-09",
      deviceToken: "gfp-tuya-demo-token-2026",
      requestedAction: "open_drip_valve_zone_b",
      requestedDurationMinutes: 40,
      status: [
        { code: "soilMoisturePct", value: 22 },
        { code: "tankLevelPct", value: 55 },
        { code: "rainForecastMm", value: 0.5 },
        { code: "switch_1", value: true },
      ],
    },
    codeSnippet: `// Tuya Cloud / LocalTuya -> GFP Webhook Adapter Payload
{
  "devId": "tuya-valve-slu-09",
  "deviceToken": "gfp-tuya-demo-token-2026",
  "requestedAction": "open_drip_valve_zone_b",
  "requestedDurationMinutes": 20,
  "status": [
    { "code": "soilMoisturePct", "value": 22 },
    { "code": "tankLevelPct", "value": 55 },
    { "code": "rainForecastMm", "value": 0.5 }
  ]
}`,
  },
};

export function createFarmAutomationState() {
  return {
    activeTab: "control", // control | hardware | roi | marketing
    selectedProtocol: "lorawan_ttn",
    selectedTierId: "tier1_drip",
    roiScaleFactor: 1,
    eStopActive: false,
    rainSkipEnabled: true,
    maxRunMinutesCap: 25,
    minTankPct: 15,
    rainForecastMm: 1.5,
    tankLevelPct: 72,
    zones: {
      veg_drip: { mode: "auto", soilMoisturePct: 26, active: true, lastReason: "Soil 26% < 30% & Tank 72% — Drip OPEN (18m cap)" },
      greenhouse_climate: { mode: "auto", canopyTempC: 32.5, lux: 54000, active: true, lastReason: "Canopy 32.5°C > 31°C — Shade CLOSED & Fan ON" },
      poultry_thi: { mode: "auto", coopTempC: 31.2, ammoniaPpm: 22, active: true, lastReason: "Coop 31.2°C / NH₃ 22 ppm — Fans & Misters ON" },
      livestock_security: { mode: "auto", fenceKv: 5.8, troughPct: 64, active: false, lastReason: "Fence 5.8 kV OK · Trough 64% OK" },
      tilapia_aerator: { mode: "auto", doMgL: 4.2, waterTempC: 28.6, active: true, lastReason: "DO 4.2 mg/L < 4.5 — Solar Aerator ON" },
      seamoss_drying: { mode: "auto", seamossMcPct: 16.5, ambientRhPct: 62, active: true, lastReason: "16.5% MC ≤ 18% — GMP Drying Gate PASSED (CTE-06 Ready)" },
    },
    harvestProposals: [
      {
        id: "AUTO-MKT-01",
        crop: "Roma Tomatoes (Greenhouse Zone A)",
        predictedReadyDate: "2027-01-03",
        qty: 340,
        unit: "lb",
        estPriceXcd: 5.5,
        sourceSensor: "GDD + Canopy Temp (32.5°C) + Scale Batch Forecast",
        matchedBuyers: ["Massy Stores Saint Lucia", "Rodney Bay Resort Kitchen"],
        status: "awaiting_confirmation", // awaiting_confirmation | staged_marketplace
      },
      {
        id: "AUTO-MKT-02",
        crop: "Grade A Broiler Chickens (Pen 1 — Withdrawal Cleared)",
        predictedReadyDate: "2027-01-05",
        qty: 180,
        unit: "birds",
        estPriceXcd: 28.0,
        sourceSensor: "Poultry THI Growth Curve (+26% survival) · Withdrawal: 0d",
        matchedBuyers: ["Soufrière Hospitality Co-op", "Vieux Fort Supermarket"],
        status: "awaiting_confirmation",
      },
      {
        id: "AUTO-MKT-03",
        crop: "Solar-Dried Eucheuma Sea Moss (Praslin Lot)",
        predictedReadyDate: "2026-12-29",
        qty: 42,
        unit: "kg",
        estPriceXcd: 55.0,
        sourceSensor: "Sea Moss Rack Sensor (16.5% MC ≤ 18% GMP PASS)",
        matchedBuyers: ["Export Saint Lucia Partner", "Rodney Bay Wellness Spa"],
        status: "awaiting_confirmation",
      },
    ],
    lastWebhookResult: null,
    lastLoanApplication: null,
    statusBanner: "",
    auditLog: [
      {
        id: "AUTO-LOG-001",
        at: "2026-12-28T14:40:00Z",
        zoneId: "veg_drip",
        decision: "APPROVED_SAFE_ACTUATION",
        summary: "Zone A soil moisture 26% (<30%). Solar drip valve opened for 18 min (Tank 72%, Rain 1.5 mm).",
      },
      {
        id: "AUTO-LOG-002",
        at: "2026-12-28T14:52:00Z",
        zoneId: "poultry_thi",
        decision: "APPROVED_SAFE_ACTUATION",
        summary: "Broiler Pen 1 hit 31.2°C & 22 ppm NH₃. Exhaust fans & mist cooling engaged automatically.",
      },
    ],
  };
}

/**
 * Evaluates all 6 SIDS automation zones against fail-safe interlocks (E-STOP, dry-run tank floor, rain-skip, max-run cap).
 */
export function evaluateAllAutomationZones(state) {
  const st = state;
  const results = {};

  for (const preset of AUTOMATION_PRESETS) {
    const z = st.zones[preset.id];
    if (!z) continue;

    if (st.eStopActive) {
      z.active = false;
      z.lastReason = "🚨 E-STOP ENGAGED — All valves, pumps & relays locked OFF.";
      results[preset.id] = { active: false, code: "EMERGENCY_STOP_ENGAGED", reason: z.lastReason };
      continue;
    }

    if (z.mode === "manual_off") {
      z.active = false;
      z.lastReason = "⏸️ Manual OFF override active.";
      results[preset.id] = { active: false, code: "MANUAL_OFF_OVERRIDE", reason: z.lastReason };
      continue;
    }

    if (z.mode === "manual_on") {
      if (preset.id === "veg_drip" && st.tankLevelPct < st.minTankPct) {
        z.active = false;
        z.lastReason = `🛡️ Dry-Run Interlock Blocked Manual ON (Tank ${st.tankLevelPct}% < ${st.minTankPct}%).`;
        results[preset.id] = { active: false, code: "LOW_TANK_DRY_RUN_BLOCKED", reason: z.lastReason };
      } else {
        z.active = true;
        z.lastReason = `🟢 Manual ON active (Hard safety timer capped at ${st.maxRunMinutesCap} min).`;
        results[preset.id] = { active: true, code: "MANUAL_ON_CLAMPED", reason: z.lastReason };
      }
      continue;
    }

    // AUTO CLOSED-LOOP RULES
    if (preset.id === "veg_drip") {
      if (st.tankLevelPct < st.minTankPct) {
        z.active = false;
        z.lastReason = `🛡️ Dry-Run Protection: Rainwater tank ${st.tankLevelPct}% < ${st.minTankPct}%. Valve CLOSED.`;
        results[preset.id] = { active: false, code: "LOW_TANK_DRY_RUN_BLOCKED", reason: z.lastReason };
      } else if (st.rainSkipEnabled && st.rainForecastMm >= 4) {
        z.active = false;
        z.lastReason = `🌧️ Rain-Skip Active: ${st.rainForecastMm} mm forecast (≥ 4 mm). Water saved!`;
        results[preset.id] = { active: false, code: "RAIN_SKIP_DEFERRED", reason: z.lastReason };
      } else if (z.soilMoisturePct < 30) {
        z.active = true;
        z.lastReason = `💧 Auto-Watering ON: Soil ${z.soilMoisturePct}% < 30% (Hard cap ${st.maxRunMinutesCap} min).`;
        results[preset.id] = { active: true, code: "APPROVED_SAFE_ACTUATION", reason: z.lastReason };
      } else {
        z.active = false;
        z.lastReason = `✅ Optimal Soil Moisture (${z.soilMoisturePct}% ≥ 30%). Valve standby.`;
        results[preset.id] = { active: false, code: "OPTIMAL_STANDBY", reason: z.lastReason };
      }
    } else if (preset.id === "greenhouse_climate") {
      if (z.canopyTempC > 31) {
        z.active = true;
        z.lastReason = `🏡 Cooling ON: Canopy ${z.canopyTempC}°C > 31°C — Shade CLOSED & Exhaust Fan ON.`;
        results[preset.id] = { active: true, code: "APPROVED_SAFE_ACTUATION", reason: z.lastReason };
      } else {
        z.active = false;
        z.lastReason = `✅ Canopy Climate Optimal (${z.canopyTempC}°C ≤ 31°C).`;
        results[preset.id] = { active: false, code: "OPTIMAL_STANDBY", reason: z.lastReason };
      }
    } else if (preset.id === "poultry_thi") {
      if (z.coopTempC > 30.5 || z.ammoniaPpm > 20) {
        z.active = true;
        z.lastReason = `🐔 Protection ON: ${z.coopTempC}°C · NH₃ ${z.ammoniaPpm} ppm — Exhaust Fans & Cooling Misters ON.`;
        results[preset.id] = { active: true, code: "APPROVED_SAFE_ACTUATION", reason: z.lastReason };
      } else {
        z.active = false;
        z.lastReason = `✅ Flock Comfort Optimal (${z.coopTempC}°C · NH₃ ${z.ammoniaPpm} ppm).`;
        results[preset.id] = { active: false, code: "OPTIMAL_STANDBY", reason: z.lastReason };
      }
    } else if (preset.id === "livestock_security") {
      if (z.fenceKv < 3.5 || z.troughPct < 20) {
        z.active = true;
        z.lastReason = `🚨 Alert Triggered: Fence ${z.fenceKv} kV / Trough ${z.troughPct}% — WhatsApp Alert + Safe Trough Refill.`;
        results[preset.id] = { active: true, code: "LIVESTOCK_ALERT_TRIGGERED", reason: z.lastReason };
      } else {
        z.active = false;
        z.lastReason = `✅ Pasture Secure (Fence ${z.fenceKv} kV · Trough ${z.troughPct}%).`;
        results[preset.id] = { active: false, code: "OPTIMAL_STANDBY", reason: z.lastReason };
      }
    } else if (preset.id === "tilapia_aerator") {
      if (z.doMgL < 4.5) {
        z.active = true;
        z.lastReason = `🐟 Aerator ON: Dissolved Oxygen ${z.doMgL} mg/L < 4.5 mg/L — Paddlewheel Running.`;
        results[preset.id] = { active: true, code: "APPROVED_SAFE_ACTUATION", reason: z.lastReason };
      } else {
        z.active = false;
        z.lastReason = `✅ Pond DO Healthy (${z.doMgL} mg/L ≥ 4.5).`;
        results[preset.id] = { active: false, code: "OPTIMAL_STANDBY", reason: z.lastReason };
      }
    } else if (preset.id === "seamoss_drying") {
      if (z.seamossMcPct <= 18) {
        z.active = true;
        z.lastReason = `🪸 GMP PASS (${z.seamossMcPct}% MC ≤ 18%): Batch Ready for CTE-06 Traceability & ISO QR Label!`;
        results[preset.id] = { active: true, code: "SEAMOSS_GMP_DRY_READY", reason: z.lastReason };
      } else {
        z.active = false;
        z.lastReason = `☀️ Drying in Progress (${z.seamossMcPct}% MC > 18% target). Keep on elevated solar rack.`;
        results[preset.id] = { active: false, code: "DRYING_IN_PROGRESS", reason: z.lastReason };
      }
    }
  }
  return results;
}

export function simulateHardwareWebhook(state, protocolId = "lorawan_ttn") {
  const tpl = HARDWARE_PROTOCOL_TEMPLATES[protocolId] || HARDWARE_PROTOCOL_TEMPLATES.lorawan_ttn;
  const payload = tpl.samplePayload;

  // Extract flat metrics & prove GPS redaction + max-run clamp
  let rawMetrics = {};
  if (protocolId === "lorawan_ttn") rawMetrics = payload.uplink_message.decoded_payload;
  else if (protocolId === "esp32_http") rawMetrics = payload.metrics;
  else if (protocolId === "shelly_wifi") rawMetrics = payload.params;
  else if (protocolId === "tuya_wifi") {
    payload.status.forEach((s) => {
      rawMetrics[s.code] = s.value;
    });
  }

  const gpsStripped = "lat" in rawMetrics || "lng" in rawMetrics;
  const sanitized = { ...rawMetrics };
  delete sanitized.lat;
  delete sanitized.lng;

  const requestedDur = Number(payload.requestedDurationMinutes || 18);
  const clampedDur = Math.min(requestedDur, state.maxRunMinutesCap);
  const tankVal = typeof sanitized.tankLevelPct === "number" ? sanitized.tankLevelPct : state.tankLevelPct;
  const dryBlocked = tankVal < state.minTankPct;
  const eStopBlocked = state.eStopActive;

  const code = eStopBlocked
    ? "EMERGENCY_STOP_ENGAGED"
    : dryBlocked
      ? "LOW_TANK_DRY_RUN_BLOCKED"
      : clampedDur < requestedDur
        ? "APPROVED_CLAMPED_MAX_RUN"
        : "APPROVED_SAFE_ACTUATION";

  const result = {
    ok: !eStopBlocked && !dryBlocked,
    protocol: protocolId,
    endpoint: tpl.endpoint,
    code,
    requestedDurationMinutes: requestedDur,
    clampedDurationMinutes: clampedDur,
    gpsPrivacyMasked: gpsStripped,
    sanitizedMetrics: sanitized,
    at: new Date().toISOString(),
  };
  state.lastWebhookResult = result;
  state.auditLog.unshift({
    id: `AUTO-LOG-${String(state.auditLog.length + 1).padStart(3, "0")}`,
    at: result.at,
    zoneId: protocolId,
    decision: code,
    summary: `Webhook (${protocolId}): ${code} · Duration ${requestedDur}m → ${clampedDur}m · GPS Masked: ${gpsStripped ? "YES" : "N/A"}.`,
  });
  return result;
}

export function computeAutomationKitRoi(tierId = "tier1_drip", scaleFactor = 1) {
  const tier = HARDWARE_KIT_TIERS.find((t) => t.id === tierId) || HARDWARE_KIT_TIERS[0];
  const scale = Math.max(1, Math.min(tier.maxScale || 5, Number(scaleFactor) || 1));
  const totalCostUsd = Math.round(tier.unitCostUsd * scale);
  const totalCostXcd = Math.round(totalCostUsd * XCD_PER_USD);
  const annualSavingsUsd = Math.round(tier.annualSavingsUsd * scale);
  const annualSavingsXcd = Math.round(annualSavingsUsd * XCD_PER_USD);
  const paybackMonths = Number(((totalCostUsd / Math.max(1, annualSavingsUsd)) * 12).toFixed(1));
  // Illustrative 12-month Credit Union Climate-Smart Equipment Loan @ 7.5% APR
  const r = 0.075 / 12;
  const n = 12;
  const monthlyInstallmentXcd = Math.round((totalCostXcd * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1));
  const netMonthlyGainXcd = Math.round(annualSavingsXcd / 12 - monthlyInstallmentXcd);

  return {
    tier,
    scale,
    totalCostUsd,
    totalCostXcd,
    annualSavingsUsd,
    annualSavingsXcd,
    paybackMonths,
    monthlyInstallmentXcd,
    netMonthlyGainXcd,
    aprPct: 7.5,
    termMonths: 12,
  };
}

export function buildClimateLoanApplicationPackage(state, ctx = {}) {
  const roi = computeAutomationKitRoi(state.selectedTierId, state.roiScaleFactor);
  const farmerName = ctx.farmerName || "Green Valley Demo Farm (Saint Lucia)";
  const passportId = ctx.passportId || "GFP-PASS-SLU-001";
  const criScore = ctx.criScore ?? 78;
  const pkg = {
    applicationId: `CLM-LOAN-${Date.now().toString().slice(-6)}`,
    productCode: "CU-CLIMATE-AUTO-12M",
    productName: "Climate-Smart Farm & Livestock Automation Equipment Loan",
    applicantName: farmerName,
    passportId,
    creditReadinessIndex: criScore,
    hardwareTierId: roi.tier.id,
    hardwareKitName: `${roi.tier.name} (×${roi.scale})`,
    requestedAmountXcd: roi.totalCostXcd,
    requestedAmountUsd: roi.totalCostUsd,
    estAnnualSavingsXcd: roi.annualSavingsXcd,
    estPaybackMonths: roi.paybackMonths,
    estMonthlyInstallmentXcd: roi.monthlyInstallmentXcd,
    netMonthlySurplusAfterDebtXcd: roi.netMonthlyGainXcd,
    makerCheckerStatus: "draft_pending_credit_committee",
    autonomousApprovalAllowed: false,
    createdAt: new Date().toISOString(),
  };
  state.lastLoanApplication = pkg;
  state.auditLog.unshift({
    id: `AUTO-LOG-${String(state.auditLog.length + 1).padStart(3, "0")}`,
    at: pkg.createdAt,
    zoneId: "credit_union_loan",
    decision: "LOAN_PACKAGE_STAGED_HUMAN_REVIEW",
    summary: `Pre-filled Climate-Smart Equipment Loan ${pkg.applicationId}: EC$${pkg.requestedAmountXcd.toLocaleString()} for ${pkg.hardwareKitName} (Passport ${passportId}).`,
  });
  return pkg;
}

export function stageAutoMarketListing(state, proposalId) {
  const prop = (state.harvestProposals || []).find((p) => p.id === proposalId);
  if (!prop) return { ok: false, code: "PROPOSAL_NOT_FOUND" };
  prop.status = "staged_marketplace";
  const totalEstXcd = Math.round(prop.qty * prop.estPriceXcd);
  const waTextEn = `🌱 GFP Auto-Harvest Alert: ${prop.qty} ${prop.unit} of ${prop.crop} ready ${prop.predictedReadyDate} at EC$${prop.estPriceXcd.toFixed(2)}/${prop.unit} (Est. EC$${totalEstXcd.toLocaleString()}). Verified via https://gfp-oecs.web.app/?view=marketplace`;
  const waTextKw = `🌱 Alèt Rékolt GFP: ${prop.qty} ${prop.unit} ${prop.crop} paré ${prop.predictedReadyDate} pou EC$${prop.estPriceXcd.toFixed(2)}/${prop.unit}. Gadé anlè https://gfp-oecs.web.app/?view=marketplace`;
  state.auditLog.unshift({
    id: `AUTO-LOG-${String(state.auditLog.length + 1).padStart(3, "0")}`,
    at: new Date().toISOString(),
    zoneId: "stage5_marketing",
    decision: "HUMAN_CONFIRMED_MARKET_LISTING",
    summary: `Farmer confirmed projected harvest listing: ${prop.qty} ${prop.unit} ${prop.crop} (Est. EC$${totalEstXcd.toLocaleString()}).`,
  });
  return { ok: true, proposal: prop, totalEstXcd, waTextEn, waTextKw };
}

/**
 * Compact Mobile Phone PWA Automation Card (renders cleanly inside Mobile PWA Blue/Green Tab)
 */
export function renderMobileAutomationCard(autoState) {
  const st = autoState || createFarmAutomationState();
  evaluateAllAutomationZones(st);
  const activeCount = Object.values(st.zones).filter((z) => z.active).length;

  return `
    <div class="mpwa-pos-card" style="display:grid;gap:10px;">
      <div class="mpwa-sec-head" style="margin-bottom:0;">
        <h2>🤖 Farm &amp; Livestock Automation</h2>
        <span class="mpwa-badge-ok" style="${st.eStopActive ? "background:#FEE2E2;color:#991B1B;" : ""}">${st.eStopActive ? "🚨 E-STOP" : `${activeCount}/6 Active`}</span>
      </div>

      <div class="mpwa-btn-row">
        <button type="button" class="${st.eStopActive ? "mpwa-btn-primary" : "mpwa-btn-secondary"}" style="flex:1;${st.eStopActive ? "background:#B91C1C;" : ""}" onclick="__AF.autoToggleEStop()">
          ${st.eStopActive ? "🔓 Reset E-STOP" : "🚨 Emergency STOP"}
        </button>
        <button type="button" class="mpwa-btn-secondary" style="flex:1;" onclick="__AF.autoToggleRainSkip()">
          ${st.rainSkipEnabled ? "🌧️ Rain-Skip: ON" : "☀️ Rain-Skip: OFF"}
        </button>
      </div>

      <div style="display:grid;gap:8px;">
        ${AUTOMATION_PRESETS.map((p) => {
          const z = st.zones[p.id];
          const val = z[p.metricKey];
          return `
            <div style="padding:10px;border:1px solid ${z.active ? "#A7F3D0" : "#D5E2DA"};border-radius:12px;background:${z.active ? "#ECFDF5" : "#F8FBFA"};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong style="font-size:13px;color:#103D30;">${p.icon} ${esc(p.name)}</strong>
                <span style="font-size:11px;font-weight:800;color:${z.active ? "#065F46" : "#4C5F55"};">${val}${esc(p.unit)}</span>
              </div>
              <small style="display:block;font-size:11.5px;color:#355260;margin:4px 0 6px;">${esc(z.lastReason)}</small>
              <div style="display:flex;gap:5px;">
                <button type="button" class="mpwa-role-pill ${z.mode === "auto" ? "on" : ""}" style="flex:1;padding:5px;" onclick="__AF.autoSetZoneMode('${p.id}','auto')">AUTO</button>
                <button type="button" class="mpwa-role-pill ${z.mode === "manual_on" ? "on" : ""}" style="flex:1;padding:5px;" onclick="__AF.autoSetZoneMode('${p.id}','manual_on')">ON</button>
                <button type="button" class="mpwa-role-pill ${z.mode === "manual_off" ? "on" : ""}" style="flex:1;padding:5px;" onclick="__AF.autoSetZoneMode('${p.id}','manual_off')">OFF</button>
              </div>
            </div>`;
        }).join("")}
      </div>

      <button type="button" class="mpwa-btn-primary" style="width:100%;" onclick="__AF.openBlueGreenTab('automation');__AF.exitMobileToPage(17)">
        🔌 Open Full Automation Hub, Firmware &amp; Loan ROI →
      </button>
    </div>
  `;
}

/**
 * Full Desktop / Tablet Interactive Farm & Livestock Automation Hub
 */
export function renderFarmAutomationHub(autoState, ctx = {}) {
  const st = autoState || createFarmAutomationState();
  evaluateAllAutomationZones(st);
  const tab = st.activeTab || "control";
  const activeCount = Object.values(st.zones).filter((z) => z.active).length;
  const roi = computeAutomationKitRoi(st.selectedTierId, st.roiScaleFactor);
  const proto = HARDWARE_PROTOCOL_TEMPLATES[st.selectedProtocol] || HARDWARE_PROTOCOL_TEMPLATES.lorawan_ttn;

  let bodyHtml = "";

  if (tab === "control") {
    bodyHtml = `
      <!-- Global Fail-Safe & Environment Interlock Strip -->
      <section class="surface-card" style="padding:14px 16px;border:1px solid ${st.eStopActive ? "#FCA5A5" : "#C5DFDA"};background:${st.eStopActive ? "#FEF2F2" : "#F4FAF7"};">
        <div class="row between" style="flex-wrap:wrap;gap:12px;align-items:center;">
          <div>
            <b class="tag" style="background:${st.eStopActive ? "#991B1B" : "#103D30"};color:#fff;">MANDATORY SIDS FAIL-SAFE INTERLOCKS</b>
            <div style="font-size:13px;color:#14221B;margin-top:4px;">
              <strong>Hard Max-Run Cap:</strong> <code>${st.maxRunMinutesCap} min</code> ·
              <strong>Dry-Run Floor:</strong> Tank ≥ <code>${st.minTankPct}%</code> ·
              <strong>Offline Edge Execution:</strong> 100% Active ·
              <strong>Marine Helm Lock:</strong> Permanent
            </div>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;">
            <button type="button" class="${st.rainSkipEnabled ? "go" : "ghost"}" onclick="__AF.autoToggleRainSkip()">
              ${st.rainSkipEnabled ? "🌧️ Rain-Skip: ON (≥4mm)" : "☀️ Rain-Skip: OFF"}
            </button>
            <button type="button" style="padding:9px 15px;border-radius:11px;border:none;font-weight:900;cursor:pointer;background:${st.eStopActive ? "#059669" : "#B91C1C"};color:#fff;" onclick="__AF.autoToggleEStop()">
              ${st.eStopActive ? "🔓 RESET EMERGENCY STOP" : "🚨 MASTER E-STOP (ALL OFF)"}
            </button>
          </div>
        </div>

        <!-- Global Rainwater Cistern & Forecast Simulation Sliders -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:12px;padding-top:10px;border-top:1px dashed #BBD4C7;">
          <label style="font-size:12px;font-weight:700;color:#103D30;">
            🛢️ Rainwater Tank Level: <strong>${st.tankLevelPct}%</strong> ${st.tankLevelPct < st.minTankPct ? '<span style="color:#B91C1C;">(DRY-RUN CUTOFF!)</span>' : "(Safe)"}
            <input type="range" min="5" max="100" step="1" value="${st.tankLevelPct}" style="width:100%;margin-top:4px;" onchange="__AF.autoSetGlobal('tankLevelPct', Number(this.value))" />
          </label>
          <label style="font-size:12px;font-weight:700;color:#0E4D64;">
            🌦️ 12-Hr Rain Forecast: <strong>${st.rainForecastMm} mm</strong> ${st.rainSkipEnabled && st.rainForecastMm >= 4 ? '<span style="color:#0E4D64;">(RAIN-SKIP TRIGGERED)</span>' : "(Clear)"}
            <input type="range" min="0" max="20" step="0.5" value="${st.rainForecastMm}" style="width:100%;margin-top:4px;" onchange="__AF.autoSetGlobal('rainForecastMm', Number(this.value))" />
          </label>
        </div>
      </section>

      <!-- 6 Live Closed-Loop SIDS Automation Zone Cards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px;">
        ${AUTOMATION_PRESETS.map((p) => {
          const z = st.zones[p.id];
          const val = z[p.metricKey];
          return `
            <article class="surface-card" style="padding:15px;border-top:4px solid ${z.active ? "#059669" : "#94A3B8"};display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
              <div>
                <div class="row between" style="align-items:flex-start;gap:8px;">
                  <div>
                    <span class="tag" style="font-size:10.5px;">${esc(p.sector)}</span>
                    <h3 style="margin:5px 0 2px;font-size:16px;color:#103D30;">${p.icon} ${esc(p.name)}</h3>
                    <small style="color:var(--muted);">${esc(p.protocol)} · ${esc(p.actuatorName)}</small>
                  </div>
                  <span style="padding:4px 9px;border-radius:999px;font-size:11px;font-weight:800;white-space:nowrap;background:${z.active ? "#DCFCE7" : "#F1F5F9"};color:${z.active ? "#166534" : "#475569"};">
                    ${z.active ? "● ACTIVE" : "○ STANDBY"}
                  </span>
                </div>

                <div style="margin:10px 0;padding:10px;border-radius:10px;background:#F8FBFA;border:1px solid #DCE7E2;">
                  <label style="display:block;font-size:12px;font-weight:700;color:#103D30;">
                    ${esc(p.metricLabel)}: <strong>${val} ${esc(p.unit)}</strong>
                    <input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${val}" style="width:100%;margin-top:4px;" onchange="__AF.autoSetZoneMetric('${p.id}','${p.metricKey}', Number(this.value))" />
                  </label>
                  ${
                    p.secondaryKey
                      ? `<label style="display:block;font-size:12px;font-weight:700;color:#0E4D64;margin-top:6px;">
                          ${esc(p.secondaryLabel)}: <strong>${z[p.secondaryKey]} ${esc(p.secondaryUnit)}</strong>
                          <input type="range" min="0" max="${p.secondaryKey === "ammoniaPpm" ? 45 : 100}" step="1" value="${z[p.secondaryKey]}" style="width:100%;margin-top:4px;" onchange="__AF.autoSetZoneMetric('${p.id}','${p.secondaryKey}', Number(this.value))" />
                        </label>`
                      : ""
                  }
                </div>

                <div style="font-size:12px;padding:8px 10px;border-radius:9px;background:${z.active ? "#ECFDF5" : "#F8FAFC"};border:1px solid ${z.active ? "#A7F3D0" : "#E2E8F0"};color:#14221B;">
                  <strong>Live Status:</strong> ${esc(z.lastReason)}
                </div>
                <div style="font-size:11px;color:var(--muted);margin-top:6px;"><strong>Rule:</strong> ${esc(p.triggerRule)}</div>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid #E8EFEA;">
                <button type="button" class="${z.mode === "auto" ? "go" : "ghost"}" style="flex:1;padding:6px 8px;font-size:12px;" onclick="__AF.autoSetZoneMode('${p.id}','auto')">🤖 AUTO</button>
                <button type="button" class="${z.mode === "manual_on" ? "go" : "ghost"}" style="flex:1;padding:6px 8px;font-size:12px;" onclick="__AF.autoSetZoneMode('${p.id}','manual_on')">🟢 ON</button>
                <button type="button" class="${z.mode === "manual_off" ? "go" : "ghost"}" style="flex:1;padding:6px 8px;font-size:12px;" onclick="__AF.autoSetZoneMode('${p.id}','manual_off')">⏹️ OFF</button>
                <button type="button" class="ghost" style="padding:6px 9px;font-size:12px;" title="Speak English & Kwéyòl Voice Alert" onclick="__AF.autoSpeakAlert('${p.id}')">🔊 Kwéyòl/EN</button>
              </div>
            </article>`;
        }).join("")}
      </div>
    `;
  } else if (tab === "hardware") {
    bodyHtml = `
      <section class="surface-card" style="padding:18px;">
        <div class="row between" style="flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <b class="tag">Phase 2 · Open Hardware Protocol Bridge (Zero Vendor Lock-In)</b>
            <h3 style="margin:5px 0 2px;color:#0E4D64;">🔌 Connect LoRaWAN (TTN/ChirpStack), ESP32, Shelly &amp; Tuya Devices</h3>
            <small style="color:var(--muted);">Authenticated Cloud Function Webhooks: <code>POST /iotIngestTelemetry</code> &amp; <code>GET /iotPollCommands</code> (GPS Stripped + Max-Run Clamped)</small>
          </div>
          <button type="button" class="go" onclick="__AF.autoTestWebhook('${esc(proto.id)}')">⚡ Test Live ${esc(proto.id.toUpperCase())} Webhook</button>
        </div>

        <div class="stage-pills" style="margin-bottom:12px;">
          ${Object.values(HARDWARE_PROTOCOL_TEMPLATES)
            .map(
              (t) => `<button type="button" class="${st.selectedProtocol === t.id ? "on" : ""}" onclick="__AF.autoSetProtocol('${t.id}')">${esc(t.label)}</button>`
            )
            .join("")}
        </div>

        <div class="banner info" style="margin-bottom:12px;">
          <div><strong>${esc(proto.label)}:</strong> ${esc(proto.summary)}<br/><strong>Webhook URL:</strong> <code>${esc(proto.endpoint)}</code></div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;">
          <div>
            <strong style="font-size:12.5px;color:#103D30;display:block;margin-bottom:6px;">Reference Firmware / Decoder Snippet (Copy-Ready)</strong>
            <pre style="margin:0;padding:12px;border-radius:11px;background:#0F241D;color:#E7F5EE;font-size:11.5px;overflow-x:auto;line-height:1.5;">${esc(proto.codeSnippet)}</pre>
          </div>
          <div>
            <strong style="font-size:12.5px;color:#0E4D64;display:block;margin-bottom:6px;">Sample Incoming Hardware JSON Payload</strong>
            <pre style="margin:0;padding:12px;border-radius:11px;background:#0B2230;color:#E2F4FB;font-size:11.5px;overflow-x:auto;line-height:1.5;">${esc(JSON.stringify(proto.samplePayload, null, 2))}</pre>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:10px;border-top:1px dashed #C5DFDA;">
          <a class="ghost" style="text-decoration:none;font-size:12px;padding:7px 11px;" href="/firmware/gfp-esp32-solar-controller.ino" download>⬇️ Download ESP32 Sketch (.ino)</a>
          <a class="ghost" style="text-decoration:none;font-size:12px;padding:7px 11px;" href="/firmware/gfp-lorawan-ttn-decoder.js" download>⬇️ Download LoRaWAN Decoder (.js)</a>
          <a class="ghost" style="text-decoration:none;font-size:12px;padding:7px 11px;" href="/firmware/gfp-shelly-gen2-script.js" download>⬇️ Download Shelly Gen2/3 Script (.js)</a>
          <a class="ghost" style="text-decoration:none;font-size:12px;padding:7px 11px;" href="/firmware/gfp-tuya-webhook-adapter.json" download>⬇️ Download Tuya Adapter (.json)</a>
          <a class="go" style="text-decoration:none;font-size:12px;padding:7px 11px;" href="/docs/saint-lucia-pilot-kit.html" target="_blank" rel="noopener">📋 90-Day Saint Lucia IoT Trial &amp; Pilot MOU Kit ↗</a>
        </div>

        ${
          st.lastWebhookResult
            ? `<div class="banner ${st.lastWebhookResult.ok ? "info" : "warn"}" style="margin-top:12px;">
                <div>
                  <strong>✅ Live Webhook Verification (${esc(st.lastWebhookResult.protocol)}):</strong>
                  Decision <code>${esc(st.lastWebhookResult.code)}</code> ·
                  Requested <code>${st.lastWebhookResult.requestedDurationMinutes}m</code> → Clamped <code>${st.lastWebhookResult.clampedDurationMinutes}m</code> ·
                  Raw GPS Redacted: <strong>${st.lastWebhookResult.gpsPrivacyMasked ? "YES (Privacy Protected)" : "None Present"}</strong> ·
                  Sanitized Metrics: <code>${esc(JSON.stringify(st.lastWebhookResult.sanitizedMetrics))}</code>
                </div>
              </div>`
            : ""
        }
      </section>
    `;
  } else if (tab === "roi") {
    bodyHtml = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px;">
        <section class="surface-card" style="padding:18px;">
          <b class="tag">SIDS Smallholder Hardware Starter Kits (Off-the-Shelf)</b>
          <h3 style="margin:5px 0 10px;color:#103D30;">💰 Select Kit Tier &amp; Calculate Farm ROI</h3>
          <div style="display:grid;gap:8px;margin-bottom:14px;">
            ${HARDWARE_KIT_TIERS.map((t) => {
              const sel = t.id === st.selectedTierId;
              return `<button type="button" class="${sel ? "go" : "ghost"}" style="display:flex;justify-content:space-between;align-items:center;text-align:left;padding:10px 12px;border-radius:11px;" onclick="__AF.autoSetTier('${t.id}')">
                <div>
                  <strong style="display:block;font-size:13px;">${esc(t.name)}</strong>
                  <small style="opacity:0.86;">${esc(t.badge)} · ${esc(t.target)}</small>
                </div>
                <strong style="white-space:nowrap;font-size:14px;">US$${t.unitCostUsd.toLocaleString()}</strong>
              </button>`;
            }).join("")}
          </div>

          <label style="display:block;font-size:12.5px;font-weight:700;color:#103D30;margin-bottom:10px;">
            Quantity (${esc(roi.tier.scaleUnitLabel)}): <strong>${roi.scale}</strong>
            <input type="range" min="1" max="${roi.tier.maxScale}" step="1" value="${roi.scale}" style="width:100%;margin-top:4px;" onchange="__AF.autoSetRoiScale(Number(this.value))" />
          </label>

          <strong style="font-size:12.5px;color:#0E4D64;display:block;margin-bottom:5px;">Included Open-Protocol Bill of Materials:</strong>
          <ul style="margin:0;padding-left:18px;font-size:12.5px;color:#355260;line-height:1.55;">
            ${roi.tier.bom.map((line) => `<li>${esc(line)}</li>`).join("")}
          </ul>
        </section>

        <section class="surface-card" style="padding:18px;border:1px solid #C89F3D;background:linear-gradient(180deg,#FFFDF6 0%,#FFFFFF 100%);">
          <b class="tag" style="background:#103D30;color:#E1C77D;">🏦 CREDIT UNION CLIMATE-SMART FINANCING BRIDGE</b>
          <h3 style="margin:6px 0 10px;color:#103D30;">${esc(roi.tier.name)} (×${roi.scale})</h3>

          <div class="kpi-grid" style="margin-bottom:12px;">
            <div class="kpi-tile"><small>Total Hardware Cost</small><div class="num">EC$${roi.totalCostXcd.toLocaleString()}</div><small>US$${roi.totalCostUsd.toLocaleString()}</small></div>
            <div class="kpi-tile"><small>Est. Annual Savings</small><div class="num" style="color:#0A6E38;">EC$${roi.annualSavingsXcd.toLocaleString()}</div><small>Water/Loss/Survival</small></div>
            <div class="kpi-tile"><small>Est. Payback Period</small><div class="num">${roi.paybackMonths} mos</div><small>Illustrative SIDS ROI</small></div>
            <div class="kpi-tile"><small>12-Mo CU Installment</small><div class="num">EC$${roi.monthlyInstallmentXcd.toLocaleString()}/mo</div><small>7.5% Green Rate</small></div>
          </div>

          <div class="banner info" style="margin-bottom:12px;">
            <div>
              <strong>Net Monthly Farmer Cashflow Gain After Loan Payment:</strong>
              <strong style="color:#0A6E38;">+EC$${roi.netMonthlyGainXcd.toLocaleString()}/month</strong>
              (backed by farmer Digital Enterprise Passport &amp; verifiable telemetry).
            </div>
          </div>

          <button type="button" class="go" style="width:100%;padding:12px;font-size:14px;" onclick="__AF.autoApplyClimateLoan()">
            🏦 Apply for Climate-Smart Equipment Loan (Pre-Fill Credit Union Package) →
          </button>
          <small style="display:block;margin-top:8px;color:var(--muted);">
            <em>Governance Note:</em> Pre-fills a draft Credit Union package linked to your Digital Enterprise Passport; final credit approval always requires human Maker-Checker Credit Committee review.
          </small>

          ${
            st.lastLoanApplication
              ? `<div class="banner info" style="margin-top:10px;background:#ECFDF5;border-color:#A7F3D0;">
                  <div>
                    <strong>✅ Loan Package ${esc(st.lastLoanApplication.applicationId)} Staged!</strong><br/>
                    <span>${esc(st.lastLoanApplication.hardwareKitName)} · EC$${st.lastLoanApplication.requestedAmountXcd.toLocaleString()} · Passport <code>${esc(st.lastLoanApplication.passportId)}</code> (CRI ${st.lastLoanApplication.creditReadinessIndex}/100).</span><br/>
                    <button type="button" class="ghost" style="margin-top:6px;padding:5px 10px;font-size:12px;" onclick="__AF.go(16)">Open in Laborie Credit Union Desk →</button>
                  </div>
                </div>`
              : ""
          }
        </section>
      </div>
    `;
  } else {
    bodyHtml = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px;">
        <section class="surface-card" style="padding:18px;">
          <b class="tag">Stage 5 · Sensor-Driven Harvest Forecasting &amp; Auto-Marketing</b>
          <h3 style="margin:5px 0 8px;color:#103D30;">📣 Approve Projected Harvest Listings &amp; WhatsApp Buyer Alerts</h3>
          <p style="font-size:12.5px;color:#355260;margin:0 0 12px;">
            Sensors + Crop Budgets predict exact harvest dates &amp; GMP readiness. Farmer confirmation is always required before publishing to the Caribbean Marketplace or messaging buyers.
          </p>
          <div style="display:grid;gap:10px;">
            ${st.harvestProposals
              .map((prop) => {
                const estTotal = Math.round(prop.qty * prop.estPriceXcd);
                const staged = prop.status === "staged_marketplace";
                return `<article style="padding:12px;border:1px solid ${staged ? "#A7F3D0" : "#D5E2DA"};border-radius:12px;background:${staged ? "#ECFDF5" : "#F8FBFA"};">
                  <div class="row between" style="gap:8px;align-items:flex-start;">
                    <div>
                      <strong style="font-size:13.5px;color:#103D30;">${esc(prop.crop)}</strong>
                      <div style="font-size:12px;color:#355260;">${prop.qty} ${esc(prop.unit)} · Ready <strong>${esc(prop.predictedReadyDate)}</strong> · Est. <strong>EC$${estTotal.toLocaleString()}</strong></div>
                      <small style="display:block;color:var(--muted);margin-top:2px;">Trigger: ${esc(prop.sourceSensor)}</small>
                      <small style="display:block;color:#0E4D64;font-weight:700;">Matched Buyers: ${esc(prop.matchedBuyers.join(" · "))}</small>
                    </div>
                    <button type="button" class="${staged ? "ghost" : "go"}" style="padding:7px 11px;font-size:12px;white-space:nowrap;" onclick="__AF.autoStageMarket('${prop.id}')">
                      ${staged ? "✅ Staged in Market" : "✓ Confirm & Stage Listing"}
                    </button>
                  </div>
                </article>`;
              })
              .join("")}
          </div>
        </section>

        <section class="surface-card" style="padding:18px;">
          <b class="tag">Immutable Actuation &amp; Interlock Audit Trail</b>
          <h3 style="margin:5px 0 8px;color:#0E4D64;">📋 Live Automation Event Log (${st.auditLog.length} Events)</h3>
          <div style="display:grid;gap:7px;max-height:360px;overflow-y:auto;">
            ${st.auditLog
              .slice(0, 12)
              .map(
                (ev) => `<div style="padding:8px 10px;border:1px solid #DCE5DF;border-radius:9px;background:#FAFDFB;font-size:12px;">
                  <div class="row between">
                    <strong style="color:#103D30;"><code>${esc(ev.decision)}</code></strong>
                    <small style="color:var(--muted);">${esc(ev.at.slice(11, 19))} UTC</small>
                  </div>
                  <div style="color:#355260;margin-top:3px;">${esc(ev.summary)}</div>
                </div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  return `
    <div id="gfpFarmAutomationHub" style="display:grid;gap:14px;">
      <section class="surface-card" style="padding:18px 20px;background:linear-gradient(132deg,#0B2D23 0%,#103D30 52%,#0E4D64 100%);color:#fff;border:none;">
        <div class="row between" style="align-items:flex-start;gap:14px;flex-wrap:wrap;">
          <div style="flex:1 1 420px;">
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(225,199,125,0.22);border:1px solid rgba(225,199,125,0.5);color:#F4DFA2;">
              SIDS SMALLHOLDER AUTOMATION · EDGE-FIRST &amp; SOLAR-POWERED
            </span>
            <h2 style="margin:8px 0 4px;font-family:var(--font-serif);font-size:clamp(22px,3vw,30px);color:#fff;">
              🤖 Farm, Greenhouse &amp; Livestock Automation Hub
            </h2>
            <p style="margin:0;font-size:13px;color:rgba(255,255,255,0.9);max-width:72ch;">
              Automated solar drip irrigation, Mauritius-style LoRaWAN greenhouse shading, broiler/layer THI heat &amp; ammonia protection, pasture trough &amp; electric-fence security, tilapia pond aeration, and Saint Lucia sea moss GMP drying gates — with open <strong>LoRaWAN + ESP32 + Shelly + Tuya</strong> webhooks &amp; Credit Union kit financing.
            </p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(115px,1fr));gap:8px;">
            <div style="padding:10px;border-radius:11px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);text-align:center;">
              <div style="font-size:20px;font-weight:900;color:#E1C77D;">${activeCount} / 6</div>
              <div style="font-size:11px;">Zones Active</div>
            </div>
            <div style="padding:10px;border-radius:11px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);text-align:center;">
              <div style="font-size:20px;font-weight:900;color:#E1C77D;">4</div>
              <div style="font-size:11px;">Open Protocols</div>
            </div>
          </div>
        </div>
      </section>

      ${
        st.statusBanner
          ? `<div class="surface-card" role="status" style="padding:11px 15px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-weight:700;font-size:13px;">✅ ${esc(st.statusBanner)}</div>`
          : ""
      }

      <div class="stage-pills" role="tablist" aria-label="Farm Automation Hub Tabs">
        <button type="button" class="${tab === "control" ? "on" : ""}" onclick="__AF.autoSetTab('control')">🎛️ Live Control &amp; 6 SIDS Presets</button>
        <button type="button" class="${tab === "hardware" ? "on" : ""}" onclick="__AF.autoSetTab('hardware')">🔌 Open Hardware &amp; Firmware (LoRaWAN · ESP32 · Shelly · Tuya)</button>
        <button type="button" class="${tab === "roi" ? "on" : ""}" onclick="__AF.autoSetTab('roi')">💰 Kit ROI &amp; Credit Union Loan</button>
        <button type="button" class="${tab === "marketing" ? "on" : ""}" onclick="__AF.autoSetTab('marketing')">📣 Stage-5 Auto-Marketing &amp; Audit</button>
      </div>

      ${bodyHtml}
    </div>
  `;
}
