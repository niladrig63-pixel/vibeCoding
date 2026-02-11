'use client';

import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { getCategoryColor } from '@/lib/api';

ChartJS.register(ArcElement, Tooltip, Legend);

interface CategoryDistributionProps {
    categoryCounts: {
        [key: string]: number;
    };
}

export default function CategoryDistribution({ categoryCounts }: CategoryDistributionProps) {
    const categories = ['Quiet', 'Moderate', 'Loud', 'Hazardous'];
    const counts = categories.map(cat => categoryCounts[cat] || 0);
    const colors = categories.map(cat => getCategoryColor(cat));

    const chartData = {
        labels: categories,
        datasets: [
            {
                label: 'Sound Category Distribution',
                data: counts,
                backgroundColor: colors.map(color => color + '99'), // Add transparency
                borderColor: colors,
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
            },
            title: {
                display: true,
                text: 'Category Distribution',
                font: {
                    size: 16,
                    weight: 'bold' as const,
                },
            },
            tooltip: {
                callbacks: {
                    label: function (context: any) {
                        const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                        const percentage = ((context.parsed / total) * 100).toFixed(1);
                        return `${context.label}: ${context.parsed} (${percentage}%)`;
                    },
                },
            },
        },
    };

    const total = counts.reduce((a, b) => a + b, 0);

    if (total === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6 h-96 flex items-center justify-center">
                <p className="text-gray-500">No category data available</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div style={{ height: '300px' }}>
                <Doughnut data={chartData} options={options} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
                {categories.map((category, index) => (
                    <div key={category} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: colors[index] }}
                            ></div>
                            <span className="text-sm font-medium">{category}</span>
                        </div>
                        <span className="text-sm text-gray-600 font-semibold">
                            {counts[index]} ({((counts[index] / total) * 100).toFixed(0)}%)
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
