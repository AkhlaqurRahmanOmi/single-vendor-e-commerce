/**
 * TanStack Query hooks for Category operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Category, CategoryListResponse } from '@/lib/api-types';

// Fetch all categories
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      try {
        const response = await apiClient.get<CategoryListResponse>(
          "/catalog/categories"
        );
        return response?.categories || [];
      } catch (error) {
        console.error("Error fetching categories:", error);
        // Fail soft: return empty list so UI continues to work
        return [];
      }
    },
    staleTime: 6000000,
  });
}

// Fetch single category by ID
export function useCategory(id: number | null) {
  return useQuery({
    queryKey: ['categories', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Category>(`/catalog/categories/${id}`);
        return response || null;
      } catch (error) {
        console.error('Error fetching category:', error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 600000, // 10 minutes
  });
}

// Create category mutation (Admin only)
export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryData: {
      name: string;
      slug: string;
      description?: string;
      parentId?: number | null;
    }) => {
      const response = await apiClient.post<Category>('/catalog/categories', categoryData);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

// Update category mutation (Admin only)
export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: {
      id: number;
      data: {
        name?: string;
        slug?: string;
        description?: string;
        parentId?: number | null;
      }
    }) => {
      const response = await apiClient.patch<Category>(`/catalog/categories/${id}`, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

// Delete category mutation (Admin only)
export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryId: number) => {
      await apiClient.delete(`/catalog/categories/${categoryId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}
