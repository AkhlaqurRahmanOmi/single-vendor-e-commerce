import { ChartDataPoint, OrderStatusData } from '@/lib/types/admin';

/**
 * Generate 30 days of sample sales data for the sales chart
 * Creates realistic revenue and order trends with some variation
 */
export function generateMockSalesData(): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const today = new Date();
  
  // Base values for realistic data generation
  const baseRevenue = 4200;
  const baseOrders = 15;
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Add some realistic variation
    // Weekend dips, mid-week peaks, general upward trend
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isMidWeek = dayOfWeek >= 2 && dayOfWeek <= 4;
    
    let revenueMultiplier = 1;
    let ordersMultiplier = 1;
    
    // Weekend typically lower
    if (isWeekend) {
      revenueMultiplier = 0.7 + Math.random() * 0.3; // 70-100%
      ordersMultiplier = 0.6 + Math.random() * 0.4; // 60-100%
    }
    // Mid-week typically higher
    else if (isMidWeek) {
      revenueMultiplier = 1.1 + Math.random() * 0.4; // 110-150%
      ordersMultiplier = 1.2 + Math.random() * 0.3; // 120-150%
    }
    // Other days normal with variation
    else {
      revenueMultiplier = 0.8 + Math.random() * 0.4; // 80-120%
      ordersMultiplier = 0.9 + Math.random() * 0.3; // 90-120%
    }
    
    // Add slight upward trend over the 30 days
    const trendMultiplier = 1 + (29 - i) * 0.01; // 1% growth per day
    
    // Add some random variation
    const randomVariation = 0.9 + Math.random() * 0.2; // ±10% random
    
    const revenue = Math.round(
      baseRevenue * revenueMultiplier * trendMultiplier * randomVariation
    );
    
    const orders = Math.round(
      baseOrders * ordersMultiplier * trendMultiplier * randomVariation
    );
    
    data.push({
      date: date.toISOString().split('T')[0], // YYYY-MM-DD format
      revenue,
      orders: Math.max(1, orders) // Ensure at least 1 order
    });
  }
  
  return data;
}

/**
 * Static mock sales data for consistent testing
 * 30 days of sample data with realistic patterns
 */
export const mockSalesData: ChartDataPoint[] = [
  { date: '2025-10-01', revenue: 4200, orders: 15 },
  { date: '2025-10-02', revenue: 3800, orders: 12 },
  { date: '2025-10-03', revenue: 5100, orders: 18 },
  { date: '2025-10-04', revenue: 4900, orders: 17 },
  { date: '2025-10-05', revenue: 3200, orders: 10 },
  { date: '2025-10-06', revenue: 2800, orders: 9 },
  { date: '2025-10-07', revenue: 4600, orders: 16 },
  { date: '2025-10-08', revenue: 5200, orders: 19 },
  { date: '2025-10-09', revenue: 4800, orders: 17 },
  { date: '2025-10-10', revenue: 5500, orders: 20 },
  { date: '2025-10-11', revenue: 5800, orders: 21 },
  { date: '2025-10-12', revenue: 3400, orders: 11 },
  { date: '2025-10-13', revenue: 3100, orders: 10 },
  { date: '2025-10-14', revenue: 4700, orders: 16 },
  { date: '2025-10-15', revenue: 5300, orders: 19 },
  { date: '2025-10-16', revenue: 5900, orders: 22 },
  { date: '2025-10-17', revenue: 6100, orders: 23 },
  { date: '2025-10-18', revenue: 5700, orders: 21 },
  { date: '2025-10-19', revenue: 3600, orders: 12 },
  { date: '2025-10-20', revenue: 3300, orders: 11 },
  { date: '2025-10-21', revenue: 4900, orders: 17 },
  { date: '2025-10-22', revenue: 5400, orders: 19 },
  { date: '2025-10-23', revenue: 6200, orders: 24 },
  { date: '2025-10-24', revenue: 6500, orders: 25 },
  { date: '2025-10-25', revenue: 6000, orders: 22 },
  { date: '2025-10-26', revenue: 3800, orders: 13 },
  { date: '2025-10-27', revenue: 3500, orders: 12 },
  { date: '2025-10-28', revenue: 5100, orders: 18 },
  { date: '2025-10-29', revenue: 5600, orders: 20 },
  { date: '2025-10-30', revenue: 6800, orders: 26 }
];

/**
 * Mock order status breakdown data
 * Represents realistic distribution of order statuses
 */
export const mockOrderStatusData: OrderStatusData = {
  pending: 45,
  processing: 32,
  shipped: 78,
  delivered: 295,
  cancelled: 12
};

/**
 * Alternative order status data for different scenarios
 */
export const mockOrderStatusVariants = {
  // High volume scenario
  highVolume: {
    pending: 89,
    processing: 67,
    shipped: 156,
    delivered: 542,
    cancelled: 28
  } as OrderStatusData,
  
  // Low volume scenario
  lowVolume: {
    pending: 12,
    processing: 8,
    shipped: 23,
    delivered: 87,
    cancelled: 4
  } as OrderStatusData,
  
  // Processing bottleneck scenario
  bottleneck: {
    pending: 156,
    processing: 89,
    shipped: 34,
    delivered: 178,
    cancelled: 15
  } as OrderStatusData,
  
  // Smooth operations scenario
  smooth: {
    pending: 23,
    processing: 18,
    shipped: 45,
    delivered: 234,
    cancelled: 6
  } as OrderStatusData
};

/**
 * Utility function to get total orders from status data
 */
export function getTotalOrders(data: OrderStatusData): number {
  return data.pending + data.processing + data.shipped + data.delivered + data.cancelled;
}

/**
 * Utility function to get order status percentages
 */
export function getOrderStatusPercentages(data: OrderStatusData): Record<keyof OrderStatusData, number> {
  const total = getTotalOrders(data);
  
  return {
    pending: Math.round((data.pending / total) * 100),
    processing: Math.round((data.processing / total) * 100),
    shipped: Math.round((data.shipped / total) * 100),
    delivered: Math.round((data.delivered / total) * 100),
    cancelled: Math.round((data.cancelled / total) * 100)
  };
}

/**
 * Generate random order status data
 */
export function generateRandomOrderStatusData(): OrderStatusData {
  // Generate realistic distribution
  const total = 300 + Math.floor(Math.random() * 500); // 300-800 total orders
  
  // Realistic percentages for each status
  const deliveredPct = 0.6 + Math.random() * 0.2; // 60-80%
  const shippedPct = 0.1 + Math.random() * 0.1; // 10-20%
  const processingPct = 0.05 + Math.random() * 0.1; // 5-15%
  const pendingPct = 0.05 + Math.random() * 0.1; // 5-15%
  const cancelledPct = 0.02 + Math.random() * 0.06; // 2-8%
  
  return {
    delivered: Math.round(total * deliveredPct),
    shipped: Math.round(total * shippedPct),
    processing: Math.round(total * processingPct),
    pending: Math.round(total * pendingPct),
    cancelled: Math.round(total * cancelledPct)
  };
}

/**
 * Utility function to simulate loading delay for chart data
 */
export function getMockSalesData(delay: number = 0): Promise<ChartDataPoint[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockSalesData);
    }, delay);
  });
}

/**
 * Utility function to simulate loading delay for order status data
 */
export function getMockOrderStatusData(delay: number = 0): Promise<OrderStatusData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockOrderStatusData);
    }, delay);
  });
}

/**
 * Get sales data for a specific date range
 */
export function getSalesDataForDateRange(startDate: string, endDate: string): ChartDataPoint[] {
  return mockSalesData.filter(item => {
    return item.date >= startDate && item.date <= endDate;
  });
}

/**
 * Calculate sales summary from chart data
 */
export function calculateSalesSummary(data: ChartDataPoint[]) {
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = data.reduce((sum, item) => sum + item.orders, 0);
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const averageDailyRevenue = data.length > 0 ? totalRevenue / data.length : 0;
  const averageDailyOrders = data.length > 0 ? totalOrders / data.length : 0;
  
  return {
    totalRevenue,
    totalOrders,
    averageOrderValue: Math.round(averageOrderValue * 100) / 100,
    averageDailyRevenue: Math.round(averageDailyRevenue * 100) / 100,
    averageDailyOrders: Math.round(averageDailyOrders * 100) / 100,
    period: `${data.length} days`
  };
}