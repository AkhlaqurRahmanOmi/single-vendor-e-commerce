"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRightIcon, ChevronLeftIcon } from "@heroicons/react/24/outline";
import BillingShippingInfo, {
  BillingShippingData,
} from "@/components/shop/sections/checkout/BillingShippingInfo";
import PaymentMethodSelection, {
  PaymentMethod,
} from "@/components/shop/sections/checkout/PaymentMethodSelection";
import CheckoutCartSummary from "@/components/shop/sections/checkout/CheckoutCartSummary";

export default function CheckoutPage() {
  const router = useRouter();

  // Sample cart data - in production, this would come from cart context/state
  const cartItems = [
    {
      id: "1",
      name: "Stimson Estate Cellars Cabernet Sauvignon",
      category: "Red Wine",
      image: "/images/red-wine.png",
      price: 1999.0,
      quantity: 1,
      currency: "KShs",
    },
    {
      id: "2",
      name: "Canon 13 Pinot Noir",
      category: "Red Wine",
      image: "/images/red-wine.png",
      price: 4089.0,
      quantity: 1,
      currency: "KShs",
    },
  ];

  const [billingData, setBillingData] = useState<BillingShippingData>({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    houseNumber: "",
    apartment: "",
    country: "",
    townCity: "",
    stateTerritory: "",
    postcode: "",
    createAccount: false,
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mpesa");
  const [orderNotes, setOrderNotes] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof BillingShippingData, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discount = 0;
  const shippingCharge = "Free Shipping";

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof BillingShippingData, string>> = {};

    // Email validation
    if (!billingData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingData.email)) {
      newErrors.email = "Invalid email address";
    }

    // Phone validation
    if (!billingData.phone) {
      newErrors.phone = "Phone number is required";
    }

    // Name validation
    if (!billingData.firstName) {
      newErrors.firstName = "First name is required";
    }
    if (!billingData.lastName) {
      newErrors.lastName = "Last name is required";
    }

    // Address validation
    if (!billingData.houseNumber) {
      newErrors.houseNumber = "Address is required";
    }
    if (!billingData.country) {
      newErrors.country = "Country is required";
    }
    if (!billingData.townCity) {
      newErrors.townCity = "Town/City is required";
    }
    if (!billingData.stateTerritory) {
      newErrors.stateTerritory = "State/Territory is required";
    }
    if (!billingData.postcode) {
      newErrors.postcode = "Postcode is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    // Validate form
    if (!validateForm()) {
      // Scroll to first error
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Check terms and conditions
    if (!agreeToTerms) {
      alert("Please accept the Terms & Conditions to proceed.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // In production, send order data to backend
      const orderData = {
        billing: billingData,
        payment: paymentMethod,
        items: cartItems,
        notes: orderNotes,
        subtotal,
        discount,
        shippingCharge,
      };

      console.log("Order placed:", orderData);

      // Redirect to order confirmation page
      router.push("/order-confirmation?orderId=12345");
    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FCF9F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-shop-primary">
            Home
          </Link>
          <ChevronRightIcon className="w-4 h-4" />
          <Link href="/cart" className="hover:text-shop-primary">
            Cart
          </Link>
          <ChevronRightIcon className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Checkout</span>
        </nav>

        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
          Checkout
        </h1>

        {/* Checkout Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Billing & Payment Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Billing & Shipping Info */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <BillingShippingInfo
                data={billingData}
                onChange={setBillingData}
                errors={errors}
              />
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <PaymentMethodSelection
                selectedMethod={paymentMethod}
                onMethodChange={setPaymentMethod}
              />

              {/* Terms & Conditions Checkbox */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 text-shop-primary focus:ring-shop-primary border-gray-300 rounded"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
                    I have read and agree to the website{" "}
                    <Link
                      href="/terms"
                      className="text-shop-primary hover:underline"
                    >
                      Terms & Conditions
                    </Link>
                  </label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/cart"
                className="flex items-center gap-2 text-gray-700 hover:text-shop-primary transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5" />
                <span className="font-semibold">Return to cart</span>
              </Link>

              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className={`px-12 py-4 bg-shop-primary hover:opacity-90 text-white font-bold rounded-lg transition-opacity ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? "Processing..." : "Place Order"}
              </button>
            </div>
          </div>

          {/* Right: Cart Summary */}
          <div className="lg:col-span-1">
            <CheckoutCartSummary
              items={cartItems}
              subtotal={subtotal}
              discount={discount}
              shippingCharge={shippingCharge}
              currency="KShs"
              orderNotes={orderNotes}
              onOrderNotesChange={setOrderNotes}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
