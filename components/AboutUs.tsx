'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef } from 'react';
import { AboutContent } from './AboutContent';

const images = [
  '/images/about/R_1.png',
  '/images/Banner/autumn-collection-tinkuy-desktop.jpg',
  '/images/Banner/black-friday-desktop.jpg',
];

export const AboutUs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const isDragging = useRef(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    isDragging.current = true;
    setIsGrabbing(true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current || startX.current === null) return;

    const delta = e.clientX - startX.current;
    if (delta > 50) prevSlide();
    else if (delta < -50) nextSlide();

    startX.current = null;
    isDragging.current = false;
    setIsGrabbing(false);
  };

  return (
    <section className="relative mt-[72px] w-full overflow-x-hidden bg-white">
      {/* Carrusel */}
      <div
        className={`relative h-[300px] w-full overflow-hidden sm:h-[400px] md:h-[408px] lg:h-[408px] ${
          isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <Image
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          fill
          className="select-none object-cover transition duration-500 ease-in-out"
          priority
          draggable={false}
        />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 px-4 text-center">
          <div className="w-full max-w-[90%] text-white sm:max-w-3xl">
            <p className="mb-6 px-4 text-sm font-light leading-relaxed sm:px-10 sm:text-lg md:text-xl lg:text-2xl">
              “Many artisans don’t have access to the internet or don’t know how
              to sell their products in a website. Knowing this situation Tinkuy
              offers them the chance to show their products in our...”
            </p>
            <Link
              href="/shop"
              className="pointer-events-auto inline-block rounded-md bg-tinkuyPrimary px-4 py-2 text-xs font-semibold text-black transition hover:opacity-80 sm:px-6 sm:py-3 sm:text-sm"
            >
              Shop Now
            </Link>
          </div>
        </div>

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 p-1 sm:left-4 sm:p-2"
        >
          <Image
            src="/icons/arrow-left.png"
            alt="Previous"
            width={40}
            height={40}
            className="size-[32px] sm:size-[60px]"
          />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 p-1 sm:right-4 sm:p-2"
        >
          <Image
            src="/icons/arrow-right.png"
            alt="Next"
            width={40}
            height={40}
            className="size-[32px] sm:size-[60px]"
          />
        </button>
      </div>

      {/* Sección de Información */}
      <div className="w-full overflow-hidden">
        <AboutContent isVisible={true} />
      </div>
    </section>
  );
};
