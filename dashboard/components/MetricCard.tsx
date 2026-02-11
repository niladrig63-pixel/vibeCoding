'use client';

import { getCategoryColor } from '@/lib/api';

interface MetricCardProps {
    title: string;
    value: string | number;
    unit?: string;
    category?: string;
    icon?: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
}

export default function MetricCard({
    title,
    value,
    unit,
    category,
    icon,
    trend,
    trendValue,
}: MetricCardProps) {
    const categoryColor = category ? getCategoryColor(category) : '#6b7280';

    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <h2
                            className="text-4xl font-bold"
                            style={{ color: category ? categoryColor : '#111827' }}
                        >
                            {value}
                        </h2>
                        {unit && <span className="text-lg text-gray-500">{unit}</span>}
                    </div>
                    {category && (
                        <div className="mt-3">
                            <span
                                className="inline-block px-3 py-1 rounded-full text-sm font-semibold text-white"
                                style={{ backgroundColor: categoryColor }}
                            >
                                {category}
                            </span>
                        </div>
                    )}
                    {trend && trendValue && (
                        <div className="mt-2 flex items-center gap-1">
                            {trend === 'up' && (
                                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                </svg>
                            )}
                            {trend === 'down' && (
                                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                </svg>
                            )}
                            <span className={`text-sm font-medium ${trend === 'up' ? 'text-red-500' : trend === 'down' ? 'text-green-500' : 'text-gray-500'}`}>
                                {trendValue}
                            </span>
                        </div>
                    )}
                </div>
                {icon && (
                    <div className="text-gray-400">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}
