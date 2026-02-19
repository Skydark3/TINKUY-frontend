'use client';

import Image from 'next/image';
import ColorSelector from '@/components/ColorSelector';
import { useState } from 'react';
import SizeSelector from './SizeSelector';
import QuantitySelector from './QuantitySelector';
import ShippingModal from './ShippingModal';
import { Country } from '@/services/countryService';
export default function ProductDetailInfo() {
  const [quantity, setQuantity] = useState(1);
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 p-4 ">
      {/* Título del producto */}
      <h1 className="h-[73px] w-[662px] self-start font-inter text-[32px] font-semibold leading-[100%] tracking-normal text-black ">
        Teddy Bear of Alpaca Wool in Black and White
      </h1>

      {/* Puntuación con estrellas */}
      <div className="mt-1 flex items-center gap-2">
        {/* Calificación numérica */}
        <span className="font-inter text-[22px] font-normal leading-[100%] text-[#60605F]">
          5.0
        </span>

        {/* Estrellas */}
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="#A8CA1B"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 17.27L18.18 21L16.545 13.97L22 9.23998L14.81 8.62998L12 2L9.19001 8.62998L2 9.23998L7.45501 13.97L5.82001 21L12 17.27Z" />
            </svg>
          ))}
        </div>

        {/* Contenedor vertical para 12 y ratings */}
        <div className="flex h-[37px] w-[85px] flex-col text-center font-inter font-normal leading-[100%] text-[#60605F]">
          <span className="text-[16px]">(12)</span>
          <span className="text-[16px]">ratings</span>
        </div>

        {/* Flecha hacia abajo */}
        <svg
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="#60605F"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M7 10L12 15L17 10H7Z" />
        </svg>
      </div>

      {/* Proveedor */}
      <div className="mt-1 flex items-center gap-3">
        <Image
          src="/images/product/th.png"
          alt="Proveedor"
          width={60}
          height={60}
          className="rounded-full border  border-tinkuySecondary"
        />

        <div className="-mt-1.5 flex flex-col justify-center gap-1">
          <p className="font-inter text-[16px] font-normal leading-none text-[#60605F]">
            Nombre del proveedor
          </p>

          <a className="font-inter text-[14px] font-normal leading-none text-tinkuyPrimary">
            Visit the store
          </a>
        </div>
      </div>

      <div className="space-y-2">
        {/* Precio con descuento */}
        <p className="h-[48px] w-[222px] text-center text-[40px] font-bold leading-[100%] text-black">
          US $155.75
        </p>

        {/* Precio real y descuento */}
        <div className="flex items-center gap-[4px]">
          <p className="text-[24px] font-medium leading-[100%] text-[#A7A7A6]">
            US $175.00
          </p>
          <p className="text-[20px] font-medium leading-[100%] text-tinkuyPrimary">
            - 11% dto
          </p>
        </div>

        {/* Shipping */}
        <button
          type="button"
          onClick={() => setIsShippingOpen(true)}
          className="
          inline cursor-pointer text-[15px] font-normal
          leading-[100%]
          text-tinkuyPrimary
          hover:underline
          focus:outline-none focus:ring-2 focus:ring-tinkuyPrimary focus:ring-offset-2
        "
          aria-label="Open shipping details"
        >
          Shipping: <span className="font-bold">$12.00</span> To United States{' '}
          <span className="text-[#60605F]">via Standard Shipping</span>
        </button>

        {/* Modal */}
        {isShippingOpen && (
          <ShippingModal
            isOpen={isShippingOpen}
            onClose={() => setIsShippingOpen(false)}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
          />
        )}

        {/* Estimated Delivery */}
        <p className="text-[15px] font-normal leading-[100%] text-[#60605F]">
          Estimated delivery: May 10 - 25
        </p>

        {/* Separador */}
        <hr className="my-5 h-[2px] w-[543px] bg-[#A7A7A6] " />

        {/* Selección de colores */}
        <div className="">
          <h3 className="mb-4 font-inter text-[20px] font-medium leading-[100%] tracking-normal text-[#60605F]">
            Color: Yellow
          </h3>
          <ColorSelector />
        </div>

        {/* Sizes */}
        <div className="flex flex-col gap-2">
          <span className="text-[20px] font-medium text-[#60605F]">Size</span>
          <SizeSelector />
        </div>

        {/* Quantity */}
        <div className="flex flex-col space-y-4">
          <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
        </div>
      </div>
    </div>
  );
}
