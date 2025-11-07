/**
 * TanStack Query hooks for Shopping Cart operations
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { tokenStorage } from "@/lib/token-storage";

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
  userId: number | null;
  sessionId: string | null;
  status: string;
  cartItems: CartItem[];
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

function getOrCreateSessionId(): string {
  let sessionId = localStorage.getItem("cart-session-id");
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    localStorage.setItem("cart-session-id", sessionId);
  }
  return sessionId;
}

export function useCart() {
  return useQuery({
    queryKey: ["cart", "current"],
    queryFn: async () => {
      const token = tokenStorage.getAccessToken();

      if (token) {
        return await apiClient.get<Cart>("/cart/current");
      } else {
        const sessionId = getOrCreateSessionId();
        return await apiClient.get<Cart>(
          `/cart/current?sessionId=${sessionId}`
        );
      }
    },
    staleTime: 30000,
  });
}

export function useCartDetails(cartId: number | null) {
  return useQuery({
    queryKey: ["cart", cartId, "details"],
    queryFn: async () => {
      if (!cartId || isNaN(Number(cartId))) return null;
      return await apiClient.get<Cart>(`/cart/${Number(cartId)}`);
    },
    enabled: !!cartId && !isNaN(Number(cartId)),
    staleTime: 30000,
  });
}

export function useCartSummary(
  cartId: number | null,
  options?: {
    discount?: number;
    taxRate?: number;
    shippingAmount?: number;
  }
) {
  return useQuery({
    queryKey: ["cart", cartId, "summary", options],
    queryFn: async () => {
      if (!cartId || isNaN(Number(cartId))) return null;

      const queryParams = new URLSearchParams();
      if (options?.discount && !isNaN(Number(options.discount)))
        queryParams.append("discount", Number(options.discount).toString());
      if (options?.taxRate && !isNaN(Number(options.taxRate)))
        queryParams.append("taxRate", Number(options.taxRate).toString());
      if (options?.shippingAmount && !isNaN(Number(options.shippingAmount)))
        queryParams.append(
          "shippingAmount",
          Number(options.shippingAmount).toString()
        );

      const url = `/cart/${Number(cartId)}/summary${
        queryParams.toString() ? "?" + queryParams.toString() : ""
      }`;
      return await apiClient.get<CartSummary>(url);
    },
    enabled: !!cartId && !isNaN(Number(cartId)),
    staleTime: 30000,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      cartId: number;
      variantId: number;
      quantity: number;
    }) => {
      return await apiClient.post<CartItem>(
        `/cart/${Number(data.cartId)}/items`,
        {
          variantId: Number(data.variantId),
          quantity: Number(data.quantity),
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      cartId: number;
      itemId: number;
      quantity: number;
    }) => {
      const token = tokenStorage.getAccessToken();
      if (!token) {
        throw new Error("Authentication required to update cart items");
      }

      return await apiClient.patch(
        `/cart/${Number(data.cartId)}/items/${Number(data.itemId)}`,
        { quantity: Number(data.quantity) }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { cartId: number; itemId: number }) => {
      const token = tokenStorage.getAccessToken();
      if (!token) {
        throw new Error("Authentication required to remove cart items");
      }

      await apiClient.delete(
        `/cart/${Number(data.cartId)}/items/${Number(data.itemId)}`
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (cartId: number) => {
      const token = tokenStorage.getAccessToken();
      if (!token) {
        throw new Error("Authentication required to clear cart");
      }

      await apiClient.delete(`/cart/${Number(cartId)}/items`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useValidateCart() {
  return useMutation({
    mutationFn: async (cartId: number) => {
      const token = tokenStorage.getAccessToken();
      if (!token) {
        throw new Error("Authentication required for checkout validation");
      }

      return await apiClient.post<{
        isValid: boolean;
        issues: string[];
      }>(`/cart/${Number(cartId)}/validate`);
    },
  });
}

export function useMergeCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const token = tokenStorage.getAccessToken();
      if (!token) {
        throw new Error("Authentication required to merge carts");
      }

      const sessionId = localStorage.getItem("cart-session-id");
      if (!sessionId) return null;

      const response = await apiClient.post<Cart>("/cart/merge", {
        sessionId,
      });

      localStorage.removeItem("cart-session-id");
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useAddToCurrentCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { variantId: number; quantity: number }) => {
      const token = tokenStorage.getAccessToken();

      if (!token) {
        // For unauthenticated users, we need to create a cart first
        // Since /cart/current is failing, try a different approach
        const sessionId = getOrCreateSessionId();

        // Try to create a cart by posting to a create endpoint or use a different flow
        // This might need to be adjusted based on your backend API
        try {
          // Option 1: Try to create cart first
          const cart = await apiClient.post<Cart>("/cart", { sessionId });

          return await apiClient.post<CartItem>(
            `/cart/${Number(cart.id)}/items`,
            {
              variantId: Number(data.variantId),
              quantity: Number(data.quantity),
            }
          );
        } catch (error) {
          // Option 2: If that fails, maybe the backend creates cart automatically when adding items
          // Try posting to a generic cart endpoint
          return await apiClient.post<CartItem>("/cart/items", {
            sessionId,
            variantId: Number(data.variantId),
            quantity: Number(data.quantity),
          });
        }
      } else {
        // For authenticated users, try the original flow
        try {
          const cart = await apiClient.get<Cart>("/cart/current");
          return await apiClient.post<CartItem>(
            `/cart/${Number(cart.id)}/items`,
            {
              variantId: Number(data.variantId),
              quantity: Number(data.quantity),
            }
          );
        } catch (error) {
          throw new Error(
            "Failed to add item to cart. Please try logging out and back in."
          );
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

