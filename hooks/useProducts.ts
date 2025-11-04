/**
 * TanStack Query hooks for Product CRUD operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Product } from '@/lib/types/admin';

// Fetch all products with filters
export function useProducts(filters?: {
  page?: number;
  limit?: number;
  search?: string;
  category?: number;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{ data: Product[]; meta?: any }>('/catalog/products', { params: filters });
        // Extract actual data from backend response format: { success, data, meta }
        // Return the data array, or empty array if undefined
        return response?.data?.data || [];
      } catch (error) {
        console.error('Error fetching products:', error);
        // Re-throw the error so React Query can handle it properly
        throw error;
      }
    },
  });
}

// Fetch single product by ID
export function useProduct(id: number | null) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Product>(`/catalog/products/${id}`);
        // Extract actual data from backend response format: { success, data, meta }
        return response?.data || null;
      } catch (error) {
        console.error('Error fetching product:', error);
        // Re-throw the error so React Query can handle it properly
        throw error;
      }
    },
    enabled: !!id,
  });
}

// Create product mutation
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productData: any) => {
      const response = await apiClient.post<Product>('/catalog/products', productData);
      // Extract actual data from backend response format: { success, data, meta }
      return response?.data || null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// Update product mutation
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const response = await apiClient.patch<Product>(`/catalog/products/${id}`, data);
      return response?.data || null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// Delete product mutation
export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: number) => {
      await apiClient.delete(`/catalog/products/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
