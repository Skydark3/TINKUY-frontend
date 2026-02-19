'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import Skeleton from 'react-loading-skeleton';
import 'swiper/css';
import 'swiper/css/navigation';

interface Review {
  text: string;
  author: string;
  country: string;
  image: string;
}

export const CustomerReview = ({ reviews = [] }: { reviews?: Review[] }) => {
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setSlidesPerView(1);
      } else if (width < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Tiempo carga
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 8000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 md:px-16 ">
      {/* Boton regresar o prev*/}
      <div
        id="prevEl"
        className="absolute -left-4 top-1/2 z-20 -translate-y-1/2 sm:-left-4"
        aria-label="Previous reviews"
      >
        <div className="relative size-12 md:size-16">
          {isLoading ? (
            <Skeleton
              circle
              height="100%"
              width="100%"
              baseColor="#e5e7eb"
              highlightColor="#f3f4f6"
            />
          ) : (
            <Image
              src="/images/daf/left.png"
              alt="Previous"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
      </div>

      <Swiper
        modules={[Navigation, A11y]}
        loop={true}
        grabCursor={true}
        navigation={{ prevEl: '#prevEl', nextEl: '#nextEl' }}
        spaceBetween={16}
        slidesPerView={slidesPerView}
      >
        {isLoading
          ? // Mostrar skeletons mientras carga
            Array.from({ length: slidesPerView }).map((_, idx) => (
              <SwiperSlide key={`skeleton-${idx}`}>
                <div className="mx-auto flex h-[420px] max-w-[90%] flex-col items-center rounded-lg border border-black bg-white p-4 pb-6 shadow-sm sm:h-[390px] sm:max-w-sm sm:p-6">
                  <div className="relative mb-4 size-32 shrink-0 overflow-hidden rounded-full shadow-md">
                    <Skeleton
                      circle
                      height="100%"
                      width="100%"
                      baseColor="#e5e7eb"
                      highlightColor="#f3f4f6"
                    />
                  </div>

                  <div className="mb-4 w-full text-center">
                    <Skeleton
                      width={150}
                      height={20}
                      baseColor="#e5e7eb"
                      highlightColor="#f3f4f6"
                    />
                  </div>

                  <div className="w-full text-center">
                    <Skeleton
                      count={4}
                      baseColor="#e5e7eb"
                      highlightColor="#f3f4f6"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))
          : // Mostrar contenido
            reviews.map((review, idx) => (
              <SwiperSlide key={`${review.author}-${idx}`}>
                <div className="mx-auto flex h-[420px] max-w-[90%] flex-col items-center rounded-lg border border-black bg-white p-4 pb-6 shadow-sm sm:h-[390px] sm:max-w-sm sm:p-6">
                  <div className="relative mb-4 size-32 shrink-0 overflow-hidden rounded-full shadow-md">
                    <Image
                      src={review.image}
                      alt={`${review.author} from ${review.country}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>

                  <div className="mb-4 text-center font-bold text-gray-900">
                    {review.author}, <span>{review.country}</span>
                  </div>

                  <blockquote className="text-center font-semibold text-gray-600">
                    &quot;{review.text}&quot;
                  </blockquote>
                </div>
              </SwiperSlide>
            ))}
      </Swiper>

      {/* Boton siguiente*/}
      <div
        id="nextEl"
        className="absolute -right-4 top-1/2 z-20 -translate-y-1/2 sm:-right-4"
        aria-label="Next reviews"
      >
        <div className="relative size-12 md:size-16">
          {isLoading ? (
            <Skeleton
              circle
              height="100%"
              width="100%"
              baseColor="#e5e7eb"
              highlightColor="#f3f4f6"
            />
          ) : (
            <Image
              src="/images/daf/right.png"
              alt="Next"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
      </div>
    </div>
  );
};
