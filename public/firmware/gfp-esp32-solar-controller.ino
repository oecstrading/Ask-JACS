// GFP-Grow, Finance Prosper — ESP32 Offline-First Solar Farm & Poultry Fail-Safe Controller (v4.5.0)
// Powered by The OECS AI Institute · https://gfp-oecs.web.app/?view=automation
// Hardware: ESP32-WROOM + IP68 Capacitive Soil Sensor + Tank Float + Physical E-STOP + 12V Latching Valve Relay
// Safety Guarantees: Runs 100% locally if internet drops; Hard 25-min max-run cap; <15% tank dry-run cutoff; Physical E-STOP lock.

#include <WiFi.h>
#include <HTTPClient.h>

const char* WIFI_SSID         = "YOUR_FARM_WIFI_OR_4G_HOTSPOT";
const char* WIFI_PASSWORD     = "YOUR_WIFI_PASSWORD";
const char* GFP_WEBHOOK_URL   = "https://gfp-oecs.web.app/iotIngestTelemetry";
const char* GFP_DEVICE_TOKEN  = "REPLACE_WITH_YOUR_GFP_DEVICE_TOKEN";
const char* DEVICE_ID         = "slu-esp32-drip-01";
const char* TENANT_ID         = "slu-blackbay-pilot";

// GPIO Pin Assignments (Adjust for your relay board)
const int PIN_VALVE_RELAY     = 26;
const int PIN_ESTOP_SWITCH    = 27; // Active LOW physical mushroom/toggle E-STOP
const int PIN_TANK_FLOAT      = 32; // LOW = tank below 15% dry-run floor
const int PIN_SOIL_ADC        = 34; // Capacitive soil moisture analog pin

// Mandatory SIDS Hardware Fail-Safe Constants
const int SOIL_TRIGGER_PCT    = 30;
const int MIN_TANK_PCT        = 15;
const unsigned long HARD_MAX_RUN_MS = 25UL * 60UL * 1000UL; // 25-minute hardware ceiling
const unsigned long TELEMETRY_INTERVAL_MS = 5UL * 60UL * 1000UL; // Sync every 5 min

bool valveOpen = false;
unsigned long valveOpenedAtMs = 0;
unsigned long lastTelemetryMs = 0;

int readSoilMoisturePct() {
  int raw = analogRead(PIN_SOIL_ADC);
  // Calibrate dry=3100, wet=1350 for volcanic clay soils in Saint Lucia
  int pct = map(raw, 3100, 1350, 0, 100);
  return constrain(pct, 0, 100);
}

void closeValveSafe() {
  digitalWrite(PIN_VALVE_RELAY, LOW);
  valveOpen = false;
}

void sendTelemetryToGfp(int soilPct, int tankPct, bool eStop) {
  if (WiFi.status() != WL_CONNECTED) return;
  HTTPClient http;
  http.begin(GFP_WEBHOOK_URL);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("x-gfp-device-token", GFP_DEVICE_TOKEN);

  String payload = "{";
  payload += "\"protocol\":\"esp32_http\",";
  payload += "\"deviceId\":\"" + String(DEVICE_ID) + "\",";
  payload += "\"tenantId\":\"" + String(TENANT_ID) + "\",";
  payload += "\"eStopActive\":" + String(eStop ? "true" : "false") + ",";
  payload += "\"requestedAction\":\"open_drip_valve_zone_a\",";
  payload += "\"requestedDurationMinutes\":18,";
  payload += "\"metrics\":{\"soilMoisturePct\":" + String(soilPct) + ",\"tankLevelPct\":" + String(tankPct) + ",\"valveOpen\":" + String(valveOpen ? "true" : "false") + "}";
  payload += "}";

  http.POST(payload);
  http.end();
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_VALVE_RELAY, OUTPUT);
  pinMode(PIN_ESTOP_SWITCH, INPUT_PULLUP);
  pinMode(PIN_TANK_FLOAT, INPUT_PULLUP);
  closeValveSafe();

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
}

void loop() {
  bool eStop = (digitalRead(PIN_ESTOP_SWITCH) == LOW);
  int tankPct = (digitalRead(PIN_TANK_FLOAT) == LOW) ? 10 : 75;
  int soilPct = readSoilMoisturePct();

  // 1. Hardware Fail-Safe Interlocks (Always override Wi-Fi / Cloud)
  if (eStop || tankPct < MIN_TANK_PCT) {
    closeValveSafe();
  } else if (valveOpen && (millis() - valveOpenedAtMs >= HARD_MAX_RUN_MS)) {
    closeValveSafe(); // Hard 25-min safety cutoff
  } else if (!valveOpen && soilPct < SOIL_TRIGGER_PCT) {
    digitalWrite(PIN_VALVE_RELAY, HIGH);
    valveOpen = true;
    valveOpenedAtMs = millis();
  } else if (valveOpen && soilPct >= SOIL_TRIGGER_PCT + 8) {
    closeValveSafe();
  }

  // 2. Non-blocking cloud telemetry sync when connectivity is available
  if (millis() - lastTelemetryMs >= TELEMETRY_INTERVAL_MS) {
    lastTelemetryMs = millis();
    sendTelemetryToGfp(soilPct, tankPct, eStop);
  }
  delay(2000);
}
