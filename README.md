# 🎵 IoT Sound Level Monitoring & Classification System

Real-time environmental noise monitoring system using ESP32, cloud storage, and web-based visualization.

## 📋 Project Overview

This system uses an **ESP32 microcontroller with a sound sensor** to measure environmental noise levels, transmit data to a web server, and classify sound intensity levels in real-time via a web dashboard.

### Key Features
- 📊 Real-time sound level monitoring (dB measurement)
- 🎯 Automatic sound classification (Quiet, Moderate, Loud, Hazardous)
- ☁️ Cloud-based data storage
- 📈 Web dashboard with live charts and statistics
- 📱 Responsive design for desktop and mobile
- 💾 Data export to CSV
- 🔄 Multi-device support

## 🏗️ Architecture

```
Sound Sensor → ESP32 → WiFi → Cloud Server → Database → Web Dashboard
```

## 🛠️ Tech Stack

### Hardware
- **ESP32** - Microcontroller with WiFi
- **Sound Sensor** - KY-038 / MAX4466 / MAX9814
- **Power Supply** - 5V USB
- Optional: OLED display for local monitoring

### Software
- **Firmware**: Arduino C++ (ESP32)
- **Frontend**: Next.js (React)
- **Backend**: Serverless Functions (Vercel/Netlify)
- **Database**: Supabase / Firebase / Fauna
- **Charts**: Chart.js / Recharts

## 📁 Project Structure

```
vibeCoding/
├── esp32-firmware/          # ESP32 Arduino code
│   ├── src/
│   │   └── main.cpp
│   ├── include/
│   └── platformio.ini
├── dashboard/               # Next.js web application
│   ├── pages/
│   ├── components/
│   ├── styles/
│   └── public/
├── backend/                 # Serverless API functions
│   └── api/
├── docs/                    # Documentation
│   ├── wiring-diagram.md
│   └── api-docs.md
├── prd.md                   # Product Requirements Document
├── designDoc.md             # Design Document
├── techStack.md             # Technology Stack
└── TODO.md                  # Development checklist

```

## 🚀 Quick Start

### 1. Hardware Setup
1. Connect sound sensor to ESP32 analog pin
2. Wire power supply (5V)
3. Optional: Connect OLED display

See detailed wiring diagram in `docs/wiring-diagram.md`

### 2. ESP32 Firmware
```bash
cd esp32-firmware
# Upload using Arduino IDE or PlatformIO
```

### 3. Backend Setup
```bash
cd backend
npm install
# Configure environment variables
npm run dev
```

### 4. Dashboard Setup
```bash
cd dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 📊 Sound Classification

| dB Range | Category  | Color  |
|----------|-----------|--------|
| 0-30     | Quiet     | Green  |
| 31-60    | Moderate  | Blue   |
| 61-85    | Loud      | Orange |
| 86+      | Hazardous | Red    |

## 🔧 Configuration

### ESP32 WiFi Credentials
Edit `esp32-firmware/src/config.h`:
```cpp
#define WIFI_SSID "your-wifi-name"
#define WIFI_PASSWORD "your-password"
#define API_ENDPOINT "https://your-api.com/api/sound-data"
```

### Environment Variables
Create `.env.local` in dashboard and backend folders:
```env
NEXT_PUBLIC_API_URL=your-api-url
DATABASE_URL=your-database-url
```

## 📈 Development Timeline

- **Week 1**: Hardware setup + ESP32 firmware
- **Week 2**: Backend API + Database
- **Week 3**: Web dashboard development
- **Week 4**: Testing + Deployment

## 🧪 Testing

Each component has its own testing strategy:
- **Hardware**: Calibration with known sound sources
- **ESP32**: Serial monitor debugging
- **API**: Postman/Thunder Client
- **Dashboard**: Browser testing + responsive design validation

## 📚 Documentation

- [Product Requirements](./prd.md)
- [Design Document](./designDoc.md)
- [Tech Stack](./techStack.md)
- [TODO List](./TODO.md)
- API Documentation (coming soon)
- Wiring Diagram (coming soon)

## 🎓 Academic Value

This project demonstrates:
- IoT architecture and protocols
- Embedded systems programming
- Signal processing (RMS, dB calculation)
- Cloud computing and APIs
- Real-time web applications
- Data visualization

## 🔮 Future Enhancements

- 🤖 AI-based sound type detection (traffic, speech, machinery)
- 🗺️ Noise pollution heatmap
- 📱 Mobile app (React Native)
- 🚨 Alert system (email/SMS notifications)
- 📊 Advanced analytics and reports

## 📄 License

This project is for educational purposes.

## 👥 Contributors

- Your Name - Initial Development

---

**Status**: 🚧 In Development  
**Last Updated**: 2026-02-04
