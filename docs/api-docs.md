# API Documentation

## Base URL

**Development:** `http://localhost:3000/api`
**Production:** `https://your-deployment.vercel.app/api`

---

## Authentication

Currently, the API does not require authentication. For production, consider implementing API key authentication.

---

## Endpoints

### 1. POST /sound-data

Submit new sound level reading from ESP32 device.

**Request:**
```http
POST /api/sound-data
Content-Type: application/json

{
  "device_id": "ESP32_01",
  "timestamp": "2026-02-04T10:20:00Z",  // Optional, defaults to server time
  "decibel": 72.5,
  "category": "Loud"
}
```

**Request Fields:**
- `device_id` (string, required): Unique identifier for the device
- `timestamp` (string, optional): ISO 8601 timestamp
- `decibel` (number, required): Sound level in decibels (0-120)
- `category` (string, required): One of: "Quiet", "Moderate", "Loud", "Hazardous"

**Response (Success):**
```json
{
  "success": true,
  "message": "Data stored successfully",
  "data": {
    "id": 123,
    "device_id": "ESP32_01",
    "timestamp": "2026-02-04T10:20:00Z",
    "decibel": 72.5,
    "category": "Loud"
  }
}
```

**Response (Error):**
```json
{
  "error": "Missing required fields",
  "required": ["device_id", "decibel", "category"]
}
```

**Status Codes:**
- `201`: Created successfully
- `400`: Bad request (validation error)
- `500`: Server error

---

### 2. GET /history

Retrieve historical sound level data.

**Request:**
```http
GET /api/history?limit=100&device_id=ESP32_01&start_date=2026-02-01&end_date=2026-02-04
```

**Query Parameters:**
- `limit` (number, optional, default: 100): Maximum number of records to return
- `device_id` (string, optional): Filter by specific device
- `start_date` (string, optional): ISO 8601 date, filter records after this date
- `end_date` (string, optional): ISO 8601 date, filter records before this date

**Response:**
```json
{
  "success": true,
  "count": 50,
  "data": [
    {
      "id": 123,
      "device_id": "ESP32_01",
      "timestamp": "2026-02-04T10:20:00Z",
      "decibel": 72.5,
      "category": "Loud"
    },
    ...
  ]
}
```

**Status Codes:**
- `200`: Success
- `500`: Server error

---

### 3. GET /stats

Get statistical summary of sound level data.

**Request:**
```http
GET /api/stats?device_id=ESP32_01&start_date=2026-02-01&end_date=2026-02-04
```

**Query Parameters:**
- `device_id` (string, optional): Filter by specific device
- `start_date` (string, optional): ISO 8601 date
- `end_date` (string, optional): ISO 8601 date

**Response:**
```json
{
  "success": true,
  "stats": {
    "count": 1000,
    "max": 85.3,
    "min": 22.1,
    "average": 52.7,
    "categoryCounts": {
      "Quiet": 150,
      "Moderate": 600,
      "Loud": 230,
      "Hazardous": 20
    },
    "latest": {
      "decibel": 72.5,
      "category": "Loud",
      "timestamp": "2026-02-04T10:20:00Z"
    }
  }
}
```

**Response (No Data):**
```json
{
  "success": true,
  "message": "No data available for the specified criteria",
  "stats": {
    "count": 0,
    "max": null,
    "min": null,
    "average": null,
    "categoryCounts": {}
  }
}
```

**Status Codes:**
- `200`: Success
- `500`: Server error

---

## Sound Level Categories

| Category  | dB Range | Description                       |
|-----------|----------|-----------------------------------|
| Quiet     | 0-30     | Very quiet environment            |
| Moderate  | 31-60    | Normal conversation level         |
| Loud      | 61-85    | Potentially disruptive            |
| Hazardous | 86+      | Hearing damage risk with exposure |

---

## Error Handling

All endpoints return errors in this format:

```json
{
  "error": "Error description",
  "details": "Additional details if available"
}
```

Common error scenarios:
- Missing required fields
- Invalid data types
- Out-of-range values
- Database connection errors

---

## Rate Limiting

Currently no rate limiting is implemented. For production:
- Recommended: 60 requests per minute per device
- Use API keys for better control
- Implement exponential backoff on ESP32 side

---

## CORS

CORS is enabled for all origins (`*`) for development. For production, restrict to specific domains.

---

## Example Usage

### ESP32 (Arduino)
```cpp
HTTPClient http;
http.begin(API_ENDPOINT);
http.addHeader("Content-Type", "application/json");

String payload = "{\"device_id\":\"" + DEVICE_ID + 
                 "\",\"decibel\":" + String(decibels) + 
                 ",\"category\":\"" + category + "\"}";

int responseCode = http.POST(payload);
```

### JavaScript/TypeScript
```typescript
const response = await fetch('/api/sound-data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    device_id: 'ESP32_01',
    decibel: 72.5,
    category: 'Loud'
  })
});

const result = await response.json();
```

### cURL
```bash
curl -X POST https://your-api.vercel.app/api/sound-data \
  -H "Content-Type: application/json" \
  -d '{
    "device_id": "ESP32_01",
    "decibel": 72.5,
    "category": "Loud"
  }'
```

---

**Last Updated:** 2026-02-04
