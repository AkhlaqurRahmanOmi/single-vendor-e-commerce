/**
 * TanStack Query hooks for User CRUD operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { UserListResponse, User } from '@/lib/api-types';

// Fetch all users with filters
export function useUsers(filters?: { page?: number; limit?: number; search?: string; status?: string }) {
  return useQuery({
    queryKey: ['users', filters],
    queryFn: async () => {
      try {
        const response = await apiClient.get<UserListResponse>('/user/all', { params: filters });
        // Extract actual data from backend response format: { success, data, meta }
        // Return the data array, or empty array if undefined
        return response?.data?.data || [];
      } catch (error) {
        console.error('Error fetching users:', error);
        // Re-throw the error so React Query can handle it properly
        throw error;
      }
    },
  });
}

// Fetch single user by ID
export function useUser(id: number | null) {
  return useQuery({
    queryKey: ['users', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get<User>(`/user/${id}`);
        // Extract actual data from backend response format: { success, data, meta }
        return response?.data || null;
      } catch (error) {
        console.error('Error fetching user:', error);
        // Re-throw the error so React Query can handle it properly
        throw error;
      }
    },
    enabled: !!id, // Only fetch if ID is provided
  });
}

// Delete user mutation
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: number) => {
      await apiClient.delete(`/user/${userId}`);
    },
    onSuccess: () => {
      // Invalidate users list to refetch
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

// Assign role mutation
export function useAssignRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, roleName }: { userId: number; roleName: string }) => {
      await apiClient.post(`/user/${userId}/roles`, { roleName });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

// Remove role mutation
export function useRemoveRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, roleName }: { userId: number; roleName: string }) => {
      await apiClient.delete(`/user/${userId}/roles/${roleName}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
