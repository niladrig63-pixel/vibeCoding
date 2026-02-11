#include "config.h"
#include <Arduino.h>
#include <ArduinoJson.h>
#include <HTTPClient.h>
#include <WiFi.h>

// Function declarations
void setupWiFi();
void reconnectWiFi();
float readSoundLevel();
float calculateRMS(int *samples, int numSamples);
float convertToDecibels(float rmsVoltage);
String classifySound(float decibels);
void sendDataToServer(float decibels, String category);
void displayLocalData(float decibels, String category);

// Global variables
unsigned long lastTransmission = 0;
bool wifiConnected = false;

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("\n\n=================================");
  Serial.println("IoT Sound Level Monitor");
  Serial.println("=================================\n");

  // Configure analog pin
  pinMode(SOUND_SENSOR_PIN, INPUT);

  // Setup WiFi connection
  setupWiFi();

#if OLED_ENABLE
  // Initialize OLED display
  // TODO: Add OLED initialization code
#endif

  Serial.println("Setup complete. Starting monitoring...\n");
}

void loop() {
  // Check WiFi connection
  if (WiFi.status() != WL_CONNECTED) {
    wifiConnected = false;
    reconnectWiFi();
  } else {
    wifiConnected = true;
  }

  // Read sound level
  float decibels = readSoundLevel();

  // Classify sound level
  String category = classifySound(decibels);

  // Display on serial monitor
  Serial.printf("Sound Level: %.2f dB | Category: %s | WiFi: %s\n", decibels,
                category.c_str(), wifiConnected ? "Connected" : "Disconnected");

// Display on local OLED (if enabled)
#if OLED_ENABLE
  displayLocalData(decibels, category);
#endif

  // Send data to server at specified interval
  if (millis() - lastTransmission >= TRANSMISSION_INTERVAL) {
    if (wifiConnected) {
      sendDataToServer(decibels, category);
    } else {
      Serial.println("Skipping transmission - WiFi not connected");
    }
    lastTransmission = millis();
  }

  delay(100); // Small delay to prevent overwhelming the serial output
}

void setupWiFi() {
  Serial.print("Connecting to WiFi: ");
  Serial.println(WIFI_SSID);

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nWiFi connected!");
    Serial.print("IP Address: ");
    Serial.println(WiFi.localIP());
    wifiConnected = true;
  } else {
    Serial.println("\nWiFi connection failed. Will retry...");
    wifiConnected = false;
  }
}

void reconnectWiFi() {
  static unsigned long lastReconnectAttempt = 0;

  // Try to reconnect every 5 seconds
  if (millis() - lastReconnectAttempt > 5000) {
    Serial.println("Attempting to reconnect WiFi...");
    WiFi.disconnect();
    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
    lastReconnectAttempt = millis();
  }
}

float readSoundLevel() {
  // SIMULATION MODE: Generate random sound levels for testing
  // This simulates realistic environmental noise patterns

  static float currentLevel = 45.0; // Start at moderate level
  static unsigned long lastChange = 0;
  static float targetLevel = 45.0;

  unsigned long currentTime = millis();

  // Change target level every 10-15 seconds
  if (currentTime - lastChange > random(10000, 15000)) {
    // Generate realistic sound level ranges
    int scenario = random(0, 100);

    if (scenario < 20) {
      // 20% chance: Quiet environment (20-35 dB)
      targetLevel = random(200, 350) / 10.0;
    } else if (scenario < 70) {
      // 50% chance: Moderate environment (40-65 dB)
      targetLevel = random(400, 650) / 10.0;
    } else if (scenario < 90) {
      // 20% chance: Loud environment (66-85 dB)
      targetLevel = random(660, 850) / 10.0;
    } else {
      // 10% chance: Very loud/hazardous (86-95 dB)
      targetLevel = random(860, 950) / 10.0;
    }

    lastChange = currentTime;
    Serial.printf("New target sound level: %.1f dB\n", targetLevel);
  }

  // Smoothly transition to target level
  float diff = targetLevel - currentLevel;
  currentLevel += diff * 0.1; // Gradual change

  // Add some random noise/variation (±2 dB)
  float noise = (random(-20, 20) / 10.0);
  float decibels = currentLevel + noise;

  // Clamp to valid range
  if (decibels < 0)
    decibels = 0;
  if (decibels > 120)
    decibels = 120;

  return decibels;
}

float calculateRMS(int *samples, int numSamples) {
  long sumSquares = 0;

  // Calculate mean
  long mean = 0;
  for (int i = 0; i < numSamples; i++) {
    mean += samples[i];
  }
  mean /= numSamples;

  // Calculate sum of squares
  for (int i = 0; i < numSamples; i++) {
    long deviation = samples[i] - mean;
    sumSquares += deviation * deviation;
  }

  // Calculate RMS
  float rms = sqrt((float)sumSquares / numSamples);

  // Convert ADC value to voltage
  float rmsVoltage = (rms * VREF) / 4095.0; // ESP32 ADC is 12-bit (0-4095)

  return rmsVoltage;
}

float convertToDecibels(float rmsVoltage) {
  // Prevent log of zero
  if (rmsVoltage < 0.001) {
    rmsVoltage = 0.001;
  }

  // Calculate dB using reference voltage
  // dB = 20 * log10(Vrms / Vref)
  // Adding offset for calibration
  float decibels = 20.0 * log10(rmsVoltage / VREF) + DB_OFFSET + 94.0;

  // Clamp to reasonable range
  if (decibels < 0)
    decibels = 0;
  if (decibels > 120)
    decibels = 120;

  return decibels;
}

String classifySound(float decibels) {
  if (decibels >= 86) {
    return "Hazardous";
  } else if (decibels >= 61) {
    return "Loud";
  } else if (decibels >= 31) {
    return "Moderate";
  } else {
    return "Quiet";
  }
}

void sendDataToServer(float decibels, String category) {
  HTTPClient http;

  // Create JSON payload
  // NOTE: We don't send timestamp - the server will use its own clock
  StaticJsonDocument<200> doc;
  doc["device_id"] = DEVICE_ID;
  doc["decibel"] = decibels;
  doc["category"] = category;

  String jsonPayload;
  serializeJson(doc, jsonPayload);

  // Send HTTP POST request
  http.begin(API_ENDPOINT);
  http.addHeader("Content-Type", "application/json");

  int httpResponseCode = http.POST(jsonPayload);

  if (httpResponseCode > 0) {
    Serial.printf("Data sent successfully. Response code: %d\n",
                  httpResponseCode);
    String response = http.getString();
    Serial.println("Response: " + response);
  } else {
    Serial.printf("Error sending data. Error code: %d\n", httpResponseCode);
  }

  http.end();
}

void displayLocalData(float decibels, String category) {
  // TODO: Implement OLED display code
  // This would show current dB, category, WiFi status, etc.
}
