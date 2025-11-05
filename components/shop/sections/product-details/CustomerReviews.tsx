"use client";
import { useState } from "react";
import Image from "next/image";

interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verified?: boolean;
}

interface CustomerReviewsProps {
  averageRating: number;
  totalReviews: number;
  reviews: Review[];
  ratingBreakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export default function CustomerReviews({
  averageRating,
  totalReviews,
  reviews,
  ratingBreakdown,
}: CustomerReviewsProps) {
  const [sortBy, setSortBy] = useState("Top recent");

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating)
                ? "text-yellow-400 fill-current"
                : "text-gray-300 fill-current"
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  const calculatePercentage = (count: number) => {
    return totalReviews > 0 ? (count / totalReviews) * 100 : 0;
  };

  return (
    <div className="bg-white py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Customer Reviews
        </h2>
        <div className="text-sm text-gray-600">
          1-6 of {totalReviews} reviews
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Rating Summary */}
        <div className="lg:col-span-1">
          <div className="space-y-4">
            {/* Average Rating */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                {renderStars(averageRating)}
                <span className="text-2xl font-bold text-gray-900">
                  {averageRating.toFixed(1)} out of 5
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Based on {totalReviews} ratings
              </p>
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingBreakdown[star as keyof typeof ratingBreakdown];
                const percentage = calculatePercentage(count);
                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 w-12">
                      {star} star
                    </span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">
                      {Math.round(percentage)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Write Review Button */}
          <button className="w-full mt-6 py-3 px-6 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Write a review
          </button>
        </div>

        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sort Dropdown */}
          <div className="flex items-center justify-between">
            <label htmlFor="sort" className="text-sm font-medium text-gray-700">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary"
            >
              <option>Top recent</option>
              <option>Most helpful</option>
              <option>Highest rating</option>
              <option>Lowest rating</option>
            </select>
          </div>

          {/* Individual Reviews */}
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-gray-200 pb-6">
              <div className="flex items-start gap-4">
                {/* User Avatar */}
                <div className="flex-shrink-0">
                  {review.userAvatar ? (
                    <Image
                      src={review.userAvatar}
                      alt={review.userName}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">
                        {review.userName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Review Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">
                      {review.userName}
                    </h4>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  {renderStars(review.rating)}
                  {review.verified && (
                    <p className="text-xs text-green-600 mt-1">
                      ✓ Verified Purchase
                    </p>
                  )}
                  <p className="text-gray-600 mt-3 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Load More Button */}
          <button className="w-full py-3 px-6 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Load more reviews
          </button>
        </div>
      </div>
    </div>
  );
}
