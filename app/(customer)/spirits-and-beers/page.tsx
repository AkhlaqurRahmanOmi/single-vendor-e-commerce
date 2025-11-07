import SortByDropdown from "@/components/shop/sections/shop/SortByDropdown";
import ProductCard from "@/components/shop/global/product-card";
import Pagination from "@/components/shop/sections/shop/Pagination";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
const SPIRITS_CATEGORY_ID = 37; // Spirits parent category
const BEERS_CATEGORY_ID = 38; // Beers parent category

// Server Component - fetches data from API
export default async function SpiritsAndBeersPage({
  searchParams,
}: {
  searchParams: Promise<any>;
}) {
  const sp = await searchParams as any;

  // Helper: read value from URLSearchParams or plain object
  const read = (key: string): string | undefined => {
    if (sp && typeof sp.get === 'function') return sp.get(key) ?? undefined;
    return sp?.[key] ?? undefined;
  };

  // Read params
  const page = parseInt(read('page') || '1');
  const sortBy = read('sortBy') || 'newest';
  const search = read('search');

  // Build base query parameters
  const buildQueryParams = (categoryId: number, itemsPerPage: number) => {
    const params = new URLSearchParams({
      page: '1', // Fetch all from page 1 to merge
      limit: itemsPerPage.toString(),
      isActive: 'true',
      categoryId: categoryId.toString(),
    });

    if (search) params.append('search', search);

    // Map UI sort to API format
    switch (sortBy) {
      case 'price-low-high':
        params.append('sortBy', 'price');
        params.append('sortOrder', 'asc');
        break;
      case 'price-high-low':
        params.append('sortBy', 'price');
        params.append('sortOrder', 'desc');
        break;
      case 'newest':
        params.append('sortBy', 'createdAt');
        params.append('sortOrder', 'desc');
        break;
      default:
        params.append('sortBy', 'createdAt');
        params.append('sortOrder', 'desc');
        break;
    }

    return params;
  };

  // First, fetch categories to get subcategory IDs
  let subcategoryIds: number[] = [];
  try {
    const categoriesResponse = await fetch(`${API_BASE_URL}/catalog/categories`, { cache: 'no-store' });
    if (categoriesResponse.ok) {
      const categoriesData = await categoriesResponse.json();

      // Find Spirits and Beers parent categories
      const spiritsCategory = categoriesData.data?.find((cat: any) => cat.id === SPIRITS_CATEGORY_ID);
      const beersCategory = categoriesData.data?.find((cat: any) => cat.id === BEERS_CATEGORY_ID);

      // Collect all subcategory IDs
      if (spiritsCategory?.children) {
        subcategoryIds.push(...spiritsCategory.children.map((child: any) => child.id));
      }
      if (beersCategory?.children) {
        subcategoryIds.push(...beersCategory.children.map((child: any) => child.id));
      }
    }
  } catch (err) {
    console.error('Failed to fetch categories:', err);
  }

  // Fetch products from all subcategories
  let allProducts: any[] = [];
  let error = null;

  try {
    if (subcategoryIds.length > 0) {
      // Fetch products from all subcategories
      const fetchPromises = subcategoryIds.map(async (catId) => {
        const params = buildQueryParams(catId, 100);
        params.set('categoryId', catId.toString());

        const response = await fetch(`${API_BASE_URL}/catalog/products?${params.toString()}`, { cache: 'no-store' });
        if (response.ok) {
          const data = await response.json();
          return data.data || [];
        }
        return [];
      });

      const results = await Promise.all(fetchPromises);
      allProducts = results.flat();

      // Sort combined results based on sortBy
      allProducts.sort((a, b) => {
        switch (sortBy) {
          case 'price-low-high':
            return (a.variants?.[0]?.price || 0) - (b.variants?.[0]?.price || 0);
          case 'price-high-low':
            return (b.variants?.[0]?.price || 0) - (a.variants?.[0]?.price || 0);
          case 'newest':
          default:
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
      });
    }
  } catch (err: any) {
    console.error('Failed to fetch spirits & beers:', err.message);
    error = 'Failed to load products';
  }

  // Implement client-side pagination
  const totalProducts = allProducts.length;
  const itemsPerPage = 12;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = allProducts.slice(startIndex, endIndex);

  // Transform products to match ProductCard format
  const transformedProducts = paginatedProducts.map((product) => {
    const categoryData = product.productCategories?.[0]?.category;
    const categoryName = categoryData?.name || 'Product';
    const categorySlug = categoryData?.slug || 'product';

    return {
      id: product.id.toString(),
      title: product.name,
      category: categoryName,
      categorySlug: categorySlug,
      price: product.variants?.[0]?.price ?? 0,
      currencySymbol: 'Ksh',
      image: product.productImages?.[0]?.imageUrl || '/images/placeholder-product.png',
      rating: 4.5,
      ratingCount: 0,
      variantId: product.variants?.[0]?.id,
    };
  });

  return (
    <main className="min-h-screen bg-[#FCF9F4]">
      <div className="shop-container py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <a href="/" className="hover:text-shop-primary">Home</a>
          <span>/</span>
          <span className="text-gray-900">Spirits & Beers</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-800 rounded-lg p-8 md:p-12 mb-8 text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Explore Spirits & Craft Beers
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl">
            Discover premium spirits and refreshing craft beers. From smooth whiskeys to
            hoppy IPAs, find your perfect pour.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-center">
            {error}
          </div>
        )}

        {/* Header with Sort */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Spirits & Beers Collection</h2>
            <p className="text-sm text-gray-500 mt-1">
              Showing {startIndex + 1}-{Math.min(endIndex, totalProducts)} of {totalProducts} products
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
            <div className="mt-8">
              <Pagination currentPage={page} totalPages={totalPages} />
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found</p>
            <p className="text-gray-500 text-sm mt-2">Check back soon for new arrivals</p>
          </div>
        )}
      </div>
    </main>
  );
}
