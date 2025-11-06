"use client";
import { useState, useMemo } from "react";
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
import { useCart, useCartSummary } from "@/hooks/useCart";
import { useCreateOrder } from "@/hooks/useOrders";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: cart, isLoading: cartLoading, error: cartError } = useCart();
  const [shippingAmount] = useState(0); // Free shipping
  const [discount] = useState(0); // No discount for now
  const [taxRate] = useState(0.16); // 16% VAT for Kenya

  // Get cart summary
  const { data: cartSummary } = useCartSummary(cart?.id || null, {
    discount,
    taxRate,
    shippingAmount,
  });

  const createOrderMutation = useCreateOrder();

  // Transform cart items to checkout format
  const cartItems = useMemo(() => {
    if (!cart?.items) return [];

    return cart.items.map((item) => ({
      id: item.id.toString(),
      name: item.variant.product.name,
      category: "Product",
      image:
        item.variant.product.images?.[0]?.imageUrl ||
        "/images/placeholder-product.png",
      price: item.variant.price,
      quantity: item.quantity,
      currency: "KShs",
    }));
  }, [cart?.items]);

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

  // Show loading state
  if (cartLoading) {
    return (
      <div className="bg-[#FCF9F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Loading checkout...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error if cart fails to load
  if (cartError || !cart) {
    return (
      <div className="bg-[#FCF9F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">Failed to load cart</p>
            <Link href="/cart" className="text-shop-primary hover:underline mt-4 inline-block">
              Return to cart
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Redirect if cart is empty
  if (cartItems.length === 0) {
    router.push("/cart");
    return null;
  }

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

    if (!cart) {
      alert("Cart not found. Please try again.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare order data
      const orderData = {
        userId: cart.userId,
        items: cart.items.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
        })),
        // Note: Backend expects addressIds, but we're sending inline addresses
        // This may need adjustment based on backend implementation
        billingAddress: {
          firstName: billingData.firstName,
          lastName: billingData.lastName,
          email: billingData.email,
          phone: billingData.phone,
          street: billingData.houseNumber,
          apartment: billingData.apartment,
          city: billingData.townCity,
          state: billingData.stateTerritory,
          zip: billingData.postcode,
          country: billingData.country,
        },
        shippingAddress: {
          firstName: billingData.firstName,
          lastName: billingData.lastName,
          email: billingData.email,
          phone: billingData.phone,
          street: billingData.houseNumber,
          apartment: billingData.apartment,
          city: billingData.townCity,
          state: billingData.stateTerritory,
          zip: billingData.postcode,
          country: billingData.country,
        },
        paymentMethod,
        orderNotes,
      };

      // Create order via API
      const response = await createOrderMutation.mutateAsync(orderData);

      if (response?.orderId) {
        // Redirect to order confirmation page
        router.push(`/order-confirmation?orderId=${response.orderId}`);
      } else {
        throw new Error("Order creation failed");
      }
    } catch (error: any) {
      console.error("Order failed:", error);
      alert(
        error?.response?.data?.error?.message ||
          "Failed to place order. Please try again."
      );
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
              subtotal={cartSummary?.subtotal || 0}
              discount={cartSummary?.discount || 0}
              shippingCharge={shippingAmount === 0 ? "Free Shipping" : shippingAmount}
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
