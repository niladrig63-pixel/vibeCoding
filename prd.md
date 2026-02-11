

---

# 📄 PRODUCT REQUIREMENTS DOCUMENT (PRD)

# Project Title: **IoT-Based Real-Time Sound Level Monitoring & Classification System**

---

# 1. 📌 Product Overview

## 1.1 Purpose

This system uses an **ESP32 microcontroller with a sound sensor** to measure environmental noise levels, transmit data to a web server, and classify sound intensity levels in real-time via a web dashboard.

The system will:

* Measure sound levels using analog input
* Convert signal to decibel values
* Categorize sound into levels
* Transmit data via Wi-Fi
* Display live results on a web dashboard
* Store data for analysis

---

# 2. 🎯 Objectives

* Real-time environmental noise monitoring
* Cloud-based data storage
* Web-based visualization
* Noise classification based on intensity
* Support academic and environmental research

---

# 3. 🧩 System Architecture

## 3.1 Block Diagram

```
Sound Sensor → ESP32 → WiFi → Cloud Server → Database → Web Dashboard
```

---

# 4. 🛠 Hardware Components

| Component                                 | Purpose                   |
| ----------------------------------------- | ------------------------- |
| ESP32                                     | Microcontroller with WiFi |
| Sound Sensor (KY-038 / MAX4466 / MAX9814) | Captures sound            |
| Power Supply                              | 5V USB                    |
| Optional OLED                             | Local display             |

---

# 5. 🏗 System Architecture (Detailed)

## 5.1 Hardware Layer

* Sound sensor outputs analog voltage
* ESP32 reads analog input (ADC)
* ESP32 calculates RMS
* Converts to dB approximation
* Classifies sound level
* Sends data to server via HTTP or MQTT

---

## 5.2 Firmware Layer (ESP32)

### Functional Requirements

The ESP32 shall:

* Read analog sound values
* Sample at minimum 1kHz
* Compute RMS over fixed window (e.g., 100 ms)
* Convert RMS to decibel scale
* Categorize sound
* Send JSON data to server every 1–5 seconds

---

## 5.3 Cloud Layer

Options:

* Firebase
* Node.js + Express
* FastAPI
* Google Sheets API

Receives JSON:

```json
{
  "device_id": "ESP32_01",
  "timestamp": "2026-02-04T10:20:00Z",
  "decibel": 72.5,
  "category": "Loud"
}
```

---

## 5.4 Web Application Layer

The dashboard shall:

* Display live dB values
* Show sound category
* Plot real-time graph
* Show max, min, average
* Export CSV

---

# 6. 🔍 Functional Requirements

---

## 6.1 Sound Measurement

The system shall:

* Continuously sample analog input
* Compute RMS using:

[
RMS = \sqrt{\frac{1}{N} \sum x^2}
]

* Convert to dB:

[
dB = 20 \log_{10}(V_{rms}/V_{ref})
]

---

## 6.2 Sound Classification

| dB Range | Category  |
| -------- | --------- |
| 0–30     | Quiet     |
| 31–60    | Moderate  |
| 61–85    | Loud      |
| 86+      | Hazardous |

---

## 6.3 Data Transmission

* Protocol: HTTP POST or MQTT
* Data interval: 2 seconds
* Format: JSON
* WiFi auto reconnect feature required

---

## 6.4 Web Dashboard Features

* Live meter (gauge)
* Real-time chart (Chart.js)
* Color-coded category
* Data history
* CSV download

---

# 7. 🎨 Non-Functional Requirements

## 7.1 Performance

* Response time < 2 seconds
* Accurate sampling
* Stable WiFi transmission

## 7.2 Reliability

* Automatic WiFi reconnection
* Error handling if server unavailable

## 7.3 Scalability

* Multiple ESP32 devices supported
* Unique device IDs

---

# 8. 📊 Database Schema

Table: `sound_data`

| Field     | Type        |
| --------- | ----------- |
| id        | Primary Key |
| device_id | String      |
| timestamp | DateTime    |
| decibel   | Float       |
| category  | String      |

---

# 9. 📈 Future Enhancements

* AI-based sound type detection (traffic, speech, machinery)
* Noise pollution heatmap
* Mobile app
* Alert system if dB exceeds threshold
* SMS/email notifications

---

# 10. 🧠 Algorithm Flow (Complete System)

### Step 1:

ESP32 reads analog signal

### Step 2:

Compute RMS

### Step 3:

Convert to dB

### Step 4:

Assign category

### Step 5:

Send JSON to server

### Step 6:

Server stores data

### Step 7:

Web dashboard fetches & displays data

---

# 11. 📅 Development Plan

| Phase               | Duration |
| ------------------- | -------- |
| Hardware setup      | 3 days   |
| ESP32 coding        | 5 days   |
| Backend development | 5 days   |
| Web dashboard       | 5 days   |
| Testing             | 4 days   |

Total: ~3–4 weeks

---

# 12. 🎓 Academic Value (For Viva)

This project demonstrates:

* Embedded Systems
* IoT Architecture
* Signal Processing
* Wireless Communication
* Cloud Integration
* Data Analytics

---

# 13. 🏆 Project Level Impact

If implemented well, this is:

* 3rd Year → Very Strong
* Final Year → Moderate (add ML for strong impact)
* MDP → Excellent interdisciplinary project

