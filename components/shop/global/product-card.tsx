import { RatingStar } from "@/components/shop/atoms/RatingStar";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../svgs/cart";
import { HeartIcon } from "@heroicons/react/24/outline";

interface Product {
    id: string;
    title: string;
    category: string;
    price: number;
    currencySymbol: string;
    image: string;
    rating: number;
}

const ProductCard = ({ product }: { product: Product }) => {
    return (
        <Link href={`/shop/${product.category.toLowerCase().replace(/\s+/g, '-')}/${product.id}`}>
            <div className="bg-white! overflow-hidden rounded-lg border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="overflow-hidden relative group">
                    <Image src={product.image || "/images/red-wine.png"} alt={product.title} width={256} height={258} className="aspect-256/258 w-full h-full object-cover" />
                <div className="absolute top-0 left-0 w-fit h-fit bg-white text-shop-primary px-3 py-1">
                    <span className="text-shop-primary text-sm uppercase">5% off</span>
                </div>
                <div className="absolute top-0 right-0 w-fit h-fit bg-white text-shop-primary px-3 py-1">
                    <span className="text-shop-secondary text-sm uppercase">SALE</span>
                </div>
                <div className="absolute top-0 left-0 w-full h-full bg-white/60 backdrop-blur-[5px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white/10 backdrop-blur-sm text-shop-primary px-8 py-4 max-w-max">
                        <HeartIcon className="size-8" />
                    </button>
                    <button className="bg-shop-primary text-white px-8 py-4 max-w-max">
                        <CartIcon className="text-white" />
                    </button>                    
                </div>
            </div>
            <div className="py-3.5">
                <h2 className="text-center tetx-base font-bold mb-1.5">{product.title}</h2>
                <p className="text-center text-sm text-gray-500">{product.category}</p>
                <div className="flex items-center justify-center gap-1 mt-3.5 mb-1.5">
                    <div className="flex items-center justify-center gap-1=0.5">
                    {Array.from({ length: 5 }).map((_, i) => {
                        const diff = product.rating - i;
                        const variant = diff >= 1 ? 'filled' : diff >= 0.5 ? 'half' : 'empty';
                        return <RatingStar key={i} size="sm" variant={variant as any} />;
                    })}
                    </div>
                    <span className="text-sm text-gray-500">{product.rating.toFixed(1)}</span>
                </div>
                <div className="text-center text-base font-bold text-shop-primary flex gap-1 items-center justify-center">
                    {product.currencySymbol}
                    <span>{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
            </div>
            </div>
        </Link>
    )
}

export default ProductCard;