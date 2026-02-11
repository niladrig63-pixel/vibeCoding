# Database Setup Guide - Supabase

This guide walks you through setting up the Supabase database for the IoT Sound Monitoring System.

---

## 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - **Name**: sound-monitor (or your choice)
   - **Database Password**: Choose a strong password
   - **Region**: Select closest to your location
5. Click "Create new project"
6. Wait for the project to be provisioned (~2 minutes)

---

## 2. Create Database Table

### Option A: Using SQL Editor (Recommended)

1. In your Supabase dashboard, click on **SQL Editor** in the left sidebar
2. Click "New Query"
3. Copy and paste the following SQL:

```sql
-- Create sound_data table
CREATE TABLE sound_data (
  id BIGSERIAL PRIMARY KEY,
  device_id TEXT NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  decibel DECIMAL(5,2) NOT NULL CHECK (decibel >= 0 AND decibel <= 120),
  category TEXT NOT NULL CHECK (category IN ('Quiet', 'Moderate', 'Loud', 'Hazardous')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create index on timestamp for faster queries
CREATE INDEX idx_sound_data_timestamp ON sound_data(timestamp DESC);

-- Create index on device_id for filtering
CREATE INDEX idx_sound_data_device_id ON sound_data(device_id);

-- Create index on category
CREATE INDEX idx_sound_data_category ON sound_data(category);

-- Enable Row Level Security (RLS)
ALTER TABLE sound_data ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for development)
-- In production, you should restrict this
CREATE POLICY "Allow all operations" ON sound_data
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. Click "Run" or press `Ctrl+Enter`
5. Verify the table was created successfully

### Option B: Using Table Editor

1. Click on **Table Editor** in the left sidebar
2. Click "Create a new table"
3. Enter table name: `sound_data`
4. Add columns:
   - `id` (int8, primary key, auto-increment)
   - `device_id` (text, not null)
   - `timestamp` (timestamptz, not null, default: now())
   - `decibel` (numeric, not null)
   - `category` (text, not null)
   - `created_at` (timestamptz, not null, default: now())
5. Click "Save"

---

## 3. Get API Credentials

1. Click on **Settings** (gear icon) in the left sidebar
2. Click on **API** under Project Settings
3. You'll need these two values:
   - **Project URL**: `https://your-project.supabase.co`
   - **anon public** key: Long string starting with `eyJ...`

4. Copy these values - you'll need them for configuration

---

## 4. Configure Backend

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Copy the example environment file:
   ```bash
   copy .env.example .env
   ```

3. Edit `.env` and add your Supabase credentials:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key-here
   ```

---

## 5. Configure ESP32

1. Open `esp32-firmware/include/config.h`
2. Update the API endpoint to point to your deployed backend:
   ```cpp
   #define API_ENDPOINT "https://your-backend.vercel.app/api/sound-data"
   ```

---

## 6. Test Database Connection

You can test the database by inserting sample data:

### Using SQL Editor:

```sql
INSERT INTO sound_data (device_id, timestamp, decibel, category)
VALUES 
  ('ESP32_01', NOW(), 45.5, 'Moderate'),
  ('ESP32_01', NOW() - INTERVAL '1 minute', 52.3, 'Moderate'),
  ('ESP32_01', NOW() - INTERVAL '2 minutes', 68.7, 'Loud'),
  ('ESP32_01', NOW() - INTERVAL '3 minutes', 35.2, 'Moderate'),
  ('ESP32_01', NOW() - INTERVAL '4 minutes', 25.1, 'Quiet');
```

### Verify Data:

```sql
SELECT * FROM sound_data ORDER BY timestamp DESC LIMIT 10;
```

---

## 7. Database Policies (Production)

For production, you should implement proper Row Level Security:

```sql
-- Remove the permissive policy
DROP POLICY "Allow all operations" ON sound_data;

-- Allow anyone to insert data (for ESP32 devices)
CREATE POLICY "Allow insert for all" ON sound_data
  FOR INSERT
  WITH CHECK (true);

-- Allow anyone to read data (for dashboard)
CREATE POLICY "Allow read for all" ON sound_data
  FOR SELECT
  USING (true);

-- Optionally: restrict updates and deletes
CREATE POLICY "Restrict updates" ON sound_data
  FOR UPDATE
  USING (false);

CREATE POLICY "Restrict deletes" ON sound_data
  FOR DELETE
  USING (false);
```

---

## 8. Optional: Data Retention Policy

To prevent database from growing too large, you can set up automatic data cleanup:

```sql
-- Create function to delete old data
CREATE OR REPLACE FUNCTION cleanup_old_sound_data()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  DELETE FROM sound_data
  WHERE timestamp < NOW() - INTERVAL '30 days';
END;
$$;

-- You can manually run this or set up a cron job
```

---

## 9. Monitoring

### View Table Statistics:

```sql
-- Count total records
SELECT COUNT(*) FROM sound_data;

-- Count by device
SELECT device_id, COUNT(*) as count
FROM sound_data
GROUP BY device_id
ORDER BY count DESC;

-- Count by category
SELECT category, COUNT(*) as count
FROM sound_data
GROUP BY category
ORDER BY count DESC;

-- Get date range
SELECT 
  MIN(timestamp) as earliest,
  MAX(timestamp) as latest
FROM sound_data;
```

---

## 10. Troubleshooting

### Issue: Cannot insert data

- Check that RLS policies allow inserts
- Verify your API key has correct permissions
- Check that data types match the schema

### Issue: Slow queries

- Ensure indexes are created (see step 2)
- For large datasets, consider partitioning by date
- Use `EXPLAIN ANALYZE` to check query performance

### Issue: Connection errors

- Verify SUPABASE_URL and SUPABASE_ANON_KEY are correct
- Check that your IP is not blocked (Supabase allows all by default)
- Ensure your internet connection is stable

---

## Next Steps

1. ✅ Database created and configured
2. ✅ Backend configured with credentials
3. ⬜ Deploy backend to Vercel
4. ⬜ Update ESP32 firmware with deployed API endpoint
5. ⬜ Upload firmware to ESP32
6. ⬜ Start monitoring!

---

**Last Updated:** 2026-02-04
