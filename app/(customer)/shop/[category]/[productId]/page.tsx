import ProductImageGallery from "@/components/shop/sections/product-details/ProductImageGallery";
import ProductInfo from "@/components/shop/sections/product-details/ProductInfo";
import ProductDescription from "@/components/shop/sections/product-details/ProductDescription";
import CustomerReviews from "@/components/shop/sections/product-details/CustomerReviews";
import RelatedProducts from "@/components/shop/sections/product-details/RelatedProducts";
import BrowsingHistory from "@/components/shop/sections/shop/BrowsingHistory";
import { notFound } from "next/navigation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

// Fetch product reviews and statistics
async function getReviewsData(productId: string) {
  try {
    const [reviewsRes, statsRes] = await Promise.all([
      fetch(`${API_BASE_URL}/reviews/products/${productId}?page=1&limit=10`, {
        cache: 'no-store',
      }),
      fetch(`${API_BASE_URL}/reviews/products/${productId}/statistics`, {
        cache: 'no-store',
      }),
    ]);

    const reviewsData = reviewsRes.ok ? await reviewsRes.json() : { data: [] };
    const statsData = statsRes.ok ? await statsRes.json() : null;

    return {
      reviews: reviewsData.data || [],
      statistics: statsData?.data || null,
    };
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    return {
      reviews: [],
      statistics: null,
    };
  }
}

// Fetch product data from API
async function getProductData(productId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/catalog/products/${productId}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`API error: ${response.status}`);
    }

    const json = await response.json();
    const product = json?.data ?? json; // Support both wrapped and direct responses

    // Extract category information
    const categoryData = product.productCategories?.[0]?.category;
    const categoryName = categoryData?.name || 'Uncategorized';
    const parentCategoryName = categoryData?.parent?.name;
    const categorySlug = categoryData?.slug || '';

    // Get product attributes
    const attributes: any = {};
    if (product.productAttributes && Array.isArray(product.productAttributes)) {
      product.productAttributes.forEach((attr: any) => {
        attributes[attr.name] = attr.value;
      });
    }

    // Calculate inventory quantity from variantInventories
    const inventoryQuantity = product.variants?.[0]?.variantInventories?.reduce(
      (sum: number, inv: any) => sum + (inv.quantity || 0),
      0
    ) || 0;

    return {
      id: product.id,
      name: product.name,
      category: categoryName,
      parentCategory: parentCategoryName,
      categorySlug: categorySlug,
      categoryId: categoryData?.id,
      price: product.variants?.[0]?.price || 0,
      currency: 'KShs',
      rating: 4.5, // TODO: Connect to reviews API
      reviewCount: 0, // TODO: Connect to reviews API
      description: product.description,
      inStock: inventoryQuantity > 0,
      stockQuantity: inventoryQuantity,
      variantId: product.variants?.[0]?.id,
      images: product.productImages?.map((img: any) => img.imageUrl) || ['/images/placeholder-product.png'],
      sku: product.variants?.[0]?.sku || '',
      specifications: {
        category: categoryName,
        body: attributes['Body'] || 'N/A',
        aroma: attributes['Aroma'] || 'N/A',
        alcohol: attributes['Alcohol Content'] || 'N/A',
        region: attributes['Region'] || 'N/A',
        wineCategory: attributes['Wine Category'] || attributes['Beer Type'] || attributes['Spirit Type'] || 'N/A',
        vintage: attributes['Vintage'] || 'N/A',
      },
    };
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
}

// Fetch related products from same category
async function getRelatedProducts(categoryId?: number, currentProductId?: number) {
  if (!categoryId) return [];

  try {
    const queryParams = new URLSearchParams({
      categoryId: categoryId.toString(),
      limit: '5',
      isActive: 'true',
    });

    const response = await fetch(`${API_BASE_URL}/catalog/products?${queryParams.toString()}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const products = data.data || [];

    // Filter out current product and transform
    return products
      .filter((p: any) => p.id !== currentProductId)
      .slice(0, 5)
      .map((product: any) => ({
        id: product.id.toString(),
        name: product.name,
        image: product.productImages?.[0]?.imageUrl || '/images/placeholder-product.png',
        category: product.productCategories?.[0]?.category?.name || 'Uncategorized',
        price: product.variants?.[0]?.price || 0,
        currency: 'KShs',
        rating: 4.5, // TODO: Connect to reviews API
        reviewCount: 0, // TODO: Connect to reviews API
      }));
  } catch (error) {
    console.error('Failed to fetch related products:', error);
    return [];
  }
}


// Description sections - can be static or from CMS later
async function getDescriptionSections(productName: string, category: string) {
  return [
    {
      title: "Product Information",
      content: `${productName} is a quality product carefully selected for our customers. We ensure the best quality and authentic products are delivered to you.`,
    },
    {
      title: "Category Details",
      content: `This product belongs to our ${category} category, known for its exceptional quality and customer satisfaction.`,
    },
    {
      title: "Buy Wine Wholesale in Kenya",
      content:
        "We sell our wines at wholesale or in bulk in Kenya & provide Wine special offers and more. Wine bottles are also sold one on one or delivered to you personally with our great deal prices for all great alcohol store, best shop price gets to you and purchasing can be made as easy as one click by delivering the right wine for your establishment and shop from our easy to buy system.",
    },
  ];
}

export default async function ProductDetailPage(props: {
  params: Promise<{ productId: string; category: string }>;
}) {
  // Await params (Next.js 15+ requirement)
  const params = await props.params;

  const product = await getProductData(params.productId);

  // If product not found, show 404
  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(
    product.categoryId,
    product.id
  );
  const reviewsData = await getReviewsData(params.productId);
  const descriptionSections = await getDescriptionSections(product.name, product.category);

  // Update product with real review data
  const productWithReviews = {
    ...product,
    rating: reviewsData.statistics?.averageRating || 0,
    reviewCount: reviewsData.statistics?.totalReviews || 0,
  };

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <a href="/" className="hover:text-shop-primary">
            Home
          </a>
          <span>/</span>
          <a href="/shop" className="hover:text-shop-primary">
            Shop
          </a>
          <span>/</span>
          <a
            href={`/shop?category=${product.categoryId}`}
            className="hover:text-shop-primary"
          >
            {product.parentCategory || product.category}
          </a>
          <span>/</span>
          <span className="text-gray-900">
            {(product.name || '').length > 40 ? (product.name || '').substring(0, 40) + '...' : (product.name || 'Product')}
          </span>
        </nav>

        {/* Product Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Image Gallery */}
            <ProductImageGallery
              images={product.images}
              productName={product.name}
            />

            {/* Right: Product Info */}
            <ProductInfo product={productWithReviews} />
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <ProductDescription sections={descriptionSections} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <RelatedProducts title="Related Products" products={relatedProducts} />
        )}

        {/* Customer Reviews */}
        {(reviewsData.reviews.length > 0 || reviewsData.statistics) && (
          <div className="bg-white rounded-lg shadow-sm p-8 my-8">
            <CustomerReviews
              averageRating={reviewsData.statistics?.averageRating || 0}
              totalReviews={reviewsData.statistics?.totalReviews || 0}
              reviews={reviewsData.reviews.map((review: any) => ({
                id: review.id.toString(),
                userName: review.userName,
                rating: review.rating,
                date: new Date(review.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                }),
                comment: review.comment,
                verified: review.verified,
              }))}
              ratingBreakdown={reviewsData.statistics?.ratingDistribution || {
                5: 0,
                4: 0,
                3: 0,
                2: 0,
                1: 0,
              }}
            />
          </div>
        )}

        {/* Browsing History */}
        <div className="my-8">
          <BrowsingHistory />
        </div>
      </div>
    </div>
  );
}
