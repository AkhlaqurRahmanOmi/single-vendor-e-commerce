"use client";
import { RatingStar } from "@/components/shop/atoms/RatingStar";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CartIcon from "../svgs/cart";
import { HeartIcon } from "@heroicons/react/24/outline";
import { useCart, useAddToCart } from "@/hooks/useCart";
import { useState } from "react";

interface Product {
    id: string;
    title: string;
    category: string;
    categorySlug?: string;
    price: number;
    currencySymbol: string;
    image: string;
    rating: number;
    variantId?: number;
}

const ProductCard = ({ product }: { product: Product }) => {
    const router = useRouter();
    const categorySlug = product.categorySlug || product.category.toLowerCase().replace(/\s+/g, '-');
    const { data: cart, error: cartError, isLoading: cartLoading } = useCart();
    const addToCartMutation = useAddToCart();
    const [showSuccess, setShowSuccess] = useState(false);

    console.log('🛍️ [ProductCard] Rendered', {
        productId: product.id,
        productName: product.title,
        variantId: product.variantId,
        hasCart: !!cart,
        cartId: cart?.id,
        cartError: cartError,
        isLoading: cartLoading,
    });

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation to product page
        e.stopPropagation();

        console.log('🛍️ [ProductCard] Add to cart clicked', {
            productId: product.id,
            productName: product.title,
            variantId: product.variantId,
            cartLoading,
            hasCart: !!cart,
            cartError: !!cartError,
        });

        // If cart is loading, do nothing
        if (cartLoading) {
            console.log('🛍️ [ProductCard] Cart is loading, waiting...');
            return;
        }

        // If there's a cart error (user not authenticated) or no cart, redirect to login
        if (cartError || !cart) {
            console.log('🛍️ [ProductCard] No cart or cart error, redirecting to login', {
                hasCartError: !!cartError,
                hasCart: !!cart,
            });
            router.push("/auth/login");
            return;
        }

        // If product doesn't have variantId, can't add to cart
        if (!product.variantId) {
            console.error("🛍️ [ProductCard] Product missing variantId", product);
            return;
        }

        console.log('🛍️ [ProductCard] Calling addToCartMutation', {
            cartId: cart.id,
            variantId: product.variantId,
            quantity: 1,
        });

        try {
            await addToCartMutation.mutateAsync({
                cartId: cart.id,
                variantId: product.variantId,
                quantity: 1,
            });

            console.log('🛍️ [ProductCard] Item added successfully, showing success message');
            // Show success message
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2000);
        } catch (error) {
            console.error("🛍️ [ProductCard] Failed to add to cart:", error);
            // If error is 401, redirect to login
            if (error && typeof error === 'object' && 'response' in error) {
                const axiosError = error as any;
                if (axiosError.response?.status === 401) {
                    console.log('🛍️ [ProductCard] 401 error, redirecting to login');
                    router.push("/auth/login");
                }
            }
        }
    };

    return (
        <Link href={`/shop/${categorySlug}/${product.id}`}>
            <div className="bg-white! overflow-hidden rounded-lg border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="overflow-hidden relative group">
                    <Image src={product.image || "/images/red-wine.png"} alt={product.title} width={256} height={258} className="aspect-256/258 w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-white text-shop-primary px-3 py-1 rounded shadow-sm">
                    <span className="text-shop-primary text-sm uppercase font-medium">5% off</span>
                </div>
                <div className="absolute top-2 right-2 bg-white text-shop-secondary px-3 py-1 rounded shadow-sm">
                    <span className="text-shop-secondary text-sm uppercase font-medium">SALE</span>
                </div>
                <div className="absolute top-0 left-0 w-full h-full bg-white/60 backdrop-blur-[5px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white/10 backdrop-blur-sm text-shop-primary px-8 py-4 max-w-max">
                        <HeartIcon className="size-8" />
                    </button>
                    <button
                        onClick={handleAddToCart}
                        disabled={addToCartMutation.isPending}
                        className={`bg-shop-primary text-white px-8 py-4 max-w-max relative ${addToCartMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {showSuccess ? (
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        ) : (
                            <CartIcon className="text-white" />
                        )}
                    </button>
                </div>
            </div>
            <div className="py-3.5">
                <h2 className="text-center tetx-base font-bold mb-1.5">{product.title}</h2>
                <p className="text-center text-sm text-gray-500">{product.category}</p>
                <div className="flex items-center justify-center gap-1 mt-3.5 mb-1.5">
                    <div className="flex items-center justify-center gap-1=0.5">
                    {Array.from({ length: 5 }).map((_, i) => {
                        const diff = product.rating - i;
                        const variant = diff >= 1 ? 'filled' : diff >= 0.5 ? 'half' : 'empty';
                        return <RatingStar key={i} size="sm" variant={variant as any} />;
                    })}
                    </div>
                    <span className="text-sm text-gray-500">{product.rating.toFixed(1)}</span>
                </div>
                <div className="text-center text-base font-bold text-shop-primary flex gap-1 items-center justify-center">
                    {product.currencySymbol}
                    <span>{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
            </div>
            </div>
        </Link>
    )
}

export default ProductCard;