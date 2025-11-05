"use client";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useRef } from "react";

interface BrowsingHistoryProduct {
  id: number;
  name: string;
  category: string;
  image: string;
}

interface BrowsingHistoryProps {
  products?: BrowsingHistoryProduct[];
}

export default function BrowsingHistory({ products }: BrowsingHistoryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Sample browsing history data
  const historyProducts: BrowsingHistoryProduct[] = products || [
    {
      id: 1,
      name: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      image: "/images/red-wine.png",
    },
    {
      id: 2,
      name: "Canon 13 Pinot Noir",
      category: "Red Wine",
      image: "/images/red-wine.png",
    },
    {
      id: 3,
      name: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      image: "/images/red-wine.png",
    },
    {
      id: 4,
      name: "Canon 13 Pinot Noir",
      category: "Red Wine",
      image: "/images/red-wine.png",
    },
    {
      id: 5,
      name: "Simonsig Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      image: "/images/red-wine.png",
    },
    {
      id: 6,
      name: "Canon 13 Pinot Noir",
      category: "Red Wine",
      image: "/images/red-wine.png",
    },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (historyProducts.length === 0) return null;

  return (
    <div className="mt-16 mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
        Your Browsing History
      </h2>

      <div className="relative">
        {/* Scroll Left Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeftIcon className="w-6 h-6 text-gray-600" />
        </button>

        {/* Products Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-12"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {historyProducts.map((product) => (
            <div
              key={product.id}
              className="flex-none w-[180px] bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="relative h-[180px] bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
                  {product.name}
                </p>
                <p className="text-xs text-gray-500">{product.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Right Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRightIcon className="w-6 h-6 text-gray-600" />
        </button>
      </div>
    </div>
  );
}
