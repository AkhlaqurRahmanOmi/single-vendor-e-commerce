/**
 * TanStack Query hooks for Order CRUD operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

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
      const response = await apiClient.get('/admin/orders', { params: filters });
      return response.data;
    },
  });
}

// Fetch single order by ID
export function useOrder(id: number | null) {
  return useQuery({
    queryKey: ['orders', id],
    queryFn: async () => {
      const response = await apiClient.get(`/admin/orders/${id}`);
      return response.data;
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
      const response = await apiClient.patch(`/admin/orders/${orderId}/status`, {
        status,
        notes,
        trackingNumber,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
