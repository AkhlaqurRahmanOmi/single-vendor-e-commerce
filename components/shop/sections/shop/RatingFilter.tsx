"use client";
import { useState } from "react";

interface RatingFilterProps {
  onRatingChange?: (ratings: number[]) => void;
}

export default function RatingFilter({ onRatingChange }: RatingFilterProps) {
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);

  const ratings = [
    { stars: 5, label: "5 & above" },
    { stars: 4, label: "4 & above" },
    { stars: 3, label: "3 & above" },
    { stars: 2, label: "2 & above" },
  ];

  const handleRatingToggle = (rating: number) => {
    const newRatings = selectedRatings.includes(rating)
      ? selectedRatings.filter((r) => r !== rating)
      : [...selectedRatings, rating];

    setSelectedRatings(newRatings);
    onRatingChange?.(newRatings);
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: count }).map((_, i) => (
          <svg
            key={i}
            className="w-4 h-4 text-yellow-400 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm mt-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Ratings</h3>

      <div className="space-y-3">
        {ratings.map((rating) => (
          <label
            key={rating.stars}
            className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
          >
            <input
              type="checkbox"
              checked={selectedRatings.includes(rating.stars)}
              onChange={() => handleRatingToggle(rating.stars)}
              className="w-4 h-4 text-shop-primary border-gray-300 rounded focus:ring-shop-primary"
            />
            <div className="flex items-center gap-2">
              {renderStars(rating.stars)}
              <span className="text-sm text-gray-600">{rating.label}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
