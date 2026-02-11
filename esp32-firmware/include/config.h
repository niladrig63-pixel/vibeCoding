#ifndef CONFIG_H
#define CONFIG_H

// WiFi Configuration
#define WIFI_SSID "NGL"
#define WIFI_PASSWORD "12345678"

// Server Configuration
#define API_ENDPOINT "https://sound-monitor-backend.vercel.app/api/sound-data"
#define DEVICE_ID "ESP32_01"

// Hardware Configuration
#define SOUND_SENSOR_PIN 34 // Analog pin for sound sensor (GPIO34)
#define OLED_ENABLE false   // Set to true if using OLED display

// Sampling Configuration
#define SAMPLE_RATE 1000           // Sampling rate in Hz
#define SAMPLE_WINDOW 100          // Sample window in milliseconds
#define TRANSMISSION_INTERVAL 2000 // Data transmission interval in ms

// Calibration
#define VREF 3.3      // Reference voltage for ADC
#define DB_OFFSET 0.0 // Calibration offset for dB calculation

#endif
