'use client';
// components/OrderSummary.tsx
import React from 'react';
import { TicketIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

type Props = {
  total: number;
  shipping?: number;
  discount?: number;
  couponCode?: string;
  couponStatus?: 'valid' | 'invalid' | null;
  couponInput?: string;
  setCouponInput?: (value: string) => void;
  onApplyCoupon?: () => void;
};

export default function OrderSummary({
  total,
  shipping = 4.0,
  discount = 0.0,
  couponCode = '',
  couponStatus = null,
  couponInput = '',
  setCouponInput,
  onApplyCoupon,
}: Props) {
  const finalTotal = total + shipping - discount;

  return (
    <div className="rounded border bg-white p-4 shadow-sm">
      <h4 className="mb-4 text-lg font-semibold text-gray-800">
        Order Summary
      </h4>

      <div className="mb-2 flex justify-between text-sm text-gray-600">
        <span>Item(s)</span>
        <span>US ${total.toFixed(2)}</span>
      </div>

      <div className="mb-2 flex justify-between text-sm text-gray-600">
        <span>Shipping</span>
        <span>US ${shipping.toFixed(2)}</span>
      </div>

      {discount > 0 && (
        <div className="mb-2 flex justify-between text-sm text-tinkuyPrimary">
          <span>Coupon Discount</span>
          <span>-US ${discount.toFixed(2)}</span>
        </div>
      )}

      <div className="mb-4 flex justify-between text-base font-semibold text-gray-800">
        <span>Total</span>
        <span>US ${finalTotal.toFixed(2)}</span>
      </div>

      {/* PayPal button */}
      <button className="mb-3 flex w-full items-center justify-center gap-2 rounded bg-[#FFC439] px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm hover:bg-[#FFB347]">
        <Image src="icons/paypal.png" alt="PayPal" className="h-6" />
      </button>

      {/* Checkout button */}
      <button className="mb-3 w-full rounded bg-tinkuyPrimary px-4 py-2 text-sm font-semibold text-white">
        Go to checkout
      </button>

      {/* Coupon toggle */}
      <button
        className="mb-2 flex w-full items-center justify-between text-sm text-gray-600"
        aria-expanded="true"
        aria-controls="coupon-area"
      >
        <div className="flex items-center gap-2">
          <TicketIcon className="size-4 text-gray-600" />
          <span>Apply Tinkuy coupon code</span>
        </div>
        <svg
          className="size-4 text-gray-400"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M6 8l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Coupon area */}
      <div id="coupon-area" className="mt-2">
        <div className="flex items-center gap-2">
          <input
            className="flex-1 rounded border border-gray-300 bg-white px-2 py-1 text-sm"
            placeholder="Apply Tinkuy coupon code"
            aria-label="coupon"
            value={couponInput}
            onChange={(e) => setCouponInput?.(e.target.value)}
          />
          <button
            className="rounded px-3 py-1 text-sm text-white"
            style={{ backgroundColor: '#A8CA1B' }}
            onClick={onApplyCoupon}
          >
            Apply
          </button>
        </div>

        {couponStatus === 'valid' && (
          <p className="mt-2 flex items-center gap-2 text-sm text-tinkuyPrimary">
            <span aria-hidden>x</span> Has been applied{' '}
            <span className="font-semibold">{couponCode}</span>
          </p>
        )}

        {couponStatus === 'invalid' && (
          <p className="mt-2 text-sm text-red-600">
            Hm, that code doesn’t seem to work.
          </p>
        )}
      </div>
    </div>
  );
}
