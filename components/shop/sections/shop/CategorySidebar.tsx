"use client";
import { useState } from "react";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface Category {
  name: string;
  count: number;
  subcategories?: { name: string; count: number }[];
}

interface CategorySidebarProps {
  onCategorySelect?: (category: string) => void;
}

export default function CategorySidebar({ onCategorySelect }: CategorySidebarProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["Wine"]);

  const categories: Category[] = [
    {
      name: "Wine",
      count: 312,
      subcategories: [
        { name: "Red Wine", count: 95 },
        { name: "Sparkling Wine", count: 45 },
        { name: "Sweet Wine", count: 38 },
        { name: "White Wine", count: 67 },
        { name: "Wine by Case", count: 67 },
      ],
    },
    { name: "Spirits & Beers", count: 89 },
    { name: "Mixers", count: 45 },
    { name: "Wine Gifting", count: 23 },
  ];

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((c) => c !== categoryName)
        : [...prev, categoryName]
    );
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Shop by Category</h3>

      <div className="space-y-2">
        {categories.map((category) => (
          <div key={category.name}>
            {/* Main Category */}
            <div className="flex items-center justify-between py-2">
              <button
                onClick={() => {
                  toggleCategory(category.name);
                  onCategorySelect?.(category.name);
                }}
                className="flex items-center gap-2 flex-1 text-left hover:text-shop-primary transition-colors"
              >
                {category.subcategories && (
                  <>
                    {expandedCategories.includes(category.name) ? (
                      <ChevronDownIcon className="w-4 h-4" />
                    ) : (
                      <ChevronRightIcon className="w-4 h-4" />
                    )}
                  </>
                )}
                <span className="font-medium text-gray-700">{category.name}</span>
              </button>
              <span className="text-sm text-gray-500">({category.count})</span>
            </div>

            {/* Subcategories */}
            {category.subcategories && expandedCategories.includes(category.name) && (
              <div className="ml-6 space-y-2">
                {category.subcategories.map((sub) => (
                  <button
                    key={sub.name}
                    onClick={() => onCategorySelect?.(sub.name)}
                    className="flex items-center justify-between w-full py-1 text-left hover:text-shop-primary transition-colors"
                  >
                    <span className="text-sm text-gray-600">{sub.name}</span>
                    <span className="text-xs text-gray-400">({sub.count})</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
