"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, useAddToCart } from "@/hooks/useCart";

interface ProductInfoProps {
  product: {
    id?: number;
    name: string;
    category: string;
    price: number;
    currency: string;
    rating: number;
    reviewCount: number;
    description: string;
    inStock: boolean;
    variantId?: number;
    specifications?: {
      category?: string;
      body?: string;
      aroma?: string;
      alcohol?: string;
      region?: string;
      drinkRating?: string;
    };
  };
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: cart } = useCart();
  const addToCartMutation = useAddToCart();

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (!cart || !product.variantId) {
      // If no cart, redirect to login
      router.push("/login");
      return;
    }

    setIsAdding(true);
    try {
      await addToCartMutation.mutateAsync({
        cartId: cart.id,
        variantId: product.variantId,
        quantity,
      });

      // Show success message
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to add to cart:", error);
      alert("Failed to add item to cart. Please try again.");
    } finally {
      setIsAdding(false);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${
              i < Math.floor(rating)
                ? "text-yellow-400 fill-current"
                : "text-gray-300 fill-current"
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="text-sm text-gray-600 ml-2">({product.reviewCount})</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Product Name */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
        {product.name}
      </h1>

      {/* Rating */}
      {renderStars(product.rating)}

      {/* Price */}
      <div className="text-3xl font-bold text-shop-primary">
        {product.currency} {product.price.toLocaleString()}
      </div>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed">{product.description}</p>

      {/* Quantity and Add to Cart */}
      <div className="space-y-4">
        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
            Item added to cart successfully!
          </div>
        )}

        <div className="flex items-center gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="px-4 py-2 hover:bg-gray-50 transition-colors"
              disabled={isAdding}
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1;
                if (val >= 1 && val <= 99) setQuantity(val);
              }}
              className="w-16 text-center border-x border-gray-300 py-2 focus:outline-none"
              min="1"
              max="99"
              disabled={isAdding}
            />
            <button
              onClick={() => handleQuantityChange(1)}
              className="px-4 py-2 hover:bg-gray-50 transition-colors"
              disabled={isAdding}
            >
              +
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`flex-1 py-3 px-8 rounded-lg font-semibold text-white transition-colors ${
              product.inStock && !isAdding
                ? "bg-shop-primary hover:opacity-90"
                : "bg-gray-400 cursor-not-allowed"
            }`}
            disabled={!product.inStock || isAdding}
          >
            {isAdding
              ? "Adding..."
              : product.inStock
              ? "Add to Cart"
              : "Out of Stock"}
          </button>
        </div>
      </div>

      {/* Specifications */}
      {product.specifications && (
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Specification
          </h3>
          <div className="space-y-2 text-sm">
            {product.specifications.category && (
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Category:</span>
                <span className="text-gray-600">{product.specifications.category}</span>
              </div>
            )}
            {product.specifications.body && (
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Body:</span>
                <span className="text-gray-600">{product.specifications.body}</span>
              </div>
            )}
            {product.specifications.aroma && (
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Aroma:</span>
                <span className="text-gray-600">{product.specifications.aroma}</span>
              </div>
            )}
            {product.specifications.alcohol && (
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Alcohol:</span>
                <span className="text-gray-600">{product.specifications.alcohol}</span>
              </div>
            )}
            {product.specifications.region && (
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Region:</span>
                <span className="text-gray-600">{product.specifications.region}</span>
              </div>
            )}
            {product.specifications.drinkRating && (
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Drink Rating:</span>
                <span className="text-gray-600">{product.specifications.drinkRating}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
