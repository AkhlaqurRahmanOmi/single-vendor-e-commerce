"use client";
import { useState } from "react";
import Link from "next/link";

export interface BillingShippingData {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  houseNumber: string;
  apartment: string;
  country: string;
  townCity: string;
  stateTerritory: string;
  postcode: string;
  createAccount: boolean;
}

interface BillingShippingInfoProps {
  data: BillingShippingData;
  onChange: (data: BillingShippingData) => void;
  errors?: Partial<Record<keyof BillingShippingData, string>>;
}

export default function BillingShippingInfo({
  data,
  onChange,
  errors = {},
}: BillingShippingInfoProps) {
  const handleInputChange = (
    field: keyof BillingShippingData,
    value: string | boolean
  ) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-8">
      {/* Billing & Shipping Info Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Billing & Shipping Info
        </h2>
        <p className="text-sm text-gray-600">
          Fill in your details so we can deliver your order hassle-free.
        </p>
      </div>

      {/* Contact Info */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Contact Info</h3>
          <Link
            href="/auth/login?redirect=/checkout"
            className="text-sm text-gray-600 hover:text-shop-primary"
          >
            Already have an account? <span className="text-shop-primary">Log in</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={data.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={`w-full px-4 py-3 border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Phone"
              value={data.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className={`w-full px-4 py-3 border ${
                errors.phone ? "border-red-500" : "border-gray-300"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="First name"
              value={data.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              className={`w-full px-4 py-3 border ${
                errors.firstName ? "border-red-500" : "border-gray-300"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Last name"
              value={data.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              className={`w-full px-4 py-3 border ${
                errors.lastName ? "border-red-500" : "border-gray-300"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
            />
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
            )}
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Shipping Address
        </h3>

        <div className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="House number and street name"
              value={data.houseNumber}
              onChange={(e) => handleInputChange("houseNumber", e.target.value)}
              className={`w-full px-4 py-3 border ${
                errors.houseNumber ? "border-red-500" : "border-gray-300"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
            />
            {errors.houseNumber && (
              <p className="mt-1 text-sm text-red-500">{errors.houseNumber}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Apartment, suite, unit, etc. (optional)"
              value={data.apartment}
              onChange={(e) => handleInputChange("apartment", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <select
                value={data.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                className={`w-full px-4 py-3 border ${
                  errors.country ? "border-red-500" : "border-gray-300"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent bg-white`}
              >
                <option value="">Country</option>
                <option value="kenya">Kenya</option>
                <option value="uganda">Uganda</option>
                <option value="tanzania">Tanzania</option>
              </select>
              {errors.country && (
                <p className="mt-1 text-sm text-red-500">{errors.country}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                placeholder="Town/City"
                value={data.townCity}
                onChange={(e) => handleInputChange("townCity", e.target.value)}
                className={`w-full px-4 py-3 border ${
                  errors.townCity ? "border-red-500" : "border-gray-300"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
              />
              {errors.townCity && (
                <p className="mt-1 text-sm text-red-500">{errors.townCity}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <select
                value={data.stateTerritory}
                onChange={(e) =>
                  handleInputChange("stateTerritory", e.target.value)
                }
                className={`w-full px-4 py-3 border ${
                  errors.stateTerritory ? "border-red-500" : "border-gray-300"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent bg-white`}
              >
                <option value="">State/Territory</option>
                <option value="nairobi">Nairobi</option>
                <option value="mombasa">Mombasa</option>
                <option value="kisumu">Kisumu</option>
                <option value="nakuru">Nakuru</option>
              </select>
              {errors.stateTerritory && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.stateTerritory}
                </p>
              )}
            </div>

            <div>
              <input
                type="text"
                placeholder="Postcode"
                value={data.postcode}
                onChange={(e) => handleInputChange("postcode", e.target.value)}
                className={`w-full px-4 py-3 border ${
                  errors.postcode ? "border-red-500" : "border-gray-300"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-shop-primary focus:border-transparent`}
              />
              {errors.postcode && (
                <p className="mt-1 text-sm text-red-500">{errors.postcode}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="createAccount"
              checked={data.createAccount}
              onChange={(e) =>
                handleInputChange("createAccount", e.target.checked)
              }
              className="w-4 h-4 text-shop-primary focus:ring-shop-primary border-gray-300 rounded"
            />
            <label
              htmlFor="createAccount"
              className="text-sm text-gray-700 cursor-pointer"
            >
              Create an account?
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
