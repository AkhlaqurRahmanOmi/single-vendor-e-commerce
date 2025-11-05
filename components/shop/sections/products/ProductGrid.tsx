import ProductCard from "@/components/shop/global/product-card";

interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  currencySymbol: string;
  image: string;
  rating: number;
}

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
