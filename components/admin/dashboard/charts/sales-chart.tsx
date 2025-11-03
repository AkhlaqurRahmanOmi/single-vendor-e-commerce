'use client';

import { useMemo } from 'react';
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
    TooltipItem
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { SalesChartProps } from '@/lib/types/admin';
import { ChartContainer, LineChartSkeleton } from '@/components/admin/ui/chart-container';

// Register Chart.js components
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

/**
 * Sales chart component showing revenue trends over time
 * Displays a line chart with revenue data and interactive tooltips
 */
export function SalesChart({ data, isLoading = false, height = 400 }: SalesChartProps) {
    const chartData = useMemo(() => {
        if (!data || data.length === 0) {
            return {
                labels: [],
                datasets: []
            };
        }

        // Format dates for display
        const labels = data.map(item => {
            const date = new Date(item.date);
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        });

        return {
            labels,
            datasets: [
                {
                    label: 'Revenue',
                    data: data.map(item => item.revenue),
                    borderColor: 'rgb(59, 130, 246)', // blue-500
                    backgroundColor: 'rgba(59, 130, 246, 0.1)', // blue-500 with opacity
                    borderWidth: 3,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: 'rgb(59, 130, 246)',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointHoverBackgroundColor: 'rgb(37, 99, 235)', // blue-600
                    pointHoverBorderColor: '#ffffff',
                    pointHoverBorderWidth: 2,
                    fill: true,
                    tension: 0.4, // Smooth curves
                    // Gradient fill
                    segment: {
                        borderColor: (ctx: any) => {
                            const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, ctx.chart.height);
                            gradient.addColorStop(0, 'rgba(59, 130, 246, 1)');
                            gradient.addColorStop(1, 'rgba(59, 130, 246, 0.3)');
                            return gradient;
                        }
                    }
                }
            ]
        };
    }, [data]);

    const options = useMemo(() => ({
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index' as const,
            intersect: false,
        },
        plugins: {
            legend: {
                display: false, // Hide legend for cleaner look
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.95)', // gray-900 with opacity
                titleColor: '#ffffff',
                bodyColor: '#ffffff',
                borderColor: 'rgba(59, 130, 246, 0.5)',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: false,
                titleFont: {
                    size: 14,
                    weight: 'bold' as const,
                },
                bodyFont: {
                    size: 13,
                },
                padding: 12,
                callbacks: {
                    title: (context: TooltipItem<'line'>[]) => {
                        if (context.length > 0) {
                            const dataIndex = context[0].dataIndex;
                            const date = new Date(data[dataIndex].date);
                            return date.toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            });
                        }
                        return '';
                    },
                    label: (context: TooltipItem<'line'>) => {
                        const dataIndex = context.dataIndex;
                        const revenue = data[dataIndex].revenue;
                        const orders = data[dataIndex].orders;
                        const avgOrderValue = orders > 0 ? revenue / orders : 0;

                        return [
                            `Revenue: $${revenue.toLocaleString()}`,
                            `Orders: ${orders}`,
                            `Avg Order Value: $${avgOrderValue.toFixed(2)}`
                        ];
                    }
                }
            }
        },
        scales: {
            x: {
                display: true,
                grid: {
                    display: false,
                },
                border: {
                    display: false,
                },
                ticks: {
                    color: '#6b7280', // gray-500
                    font: {
                        size: 12,
                    },
                    maxTicksLimit: 8, // Limit number of x-axis labels
                }
            },
            y: {
                display: true,
                position: 'left' as const,
                grid: {
                    color: 'rgba(229, 231, 235, 0.5)', // gray-200 with opacity
                    drawBorder: false,
                },
                border: {
                    display: false,
                },
                ticks: {
                    color: '#6b7280', // gray-500
                    font: {
                        size: 12,
                    },
                    callback: function (value: any) {
                        return '$' + value.toLocaleString();
                    },
                    padding: 8,
                }
            }
        },
        elements: {
            point: {
                hoverRadius: 8,
            }
        },
        animation: {
            duration: 750,
            easing: 'easeInOutQuart' as const,
        },
        transitions: {
            active: {
                animation: {
                    duration: 200
                }
            }
        }
    }), [data]);

    // Calculate summary statistics
    const summary = useMemo(() => {
        if (!data || data.length === 0) {
            return {
                totalRevenue: 0,
                totalOrders: 0,
                averageOrderValue: 0,
                trend: 0
            };
        }

        const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
        const totalOrders = data.reduce((sum, item) => sum + item.orders, 0);
        const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

        // Calculate trend (compare first week vs last week)
        const firstWeekData = data.slice(0, 7);
        const lastWeekData = data.slice(-7);

        const firstWeekRevenue = firstWeekData.reduce((sum, item) => sum + item.revenue, 0);
        const lastWeekRevenue = lastWeekData.reduce((sum, item) => sum + item.revenue, 0);

        const trend = firstWeekRevenue > 0
            ? ((lastWeekRevenue - firstWeekRevenue) / firstWeekRevenue) * 100
            : 0;

        return {
            totalRevenue,
            totalOrders,
            averageOrderValue,
            trend
        };
    }, [data]);

    if (isLoading) {
        return (
            <ChartContainer
                title="Sales Overview"
                description="Revenue trends over the last 30 days"
                isLoading={true}
                height={height}
            >
                <LineChartSkeleton height={height} />
            </ChartContainer>
        );
    }

    if (!data || data.length === 0) {
        return (
            <ChartContainer
                title="Sales Overview"
                description="Revenue trends over the last 30 days"
                error="No sales data available"
                height={height}
            >
                <div />
            </ChartContainer>
        );
    }

    return (
        <ChartContainer
            title="Sales Overview"
            description="Revenue trends over the last 30 days"
            height={height}
            className="hover:shadow-md transition-shadow duration-200"
        >
            <div className="space-y-4">
                {/* Summary stats */}
                <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-600">Total Revenue:</span>
                        <span className="font-semibold text-gray-900">
                            ${summary.totalRevenue.toLocaleString()}
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Orders:</span>
                        <span className="font-semibold text-gray-900">
                            {summary.totalOrders.toLocaleString()}
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Avg Order Value:</span>
                        <span className="font-semibold text-gray-900">
                            ${summary.averageOrderValue.toFixed(2)}
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Trend:</span>
                        <span className={`font-semibold ${summary.trend >= 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                            {summary.trend >= 0 ? '+' : ''}{summary.trend.toFixed(1)}%
                        </span>
                    </div>
                </div>

                {/* Chart */}
                <div style={{ height: height - 80 }}>
                    <Line data={chartData} options={options} />
                </div>
            </div>
        </ChartContainer>
    );
}

export default SalesChart;