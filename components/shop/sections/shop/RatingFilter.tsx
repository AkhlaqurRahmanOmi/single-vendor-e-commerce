"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function RatingFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [maxRating, setMaxRating] = useState<number | null>(null);

  const options = [
    { value: 2, label: "Up to 2.0" },
    { value: 3, label: "Up to 3.0" },
    { value: 4, label: "Up to 4.0" },
    { value: 5, label: "Up to 5.0" },
  ];

  // Initialize from URL params
  useEffect(() => {
    const urlMax = searchParams.get('maxRating');
    if (urlMax) {
      setMaxRating(parseFloat(urlMax));
    } else {
      setMaxRating(null);
    }
  }, [searchParams]);

  const applyMax = (value: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (maxRating === value) {
      params.delete('maxRating');
      setMaxRating(null);
    } else {
      params.set('maxRating', String(value));
      setMaxRating(value);
    }

    params.set('page', '1');
    router.push(`/shop?${params.toString()}`);
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: Math.round(count) }).map((_, i) => (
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
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => applyMax(opt.value)}
            className={`flex items-center gap-3 w-full text-left p-2 rounded transition-colors ${
              maxRating === opt.value
                ? 'bg-shop-primary/10 border border-shop-primary'
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2">
              {Array.from({ length: Math.round(opt.value) }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className={`text-sm ${
                maxRating === opt.value ? 'text-shop-primary font-semibold' : 'text-gray-600'
              }`}>
                {opt.label}
              </span>
            </div>
          </button>
        ))}
      </div>

      {maxRating !== null && (
        <button
          onClick={() => {
            const params = new URLSearchParams(searchParams.toString());
            params.delete('maxRating');
            params.set('page', '1');
            setMaxRating(null);
            router.push(`/shop?${params.toString()}`);
          }}
          className="mt-4 w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          Clear Rating Filter
        </button>
      )}
    </div>
  );
}
