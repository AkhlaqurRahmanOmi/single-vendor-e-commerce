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

      let response;
      if (token) {
        response = await apiClient.get<Cart>("/cart/current");
      } else {
        const sessionId = getOrCreateSessionId();
        response = await apiClient.get<Cart>(
          `/cart/current?sessionId=${sessionId}`
        );
      }

      // Extract cart from response.data
      return response.data;
    },
    staleTime: 30000,
  });
}

export function useCartDetails(cartId: number | null) {
  return useQuery({
    queryKey: ["cart", cartId, "details"],
    queryFn: async () => {
      if (!cartId || isNaN(Number(cartId))) return null;
      const response = await apiClient.get<Cart>(`/cart/${Number(cartId)}`);
      return response.data;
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
      const response = await apiClient.get<CartSummary>(url);
      return response.data;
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
      const response = await apiClient.post<CartItem>(
        `/cart/${Number(data.cartId)}/items`,
        {
          variantId: Number(data.variantId),
          quantity: Number(data.quantity),
        }
      );
      return response.data;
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
      const response = await apiClient.post<{
        isValid: boolean;
        issues: string[];
      }>(`/cart/${Number(cartId)}/validate`);
      return response.data;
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
      return response.data;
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

      // Step 1: Get or create cart using /cart/current
      let cartResponse;
      if (!token) {
        // For unauthenticated users, pass sessionId as query param
        const sessionId = getOrCreateSessionId();
        cartResponse = await apiClient.get<Cart>(`/cart/current?sessionId=${sessionId}`);
      } else {
        // For authenticated users, no sessionId needed (uses JWT)
        cartResponse = await apiClient.get<Cart>("/cart/current");
      }

      // Extract cart from response.data
      const cart = cartResponse.data;

      // Step 2: Add item to the cart
      const itemResponse = await apiClient.post<CartItem>(
        `/cart/${Number(cart.id)}/items`,
        {
          variantId: Number(data.variantId),
          quantity: Number(data.quantity),
        }
      );

      return itemResponse.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

