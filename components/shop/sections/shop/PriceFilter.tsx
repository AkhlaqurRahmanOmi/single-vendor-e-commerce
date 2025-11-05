"use client";
import { useState } from "react";

interface PriceFilterProps {
  onPriceChange?: (min: number, max: number) => void;
}

export default function PriceFilter({ onPriceChange }: PriceFilterProps) {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(28000);

  const handleMinChange = (value: number) => {
    setMinPrice(value);
    onPriceChange?.(value, maxPrice);
  };

  const handleMaxChange = (value: number) => {
    setMaxPrice(value);
    onPriceChange?.(minPrice, value);
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm mt-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Filter by</h3>

      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-gray-700 mb-2 block">Price</span>

          {/* Min Price Slider */}
          <div className="mb-4">
            <input
              type="range"
              min="0"
              max="28000"
              step="500"
              value={minPrice}
              onChange={(e) => handleMinChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-shop-primary"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Min: Ksh {minPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* Max Price Slider */}
          <div>
            <input
              type="range"
              min="0"
              max="28000"
              step="500"
              value={maxPrice}
              onChange={(e) => handleMaxChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-shop-primary"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Max: Ksh {maxPrice.toLocaleString()}</span>
            </div>
          </div>
        </label>

        {/* Price Range Display */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <span className="text-sm text-gray-600">Range:</span>
          <span className="text-sm font-semibold text-gray-900">
            Ksh {minPrice.toLocaleString()} - Ksh {maxPrice.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
