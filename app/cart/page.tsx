'use client';
import { useState } from 'react';
import CartItem from '@/components/CartItem';
import OrderSummary from '@/components/OdernSummary';
import productos from '@/data/productos.json';

export default function Page() {
  const [items, setItems] = useState(productos);
  const [couponCode, setCouponCode] = useState('SUMMER17');
  const [couponInput, setCouponInput] = useState('SUMMER17');
  const [couponStatus, setCouponStatus] = useState<'valid' | 'invalid' | null>(
    'valid',
  );

  const total = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const shipping = 4;
  const discount = couponStatus === 'valid' ? 12 : 0;

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyCoupon = () => {
    const validCoupons = ['SUMMER17', 'WELCOME10'];
    if (validCoupons.includes(couponInput.trim().toUpperCase())) {
      setCouponCode(couponInput.trim().toUpperCase());
      setCouponStatus('valid');
    } else {
      setCouponStatus('invalid');
    }
  };

  return (
    <main className="mt-24 min-h-screen bg-gray-100 px-4 py-6 sm:px-6 md:mt-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3 md:gap-6">
        {/* Left: main content */}
        <div className="order-1 md:order-none md:col-span-2">
          {/* Encabezado directo */}
          <div className="mb-6 flex justify-center">
            <div className="mx-auto w-full max-w-[919px] rounded bg-white p-4">
              <div className="flex items-baseline gap-4 text-gray-800">
                <h1 className="text-[24px] font-semibold">Shopping Cart</h1>
                <span className="text-base text-gray-600">
                  [{items.length}]
                </span>
              </div>
            </div>
          </div>

          {/* Lista de productos */}
          <div className="space-y-8">
            {items.map((item) => (
              <CartItem key={item.id} item={item} onRemove={handleRemove} />
            ))}
          </div>
        </div>

        {/* Right: Order summary */}
        <aside className="order-2 mt-6 md:order-none md:mt-0">
          <div className="sticky top-6">
            <OrderSummary
              total={total}
              shipping={shipping}
              discount={discount}
              couponCode={couponCode}
              couponStatus={couponStatus}
              couponInput={couponInput}
              setCouponInput={setCouponInput}
              onApplyCoupon={handleApplyCoupon}
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
