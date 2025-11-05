import ProductImageGallery from "@/components/shop/sections/product-details/ProductImageGallery";
import ProductInfo from "@/components/shop/sections/product-details/ProductInfo";
import ProductDescription from "@/components/shop/sections/product-details/ProductDescription";
import CustomerReviews from "@/components/shop/sections/product-details/CustomerReviews";
import RelatedProducts from "@/components/shop/sections/product-details/RelatedProducts";
import BrowsingHistory from "@/components/shop/sections/shop/BrowsingHistory";

// This would typically come from your API or database
async function getProductData(productId: string) {
  // Mock data for now - replace with actual API call
  return {
    id: productId,
    name: "Stimson Estate Cellars Cabernet Sauvignon",
    category: "Red Wine",
    price: 1999.0,
    currency: "KShs",
    rating: 4.5,
    reviewCount: 208,
    description:
      "This timeless Cabernet Sauvignon is fruit-driven and fresh with a hint of earthiness. Delicious on its own but great with your meal. Pairs perfectly with burgers and steaks. Cabernet pairs well with red meat. Enjoy this Cabernet cool straight from a grilled protein menu.",
    inStock: true,
    images: ["/images/red-wine.png"],
    specifications: {
      category: "Dry Red Wine",
      body: "Full Body",
      aroma: "Berry, Eucalyptus, Oak, Toasty Oak, Caramel Note",
      alcohol: "13.5%",
      region: "Washington State",
      drinkRating: "9 out of 11",
    },
  };
}

async function getRelatedProducts() {
  // Mock data - replace with actual API call
  return [
    {
      id: "1",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      image: "/images/red-wine.png",
      category: "Red Wine",
      price: 1999.0,
      currency: "KShs",
      rating: 4.5,
      reviewCount: 208,
    },
    {
      id: "2",
      name: "Canon 13 Pinot Noir",
      image: "/images/red-wine.png",
      category: "Red Wine",
      price: 4088.0,
      currency: "KShs",
      rating: 4.0,
      reviewCount: 150,
    },
    {
      id: "3",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      image: "/images/red-wine.png",
      category: "Cabernet Sauvignon",
      price: 1299.0,
      currency: "KShs",
      rating: 4.5,
      reviewCount: 180,
    },
    {
      id: "4",
      name: "Canon 13 Pinot Noir",
      image: "/images/red-wine.png",
      category: "Pinot Noir",
      price: 1689.0,
      currency: "KShs",
      rating: 4.2,
      reviewCount: 120,
    },
    {
      id: "5",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      image: "/images/red-wine.png",
      category: "Cabernet Sauvignon",
      price: 895.0,
      currency: "KShs",
      rating: 4.3,
      reviewCount: 95,
    },
  ];
}

async function getReviews() {
  // Mock data - replace with actual API call
  return {
    averageRating: 4.5,
    totalReviews: 208,
    ratingBreakdown: {
      5: 140,
      4: 50,
      3: 10,
      2: 5,
      1: 3,
    },
    reviews: [
      {
        id: "1",
        userName: "James Towell",
        rating: 5,
        date: "3 days ago",
        comment:
          "I'm not really a hardcore wine expert but this one is really good. They say it's fruit-forward and definitely very rich. I could tell that's what one of the description said when I had my first sip. Smooth and balanced, and excellent value.",
        verified: true,
      },
      {
        id: "2",
        userName: "Anita K. Oramo",
        rating: 5,
        date: "5 days ago",
        comment:
          "Truly Exceptional Wine! I love this Wine and was thrilled to find it here online and have it arrive so fast. The bottle, the fragrance - everything looks perfect! And just purchased it. The best of them all. Absolutely amazing. The best around in my opinion of them all items.",
        verified: true,
      },
      {
        id: "3",
        userName: "Brian G. Mondale",
        rating: 4,
        date: "1 week ago",
        comment:
          "It's a very good wine I like the price. Though I was still looking for something a bit stronger in flavor and a bit more complex, still it was a bargain considering it's one of the better Cabernets around the price point. Let me know you're getting excellent content and some well-made wine when you get it.",
        verified: true,
      },
      {
        id: "4",
        userName: "John K. Adamu",
        rating: 5,
        date: "1 week ago",
        comment:
          "An absolutely favorite Pinot Grigio weekend drink. My dad always buys a second or sixth bottle when he finds it, then he's always drinking dry drinks and I am always getting frustrated and I haven't really been trying anything too heavy dry. But when we'll have some amazing dry drinks ready to try, our friends enjoy it. It's a must-have.",
        verified: false,
      },
      {
        id: "5",
        userName: "Peter K. Wantuchi",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Excellent bottle it was offered with an extremely consistent to me then measure price range there was any way. By the measure I may also save some money on the selection of them for enjoying a lot better dinner of them the price was a win...",
        verified: true,
      },
    ],
  };
}

async function getDescriptionSections() {
  return [
    {
      title: "Cabernet Sauvignon Grape Variety",
      content:
        "Cabernet Sauvignon is one of the world's most widely recognized red wine grape varieties. It is grown in nearly every major wine producing country among a diverse spectrum of climates from Canada's Okanagan Valley to Lebanon's Beqaa Valley. Cabernet Sauvignon became internationally recognized through its prominence in Bordeaux wines where it is often blended with Merlot and Cabernet Franc. From France and Spain, the grape spread across Europe and to the New World where it found new homes in places like California's Santa Cruz Mountains, Paso Robles, Napa Valley, New Zealand's Hawke's Bay, Australia's Margaret River and Coonawarra regions, and Chile's Maipo Valley and Colchagua.",
    },
    {
      title: "Stimson Estate Cellars",
      content:
        "Stimson Estate Wines comes from one of the Favorite grapes. Stimson Estate Vineyards is a Washington State vineyard family that started their wine grapes since their ancestors established the original place in part of Washington. The Stimsons were focused on really good value which becomes our amazing grapes and estate wines really stand out. The people running these things are outstanding.",
    },
    {
      title: "Washington State",
      content:
        "Washington State is the second largest wine-producing state in the US. The area's temperatures stay relatively nice and stable for growing the best grapes in wine.",
    },
    {
      title: "Buy Wine Wholesale in Kenya",
      content:
        "We sell our wines at wholesale or in bulk in Kenya & provide Wine special offers and more. Wine bottles are also sold one on one or delivered to you personally with our great deal prices for all great alcohol store, best shop price gets to you and purchasing can be made as easy as one click by delivering the right wine for your establishment and shop from our easy to buy system.",
    },
  ];
}

export default async function ProductDetailPage({
  params,
}: {
  params: { productId: string; category: string };
}) {
  const product = await getProductData(params.productId);
  const relatedProducts = await getRelatedProducts();
  const reviewsData = await getReviews();
  const descriptionSections = await getDescriptionSections();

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
            href={`/shop/${params.category}`}
            className="hover:text-shop-primary"
          >
            {params.category}
          </a>
          <span>/</span>
          <span className="text-gray-900">
            {product.name.split(" ").slice(0, 3).join(" ")}...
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
            <ProductInfo product={product} />
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <ProductDescription sections={descriptionSections} />
        </div>

        {/* Related Products */}
        <RelatedProducts title="Related Products" products={relatedProducts} />

        {/* Customer Reviews */}
        <div className="bg-white rounded-lg shadow-sm p-8 my-8">
          <CustomerReviews
            averageRating={reviewsData.averageRating}
            totalReviews={reviewsData.totalReviews}
            reviews={reviewsData.reviews}
            ratingBreakdown={reviewsData.ratingBreakdown}
          />
        </div>

        {/* Top Rated Products */}
        <RelatedProducts
          title="Top Rated Products"
          products={relatedProducts}
        />

        {/* Browsing History */}
        <div className="my-8">
          <BrowsingHistory />
        </div>
      </div>
    </div>
  );
}
