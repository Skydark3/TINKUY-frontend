'use client';

import Image from 'next/image';

export default function ProductTrustInfo() {
  return (
    <div className="mt-6 flex  w-full justify-center  gap-x-6">
      {/* Bloque 1 - Confidence */}
      <div className="flex flex-col items-center text-center">
        <Image
          src="/images/confidence.png"
          alt="Shop with Confidence Icon"
          width={45}
          height={59}
          className="object-contain"
        />
        <span className="mt-2 font-inter text-[12px] font-bold leading-[100%] text-black">
          Money Back Guarantee
        </span>
        <span className="mt-1 font-inter text-[12px] font-normal leading-[100%] text-[#60605F]">
          30-Day Buyer Protection
        </span>
      </div>

      {/* Bloque 2 - Trusted Seller */}
      <div className="flex flex-col items-center text-center">
        <Image
          src="/images/trusted.png"
          alt="Trusted Seller Icon"
          width={56}
          height={59}
          className="object-contain"
        />
        <span className="mt-2 font-inter text-[12px] font-bold leading-[100%] text-black">
          Trusted Seller
        </span>
        <span className="mt-1 font-inter text-[12px] font-normal leading-[100%] text-[#60605F]">
          Fast Shipping and Easy Returns
        </span>
      </div>
    </div>
  );
}
