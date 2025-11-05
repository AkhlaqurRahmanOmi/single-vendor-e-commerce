"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import ProductCard from '@/components/shop/global/product-card';
import Link from 'next/link';

const BeersSpirits = () => {
    // Sample product data
    const beersSpiritsProducts = [
        {
            id: "1",
            title: "Cabernet Sauvignon Reserve",
            category: "Red Wine",
            price: 4500,
            currencySymbol: "Ksh",
            image: "/images/red-wine.png",
            rating: 4.8
        },
        {
            id: "2",
            title: "Chardonnay Classic",
            category: "White Wine",
            price: 3800,
            currencySymbol: "Ksh",
            image: "/images/white-wine.png",
            rating: 4.6
        },
        {
            id: "3",
            title: "Pinot Noir Premium",
            category: "Red Wine",
            price: 5200,
            currencySymbol: "Ksh",
            image: "/images/red-wine.png",
            rating: 4.9
        },
        {
            id: "4",
            title: "Sauvignon Blanc",
            category: "White Wine",
            price: 3500,
            currencySymbol: "Ksh",
            image: "/images/white-wine.png",
            rating: 4.7
        },
        {
            id: "5",
            title: "Merlot Heritage",
            category: "Red Wine",
            price: 4200,
            currencySymbol: "Ksh",
            image: "/images/red-wine.png",
            rating: 4.5
        },
        {
            id: "6",
            title: "Riesling Sweet",
            category: "Sweet Wine",
            price: 3200,
            currencySymbol: "Ksh",
            image: "/images/sweet-wine.png",
            rating: 4.4
        }
    ];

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

                {/* Swiper Slider */}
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
                        <Link href="/products" className="btn-shop-gradient px-16 py-2.5">View All Products</Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BeersSpirits;