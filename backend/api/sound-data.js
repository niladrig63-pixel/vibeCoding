import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const { device_id, timestamp, decibel, category } = req.body;

      // Validate required fields
      if (!device_id || decibel === undefined || !category) {
        return res.status(400).json({
          error: 'Missing required fields',
          required: ['device_id', 'decibel', 'category']
        });
      }

      // Validate decibel range
      if (decibel < 0 || decibel > 120) {
        return res.status(400).json({
          error: 'Invalid decibel value. Must be between 0 and 120'
        });
      }

      // Validate category
      const validCategories = ['Quiet', 'Moderate', 'Loud', 'Hazardous'];
      if (!validCategories.includes(category)) {
        return res.status(400).json({
          error: 'Invalid category',
          validCategories
        });
      }

      // Insert data into Supabase
      const { data, error } = await supabase
        .from('sound_data')
        .insert([
          {
            device_id,
            timestamp: timestamp || new Date().toISOString(),
            decibel: parseFloat(decibel),
            category
          }
        ])
        .select();

      if (error) {
        console.error('Database error:', error);
        return res.status(500).json({
          error: 'Failed to insert data',
          details: error.message
        });
      }

      return res.status(201).json({
        success: true,
        message: 'Data stored successfully',
        data: data[0]
      });

    } catch (error) {
      console.error('Server error:', error);
      return res.status(500).json({
        error: 'Internal server error',
        message: error.message
      });
    }
  }

  // Method not allowed
  return res.status(405).json({
    error: 'Method not allowed',
    allowedMethods: ['POST']
  });
}
