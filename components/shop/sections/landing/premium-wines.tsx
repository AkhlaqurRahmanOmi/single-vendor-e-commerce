"use client";
import CategoryFilter from '@/components/shop/sections/products/CategoryFilter';
import Link from 'next/link';

const PremiumWines = () => {
    // Sample product data with different categories
    const premiumProducts = [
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
        },
        {
            id: "7",
            title: "Whiskey Premium",
            category: "Spirits",
            price: 8500,
            currencySymbol: "Ksh",
            image: "/images/whiskey.png",
            rating: 4.9
        },
        {
            id: "8",
            title: "Vodka Classic",
            category: "Spirits",
            price: 4500,
            currencySymbol: "Ksh",
            image: "/images/vodka.png",
            rating: 4.6
        },
        {
            id: "9",
            title: "Craft Beer IPA",
            category: "Beer",
            price: 1200,
            currencySymbol: "Ksh",
            image: "/images/beer.png",
            rating: 4.3
        },
        {
            id: "10",
            title: "Stout Dark",
            category: "Beer",
            price: 1100,
            currencySymbol: "Ksh",
            image: "/images/stout.png",
            rating: 4.5
        }
    ];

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

                <CategoryFilter
                    products={premiumProducts}
                    showAllTab={true}
                    allTabLabel="All Products"
                    className="max-w-7xl mx-auto"
                />
                <div className="flex justify-center mt-8">
                    <Link href="/products" className="btn-shop-gradient px-16 py-2.5">View All Wines</Link>
                </div>
            </div>
        </section>
    )
}

export default PremiumWines;