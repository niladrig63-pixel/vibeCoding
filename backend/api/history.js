import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight request
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        try {
            const { device_id, limit = 100, start_date, end_date } = req.query;

            // Build query
            let query = supabase
                .from('sound_data')
                .select('*')
                .order('timestamp', { ascending: false });

            // Filter by device_id if provided
            if (device_id) {
                query = query.eq('device_id', device_id);
            }

            // Filter by date range if provided
            if (start_date) {
                query = query.gte('timestamp', start_date);
            }
            if (end_date) {
                query = query.lte('timestamp', end_date);
            }

            // Apply limit
            query = query.limit(parseInt(limit));

            const { data, error } = await query;

            if (error) {
                console.error('Database error:', error);
                return res.status(500).json({
                    error: 'Failed to retrieve data',
                    details: error.message
                });
            }

            return res.status(200).json({
                success: true,
                count: data.length,
                data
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
        allowedMethods: ['GET']
    });
}
