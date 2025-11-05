"use client";
import Image from "next/image";

export type PaymentMethod = "mpesa" | "card";

interface PaymentMethodSelectionProps {
  selectedMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
}

export default function PaymentMethodSelection({
  selectedMethod,
  onMethodChange,
}: PaymentMethodSelectionProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Select Payment Method
        </h2>
        <p className="text-sm text-gray-600">
          Select your preferred payment option to proceed safely.
        </p>
      </div>

      {/* Payment Options */}
      <div className="space-y-4">
        {/* MPesa Payment */}
        <div
          className={`border-2 ${
            selectedMethod === "mpesa"
              ? "border-shop-primary bg-red-50"
              : "border-gray-200 bg-white"
          } rounded-lg p-4 cursor-pointer transition-all`}
          onClick={() => onMethodChange("mpesa")}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                id="mpesa"
                name="payment"
                checked={selectedMethod === "mpesa"}
                onChange={() => onMethodChange("mpesa")}
                className="w-4 h-4 text-shop-primary focus:ring-shop-primary border-gray-300"
              />
              <label
                htmlFor="mpesa"
                className="font-semibold text-gray-900 cursor-pointer"
              >
                MPesa Payment
              </label>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white px-3 py-1 rounded border border-gray-200">
                <span className="text-green-600 font-bold text-sm">M-PESA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Credit/Debit Card Payment */}
        <div
          className={`border-2 ${
            selectedMethod === "card"
              ? "border-shop-primary bg-red-50"
              : "border-gray-200 bg-white"
          } rounded-lg p-4 cursor-pointer transition-all`}
          onClick={() => onMethodChange("card")}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                id="card"
                name="payment"
                checked={selectedMethod === "card"}
                onChange={() => onMethodChange("card")}
                className="w-4 h-4 text-shop-primary focus:ring-shop-primary border-gray-300"
              />
              <label
                htmlFor="card"
                className="font-semibold text-gray-900 cursor-pointer"
              >
                Credit Card/Debit Card Payment
              </label>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-200">
                <span className="text-blue-600 font-bold text-xs">VISA</span>
              </div>
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-200">
                <span className="text-red-600 font-bold text-xs">●●</span>
              </div>
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-200">
                <span className="text-blue-400 font-bold text-xs">Paisa</span>
              </div>
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-200">
                <span className="text-orange-500 font-bold text-xs">Discover</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 mb-4">
          By placing an order I confirm that I'm 18 years or older and accept the{" "}
          <a href="/terms" className="text-shop-primary hover:underline">
            Terms & Conditions
          </a>
        </p>
      </div>
    </div>
  );
}
