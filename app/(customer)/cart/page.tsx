"use client";
import { useState } from "react";
import Link from "next/link";
import CartItemsTable, {
  CartItem,
} from "@/components/shop/sections/cart/CartItemsTable";
import CartSummary from "@/components/shop/sections/cart/CartSummary";
import EstimateShipping from "@/components/shop/sections/cart/EstimateShipping";
import RelatedProducts from "@/components/shop/sections/product-details/RelatedProducts";
import BrowsingHistory from "@/components/shop/sections/shop/BrowsingHistory";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

export default function CartPage() {
  // Sample cart data - in production, this would come from a cart context/state
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      image: "/images/red-wine.png",
      price: 1999.0,
      quantity: 1,
      currency: "KShs",
    },
    {
      id: "2",
      name: "Canon 13 Pinot Noir",
      category: "Red Wine",
      image: "/images/red-wine.png",
      price: 4089.0,
      quantity: 1,
      currency: "KShs",
    },
  ]);

  const [discount, setDiscount] = useState(0);
  const [shippingCharge, setShippingCharge] = useState<number | string>(
    "Free Shipping"
  );

  // Sample top rated products
  const topRatedProducts = [
    {
      id: "1",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      image: "/images/red-wine.png",
      category: "Red Wine",
      price: 1299.0,
      currency: "KShs",
      rating: 4.5,
      reviewCount: 208,
    },
    {
      id: "2",
      name: "Canon 13 Pinot Noir",
      image: "/images/red-wine.png",
      category: "Red Wine",
      price: 4089.0,
      currency: "KShs",
      rating: 4.0,
      reviewCount: 150,
    },
    {
      id: "3",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      image: "/images/red-wine.png",
      category: "Cabernet Sauvignon",
      price: 1299.0,
      currency: "KShs",
      rating: 4.5,
      reviewCount: 180,
    },
    {
      id: "4",
      name: "Canon 13 Pinot Noir",
      image: "/images/red-wine.png",
      category: "Pinot Noir",
      price: 4089.0,
      currency: "KShs",
      rating: 4.2,
      reviewCount: 120,
    },
    {
      id: "5",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      image: "/images/red-wine.png",
      category: "Cabernet Sauvignon",
      price: 1999.0,
      currency: "KShs",
      rating: 4.3,
      reviewCount: 95,
    },
  ];

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleApplyDiscount = (code: string) => {
    // Simulate discount application
    console.log("Applying discount code:", code);
    // In production, validate the code with backend
    if (code.toLowerCase() === "save10") {
      setDiscount(calculateSubtotal() * 0.1); // 10% discount
    }
  };

  const handleShippingOptionChange = (optionId: string) => {
    if (optionId === "free-delivery") {
      setShippingCharge("Free Shipping");
    } else if (optionId === "flat-rate") {
      setShippingCharge(300);
    }
  };

  const handleCheckout = () => {
    // Navigate to checkout page
    window.location.href = "/checkout";
  };

  const calculateSubtotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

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
            <EstimateShipping
              onShippingOptionChange={handleShippingOptionChange}
            />
          </div>

          {/* Right: Cart Summary */}
          <div className="lg:col-span-1">
            <CartSummary
              subtotal={calculateSubtotal()}
              discount={discount}
              shippingCharge={shippingCharge}
              currency="KShs"
              onApplyDiscount={handleApplyDiscount}
              onCheckout={handleCheckout}
            />
          </div>
        </div>

        {/* Top Rated Products */}
        <div className="mb-12">
          <RelatedProducts
            title="Top Rated Products"
            products={topRatedProducts}
          />
        </div>

        {/* Browsing History */}
        <div className="mb-12">
          <BrowsingHistory />
        </div>
      </div>
    </div>
  );
}
