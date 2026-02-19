import React from 'react';

export default function ProductActions() {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Botón Buy Now */}
      <button className="h-[60px] w-[636px] border-2 bg-tinkuySecondary font-inter text-[36px] font-medium leading-[100%] text-white  ">
        Buy Now
      </button>

      {/* Botón Add to Cart */}
      <button className="h-[60px] w-[636px] border-2 font-inter text-[36px] font-medium leading-[100%] text-tinkuySecondary">
        Add to Cart
      </button>
    </div>
  );
}
