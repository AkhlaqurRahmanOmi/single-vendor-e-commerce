"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function PriceFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(28000);

  // Initialize from URL params
  useEffect(() => {
    const urlMin = searchParams.get('minPrice');
    const urlMax = searchParams.get('maxPrice');

    if (urlMin) setMinPrice(parseInt(urlMin));
    if (urlMax) setMaxPrice(parseInt(urlMax));
  }, []);

  const applyFilter = () => {
    const params = new URLSearchParams(searchParams.toString());

    // Only add params if they're not default values
    if (minPrice > 0) {
      params.set('minPrice', minPrice.toString());
    } else {
      params.delete('minPrice');
    }

    if (maxPrice < 28000) {
      params.set('maxPrice', maxPrice.toString());
    } else {
      params.delete('maxPrice');
    }

    // Reset to page 1 when changing filter
    params.set('page', '1');

    router.push(`/shop?${params.toString()}`);
  };

  const resetFilter = () => {
    setMinPrice(0);
    setMaxPrice(28000);

    const params = new URLSearchParams(searchParams.toString());
    params.delete('minPrice');
    params.delete('maxPrice');
    params.set('page', '1');

    router.push(`/shop?${params.toString()}`);
  };

  const hasActiveFilter = minPrice > 0 || maxPrice < 28000;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm mt-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Filter by Price</h3>

      <div className="space-y-4">
        {/* Min Price Slider */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Minimum Price
          </label>
          <input
            type="range"
            min="0"
            max="28000"
            step="500"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-shop-primary"
          />
          <div className="text-xs text-gray-500 mt-1">
            Ksh {minPrice.toLocaleString()}
          </div>
        </div>

        {/* Max Price Slider */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Maximum Price
          </label>
          <input
            type="range"
            min="0"
            max="28000"
            step="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-shop-primary"
          />
          <div className="text-xs text-gray-500 mt-1">
            Ksh {maxPrice.toLocaleString()}
          </div>
        </div>

        {/* Price Range Display */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <span className="text-sm text-gray-600">Range:</span>
          <span className="text-sm font-semibold text-gray-900">
            Ksh {minPrice.toLocaleString()} - Ksh {maxPrice.toLocaleString()}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={applyFilter}
            className="flex-1 px-4 py-2 bg-shop-primary text-white rounded-lg hover:bg-shop-primary/90 transition-colors text-sm font-medium"
          >
            Apply Filter
          </button>
          {hasActiveFilter && (
            <button
              onClick={resetFilter}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
