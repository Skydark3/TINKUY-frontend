'use client';
import Image from 'next/image';
import { useState } from 'react';
import Skeleton from 'react-loading-skeleton';

export interface ItemProductCardProps {
  title: string;
  price: number;
  discountPrice: number;
  store_name: string;
  img_url: string;
}

export default function ItemProductCard({
  title,
  price,
  discountPrice,
  store_name,
  img_url,
}: ItemProductCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const ImageLoading = async () => {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    setIsLoaded(true);
  };

  return (
    <div className="m-1.5 flex h-[410px] w-[calc(50%-12px)] flex-col justify-between rounded-lg border border-black bg-white p-3 shadow-md hover:shadow-inner hover:[box-shadow:inset_0_0_0_2px_black] sm:m-3 sm:h-[550px] sm:w-[280px] sm:p-4">
      {/* Imagen */}
      <div className="relative h-52 sm:h-80">
        {!isLoaded && <Skeleton height="100%" width="100%" />}
        <Image
          src={img_url}
          alt={title}
          width={500}
          height={500}
          className={`size-full rounded-md object-center transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={ImageLoading}
        />
      </div>

      {/* Información del producto */}
      <div className="mt-2 flex flex-col">
        {/* Nombre del producto */}
        {!isLoaded ? (
          <Skeleton width="80%" height={30} />
        ) : (
          <h2 className="line-clamp-2 text-base font-semibold text-[#60605F] sm:text-lg">
            {title}
          </h2>
        )}

        {/* Precio original (tachado) */}
        {!isLoaded ? (
          <Skeleton width="60%" height={20} />
        ) : (
          <span className="text-sm text-gray-400 line-through sm:text-base">
            ${price.toFixed(2)}
          </span>
        )}

        {/* Precio con descuento */}
        {!isLoaded ? (
          <Skeleton width="50%" height={25} />
        ) : (
          <span className="text-2xl font-bold text-black">
            ${discountPrice.toFixed(2)}
          </span>
        )}

        {/* Estrellas */}
        {!isLoaded ? (
          <Skeleton width="80%" height={25} />
        ) : (
          <div className="mt-1 flex gap-1">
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
        )}

        {/* Nombre de la tienda */}
        {!isLoaded ? (
          <Skeleton width="70%" height={20} />
        ) : (
          <span className="mt-1 text-sm text-gray-500">{store_name}</span>
        )}
      </div>

      {/* Botón */}
      <div className="mt-3">
        {!isLoaded ? (
          <Skeleton width="100%" height={40} />
        ) : (
          <div className="rounded-md border border-tinkuyPrimary p-1 text-center font-inter text-lg text-tinkuyPrimary hover:bg-tinkuyPrimary hover:text-white sm:p-2 sm:text-2xl">
            BUY NOW
          </div>
        )}
      </div>
    </div>
  );
}
