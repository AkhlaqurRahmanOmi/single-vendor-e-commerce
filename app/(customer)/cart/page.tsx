"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CartItemsTable, {
  CartItem,
} from "@/components/shop/sections/cart/CartItemsTable";
import CartSummary from "@/components/shop/sections/cart/CartSummary";
import EstimateShipping from "@/components/shop/sections/cart/EstimateShipping";
import RelatedProducts from "@/components/shop/sections/product-details/RelatedProducts";
import BrowsingHistory from "@/components/shop/sections/shop/BrowsingHistory";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  useCart,
  useCartSummary,
  useUpdateCartItem,
  useRemoveCartItem,
} from "@/hooks/useCart";

export default function CartPage() {
  const router = useRouter();
  const { data: cart, isLoading, error } = useCart();
  const [shippingAmount, setShippingAmount] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [taxRate] = useState(0.16); // 16% VAT for Kenya

  // Get cart summary with discount, tax, and shipping
  const { data: cartSummary } = useCartSummary(cart?.id || null, {
    discount,
    taxRate,
    shippingAmount,
  });

  const updateItemMutation = useUpdateCartItem();
  const removeItemMutation = useRemoveCartItem();

  // Transform API cart items to CartItem format for the component
  const cartItems: CartItem[] = useMemo(() => {
    if (!cart?.items) return [];

    return cart.items.map((item) => ({
      id: item.id.toString(),
      name: item.variant.product.name,
      category: "Product", // TODO: Add category to API response
      image:
        item.variant.product.images?.[0]?.imageUrl ||
        "/images/placeholder-product.png",
      price: item.variant.price,
      quantity: item.quantity,
      currency: "KShs",
    }));
  }, [cart?.items]);

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    if (!cart) return;

    try {
      await updateItemMutation.mutateAsync({
        cartId: cart.id,
        itemId: parseInt(itemId),
        quantity,
      });
    } catch (error) {
      console.error("Failed to update cart item:", error);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    if (!cart) return;

    try {
      await removeItemMutation.mutateAsync({
        cartId: cart.id,
        itemId: parseInt(itemId),
      });
    } catch (error) {
      console.error("Failed to remove cart item:", error);
    }
  };

  const handleApplyDiscount = (code: string) => {
    // TODO: Validate discount code with backend API
    console.log("Applying discount code:", code);
    // For now, simulate 10% discount
    if (code.toLowerCase() === "save10") {
      const subtotal = cartSummary?.subtotal || 0;
      setDiscount(subtotal * 0.1);
    }
  };

  const handleShippingOptionChange = (optionId: string) => {
    if (optionId === "free-delivery") {
      setShippingAmount(0);
    } else if (optionId === "flat-rate") {
      setShippingAmount(300);
    }
  };

  const handleCheckout = () => {
    router.push("/checkout");
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="bg-[#FCF9F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Loading cart...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="bg-[#FCF9F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">Failed to load cart</p>
            <p className="text-gray-500 text-sm mt-2">
              Please make sure you are logged in
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FCF9F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-shop-primary">
            Home
          </Link>
          <ChevronRightIcon className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Cart</span>
        </nav>

        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
          Shopping Cart
        </h1>

        {/* Cart Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <CartItemsTable
              items={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
            />

            {/* Estimate Shipping */}
            {cartItems.length > 0 && (
              <EstimateShipping
                onShippingOptionChange={handleShippingOptionChange}
              />
            )}
          </div>

          {/* Right: Cart Summary */}
          {cartItems.length > 0 && (
            <div className="lg:col-span-1">
              <CartSummary
                subtotal={cartSummary?.subtotal || 0}
                discount={cartSummary?.discount || 0}
                shippingCharge={
                  shippingAmount === 0 ? "Free Shipping" : shippingAmount
                }
                currency="KShs"
                onApplyDiscount={handleApplyDiscount}
                onCheckout={handleCheckout}
              />
            </div>
          )}
        </div>

        {/* Browsing History */}
        <div className="mb-12">
          <BrowsingHistory />
        </div>
      </div>
    </div>
  );
}
