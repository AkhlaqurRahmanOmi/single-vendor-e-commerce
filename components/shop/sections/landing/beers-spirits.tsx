"use client";
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import ProductCard from '@/components/shop/global/product-card';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

const BeersSpirits = () => {
    const [beersSpiritsProducts, setBeersSpiritsProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBeersSpirits = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/catalog/products?limit=6&isActive=true&sortBy=createdAt&sortOrder=desc`,
                    { cache: 'no-store' }
                );

                if (response.ok) {
                    const data = await response.json();
                    const products = data.data || [];

                    // Transform API data to match ProductCard format
                    const transformed = products.map((product: any) => ({
                        id: product.id.toString(),
                        title: product.name,
                        category: product.productCategories?.[0]?.category?.name || 'Uncategorized',
                        categorySlug: product.productCategories?.[0]?.category?.slug || 'uncategorized',
                        price: product.variants?.[0]?.price || 0,
                        currencySymbol: 'Ksh',
                        image: product.productImages?.[0]?.imageUrl || '/images/placeholder-product.png',
                        rating: 4.5, // Default rating
                        ratingCount: 0,
                        variantId: product.variants?.[0]?.id,
                    }));

                    setBeersSpiritsProducts(transformed);
                }
            } catch (error) {
                console.error('Failed to fetch beers & spirits:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBeersSpirits();
    }, []);

    return (
        <section className="py-16">
            <div className="shop-container px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Explore Our Beers & Spirits
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our most refreshing favorites, straight from the tap to you.
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Loading products...</p>
                    </div>
                )}

                {/* No Products */}
                {!loading && beersSpiritsProducts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-600">No products available</p>
                    </div>
                )}

                {/* Swiper Slider */}
                {!loading && beersSpiritsProducts.length > 0 && (
                    <div className="relative">
                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            spaceBetween={30}
                            slidesPerView={1}
                            loop={true}
                            navigation={{
                                nextEl: '.swiper-button-next-custom',
                                prevEl: '.swiper-button-prev-custom',
                            }}
                            pagination={{
                                clickable: true,
                                el: '.swiper-pagination-custom',
                            }}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                768: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                                1024: {
                                    slidesPerView: 4,
                                    spaceBetween: 30,
                                },
                                1280: {
                                    slidesPerView: 5,
                                    spaceBetween: 30,
                                },
                            }}
                            className="best-sellers-swiper"
                        >
                            {beersSpiritsProducts.map((product) => (
                                <SwiperSlide key={product.id}>
                                    <ProductCard product={product} />
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Custom Navigation Buttons */}
                        <button className="swiper-button-prev-custom absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button className="swiper-button-next-custom absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <div className="flex justify-center mt-8">
                            <Link href="/shop" className="btn-shop-gradient px-16 py-2.5">View All Products</Link>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default BeersSpirits;