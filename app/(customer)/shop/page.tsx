import ShopHeroBanner from "@/components/shop/sections/shop/ShopHeroBanner";
import CategorySidebar from "@/components/shop/sections/shop/CategorySidebar";
import PriceFilter from "@/components/shop/sections/shop/PriceFilter";
import RatingFilter from "@/components/shop/sections/shop/RatingFilter";
import ProductCard from "@/components/shop/global/product-card";
import Pagination from "@/components/shop/sections/shop/Pagination";
import BrowsingHistory from "@/components/shop/sections/shop/BrowsingHistory";

// Server Component - can fetch data from API
export default function ShopPage() {
  // TODO: In production, fetch from your API
  // const products = await fetch('http://your-api/api/v1/products').then(res => res.json());

  // Sample product data
  const products = [
    {
      id: "1",
      title: "Canon 13 Pinot Noir",
      category: "Red Wine",
      price: 4699,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.8,
      ratingCount: 236,
    },
    {
      id: "2",
      title: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      price: 1999,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.6,
      ratingCount: 198,
    },
    {
      id: "3",
      title: "Canon 13 Pinot Noir",
      category: "Red Wine",
      price: 4699,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.9,
      ratingCount: 312,
    },
    {
      id: "4",
      title: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      price: 1999,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.7,
      ratingCount: 156,
    },
    {
      id: "5",
      title: "Canon 13 Pinot Noir",
      category: "Red Wine",
      price: 4699,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.5,
      ratingCount: 223,
    },
    {
      id: "6",
      title: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      price: 1999,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.4,
      ratingCount: 189,
    },
    {
      id: "7",
      title: "Canon 13 Pinot Noir",
      category: "Red Wine",
      price: 4699,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.6,
      ratingCount: 267,
    },
    {
      id: "8",
      title: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      price: 1999,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.5,
      ratingCount: 145,
    },
    {
      id: "9",
      title: "Canon 13 Pinot Noir",
      category: "Red Wine",
      price: 4699,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.8,
      ratingCount: 298,
    },
    {
      id: "10",
      title: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      price: 1999,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.7,
      ratingCount: 176,
    },
    {
      id: "11",
      title: "Canon 13 Pinot Noir",
      category: "Red Wine",
      price: 4699,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.6,
      ratingCount: 234,
    },
    {
      id: "12",
      title: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      price: 1999,
      currencySymbol: "Ksh",
      image: "/images/red-wine.png",
      rating: 4.5,
      ratingCount: 167,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FCF9F4]">
      <div className="shop-container py-8">
        {/* Hero Banner */}
        <ShopHeroBanner />

        {/* Main Layout: Sidebar + Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <aside className="lg:w-[280px] flex-shrink-0">
            <CategorySidebar />
            <PriceFilter />
            <RatingFilter />
          </aside>

          {/* Right Content - Products */}
          <div className="flex-1">
            {/* Header with Sort */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Browse by Shop</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Showing 1-12 of 312 items
                </p>
              </div>

              {/* Sort By Dropdown */}
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent">
                <option value="best-selling">Best Selling</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <Pagination currentPage={1} totalPages={4} />
          </div>
        </div>

        {/* Browsing History */}
        <BrowsingHistory />
      </div>
    </main>
  );
}
