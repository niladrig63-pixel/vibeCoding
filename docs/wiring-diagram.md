# Wiring Diagram - ESP32 Sound Monitoring System

## Hardware Components

1. **ESP32 Development Board**
2. **Sound Sensor Module** (KY-038 / MAX4466 / MAX9814)
3. **5V Power Supply** (USB cable)
4. **Optional: OLED Display** (128x64, I2C)
5. **Breadboard and Jumper Wires**

---

## Basic Wiring (Without OLED)

### Sound Sensor to ESP32

| Sound Sensor Pin | ESP32 Pin | Description          |
|------------------|-----------|----------------------|
| VCC              | 3.3V      | Power supply         |
| GND              | GND       | Ground               |
| AO (Analog Out)  | GPIO 34   | Analog signal output |

**Note:** GPIO 34 is an ADC1 pin and is suitable for analog input.

---

## Wiring with Optional OLED Display

### OLED Display (I2C) to ESP32

| OLED Pin | ESP32 Pin | Description |
|----------|-----------|-------------|
| VCC      | 3.3V      | Power       |
| GND      | GND       | Ground      |
| SCL      | GPIO 22   | I2C Clock   |
| SDA      | GPIO 21   | I2C Data    |

---

## Complete Connection Diagram

```
ESP32 Development Board
┌─────────────────────────────┐
│                             │
│  [3.3V]──────┐              │
│              │              │
│  [GND]───────┼───────┐      │
│              │       │      │
│  [GPIO 34]───┼───────┼────┐ │
│              │       │    │ │
│  [GPIO 22]   │       │    │ │  (Optional OLED)
│  [GPIO 21]   │       │    │ │
│              │       │    │ │
└──────────────┼───────┼────┼─┘
               │       │    │
          VCC  │  GND  │  AO│
          ┌────┴───────┴────┴──┐
          │  Sound Sensor      │
          │   (KY-038 or       │
          │    MAX4466)        │
          └────────────────────┘
```

---

## Pin Configuration Summary

### ESP32 Pins Used

- **GPIO 34** - Analog input from sound sensor (ADC1_CH6)
- **GPIO 22** - I2C SCL (for OLED, optional)
- **GPIO 21** - I2C SDA (for OLED, optional)
- **3.3V** - Power output
- **GND** - Ground

---

## Important Notes

### Sound Sensor Selection

1. **KY-038**
   - Simple analog sound sensor
   - Requires calibration
   - Good for basic projects

2. **MAX4466**
   - Better quality microphone
   - Adjustable gain (via potentiometer)
   - More accurate readings
   - **Recommended for this project**

3. **MAX9814**
   - Auto-gain microphone
   - Best quality
   - More expensive

### Power Considerations

- The ESP32 can be powered via USB (5V) or directly via 3.3V pin
- Sound sensor typically runs on 3.3V or 5V (check your module)
- Total current draw: ~200-300mA (including WiFi)

### ADC Pin Selection

- Use **ADC1** pins (GPIO 32-39) for analog input
- Avoid ADC2 pins when using WiFi (they conflict)
- GPIO 34 is recommended as it's ADC1_CH6

### Shielding and Noise

- Keep analog signal wires short to reduce noise
- Avoid running analog wires parallel to power wires
- Consider adding a small capacitor (0.1µF) between VCC and GND of the sensor

---

## Testing the Wiring

1. **Power Check**
   - Measure voltage between VCC and GND
   - Should read ~3.3V

2. **Sensor Output**
   - Open Serial Monitor (115200 baud)
   - Upload test firmware
   - Clap or make noise near sensor
   - Verify analog readings change

3. **WiFi Connectivity**
   - Check serial output for WiFi connection
   - Verify IP address is assigned

---

## Troubleshooting

| Problem                    | Solution                                      |
|----------------------------|-----------------------------------------------|
| No readings                | Check wiring, verify 3.3V power               |
| Constant high readings     | Check sensor gain, may need calibration       |
| WiFi won't connect         | Verify SSID/password in config.h              |
| Unstable readings          | Add capacitor, check for loose connections    |
| OLED not displaying        | Check I2C address (usually 0x3C), verify pins |

---

## Next Steps

1. Double-check all connections
2. Configure WiFi credentials in `esp32-firmware/include/config.h`
3. Upload firmware using Arduino IDE or PlatformIO
4. Monitor Serial output for debugging
5. Calibrate sensor readings if needed

---

**Last Updated:** 2026-02-04
