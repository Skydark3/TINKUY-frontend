'use client';

import { useState } from 'react';
import sizes from '@/data/size.json';

export default function SizeSelector() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap gap-4">
      {sizes.map((size, index) => {
        const isSelected = selectedSize === size;

        return (
          <button
            key={index}
            onClick={() => setSelectedSize(size)}
            className={`flex h-[48px] w-[84px] cursor-pointer items-center justify-center rounded-[10px] border text-base font-medium transition-all duration-200
              ${
                isSelected
                  ? 'border-tinkuyPrimary text-tinkuyPrimary'
                  : 'border-[#A7A7A6] text-[#60605F]'
              }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
