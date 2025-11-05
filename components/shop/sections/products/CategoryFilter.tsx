"use client";
import React, { useState, useMemo } from 'react';
import { Tab } from '@/components/shop/atoms/Tab';
import ProductCard from '@/components/shop/global/product-card';

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  currencySymbol: string;
  image: string;
  rating: number;
}

export interface CategoryFilterProps {
  products: Product[];
  categories?: string[];
  className?: string;
  showAllTab?: boolean;
  allTabLabel?: string;
  productsPerRow?: number;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  products,
  categories,
  className = "",
  showAllTab = true,
  allTabLabel = "All Products",
}) => {
  const [activeCategory, setActiveCategory] = useState<string>(showAllTab ? "all" : "");

  // Extract unique categories from products if not provided
  const availableCategories = useMemo(() => {
    if (categories) return categories;
    const uniqueCategories = [...new Set(products.map(product => product.category))];
    return uniqueCategories;
  }, [products, categories]);

  // Filter products based on active category and limit to 4 products
  const filteredProducts = useMemo(() => {
    let categoryProducts;
    if (activeCategory === "all" || !activeCategory) {
      categoryProducts = products;
    } else {
      categoryProducts = products.filter(product => product.category === activeCategory);
    }
    return categoryProducts.slice(0, 4);
  }, [products, activeCategory]);

  // Create tabs for categories
  const tabs = useMemo(() => {
    const tabItems = [];
    
    if (showAllTab) {
      tabItems.push({
        id: "all",
        label: allTabLabel,
        content: (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )
      });
    }

    availableCategories.forEach(category => {
      const categoryProducts = products.filter(product => product.category === category).slice(0, 4);
      tabItems.push({
        id: category,
        label: category,
        content: (
          <div className="flex gap-6 overflow-x-auto pb-4">
            {categoryProducts.map((product) => (
              <div key={product.id} className="shrink-0 w-64">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )
      });
    });

    return tabItems;
  }, [products, availableCategories, filteredProducts, showAllTab, allTabLabel]);

  const handleTabChange = (tabId: string) => {
    setActiveCategory(tabId);
  };

  return (
    <div className={`category-filter ${className}`}>
      <Tab
        tabs={tabs}
        defaultActiveTab={activeCategory}
        onTabChange={handleTabChange}
        className="w-full"
        tabClassName="px-4 py-2 text-sm font-medium"
        activeTabClassName="bg-red-50 text-red-600"
        contentClassName="mt-6"
      />
    </div>
  );
};

export default CategoryFilter;
