// API client for sound monitoring system

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export interface SoundData {
    id: number;
    device_id: string;
    timestamp: string;
    decibel: number;
    category: string;
}

export interface Statistics {
    count: number;
    max: number;
    min: number;
    average: number;
    categoryCounts: {
        [key: string]: number;
    };
    latest: {
        decibel: number;
        category: string;
        timestamp: string;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    stats?: T;
    count?: number;
    error?: string;
    message?: string;
}

// Fetch historical data
export async function fetchHistory(
    limit: number = 100,
    deviceId?: string,
    startDate?: string,
    endDate?: string
): Promise<SoundData[]> {
    const params = new URLSearchParams();
    params.append('limit', limit.toString());
    if (deviceId) params.append('device_id', deviceId);
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);

    const response = await fetch(`${API_BASE_URL}/history?${params}`);
    const result: ApiResponse<SoundData[]> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to fetch history');
    }

    return result.data;
}

// Fetch statistics
export async function fetchStatistics(
    deviceId?: string,
    startDate?: string,
    endDate?: string
): Promise<Statistics> {
    const params = new URLSearchParams();
    if (deviceId) params.append('device_id', deviceId);
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);

    const response = await fetch(`${API_BASE_URL}/stats?${params}`);
    const result: ApiResponse<Statistics> = await response.json();

    if (!result.success || !result.stats) {
        throw new Error(result.error || 'Failed to fetch statistics');
    }

    return result.stats;
}

// Send test data (for testing purposes)
export async function sendSoundData(data: {
    device_id: string;
    decibel: number;
    category: string;
    timestamp?: string;
}): Promise<SoundData> {
    const response = await fetch(`${API_BASE_URL}/sound-data`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    const result: ApiResponse<SoundData> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to send data');
    }

    return result.data;
}

// Helper function to get category color
export function getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
        Quiet: '#10b981',     // Green
        Moderate: '#3b82f6',  // Blue
        Loud: '#f59e0b',      // Orange
        Hazardous: '#ef4444', // Red
    };
    return colors[category] || '#6b7280'; // Default gray
}

// Helper function to export data to CSV
export function exportToCSV(data: SoundData[], filename: string = 'sound-data.csv') {
    const headers = ['ID', 'Device ID', 'Timestamp', 'Decibel', 'Category'];
    const rows = data.map(item => [
        item.id,
        item.device_id,
        item.timestamp,
        item.decibel,
        item.category,
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
