'use client';

import { useState } from 'react';
import Image from 'next/image';

type QuantitySelectorProps = {
  quantity: number;
  setQuantity: (value: number) => void;
};

const QuantitySelector = ({ quantity, setQuantity }: QuantitySelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: number) => {
    setQuantity(value);
    setIsOpen(false);
  };

  return (
    <div className="mt-4">
      {/* Ahora están en una misma línea */}
      <div className="flex items-center gap-3">
        <p className="mb-0 text-center text-[20px] font-medium leading-[100%] tracking-normal text-[#60605F]">
          Quantity:
        </p>

        <div className="relative w-[100px]">
          <div className="relative w-[100px]">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-[48px] w-[88px] cursor-pointer items-center justify-center rounded-[10px] border border-[#A7A7A6] px-3"
            >
              <div className="flex items-center gap-1">
                <span
                  className="text-[32px] font-light leading-[100%] text-[#60605F]"
                  style={{
                    fontFamily: 'Inter',
                  }}
                >
                  {quantity}
                </span>
                <Image
                  src="/images/daf/right.png"
                  alt="Arrow"
                  width={12}
                  height={12}
                  className={`transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : 'rotate-90'
                  }`}
                />
              </div>
            </div>
          </div>

          {isOpen && (
            <ul className="absolute left-0 z-10 mt-1 max-h-[200px] w-full overflow-auto rounded-[10px] border border-[#A7A7A6] bg-white">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                <li
                  key={num}
                  onClick={() => handleSelect(num)}
                  className="cursor-pointer px-3 py-2 text-[16px] hover:bg-[#f0f0f0]"
                >
                  {num}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuantitySelector;
