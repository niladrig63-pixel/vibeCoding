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
            const { device_id, start_date, end_date } = req.query;

            // Build query
            let query = supabase
                .from('sound_data')
                .select('decibel, category, timestamp');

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

            const { data, error } = await query;

            if (error) {
                console.error('Database error:', error);
                return res.status(500).json({
                    error: 'Failed to retrieve data',
                    details: error.message
                });
            }

            // Calculate statistics
            if (data.length === 0) {
                return res.status(200).json({
                    success: true,
                    message: 'No data available for the specified criteria',
                    stats: {
                        count: 0,
                        max: null,
                        min: null,
                        average: null,
                        categoryCounts: {}
                    }
                });
            }

            const decibels = data.map(d => d.decibel);
            const max = Math.max(...decibels);
            const min = Math.min(...decibels);
            const average = decibels.reduce((a, b) => a + b, 0) / decibels.length;

            // Count by category
            const categoryCounts = data.reduce((acc, item) => {
                acc[item.category] = (acc[item.category] || 0) + 1;
                return acc;
            }, {});

            // Get latest reading
            const latest = data.sort((a, b) =>
                new Date(b.timestamp) - new Date(a.timestamp)
            )[0];

            return res.status(200).json({
                success: true,
                stats: {
                    count: data.length,
                    max: parseFloat(max.toFixed(2)),
                    min: parseFloat(min.toFixed(2)),
                    average: parseFloat(average.toFixed(2)),
                    categoryCounts,
                    latest: {
                        decibel: latest.decibel,
                        category: latest.category,
                        timestamp: latest.timestamp
                    }
                }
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
