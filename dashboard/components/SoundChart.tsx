'use client';

import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { SoundData, getCategoryColor } from '@/lib/api';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

interface SoundChartProps {
    data: SoundData[];
    timeRange?: '1h' | '6h' | '24h' | '7d';
}

export default function SoundChart({ data, timeRange = '1h' }: SoundChartProps) {
    // Prepare chart data
    const labels = data.map(item => {
        const date = new Date(item.timestamp);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }).reverse();

    const decibelValues = data.map(item => item.decibel).reverse();
    const categories = data.map(item => item.category).reverse();

    // Create background colors based on categories
    const backgroundColors = categories.map(category => {
        const color = getCategoryColor(category);
        // Convert hex to rgba with opacity
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, 0.1)`;
    });

    const borderColors = categories.map(category => getCategoryColor(category));

    const chartData = {
        labels,
        datasets: [
            {
                label: 'Sound Level (dB)',
                data: decibelValues,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: borderColors,
                pointBorderColor: borderColors,
                pointRadius: 3,
                pointHoverRadius: 6,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top' as const,
            },
            title: {
                display: true,
                text: 'Real-Time Sound Level Monitoring',
                font: {
                    size: 16,
                    weight: 'bold' as const,
                },
            },
            tooltip: {
                callbacks: {
                    label: function (context: any) {
                        const index = context.dataIndex;
                        const category = categories[index];
                        return [
                            `${context.parsed.y.toFixed(2)} dB`,
                            `Category: ${category}`
                        ];
                    },
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 120,
                title: {
                    display: true,
                    text: 'Decibels (dB)',
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                },
                ticks: {
                    callback: function (value: any) {
                        return value + ' dB';
                    },
                },
            },
            x: {
                title: {
                    display: true,
                    text: 'Time',
                },
                grid: {
                    display: false,
                },
            },
        },
    };

    if (data.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6 h-96 flex items-center justify-center">
                <p className="text-gray-500">No data available</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div style={{ height: '400px' }}>
                <Line data={chartData} options={options} />
            </div>
            <div className="mt-4 flex justify-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500"></div>
                    <span className="text-sm text-gray-600">Quiet (0-30 dB)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-gray-600">Moderate (31-60 dB)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                    <span className="text-sm text-gray-600">Loud (61-85 dB)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                    <span className="text-sm text-gray-600">Hazardous (86+ dB)</span>
                </div>
            </div>
        </div>
    );
}
