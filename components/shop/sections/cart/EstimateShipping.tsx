"use client";
import { useState } from "react";

interface ShippingOption {
  id: string;
  label: string;
  description: string;
}

interface EstimateShippingProps {
  onShippingOptionChange?: (optionId: string) => void;
}

export default function EstimateShipping({
  onShippingOptionChange,
}: EstimateShippingProps) {
  const [selectedOption, setSelectedOption] = useState("free-delivery");
  const [showCalculator, setShowCalculator] = useState(false);

  const shippingOptions: ShippingOption[] = [
    {
      id: "free-delivery",
      label: "FREE DELIVERY in Nairobi for orders above KES 6,000",
      description:
        "FREE Store Pickup at KENKSAL Towers 10AM - 7PM. You may also send your own rider.",
    },
    {
      id: "flat-rate",
      label: "Flat Rate Delivery",
      description:
        "Ksh. 300 Flat Rate Delivery Charge for orders below Ksh 6,000 in Westlands, Nairobi CBD, Kitishlewa, Lavington, Karen, Parklands, Kiambu Rd, Gigiri, Runda, Kitisuru, Lower Kabete, Muchaga, Ngara, Upperhill, City Stadium, KNH, South B/ South C, Rongai, Hurlingham, Kilimani, Kinoo, Industrial Area, Thika Road, Kasarani, Kahawa, Githunguri/mbaya KAHAWA area will work it out together - Kshs 300.00",
    },
  ];

  const handleOptionChange = (optionId: string) => {
    setSelectedOption(optionId);
    if (onShippingOptionChange) {
      onShippingOptionChange(optionId);
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Estimate Shipping
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Get an instant shipping quote before you place your order.
      </p>

      {/* Shipping Options */}
      <div className="space-y-4">
        {shippingOptions.map((option) => (
          <div key={option.id} className="flex items-start gap-3">
            <input
              type="radio"
              id={option.id}
              name="shipping"
              value={option.id}
              checked={selectedOption === option.id}
              onChange={() => handleOptionChange(option.id)}
              className="mt-1 w-4 h-4 text-shop-primary focus:ring-shop-primary border-gray-300"
            />
            <label htmlFor={option.id} className="flex-1 cursor-pointer">
              <div className="font-semibold text-gray-900 mb-1">
                {option.label}
              </div>
              <div className="text-sm text-gray-600 leading-relaxed">
                {option.description}
              </div>
            </label>
          </div>
        ))}
      </div>

      {/* Additional Shipping Info */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-700 mb-2">
          We deliver countrywide in Kenya. For delivery rates outside of
          Nairobi, please Call/Whatsapp 0700004499 to see can give you the
          exact rates based on your location - KShs 999.00
        </p>
        <p className="text-sm text-gray-600 italic">
          Shipping options will be updated during checkout.
        </p>
        <button
          onClick={() => setShowCalculator(!showCalculator)}
          className="mt-3 text-shop-primary hover:underline text-sm font-semibold flex items-center gap-1"
        >
          <span className="text-lg">📍</span> Calculate Shipping Charge
        </button>
      </div>
    </div>
  );
}
