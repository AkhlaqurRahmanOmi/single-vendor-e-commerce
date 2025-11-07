"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface Category {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  productCount?: number;
  children?: Category[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export default function CategorySidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedCategoryId = searchParams.get('category');

  const [categories, setCategories] = useState<Category[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/catalog/categories`);
      if (!response.ok) throw new Error('Failed to fetch categories');

      const result = await response.json();
      const categoriesData = result.data || [];
      setCategories(categoriesData);

      // Auto-expand parent categories
      const parentIds = categoriesData
        .filter((cat: Category) => cat.children && cat.children.length > 0)
        .map((cat: Category) => cat.id);
      setExpandedCategories(parentIds);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setLoading(false);
    }
  };

  const toggleCategory = (categoryId: number) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleCategorySelect = (categoryId: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (selectedCategoryId === categoryId.toString()) {
      // Deselect if clicking the same category
      params.delete('category');
    } else {
      params.set('category', categoryId.toString());
    }

    // Reset to page 1 when changing category
    params.set('page', '1');

    router.push(`/shop?${params.toString()}`);
  };

  // Count products per category
  const getProductCount = (category: Category): number => {
    return category.productCount || 0;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Shop by Category</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Shop by Category</h3>

      {categories.length === 0 ? (
        <p className="text-sm text-gray-500">No categories available</p>
      ) : (
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id}>
              {/* Main Category */}
              <div className="flex items-center justify-between py-2">
                <button
                  onClick={() => {
                    if (category.children && category.children.length > 0) {
                      toggleCategory(category.id);
                    } else {
                      handleCategorySelect(category.id);
                    }
                  }}
                  className={`flex items-center gap-2 flex-1 text-left hover:text-shop-primary transition-colors ${
                    selectedCategoryId === category.id.toString() ? 'text-shop-primary font-semibold' : ''
                  }`}
                >
                  {category.children && category.children.length > 0 && (
                    <>
                      {expandedCategories.includes(category.id) ? (
                        <ChevronDownIcon className="w-4 h-4" />
                      ) : (
                        <ChevronRightIcon className="w-4 h-4" />
                      )}
                    </>
                  )}
                  <span className="font-medium text-gray-700">{category.name}</span>
                </button>
                {getProductCount(category) > 0 && (
                  <span className="text-xs text-gray-500">({getProductCount(category)})</span>
                )}
              </div>

              {/* Subcategories */}
              {category.children &&
               category.children.length > 0 &&
               expandedCategories.includes(category.id) && (
                <div className="ml-6 space-y-2">
                  {category.children.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleCategorySelect(sub.id)}
                      className={`flex items-center justify-between w-full py-1 text-left hover:text-shop-primary transition-colors ${
                        selectedCategoryId === sub.id.toString() ? 'text-shop-primary font-semibold' : ''
                      }`}
                    >
                      <span className="text-sm text-gray-600">{sub.name}</span>
                      {getProductCount(sub) > 0 && (
                        <span className="text-xs text-gray-400">({getProductCount(sub)})</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
