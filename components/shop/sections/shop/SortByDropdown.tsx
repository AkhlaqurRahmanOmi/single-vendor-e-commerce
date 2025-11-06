"use client";
import { useRouter, useSearchParams } from "next/navigation";

interface SortByDropdownProps {
  currentValue: string;
}

export default function SortByDropdown({ currentValue }: SortByDropdownProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (newSortValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sortBy', newSortValue);
    params.set('page', '1'); // Reset to first page on sort change
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <select
      value={currentValue}
      onChange={(e) => handleSortChange(e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent"
    >
      <option value="newest">Newest</option>
      <option value="price-low-high">Price: Low to High</option>
      <option value="price-high-low">Price: High to Low</option>
    </select>
  );
}
