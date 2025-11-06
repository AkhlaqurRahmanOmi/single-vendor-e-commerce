/**
 * TanStack Query hooks for Reviews operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

interface Review {
  id: number;
  productId: number;
  userId: number;
  userName: string;
  rating: number;
  title?: string;
  comment: string;
  verified: boolean;
  status: string;
  images?: Array<{
    id: number;
    url: string;
  }>;
  createdAt: string;
}

interface ReviewStatistics {
  productId: number;
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  percentRecommended: number;
  verifiedPurchases: number;
}

// Get product reviews
export function useProductReviews(productId: number | null, page: number = 1, limit: number = 10) {
  return useQuery({
    queryKey: ['reviews', 'product', productId, page, limit],
    queryFn: async () => {
      if (!productId) return { data: [] };

      try {
        const response = await apiClient.get<{ data: Review[] }>(
          `/reviews/products/${productId}`,
          { params: { page, limit } }
        );
        return response || { data: [] };
      } catch (error) {
        console.error('Error fetching product reviews:', error);
        return { data: [] };
      }
    },
    enabled: !!productId,
    staleTime: 300000, // 5 minutes
  });
}

// Get product review statistics
export function useProductReviewStats(productId: number | null) {
  return useQuery({
    queryKey: ['reviews', 'product', productId, 'statistics'],
    queryFn: async () => {
      if (!productId) return null;

      try {
        const response = await apiClient.get<{ data: ReviewStatistics }>(
          `/reviews/products/${productId}/statistics`
        );
        return response?.data || null;
      } catch (error) {
        console.error('Error fetching review statistics:', error);
        return null;
      }
    },
    enabled: !!productId,
    staleTime: 600000, // 10 minutes
  });
}

// Create review
export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reviewData: {
      productId: number;
      rating: number;
      title?: string;
      comment: string;
      verified?: boolean;
    }) => {
      const response = await apiClient.post<{
        success: boolean;
        message: string;
        data: {
          reviewId: number;
          productId: number;
          rating: number;
          status: string;
        };
      }>('/reviews', reviewData);
      return response?.data;
    },
    onSuccess: (data) => {
      if (data?.productId) {
        queryClient.invalidateQueries({ queryKey: ['reviews', 'product', data.productId] });
      }
    },
  });
}

// Get my reviews
export function useMyReviews() {
  return useQuery({
    queryKey: ['reviews', 'my-reviews'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{ data: Review[] }>('/reviews/my-reviews');
        return response?.data || [];
      } catch (error) {
        console.error('Error fetching my reviews:', error);
        return [];
      }
    },
    staleTime: 300000, // 5 minutes
  });
}
