"use client";
import { useEffect, useState } from 'react';
import CategoryFilter from '@/components/shop/sections/products/CategoryFilter';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

const PremiumWines = () => {
    const [premiumProducts, setPremiumProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPremiumProducts = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/catalog/products?limit=10&isActive=true&sortBy=createdAt&sortOrder=desc`,
                    { cache: 'no-store' }
                );

                if (response.ok) {
                    const data = await response.json();
                    const products = data.data || [];

                    // Transform API data to match CategoryFilter Product interface
                    const transformed = products.map((product: any) => ({
                        id: product.id.toString(),
                        title: product.name,
                        category: product.productCategories?.[0]?.category?.name || 'Uncategorized',
                        categorySlug: product.productCategories?.[0]?.category?.slug || 'uncategorized',
                        price: product.variants?.[0]?.price || 0,
                        currencySymbol: 'Ksh',
                        image: product.productImages?.[0]?.imageUrl || '/images/placeholder-product.png',
                        rating: 4.5, // Default rating since API doesn't provide it
                        variantId: product.variants?.[0]?.id,
                    }));

                    setPremiumProducts(transformed);
                }
            } catch (error) {
                console.error('Failed to fetch premium products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPremiumProducts();
    }, []);

    return (
        <section className="">
            <div className="shop-container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Explore Our Premium Collection
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover our carefully curated selection of premium wines, spirits, and beers
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Loading products...</p>
                    </div>
                )}

                {/* No Products */}
                {!loading && premiumProducts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-600">No products available</p>
                    </div>
                )}

                {/* Products Grid */}
                {!loading && premiumProducts.length > 0 && (
                    <>
                        <CategoryFilter
                            products={premiumProducts}
                            showAllTab={true}
                            allTabLabel="All Products"
                            className="max-w-7xl mx-auto"
                        />
                        <div className="flex justify-center mt-8">
                            <Link href="/shop" className="btn-shop-gradient px-16 py-2.5">View All Products</Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

export default PremiumWines;