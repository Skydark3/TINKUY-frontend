'use client';

import Image from 'next/image';
import { useState, useRef } from 'react';

const imagePaths = [
  '/images/product/artisan-alpaca-boucle-sweater-women.jpg',
  '/images/product/alpaca-fur-boucle-sweater-women.jpg',
  '/images/product/fluffy-alpaca-boucle-sweater-women.jpg',
  '/images/product/boucle-alpaca-sweater-women-detail.jpg',
];

const mainImage = '/images/product/alpaca-boucle-sweater-women.jpg';

export default function Carousel() {
  const [selectedImage, setSelectedImage] = useState(mainImage);
  const [isZoomed, setIsZoomed] = useState(false);
  const [backgroundPosition, setBackgroundPosition] = useState('center');
  const containerRef = useRef<HTMLDivElement>(null);

  const allImages = [mainImage, ...imagePaths];
  const selectedIndex = allImages.indexOf(selectedImage);

  const handleArrowUp = () => {
    if (selectedIndex > 0) {
      setSelectedImage(allImages[selectedIndex - 1]);
    }
  };

  const handleArrowDown = () => {
    if (selectedIndex < allImages.length - 1) {
      setSelectedImage(allImages[selectedIndex + 1]);
    }
  };

  function handleMouseMove(e: React.MouseEvent) {
    if (!containerRef.current) return;

    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;

    setBackgroundPosition(`${x}% ${y}%`);
  }

  function handleMouseLeave() {
    setIsZoomed(false);
    setBackgroundPosition('center');
  }

  function handleMouseEnter() {
    setIsZoomed(true);
  }

  return (
    <div className="flex flex-row gap-4">
      {/* Miniaturas y flechas */}
      <div className="flex flex-col items-center">
        {/* Flecha arriba */}
        <button onClick={handleArrowUp} className="mb-2" type="button">
          <Image
            src="/images/daf/left.png"
            alt="Flecha arriba"
            width={23}
            height={66}
            className="rotate-90"
          />
        </button>

        {/* Miniaturas */}
        <div className="flex flex-col gap-4">
          {allImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(img)}
              className={`relative size-20 overflow-hidden rounded-md transition-all ${
                selectedImage === img
                  ? 'scale-105 border border-black'
                  : 'border border-gray-300'
              }`}
            >
              <Image
                src={img}
                alt={`Miniatura ${index + 1}`}
                fill
                className="object-contain"
              />
            </button>
          ))}
        </div>

        {/* Flecha abajo */}
        <button onClick={handleArrowDown} className="mt-2" type="button">
          <Image
            src="/images/daf/right.png"
            alt="Flecha abajo"
            width={23}
            height={66}
            className="rotate-90 select-none"
          />
        </button>
      </div>

      {/* Imagen principal con zoom */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="relative h-[792px] w-[780px] overflow-hidden border-[3px] border-tinkuySecondary"
        style={{
          backgroundImage: isZoomed ? `url(${selectedImage})` : undefined,
          backgroundRepeat: 'no-repeat',
          backgroundSize: isZoomed ? '200%' : 'contain',
          backgroundPosition,
        }}
      >
        {!isZoomed && (
          <Image
            src={selectedImage}
            alt="Imagen principal del producto"
            fill
            className="object-cover"
            priority
          />
        )}
      </div>
    </div>
  );
}
