'use client';

import { useState } from 'react';
import Image from 'next/image';
import colors from '@/data/colors.json';

export default function ColorSelector() {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  return (
    <div className="mx-auto grid max-w-[660px] grid-cols-6 gap-4">
      {colors.map((color, index) => {
        const isSelected = selectedColor === color;

        return (
          <div
            key={index}
            onClick={() => setSelectedColor(color)}
            className={`flex size-[72px] cursor-pointer items-center justify-center rounded-[10px] border transition-all duration-200 ${
              isSelected ? 'border-2 border-black' : 'border border-[#A7A7A6]'
            }`}
            style={{ backgroundColor: color }}
          >
            <Image
              src="/images/product/sweater-sin-capucha-removebg-preview.png"
              alt={`Suéter color ${color}`}
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
        );
      })}
    </div>
  );
}
