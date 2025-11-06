/**
 * TanStack Query hooks for Order CRUD operations
 * Includes both admin and customer-facing order operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Order } from '@/lib/types/admin';

// Customer Order Types
interface OrderItem {
  variantId: number;
  bundleId?: number | null;
  quantity: number;
}

interface CreateOrderData {
  userId?: number;
  items: OrderItem[];
  billingAddressId?: number;
  shippingAddressId?: number;
  shippingMethodId?: number;
  couponCode?: string;
  // For inline address data (if backend supports it)
  billingAddress?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    apartment?: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  shippingAddress?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    apartment?: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  paymentMethod?: string;
  orderNotes?: string;
}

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

// Customer-facing: Create order
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderData: CreateOrderData) => {
      const response = await apiClient.post<{
        success: boolean;
        statusCode: number;
        message: string;
        data: {
          orderId: number;
          orderNumber: string;
          status: string;
          subtotal: number;
          discount: number;
          tax: number;
          shipping: number;
          total: number;
          items: Array<{
            variantId: number;
            quantity: number;
            price: number;
            total: number;
          }>;
        };
      }>('/orders', orderData);
      return response?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Customer-facing: Get user's orders
export function useCustomerOrders(page: number = 1, limit: number = 10) {
  return useQuery({
    queryKey: ['customer-orders', page, limit],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{
          data: Array<{
            id: number;
            orderNumber: string;
            status: string;
            total: number;
            itemCount: number;
            createdAt: string;
            deliveredAt?: string;
          }>;
          meta: {
            pagination: {
              currentPage: number;
              pageSize: number;
              totalItems: number;
              totalPages: number;
            };
          };
        }>('/orders', {
          params: { page, limit },
        });
        return response || { data: [], meta: { pagination: { currentPage: 1, pageSize: 10, totalItems: 0, totalPages: 0 } } };
      } catch (error) {
        console.error('Error fetching customer orders:', error);
        throw error;
      }
    },
    staleTime: 60000, // 1 minute
  });
}

// Customer-facing: Get order details
export function useCustomerOrder(orderId: number | null) {
  return useQuery({
    queryKey: ['customer-orders', orderId],
    queryFn: async () => {
      if (!orderId) return null;

      try {
        const response = await apiClient.get<{
          data: {
            id: number;
            orderNumber: string;
            status: string;
            userId: number;
            subtotal: number;
            discount: number;
            tax: number;
            shipping: number;
            total: number;
            items: Array<{
              id: number;
              variantId: number;
              quantity: number;
              price: number;
              total: number;
            }>;
            billingAddress?: {
              street: string;
              city: string;
              state: string;
              zip: string;
              country: string;
            };
            shippingAddress?: {
              street: string;
              city: string;
              state: string;
              zip: string;
              country: string;
            };
            createdAt: string;
            updatedAt: string;
          };
        }>(`/orders/${orderId}`);
        return response?.data || null;
      } catch (error) {
        console.error('Error fetching order:', error);
        throw error;
      }
    },
    enabled: !!orderId,
    staleTime: 60000, // 1 minute
  });
}
