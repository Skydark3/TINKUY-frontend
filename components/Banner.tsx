'use client';

import Image from 'next/image';
import Link from 'next/link';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useState } from 'react';

export const Banner = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Delay de 8s
  const ImageLoading = async () => {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    setIsLoaded(true);
  };

  return (
    <div className="w-full pt-[110px] md:pt-0">
      <Link href="/offers" className="block">
        {/* Desktop */}
        <div className="relative hidden w-full 2xl:block">
          {!isLoaded && (
            <div className="absolute inset-0">
              <Skeleton
                height="100%"
                width="100%"
                baseColor="#e5e7eb"
                highlightColor="#f3f4f6"
                borderRadius={0}
                enableAnimation={true}
                direction="ltr"
                className="size-full"
              />
            </div>
          )}
          <Image
            src="/images/banner/autumn-collection-tinkuy-desktop.jpg"
            alt="Black Friday Desktop"
            width={1920}
            height={600}
            className={`h-auto w-full transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={ImageLoading}
            priority
          />
        </div>

        {/* Tablet */}
        <div className="relative hidden w-full lg:block 2xl:hidden">
          {!isLoaded && (
            <div className="absolute inset-0">
              <Skeleton
                height="100%"
                width="100%"
                baseColor="#e5e7eb"
                highlightColor="#f3f4f6"
                borderRadius={0}
                enableAnimation={true}
                direction="ltr"
                className="size-full"
              />
            </div>
          )}
          <Image
            src="/images/banner/autumn-collection-tinkuy-tablet.jpg"
            alt="Black Friday Tablet"
            width={1024}
            height={600}
            className={`h-auto w-full transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={ImageLoading}
            priority
          />
        </div>

        {/* Mobile */}
        <div className="relative block w-full lg:hidden">
          {!isLoaded && (
            <div className="absolute inset-0">
              <Skeleton
                height="100%"
                width="100%"
                baseColor="#e5e7eb"
                highlightColor="#f3f4f6"
                borderRadius={0}
                enableAnimation={true}
                direction="ltr"
                className="size-full"
              />
            </div>
          )}
          <Image
            src="/images/banner/autumn-collection-tinkuy-mobile.jpg"
            alt="Black Friday Mobile"
            width={768}
            height={400}
            className={`h-auto w-full transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={ImageLoading}
            priority
          />
        </div>
      </Link>
    </div>
  );
};
