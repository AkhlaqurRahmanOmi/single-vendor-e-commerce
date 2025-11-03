import { QueryClient } from '@tanstack/react-query';
import type { UserFilters, OrderFilters } from './api-types';

// Create query client with appropriate defaults for admin dashboard
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache configuration based on design document
      staleTime: 30 * 1000, // 30 seconds - data is considered fresh for 30s
      gcTime: 5 * 60 * 1000, // 5 minutes - cache time (formerly cacheTime)
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors (client errors)
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        // Retry up to 3 times for other errors
        return failureCount < 3;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
      refetchOnWindowFocus: true, // Refetch when window regains focus
      refetchOnReconnect: true, // Refetch when network reconnects
      refetchOnMount: true, // Refetch when component mounts
    },
    mutations: {
      retry: false, // Don't retry mutations by default
      onError: (error: any) => {
        // Global error handling for mutations
        console.error('Mutation error:', error);
      },
    },
  },
});

// Query key factories for consistent cache management
export const queryKeys = {
  // Dashboard keys
  dashboard: {
    all: ['dashboard'] as const,
    stats: () => [...queryKeys.dashboard.all, 'stats'] as const,
    salesOverview: (params: { startDate?: string; endDate?: string }) =>
      [...queryKeys.dashboard.all, 'sales-overview', params] as const,
    orderBreakdown: () => [...queryKeys.dashboard.all, 'order-breakdown'] as const,
  },
  
  // User keys
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: UserFilters) => [...queryKeys.users.lists(), filters] as const,
    detail: (id: number) => [...queryKeys.users.all, 'detail', id] as const,
  },
  
  // Order keys
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (filters: OrderFilters) => [...queryKeys.orders.lists(), filters] as const,
    detail: (id: number) => [...queryKeys.orders.all, 'detail', id] as const,
  },
  
  // Inventory keys
  inventory: {
    all: ['inventory'] as const,
    lowStock: (threshold?: number) => 
      [...queryKeys.inventory.all, 'low-stock', { threshold }] as const,
    alerts: () => [...queryKeys.inventory.all, 'alerts'] as const,
  },
} as const;