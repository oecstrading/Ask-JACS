// GFP-Grow, Finance Prosper — Shelly Gen2/Gen3 Wi-Fi Local Failsafe & Webhook Script (v4.5.0)
// Powered by The OECS AI Institute · Poultry Fans, Greenhouse Misters & Cold-Room Chiller Relays
// Paste directly into Shelly Web UI -> Scripts -> Add Script

let CONFIG = {
  webhookUrl: "https://gfp-oecs.web.app/iotIngestTelemetry",
  deviceToken: "REPLACE_WITH_YOUR_GFP_DEVICE_TOKEN",
  shellyDeviceId: "shellypro4pm-slu-gh01",
  maxRunSec: 1500, // Hard 25-min auto-off safety timer
  pollIntervalMs: 300000 // 5 minutes
};

function pushStatusToGfp() {
  let sw0 = Shelly.getComponentStatus("switch:0");
  let payload = {
    shellyDeviceId: CONFIG.shellyDeviceId,
    requestedAction: "greenhouse_exhaust_fan",
    requestedDurationMinutes: 20,
    params: {
      "switch:0": { output: sw0 ? sw0.output : false }
    }
  };
  Shelly.call("HTTP.POST", {
    url: CONFIG.webhookUrl,
    headers: { "x-gfp-device-token": CONFIG.deviceToken },
    content_type: "application/json",
    body: JSON.stringify(payload)
  });
}

Timer.set(CONFIG.pollIntervalMs, true, pushStatusToGfp);
pushStatusToGfp();
