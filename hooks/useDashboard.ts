/**
 * SWR hooks for dashboard real-time data
 */
import useSWR from 'swr';
import { swrFetcher } from '@/lib/swr-fetcher';

// Dashboard stats - auto-refresh every 30 seconds
export function useDashboardStats() {
  return useSWR('/admin/reports/dashboard', swrFetcher, {
    refreshInterval: 30000, // 30 seconds
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
  });
}

// Sales overview
export function useSalesOverview(startDate?: string, endDate?: string) {
  const params = startDate && endDate ? `?startDate=${startDate}&endDate=${endDate}` : '';
  return useSWR(
    `/admin/orders/reports/sales-overview${params}`,
    swrFetcher,
    {
      refreshInterval: 60000, // 1 minute
    }
  );
}

// Best selling products
export function useBestSellingProducts(limit = 10) {
  return useSWR(
    `/admin/orders/reports/best-selling-products?limit=${limit}`,
    swrFetcher,
    {
      refreshInterval: 120000, // 2 minutes
    }
  );
}

// Low stock items
export function useLowStockItems(threshold = 10) {
  return useSWR(
    `/inventory/low-stock?threshold=${threshold}`,
    swrFetcher,
    {
      refreshInterval: 60000, // 1 minute
    }
  );
}
