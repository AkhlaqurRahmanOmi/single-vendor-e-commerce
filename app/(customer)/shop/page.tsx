import ShopHeroBanner from "@/components/shop/sections/shop/ShopHeroBanner";
import CategorySidebar from "@/components/shop/sections/shop/CategorySidebar";
import PriceFilter from "@/components/shop/sections/shop/PriceFilter";
import RatingFilter from "@/components/shop/sections/shop/RatingFilter";
import SortByDropdown from "@/components/shop/sections/shop/SortByDropdown";
import ProductCard from "@/components/shop/global/product-card";
import Pagination from "@/components/shop/sections/shop/Pagination";
import BrowsingHistory from "@/components/shop/sections/shop/BrowsingHistory";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

// Server Component - fetches data from API
export default async function ShopPage({
  searchParams,
}: {
  // Can resolve to URLSearchParams or a plain object depending on runtime
  searchParams: Promise<any>;
}) {
  // Next.js 16: unwrap the Promise-based dynamic API
  const sp = await searchParams as any;

  // Helper: read value from URLSearchParams or plain object
  const read = (key: string): string | undefined => {
    if (sp && typeof sp.get === 'function') return sp.get(key) ?? undefined;
    return sp?.[key] ?? undefined;
  };

  // Read params safely
  const page = parseInt(read('page') || '1');
  const categoryId = read('category');
  const minPrice = read('minPrice');
  const maxPrice = read('maxPrice');
  const maxRating = read('maxRating');
  const sortBy = read('sortBy') || 'newest';
  const search = read('search');

  // Build query parameters
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: '12',
    isActive: 'true', // Only show active products to customers
  });

  if (categoryId) queryParams.append('categoryId', categoryId);
  if (minPrice) queryParams.append('minPrice', minPrice);
  if (maxPrice) queryParams.append('maxPrice', maxPrice);
  if (maxRating) queryParams.append('maxRating', maxRating);
  if (search) queryParams.append('search', search);

  // Map UI sort to API format; unsupported options fall back safely
  switch (sortBy) {
    case 'price-low-high':
      queryParams.append('sortBy', 'price');
      queryParams.append('sortOrder', 'asc');
      break;
    case 'price-high-low':
      queryParams.append('sortBy', 'price');
      queryParams.append('sortOrder', 'desc');
      break;
    case 'newest':
      queryParams.append('sortBy', 'createdAt');
      queryParams.append('sortOrder', 'desc');
      break;
    // 'best-selling' and 'rating' not supported by backend yet
    // Fall back to newest
    default:
      queryParams.append('sortBy', 'createdAt');
      queryParams.append('sortOrder', 'desc');
      break;
  }

  // Fetch products from API
  let products: any[] = [];
  let totalProducts = 0;
  let totalPages = 1;
  let error = null;

  try {
    const apiUrl = `${API_BASE_URL}/catalog/products?${queryParams.toString()}`;
    console.log('🔍 Fetching from API:', apiUrl);

    const response = await fetch(apiUrl, {
      cache: 'no-store', // Don't cache for fresh data
    });

    console.log('📡 API Response Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error Response:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('✅ Products fetched:', data.data?.length || 0);
    products = data.data || [];
    totalProducts = data.meta?.total || 0;
    totalPages = data.meta?.totalPages || 1;

    // Debug: log rating-related keys for the first product
    if (products[0]) {
      const p0 = products[0];
      console.log('🧪 Rating fields sample:', {
        averageRating: p0.averageRating,
        rating: p0.rating,
        ratingCount: p0.ratingCount,
        reviewsCount: p0.reviewsCount,
        statistics: p0.statistics,
        reviewStats: p0.reviewStats,
      });
    }
  } catch (err: any) {
    console.error('Failed to fetch products:', err.message);
    error = 'Failed to load products';
  }

  // If list lacks rating fields, enrich from statistics endpoint for visible page
  let enrichedProducts = products;
  try {
    const needEnrichment = products.some((p) => p.averageRating == null && p.rating == null && !(p.statistics && p.statistics.averageRating));
    if (needEnrichment) {
      enrichedProducts = await Promise.all(
        products.map(async (p) => {
          try {
            const res = await fetch(`${API_BASE_URL}/reviews/products/${p.id}/statistics`, { cache: 'no-store' });
            if (res.ok) {
              const js = await res.json();
              const stats = js?.data || null;
              return {
                ...p,
                averageRating: stats?.averageRating ?? p.averageRating ?? p.rating ?? null,
                ratingCount: stats?.totalReviews ?? p.ratingCount ?? p.reviewsCount ?? null,
                statistics: stats ?? p.statistics,
              };
            }
          } catch (e) {}
          return p;
        })
      );
    }
  } catch {}

  // Transform products to match ProductCard format
  const transformedProducts = enrichedProducts.map((product) => {
    const categoryData = product.productCategories?.[0]?.category;
    const categoryName = categoryData?.name || 'Uncategorized';
    const categorySlug = categoryData?.slug || 'uncategorized';

    return {
      id: product.id.toString(),
      title: product.name,
      category: categoryName,
      categorySlug: categorySlug,
      price: product.variants?.[0]?.price ?? 0,
      currencySymbol: 'Ksh',
      image: product.productImages?.[0]?.imageUrl || '/images/placeholder-product.png',
      rating: product.averageRating ?? product.rating ?? 0,
      ratingCount: product.ratingCount ?? 0,
      variantId: product.variants?.[0]?.id,
    };
  });

  return (
    <main className="min-h-screen bg-[#FCF9F4]">
      <div className="shop-container py-8">
        {/* Hero Banner */}
        <ShopHeroBanner />

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-center">
            {error}. Please make sure the backend server is running at {API_BASE_URL}
          </div>
        )}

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
                  Showing {(page - 1) * 12 + 1}-{Math.min(page * 12, totalProducts)} of {totalProducts} items
                </p>
              </div>

              {/* Sort By Dropdown */}
              <div className="w-full sm:w-auto">
                <SortByDropdown currentValue={sortBy} />
              </div>
            </div>

            {/* Product Grid */}
            {transformedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {transformedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination currentPage={page} totalPages={totalPages} />
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products found</p>
                <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>

        {/* Browsing History */}
        <BrowsingHistory />
      </div>
    </main>
  );
}
