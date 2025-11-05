/**
 * TanStack Query hooks for Product CRUD operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type {
  ProductListResponse,
  ProductDetail,
  ProductFilters,
  CreateProductData,
  UpdateProductData,
  ProductVariant,
  CreateVariantData,
  UpdateVariantData
} from '@/lib/api-types';

// Fetch all products with filters
export function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      try {
        const response = await apiClient.get<ProductListResponse>('/catalog/products', {
          params: filters
        });
        // Backend returns { data: [...], meta: {...} }
        return response || { data: [], meta: { page: 1, limit: 10, total: 0, totalPages: 0 } };
      } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
      }
    },
    staleTime: 300000, // 5 minutes
  });
}

// Fetch single product by ID
export function useProduct(id: number | null) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get<ProductDetail>(`/catalog/products/${id}`);
        // Backend returns the product object directly
        return response || null;
      } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 300000, // 5 minutes
  });
}

// Search products
export function useSearchProducts(query: string, filters?: ProductFilters) {
  return useQuery({
    queryKey: ['products', 'search', query, filters],
    queryFn: async () => {
      try {
        const response = await apiClient.get<ProductListResponse>('/catalog/products/search', {
          params: { q: query, ...filters }
        });
        return response || { data: [], meta: { page: 1, limit: 10, total: 0, totalPages: 0 } };
      } catch (error) {
        console.error('Error searching products:', error);
        throw error;
      }
    },
    enabled: !!query,
    staleTime: 300000,
  });
}

// Create product mutation (Admin only)
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productData: CreateProductData) => {
      const response = await apiClient.post<ProductDetail>('/catalog/products', productData);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// Create complete product with variants (Admin only)
export function useCreateCompleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productData: any) => {
      try {
        // Log request payload for debugging
        if (process.env.NODE_ENV === 'development') {
          try {
            console.log('📝 Creating product (complete) - payload:', JSON.stringify(productData));
          } catch {
            console.log('📝 Creating product (complete) - payload: [unserializable]');
          }
        }

        const response = await apiClient.post<ProductDetail>(
          "/catalog/products/complete",
          productData
        );
        return response;
      } catch (error: any) {
        // Log backend validation body when available
        const data = error?.response?.data ?? error?.data ?? null;
        if (process.env.NODE_ENV === 'development') {
          console.error('🚫 Create complete product failed. Response data:', data);
        }
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}


// Update product mutation (Admin only)
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateProductData }) => {
      const response = await apiClient.patch<ProductDetail>(`/catalog/products/${id}`, data);
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.id] });
    },
  });
}

// Delete product mutation (Admin only)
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

// Publish product (Admin only)
export function usePublishProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: number) => {
      const response = await apiClient.post<ProductDetail>(`/catalog/products/${productId}/publish`);
      return response;
    },
    onSuccess: (_, productId) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', productId] });
    },
  });
}

// Unpublish product (Admin only)
export function useUnpublishProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: number) => {
      const response = await apiClient.post<ProductDetail>(`/catalog/products/${productId}/unpublish`);
      return response;
    },
    onSuccess: (_, productId) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', productId] });
    },
  });
}

// Fetch product variants
export function useProductVariants(productId: number | null) {
  return useQuery({
    queryKey: ['products', productId, 'variants'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{ variants: ProductVariant[] }>(`/catalog/products/${productId}/variants`);
        return response?.variants || [];
      } catch (error) {
        console.error('Error fetching product variants:', error);
        throw error;
      }
    },
    enabled: !!productId,
    staleTime: 300000,
  });
}

// Create product variant (Admin only)
export function useCreateVariant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, data }: { productId: number; data: CreateVariantData }) => {
      const response = await apiClient.post<ProductVariant>(`/catalog/products/${productId}/variants`, data);
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId, 'variants'] });
    },
  });
}

// Update product variant (Admin only)
export function useUpdateVariant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, variantId, data }: {
      productId: number;
      variantId: number;
      data: UpdateVariantData
    }) => {
      const response = await apiClient.patch<ProductVariant>(
        `/catalog/products/${productId}/variants/${variantId}`,
        data
      );
      return response;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId, 'variants'] });
    },
  });
}

// Delete product variant (Admin only)
export function useDeleteVariant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, variantId }: { productId: number; variantId: number }) => {
      await apiClient.delete(`/catalog/products/${productId}/variants/${variantId}`);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId, 'variants'] });
    },
  });
}
