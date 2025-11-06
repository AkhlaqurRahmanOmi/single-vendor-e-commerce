/**
 * TanStack Query hooks for Shopping Cart operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

interface CartItem {
  id: number;
  cartId: number;
  variantId: number;
  bundleId: number | null;
  quantity: number;
  variant: {
    id: number;
    sku: string;
    price: number;
    product: {
      id: number;
      name: string;
      images?: Array<{ imageUrl: string }>;
    };
  };
}

interface Cart {
  id: number;
  userId: number;
  status: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

interface CartSummary {
  subtotal: number;
  discount: number;
  subtotalAfterDiscount: number;
  tax: number;
  shipping: number;
  total: number;
  itemCount: number;
  items: Array<{
    variantId: number;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
}

// Get current user's cart
export function useCart() {
  return useQuery({
    queryKey: ['cart', 'current'],
    queryFn: async () => {
      try {
        const response = await apiClient.get<Cart>('/cart/current');
        return response || null;
      } catch (error) {
        console.error('Error fetching cart:', error);
        throw error;
      }
    },
    staleTime: 60000, // 1 minute
    retry: 1,
  });
}

// Get cart summary with totals
export function useCartSummary(cartId: number | null, options?: {
  discount?: number;
  taxRate?: number;
  shippingAmount?: number;
}) {
  return useQuery({
    queryKey: ['cart', cartId, 'summary', options],
    queryFn: async () => {
      if (!cartId) return null;

      try {
        const queryParams = new URLSearchParams();
        if (options?.discount) queryParams.append('discount', options.discount.toString());
        if (options?.taxRate) queryParams.append('taxRate', options.taxRate.toString());
        if (options?.shippingAmount) queryParams.append('shippingAmount', options.shippingAmount.toString());

        const url = `/cart/${cartId}/summary${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
        const response = await apiClient.get<CartSummary>(url);
        return response || null;
      } catch (error) {
        console.error('Error fetching cart summary:', error);
        throw error;
      }
    },
    enabled: !!cartId,
    staleTime: 30000, // 30 seconds
  });
}

// Add item to cart
export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { cartId: number; variantId: number; quantity: number }) => {
      const response = await apiClient.post<{ message: string; cart: Cart }>(
        `/cart/${data.cartId}/items`,
        {
          variantId: data.variantId,
          quantity: data.quantity,
        }
      );
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Update cart item quantity
export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { cartId: number; itemId: number; quantity: number }) => {
      const response = await apiClient.patch(
        `/cart/${data.cartId}/items/${data.itemId}`,
        { quantity: data.quantity }
      );
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Remove item from cart
export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { cartId: number; itemId: number }) => {
      await apiClient.delete(`/cart/${data.cartId}/items/${data.itemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Clear cart (remove all items)
export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (cartId: number) => {
      await apiClient.delete(`/cart/${cartId}/items`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Validate cart for checkout
export function useValidateCart() {
  return useMutation({
    mutationFn: async (cartId: number) => {
      const response = await apiClient.post<{
        isValid: boolean;
        issues: string[];
        cart: Cart;
      }>(`/cart/${cartId}/validate`);
      return response;
    },
  });
}
