/**
 * TanStack Query hooks for Order CRUD operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Order } from '@/lib/types/admin';

// Fetch all orders with filters
export function useOrders(filters?: {
  page?: number;
  limit?: number;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}) {
  return useQuery({
    queryKey: ['orders', filters],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{ data: Order[]; meta?: any }>('/admin/orders', { params: filters });
        // Extract actual data from backend response format: { success, data, meta }
        // Return the data array, or empty array if undefined
        return response?.data?.data || [];
      } catch (error) {
        console.error('Error fetching orders:', error);
        // Re-throw the error so React Query can handle it properly
        throw error;
      }
    },
  });
}

// Fetch single order by ID
export function useOrder(id: number | null) {
  return useQuery({
    queryKey: ['orders', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Order>(`/admin/orders/${id}`);
        return response?.data || null;
      } catch (error) {
        console.error('Error fetching order:', error);
        // Re-throw the error so React Query can handle it properly
        throw error;
      }
    },
    enabled: !!id,
  });
}

// Update order status mutation
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      orderId,
      status,
      notes,
      trackingNumber,
    }: {
      orderId: number;
      status: string;
      notes?: string;
      trackingNumber?: string;
    }) => {
      const response = await apiClient.patch<{ updated: boolean }>(`/admin/orders/${orderId}/status`, {
        status,
        notes,
        trackingNumber,
      });
      return response?.data || null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
