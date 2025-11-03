'use client';

import { useMemo } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  TooltipItem
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { OrderStatusData, OrdersChartProps } from '@/lib/types/admin';
import { ChartContainer, DoughnutChartSkeleton } from '@/components/admin/ui/chart-container';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

/**
 * Orders chart component showing order status breakdown
 * Displays a doughnut chart with order status distribution and center text
 */
export function OrdersChart({ data, isLoading = false }: OrdersChartProps) {
  const chartData = useMemo(() => {
    if (!data) {
      return {
        labels: [],
        datasets: []
      };
    }

    const labels = ['Delivered', 'Shipped', 'Processing', 'Pending', 'Cancelled'];
    const values = [data.delivered, data.shipped, data.processing, data.pending, data.cancelled];
    
    // Custom colors for each order status
    const colors = [
      '#22c55e', // green-500 for delivered
      '#3b82f6', // blue-500 for shipped
      '#f59e0b', // amber-500 for processing
      '#6b7280', // gray-500 for pending
      '#ef4444', // red-500 for cancelled
    ];

    const hoverColors = [
      '#16a34a', // green-600 for delivered
      '#2563eb', // blue-600 for shipped
      '#d97706', // amber-600 for processing
      '#4b5563', // gray-600 for pending
      '#dc2626', // red-600 for cancelled
    ];

    return {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          hoverBackgroundColor: hoverColors,
          borderWidth: 0,
          hoverBorderWidth: 2,
          hoverBorderColor: '#ffffff',
          cutout: '65%', // Creates the doughnut hole
        }
      ]
    };
  }, [data]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // We'll create a custom legend
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.95)', // gray-900 with opacity
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: 'rgba(59, 130, 246, 0.5)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        titleFont: {
          size: 14,
          weight: 'bold' as const,
        },
        bodyFont: {
          size: 13,
        },
        padding: 12,
        callbacks: {
          label: (context: TooltipItem<'doughnut'>) => {
            const label = context.label || '';
            const value = context.parsed;
            const total = getTotalOrders(data);
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 750,
      easing: 'easeInOutQuart' as const,
    },
    onHover: (event: any, elements: any[]) => {
      if (event.native && event.native.target) {
        event.native.target.style.cursor = elements.length > 0 ? 'pointer' : 'default';
      }
    }
  }), [data]);

  // Calculate total orders and percentages
  const totalOrders = useMemo(() => getTotalOrders(data), [data]);
  
  const statusData = useMemo(() => {
    if (!data) return [];
    
    const statuses = [
      { label: 'Delivered', value: data.delivered, color: '#22c55e', icon: '✓' },
      { label: 'Shipped', value: data.shipped, color: '#3b82f6', icon: '🚚' },
      { label: 'Processing', value: data.processing, color: '#f59e0b', icon: '⚡' },
      { label: 'Pending', value: data.pending, color: '#6b7280', icon: '⏳' },
      { label: 'Cancelled', value: data.cancelled, color: '#ef4444', icon: '✕' },
    ];

    return statuses.map(status => ({
      ...status,
      percentage: totalOrders > 0 ? ((status.value / totalOrders) * 100).toFixed(1) : '0.0'
    }));
  }, [data, totalOrders]);

  if (isLoading) {
    return (
      <ChartContainer
        title="Order Status"
        description="Breakdown of orders by current status"
        isLoading={true}
        height={380}
      >
        <DoughnutChartSkeleton height={380} />
      </ChartContainer>
    );
  }

  if (!data || totalOrders === 0) {
    return (
      <ChartContainer
        title="Order Status"
        description="Breakdown of orders by current status"
        error="No order data available"
        height={380}
      >
        <div />
      </ChartContainer>
    );
  }

  return (
    <ChartContainer
      title="Order Status"
      description="Breakdown of orders by current status"
      height={380}
      className="hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex flex-col space-y-6">
        {/* Chart and Legend Container */}
        <div className="flex flex-col xl:flex-row items-center xl:items-start space-y-6 xl:space-y-0 xl:space-x-8">
          {/* Chart */}
          <div className="relative flex-shrink-0 mx-auto xl:mx-0" style={{ width: '200px', height: '200px' }}>
            <Doughnut data={chartData} options={options} />
            
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-xl font-bold text-gray-900">
                {totalOrders.toLocaleString()}
              </div>
              <div className="text-xs text-gray-600">
                Total Orders
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 w-full xl:max-w-sm space-y-2">
            {statusData.map((status) => (
              <div
                key={status.label}
                className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: status.color }}
                  />
                  <div className="flex items-center space-x-1.5 min-w-0">
                    <span className="text-sm">{status.icon}</span>
                    <span className="font-medium text-gray-900 text-sm truncate">{status.label}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <div className="font-semibold text-gray-900 text-sm">
                    {status.value.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-600">
                    {status.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

        {/* Summary stats */}
        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <div className="text-center">
              <div className="font-semibold text-gray-900 text-sm">
                {((data.delivered / totalOrders) * 100).toFixed(1)}%
              </div>
              <div className="text-gray-600 text-xs">Completion Rate</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-900 text-sm">
                {data.processing + data.shipped}
              </div>
              <div className="text-gray-600 text-xs">In Progress</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-900 text-sm">
                {data.pending}
              </div>
              <div className="text-gray-600 text-xs">Awaiting</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-900 text-sm">
                {((data.cancelled / totalOrders) * 100).toFixed(1)}%
              </div>
              <div className="text-gray-600 text-xs">Cancellation Rate</div>
            </div>
          </div>
        </div>
    </ChartContainer>
  );
}

/**
 * Utility function to get total orders from status data
 */
function getTotalOrders(data: OrderStatusData | undefined): number {
  if (!data) return 0;
  return data.pending + data.processing + data.shipped + data.delivered + data.cancelled;
}

export default OrdersChart;