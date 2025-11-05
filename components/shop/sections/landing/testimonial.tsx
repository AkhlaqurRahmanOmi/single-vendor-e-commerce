"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import TestimonialCard from '@/components/shop/global/testimonial-card';

const BeersSpirits = () => {
    // Sample product data
    const testimonials = [
        {
            id: 1,
            name: "John Doe",
            position: "CEO",
            image: "/images/red-wine.png",
            testimonial: "I've never experienced such a smooth and personalized service before. The wine lounge ambience, the staff, and the selection — everything felt world-class. Definitely my go-to for fine wines in Kenya.",
            rating: 4.8
        },
        {
            id: 2,
            name: "Jane Doe",
            position: "CEO",
            image: "/images/red-wine.png",
            testimonial: "I've never experienced such a smooth and personalized service before. The wine lounge ambience, the staff, and the selection — everything felt world-class. Definitely my go-to for fine wines in Kenya.",
            rating: 4.6
        },
        {
            id: 3,
            name: "John Doe",
            position: "CEO",
            image: "/images/red-wine.png",
            testimonial: "I've never experienced such a smooth and personalized service before. The wine lounge ambience, the staff, and the selection — everything felt world-class. Definitely my go-to for fine wines in Kenya.",
            rating: 4.9
        },
        {
            id: 4,
            name: "John Doe",
            position: "CEO",
            image: "/images/red-wine.png",
            testimonial: "I've never experienced such a smooth and personalized service before. The wine lounge ambience, the staff, and the selection — everything felt world-class. Definitely my go-to for fine wines in Kenya.",
            rating: 4.7
        },
        {
            id: 5,
            name: "Merlot Heritage",
            position: "CEO",
            image: "/images/red-wine.png",
            testimonial: "I've never experienced such a smooth and personalized service before. The wine lounge ambience, the staff, and the selection — everything felt world-class. Definitely my go-to for fine wines in Kenya.",
            rating: 4.5
        },
        {
            id: 6,
            name: "John Doe",
            position: "CEO",
            image: "/images/red-wine.png",
            testimonial: "I’ve never experienced such a smooth and personalized service before. The wine lounge ambience, the staff, and the selection — everything felt world-class. Definitely my go-to for fine wines in Kenya.",
            rating: 4.4
        }
    ];

    return (
        <section className="py-16">
            <div className="shop-container px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Loved by Our Customers
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Every bottle shared, every moment remembered — here’s what they say about us.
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
                                slidesPerView: 2,
                                spaceBetween: 30,
                            },
                        }}
                        className="best-sellers-swiper"
                    >
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id}>
                                <TestimonialCard testimonial={testimonial} />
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
                </div>
            </div>
        </section>
    )
}

export default BeersSpirits;