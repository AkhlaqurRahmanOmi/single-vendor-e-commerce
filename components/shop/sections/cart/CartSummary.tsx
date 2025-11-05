"use client";
import { useState } from "react";

interface CartSummaryProps {
  subtotal: number;
  discount: number;
  shippingCharge: number | string;
  currency: string;
  onApplyDiscount?: (code: string) => void;
  onCheckout: () => void;
}

export default function CartSummary({
  subtotal,
  discount,
  shippingCharge,
  currency,
  onApplyDiscount,
  onCheckout,
}: CartSummaryProps) {
  const [discountCode, setDiscountCode] = useState("");

  const calculateTotal = () => {
    const shipping =
      typeof shippingCharge === "string" ? 0 : shippingCharge;
    return subtotal - discount + shipping;
  };

  const handleApplyDiscount = () => {
    if (discountCode.trim() && onApplyDiscount) {
      onApplyDiscount(discountCode.trim());
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Cart Summary</h2>

      {/* Discount Code Input */}
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            placeholder="Gift card or discount code"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent text-sm"
          />
          <button
            onClick={handleApplyDiscount}
            className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors text-sm"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Summary Details */}
      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-gray-700">
          <span>Sub Total</span>
          <span className="font-semibold">
            {currency} {subtotal.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>Discount</span>
          <span className="font-semibold">
            {currency} {discount.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>Shipping Charge</span>
          <span className="font-semibold">
            {typeof shippingCharge === "string"
              ? shippingCharge
              : `${currency} ${shippingCharge.toLocaleString()}`}
          </span>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>
              {currency} {calculateTotal().toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        onClick={onCheckout}
        className="w-full py-3.5 bg-shop-primary hover:opacity-90 text-white font-semibold rounded-lg transition-opacity"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
