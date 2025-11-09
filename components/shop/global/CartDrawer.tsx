"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { XMarkIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import CartIcon from "../svgs/cart";
import { useCart, useUpdateCartItem, useRemoveCartItem } from "@/hooks/useCart";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const router = useRouter();
  const { data: cart, isLoading, error } = useCart();
  const updateItemMutation = useUpdateCartItem();
  const removeItemMutation = useRemoveCartItem();

  console.log('🎨 [CartDrawer] Rendered', {
    isOpen,
    isLoading,
    hasError: !!error,
    hasCart: !!cart,
    cartId: cart?.id,
    itemCount: cart?.cartItems?.length || 0,
  });

  const handleUpdateQuantity = async (itemId: number, quantity: number) => {
    console.log('🎨 [CartDrawer] handleUpdateQuantity called', {
      itemId,
      quantity,
      cartId: cart?.id,
    });

    if (!cart) {
      console.log('🎨 [CartDrawer] No cart, cannot update');
      return;
    }

    try {
      await updateItemMutation.mutateAsync({
        cartId: cart.id,
        itemId,
        quantity,
      });
      console.log('🎨 [CartDrawer] Quantity updated successfully');
    } catch (error) {
      console.error("🎨 [CartDrawer] Failed to update cart item:", error);
    }
  };

  const handleRemoveItem = async (itemId: number) => {
    console.log('🎨 [CartDrawer] handleRemoveItem called', {
      itemId,
      cartId: cart?.id,
    });

    if (!cart) {
      console.log('🎨 [CartDrawer] No cart, cannot remove');
      return;
    }

    try {
      await removeItemMutation.mutateAsync({
        cartId: cart.id,
        itemId,
      });
      console.log('🎨 [CartDrawer] Item removed successfully');
    } catch (error) {
      console.error("🎨 [CartDrawer] Failed to remove cart item:", error);
    }
  };

  const handleCheckout = () => {
    onClose();
    router.push("/checkout");
  };

  const handleViewCart = () => {
    onClose();
    router.push("/cart");
  };

  const calculateTotal = () => {
    if (!cart?.cartItems) return 0;
    return cart.cartItems.reduce((total, item) => {
      return total + item.variant.price * item.quantity;
    }, 0);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
      ></div>

      {/* Cart Drawer */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-[400px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Cart Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
            <button
              onClick={onClose}
              className="hover:opacity-80 transition-opacity"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Loading State */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full">
                <p className="text-gray-500">Loading cart...</p>
              </div>
            )}

            {/* Error State - User not logged in */}
            {error && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <CartIcon className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Please sign in
                </h3>
                <p className="text-gray-500 mb-6">
                  Sign in to view your cart
                </p>
                <button
                  onClick={() => {
                    onClose();
                    router.push("/auth/login");
                  }}
                  className="bg-shop-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Sign In
                </button>
              </div>
            )}

            {/* Empty Cart State */}
            {!isLoading && !error && (!cart?.cartItems || cart.cartItems.length === 0) && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <CartIcon className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-gray-500 mb-6">
                  Add some items to get started
                </p>
                <button
                  onClick={onClose}
                  className="bg-shop-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Continue Shopping
                </button>
              </div>
            )}

            {/* Cart Items */}
            {!isLoading && !error && cart?.cartItems && cart.cartItems.length > 0 && (
              <div className="space-y-4">
                {cart.cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    {/* Product Image */}
                    <div className="relative w-20 h-20 bg-white rounded-lg flex-shrink-0">
                      <Image
                        src={
                          item.variant.product.images?.[0]?.imageUrl ||
                          "/images/placeholder-product.png"
                        }
                        alt={item.variant.product.name}
                        fill
                        className="object-contain p-2"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm mb-1 truncate">
                        {item.variant.product.name}
                      </h3>
                      <p className="text-shop-primary font-semibold text-sm mb-2">
                        Ksh {item.variant.price.toLocaleString()}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gray-300 rounded">
                          <button
                            onClick={() =>
                              handleUpdateQuantity(
                                item.id,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="p-1 hover:bg-gray-100 transition-colors"
                            disabled={updateItemMutation.isPending}
                          >
                            <MinusIcon className="w-3 h-3 text-gray-600" />
                          </button>
                          <span className="px-3 text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleUpdateQuantity(
                                item.id,
                                Math.min(99, item.quantity + 1)
                              )
                            }
                            className="p-1 hover:bg-gray-100 transition-colors"
                            disabled={updateItemMutation.isPending}
                          >
                            <PlusIcon className="w-3 h-3 text-gray-600" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors text-xs"
                          disabled={removeItemMutation.isPending}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {!isLoading && !error && cart?.cartItems && cart.cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900">
                  Subtotal:
                </span>
                <span className="text-lg font-bold text-gray-900">
                  Ksh {calculateTotal().toLocaleString()}
                </span>
              </div>

              <button
                onClick={handleViewCart}
                className="w-full bg-white border-2 border-shop-primary text-shop-primary py-3 rounded-lg font-semibold hover:bg-shop-primary hover:text-white transition-colors"
              >
                View Cart
              </button>

              <button
                onClick={handleCheckout}
                className="w-full bg-shop-gradient text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
