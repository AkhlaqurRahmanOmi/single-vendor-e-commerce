"use client";
import Image from "next/image";

interface CartItem {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  quantity: number;
  currency: string;
}

interface CheckoutCartSummaryProps {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingCharge: number | string;
  currency: string;
  orderNotes?: string;
  onOrderNotesChange?: (notes: string) => void;
}

export default function CheckoutCartSummary({
  items,
  subtotal,
  discount,
  shippingCharge,
  currency,
  orderNotes = "",
  onOrderNotesChange,
}: CheckoutCartSummaryProps) {
  const calculateTotal = () => {
    const shipping = typeof shippingCharge === "string" ? 0 : shippingCharge;
    return subtotal - discount + shipping;
  };

  return (
    <div className="space-y-6">
      {/* Cart Summary */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Cart Summary</h2>

        {/* Cart Items */}
        <div className="space-y-4 mb-6">
          {items.map((item) => (
            <div key={item.id} className="flex items-start gap-4">
              <div className="relative w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm mb-1 truncate">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-500">{item.category}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 text-sm">
                  {currency} {item.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Totals */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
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

          <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
            <span>Payable Total</span>
            <span>{currency} {calculateTotal().toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Additional information
        </h3>
        <div>
          <label
            htmlFor="orderNotes"
            className="block text-sm text-gray-600 mb-2"
          >
            Order Notes (optional)
          </label>
          <textarea
            id="orderNotes"
            rows={4}
            placeholder="Notes about your order..."
            value={orderNotes}
            onChange={(e) => onOrderNotesChange?.(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent resize-none"
          />
        </div>
      </div>

      {/* Estimate Shipping - same as cart page */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Estimate Shipping
        </h3>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <input
              type="radio"
              id="free-delivery-checkout"
              name="shipping-checkout"
              defaultChecked
              className="mt-1 w-4 h-4 text-shop-primary focus:ring-shop-primary border-gray-300"
            />
            <label
              htmlFor="free-delivery-checkout"
              className="flex-1 cursor-pointer"
            >
              <div className="font-semibold text-gray-900 mb-1">
                FREE DELIVERY in Nairobi for orders above KES 6,000
              </div>
              <div className="text-sm text-gray-600">
                FREE Store Pickup at KENKSAL Towers 10AM - 7PM. You may also
                send your own rider.
              </div>
            </label>
          </div>

          <div className="text-sm text-gray-600 space-y-2">
            <p>
              <span className="font-semibold">Ksh. 300</span> Flat Rate Delivery
              Charge for orders below Ksh 6,000 in Westlands, Nairobi CBD,
              Kitishlewa, Lavington, Karen, Parklands, Kiambu Rd, Gigiri, Runda,
              Kitisuru, Lower Kabete, Muchaga, Ngara, Upperhill, City Stadium,
              KNH, South B/ South C, Rongai, Hurlingham, Kilimani, Kinoo,
              Industrial Area, Thika Rd. For other locations, Call/Whatsapp
              0700004499 so we work it out together - KShs 300.00
            </p>
            <p className="pt-2 border-t border-gray-200">
              We deliver countrywide in Kenya. For delivery rates outside of
              Nairobi, please Call/Whatsapp 0700004499 so we can give you the
              exact rates based on your location - KShs 999.00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
