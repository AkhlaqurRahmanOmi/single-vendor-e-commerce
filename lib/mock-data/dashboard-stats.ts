import { DashboardStats } from '@/lib/types/admin';

/**
 * Mock dashboard statistics data for development and testing
 * Includes realistic sample data for revenue, orders, AOV, and customers
 * with trend percentages and period information
 */
export const mockDashboardStats: DashboardStats = {
  totalRevenue: {
    value: 125847.50,
    change: 12.5,
    period: 'vs last month'
  },
  totalOrders: {
    value: 1456,
    change: 8.2,
    period: 'vs last month'
  },
  averageOrderValue: {
    value: 86.42,
    change: -2.1,
    period: 'vs last month'
  },
  totalCustomers: {
    value: 2847,
    change: 15.3,
    period: 'vs last month'
  }
};


/**
 * Historical data for trend analysis (last 12 months)
 */
export const mockHistoricalStats = [
  {
    month: '2024-11',
    totalRevenue: 125847.50,
    totalOrders: 1456,
    averageOrderValue: 86.42,
    totalCustomers: 2847,
  },
  {
    month: '2024-10',
    totalRevenue: 111864.00,
    totalOrders: 1344,
    averageOrderValue: 88.32,
    totalCustomers: 2468,
  },
  {
    month: '2024-09',
    totalRevenue: 134250.25,
    totalOrders: 1589,
    averageOrderValue: 84.51,
    totalCustomers: 2956,
  },
  {
    month: '2024-08',
    totalRevenue: 142890.75,
    totalOrders: 1678,
    averageOrderValue: 85.15,
    totalCustomers: 3124,
  },
  {
    month: '2024-07',
    totalRevenue: 156420.50,
    totalOrders: 1789,
    averageOrderValue: 87.45,
    totalCustomers: 3298,
  },
  {
    month: '2024-06',
    totalRevenue: 148750.25,
    totalOrders: 1698,
    averageOrderValue: 87.59,
    totalCustomers: 3156,
  },
  {
    month: '2024-05',
    totalRevenue: 139680.00,
    totalOrders: 1612,
    averageOrderValue: 86.67,
    totalCustomers: 2987,
  },
  {
    month: '2024-04',
    totalRevenue: 128450.75,
    totalOrders: 1523,
    averageOrderValue: 84.35,
    totalCustomers: 2834,
  },
  {
    month: '2024-03',
    totalRevenue: 118920.50,
    totalOrders: 1445,
    averageOrderValue: 82.31,
    totalCustomers: 2698,
  },
  {
    month: '2024-02',
    totalRevenue: 105680.25,
    totalOrders: 1298,
    averageOrderValue: 81.42,
    totalCustomers: 2456,
  },
  {
    month: '2024-01',
    totalRevenue: 98750.00,
    totalOrders: 1234,
    averageOrderValue: 80.02,
    totalCustomers: 2298,
  },
  {
    month: '2023-12',
    totalRevenue: 112890.75,
    totalOrders: 1389,
    averageOrderValue: 81.28,
    totalCustomers: 2567,
  },
];

/**
 * Utility function to get random dashboard stats for testing
 */
export function getRandomDashboardStats(): DashboardStats {
  const variants = Object.values(mockDashboardStatsVariants);
  const randomIndex = Math.floor(Math.random() * variants.length);
  return variants[randomIndex];
}

/**
 * Utility function to simulate loading delay for dashboard stats
 */
export function getMockDashboardStats(delay: number = 0): Promise<DashboardStats> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDashboardStats);
    }, delay);
  });
}

/**
 * Utility function to get dashboard stats with custom period
 */
export function getMockDashboardStatsWithPeriod(period: string): DashboardStats {
  return {
    totalRevenue: {
      ...mockDashboardStats.totalRevenue,
      period,
    },
    totalOrders: {
      ...mockDashboardStats.totalOrders,
      period,
    },
    averageOrderValue: {
      ...mockDashboardStats.averageOrderValue,
      period,
    },
    totalCustomers: {
      ...mockDashboardStats.totalCustomers,
      period,
    },
  };
}

/**
 * Generate realistic dashboard stats with random variations
 */
export function generateRandomDashboardStats(baseStats: DashboardStats = mockDashboardStats): DashboardStats {
  const variation = 0.1; // 10% variation
  
  const addVariation = (value: number) => {
    const randomFactor = 1 + (Math.random() - 0.5) * 2 * variation;
    return Math.round(value * randomFactor * 100) / 100;
  };

  const addChangeVariation = (change: number) => {
    const randomFactor = 1 + (Math.random() - 0.5) * 2 * 0.5; // 50% variation for changes
    return Math.round(change * randomFactor * 10) / 10;
  };

  return {
    totalRevenue: {
      value: addVariation(baseStats.totalRevenue.value),
      change: addChangeVariation(baseStats.totalRevenue.change),
      period: baseStats.totalRevenue.period,
    },
    totalOrders: {
      value: Math.round(addVariation(baseStats.totalOrders.value)),
      change: addChangeVariation(baseStats.totalOrders.change),
      period: baseStats.totalOrders.period,
    },
    averageOrderValue: {
      value: addVariation(baseStats.averageOrderValue.value),
      change: addChangeVariation(baseStats.averageOrderValue.change),
      period: baseStats.averageOrderValue.period,
    },
    totalCustomers: {
      value: Math.round(addVariation(baseStats.totalCustomers.value)),
      change: addChangeVariation(baseStats.totalCustomers.change),
      period: baseStats.totalCustomers.period,
    },
  };
}