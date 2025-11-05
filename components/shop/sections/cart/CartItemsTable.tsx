"use client";
import Image from "next/image";
import { MinusIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

export interface CartItem {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  quantity: number;
  currency: string;
}

interface CartItemsTableProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export default function CartItemsTable({
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartItemsTableProps) {
  const calculateSubtotal = (price: number, quantity: number) => {
    return price * quantity;
  };

  return (
    <div className="bg-[#FDF8F3] rounded-lg overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-[#F5EDE3] font-semibold text-gray-700 text-sm">
        <div className="col-span-5">Product</div>
        <div className="col-span-2 text-center">Price</div>
        <div className="col-span-2 text-center">Qty</div>
        <div className="col-span-2 text-center">Subtotal</div>
        <div className="col-span-1"></div>
      </div>

      {/* Cart Items */}
      <div className="divide-y divide-gray-200">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-12 gap-4 px-6 py-6 items-center"
          >
            {/* Product Info */}
            <div className="col-span-5 flex items-center gap-4">
              <div className="relative w-20 h-20 bg-white rounded-lg flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500">{item.category}</p>
              </div>
            </div>

            {/* Price */}
            <div className="col-span-2 text-center">
              <span className="font-semibold text-gray-900">
                {item.currency} {item.price.toLocaleString()}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="col-span-2 flex justify-center">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() =>
                    onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                  }
                  className="p-2 hover:bg-gray-100 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <MinusIcon className="w-4 h-4 text-gray-600" />
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    if (val >= 1 && val <= 99) {
                      onUpdateQuantity(item.id, val);
                    }
                  }}
                  className="w-12 text-center border-x border-gray-300 py-2 focus:outline-none bg-transparent"
                  min="1"
                  max="99"
                />
                <button
                  onClick={() =>
                    onUpdateQuantity(item.id, Math.min(99, item.quantity + 1))
                  }
                  className="p-2 hover:bg-gray-100 transition-colors"
                  aria-label="Increase quantity"
                >
                  <PlusIcon className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Subtotal */}
            <div className="col-span-2 text-center">
              <span className="font-semibold text-gray-900">
                {item.currency}{" "}
                {calculateSubtotal(item.price, item.quantity).toLocaleString()}
              </span>
            </div>

            {/* Remove Button */}
            <div className="col-span-1 flex justify-center">
              <button
                onClick={() => onRemoveItem(item.id)}
                className="text-red-500 hover:text-red-700 transition-colors"
                aria-label="Remove item"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty Cart Message */}
      {items.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-gray-500 text-lg">Your cart is empty</p>
          <a
            href="/shop"
            className="inline-block mt-4 text-shop-primary hover:underline"
          >
            Continue Shopping
          </a>
        </div>
      )}
    </div>
  );
}
