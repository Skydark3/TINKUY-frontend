'use client';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

interface Review {
  text: string;
  author: string;
  country: string;
  image: string;
}

export const CustomerReview = ({ reviews = [] }: { reviews?: Review[] }) => {
  return (
    <div className="relative w-full">
      <div
        id="prevEl"
        className="absolute -left-6 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-4xl text-blue-800 md:-left-12 md:text-6xl lg:-left-16 lg:text-7xl"
        aria-label="Previous reviews"
      >
        <div className="relative size-20">
          <Image
            src="/images/daf/left.png"
            alt="Previous"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <Swiper
        modules={[Navigation, A11y]}
        slidesPerView={3}
        spaceBetween={24}
        loop={true}
        navigation={{ prevEl: '#prevEl', nextEl: '#nextEl' }}
        grabCursor={true}
        className="mx-auto max-w-7xl px-16"
      >
        {reviews.map((review, idx) => (
          <SwiperSlide key={`${review.author}-${idx}`}>
            <div className="flex h-[360px] flex-col items-center rounded-lg border border-black bg-white p-6 shadow-sm">
              <div className="relative mb-4 size-32 shrink-0 overflow-hidden rounded-full shadow-md">
                <Image
                  src={review.image}
                  alt={`${review.author} from ${review.country}`}
                  fill
                  className="object-cover"
                  priority
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              <div className="mb-4 text-center font-bold text-gray-900">
                {review.author},{' '}
                <span className="font-bold text-gray-900">
                  {review.country}
                </span>
              </div>

              <blockquote className="text-center font-semibold text-gray-600">
                &quot;{review.text}&quot;
              </blockquote>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div
        id="nextEl"
        className="absolute -right-6 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-4xl text-blue-800 md:-right-12 md:text-6xl lg:-right-16 lg:text-7xl"
        aria-label="Next reviews"
      >
        <div className="relative size-20">
          <Image
            src="/images/daf/right.png"
            alt="Next"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};
