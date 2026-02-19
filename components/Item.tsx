'use client';
import Image from 'next/image';
import { useState } from 'react';
import Skeleton from 'react-loading-skeleton';
export interface ItemProps {
  title: string;
  price: number;
  store_name: string;
  img_url: string;
}

export const Item = ({ title, price, store_name, img_url }: ItemProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const ImageLoading = async () => {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    setIsLoaded(true);
  };

  return (
    <div className="m-1.5 flex h-[410px] w-[calc(50%-12px)] flex-col justify-between rounded-lg border border-black bg-white p-3 shadow-md hover:shadow-inner hover:[box-shadow:inset_0_0_0_2px_black] sm:m-3 sm:h-[550px] sm:w-[280px] sm:p-4 md:w-[calc(50%-24px)] lg:w-[280px]">
      <div className="relative h-52 sm:h-80 ">
        {!isLoaded && (
          <Skeleton
            height="100%"
            width="100%"
            baseColor="#e5e7eb"
            highlightColor="#f3f4f6"
          />
        )}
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
      {/* Título */}
      <h2 className="mt-2 min-h-12">
        {!isLoaded ? (
          <Skeleton
            width="80%"
            height={30}
            baseColor="#e5e7eb"
            highlightColor="#f3f4f6"
          />
        ) : (
          <span className="line-clamp-2 text-base font-semibold text-[#60605F] sm:text-lg">
            {title}
          </span>
        )}
      </h2>

      {/* Precio y tienda */}
      <div className="mt-2 flex w-full flex-col justify-between">
        {!isLoaded ? (
          <>
            <Skeleton
              width="60%"
              height={30}
              baseColor="#e5e7eb"
              highlightColor="#f3f4f6"
            />
            <Skeleton
              width="70%"
              height={30}
              baseColor="#e5e7eb"
              highlightColor="#f3f4f6"
            />
          </>
        ) : (
          <>
            <span className="w-full text-start text-2xl font-bold text-black">
              ${price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">{store_name}</span>
          </>
        )}
      </div>

      {/* Botón */}
      <div className="mt-3">
        {!isLoaded ? (
          <Skeleton
            width="100%"
            height={40}
            baseColor="#e5e7eb"
            highlightColor="#f3f4f6"
          />
        ) : (
          <div className="rounded-md border border-tinkuyPrimary p-1 text-center font-inter text-lg text-tinkuyPrimary hover:bg-tinkuyPrimary hover:text-white sm:p-2 sm:text-2xl">
            BUY NOW
          </div>
        )}
      </div>
    </div>
  );
};
