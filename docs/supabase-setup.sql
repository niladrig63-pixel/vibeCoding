-- Supabase Database Setup Script
-- Run this in Supabase SQL Editor

-- Create sound_data table
CREATE TABLE sound_data (
  id BIGSERIAL PRIMARY KEY,
  device_id TEXT NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  decibel DECIMAL(5,2) NOT NULL CHECK (decibel >= 0 AND decibel <= 120),
  category TEXT NOT NULL CHECK (category IN ('Quiet', 'Moderate', 'Loud', 'Hazardous')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_sound_data_timestamp ON sound_data(timestamp DESC);
CREATE INDEX idx_sound_data_device_id ON sound_data(device_id);
CREATE INDEX idx_sound_data_category ON sound_data(category);

-- Enable Row Level Security
ALTER TABLE sound_data ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for development/demo)
CREATE POLICY "Allow all operations" ON sound_data
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Insert sample data for testing
INSERT INTO sound_data (device_id, timestamp, decibel, category)
VALUES 
  ('ESP32_01', NOW(), 45.5, 'Moderate'),
  ('ESP32_01', NOW() - INTERVAL '1 minute', 52.3, 'Moderate'),
  ('ESP32_01', NOW() - INTERVAL '2 minutes', 68.7, 'Loud'),
  ('ESP32_01', NOW() - INTERVAL '3 minutes', 35.2, 'Moderate'),
  ('ESP32_01', NOW() - INTERVAL '4 minutes', 25.1, 'Quiet');
