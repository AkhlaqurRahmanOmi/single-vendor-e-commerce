import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

/**
 * Default chart options for consistent styling
 */
export const defaultChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12,
          family: 'Inter, system-ui, sans-serif',
        },
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      cornerRadius: 8,
      padding: 12,
      titleFont: {
        size: 14,
        weight: '600' as const,
      },
      bodyFont: {
        size: 13,
      },
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: {
          size: 12,
        },
        color: '#6b7280',
      },
    },
    y: {
      grid: {
        color: 'rgba(0, 0, 0, 0.05)',
      },
      ticks: {
        font: {
          size: 12,
        },
        color: '#6b7280',
      },
    },
  },
  animation: {
    duration: 300,
    easing: 'easeOutQuart' as const,
  },
};

/**
 * Sales chart specific configuration
 */
export const salesChartOptions = {
  ...defaultChartOptions,
  plugins: {
    ...defaultChartOptions.plugins,
    title: {
      display: true,
      text: 'Sales Overview',
      font: {
        size: 16,
        weight: '600' as const,
      },
      color: '#111827',
      padding: {
        bottom: 20,
      },
    },
  },
  scales: {
    ...defaultChartOptions.scales,
    y: {
      ...defaultChartOptions.scales.y,
      beginAtZero: true,
      ticks: {
        ...defaultChartOptions.scales.y.ticks,
        callback: function(value: any) {
          return '$' + new Intl.NumberFormat('en-US').format(value);
        },
      },
    },
  },
};

/**
 * Orders chart (doughnut) specific configuration
 */
export const ordersChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12,
          family: 'Inter, system-ui, sans-serif',
        },
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      cornerRadius: 8,
      padding: 12,
      callbacks: {
        label: function(context: any) {
          const label = context.label || '';
          const value = context.parsed || 0;
          const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
          const percentage = ((value / total) * 100).toFixed(1);
          return `${label}: ${value} (${percentage}%)`;
        },
      },
    },
    title: {
      display: true,
      text: 'Order Status Breakdown',
      font: {
        size: 16,
        weight: '600' as const,
      },
      color: '#111827',
      padding: {
        bottom: 20,
      },
    },
  },
  cutout: '60%',
  animation: {
    duration: 300,
    easing: 'easeOutQuart' as const,
  },
};

/**
 * Chart color palette
 */
export const chartColors = {
  primary: '#3b82f6',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#06b6d4',
  purple: '#8b5cf6',
  pink: '#ec4899',
  indigo: '#6366f1',
  gray: '#6b7280',
};

/**
 * Order status colors
 */
export const orderStatusColors = {
  pending: chartColors.warning,
  processing: chartColors.info,
  shipped: chartColors.primary,
  delivered: chartColors.success,
  cancelled: chartColors.error,
};

/**
 * Generate gradient for charts
 */
export function createGradient(
  ctx: CanvasRenderingContext2D,
  color: string,
  opacity: number = 0.1
): CanvasGradient {
  const gradient = ctx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, color + Math.round(opacity * 255).toString(16).padStart(2, '0'));
  gradient.addColorStop(1, color + '00');
  return gradient;
}