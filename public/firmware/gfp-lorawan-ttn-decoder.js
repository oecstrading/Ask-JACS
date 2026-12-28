// GFP-Grow, Finance Prosper — LoRaWAN (TTN v3 & ChirpStack) Uplink Payload Decoder (v4.5.0)
// Powered by The OECS AI Institute · Zero Monthly Per-Sensor SIM Fee Architecture
// Webhook Target URL: https://gfp-oecs.web.app/iotIngestTelemetry
// Required Header:    x-gfp-device-token: <YOUR_DEVICE_TOKEN>
// Note: Private GPS coordinates are automatically stripped server-side by GFP for farm security.

function decodeUplink(input) {
  var b = input.bytes || [];
  if (b.length < 6) {
    return { errors: ["Payload shorter than 6 bytes"] };
  }
  return {
    data: {
      soilMoisturePct: b[0],
      tankLevelPct: b[1],
      canopyTempC: Number((((b[2] << 8) | b[3]) / 10).toFixed(1)),
      humidityPct: b[4],
      batteryV: Number(((b[5] + 200) / 100).toFixed(2)),
      ammoniaPpm: b.length >= 7 ? b[6] : undefined,
      doMgL: b.length >= 8 ? Number((b[7] / 10).toFixed(1)) : undefined,
      seamossMcPct: b.length >= 9 ? Number((b[8] / 2).toFixed(1)) : undefined
    }
  };
}
