'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ItemProductCard from './ItemProductCard'; // 👈 usamos este componente personalizado

export default function ItemCardsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -clientWidth : clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const products = [
    {
      title: 'Alpaca Wool Sweater',
      discountPrice: 90,
      price: 120,
      store_name: 'Tinkuy Store',
      img_url: '/images/product/ejemplo1.jpg',
    },
    {
      title: 'Poncho Handmade',
      discountPrice: 70,
      price: 85,
      store_name: 'Tinkuy Artisan',
      img_url: '/images/product/ejemplo2.jpg',
    },
    {
      title: 'Andean Hat',
      discountPrice: 35,
      price: 45,
      store_name: 'Tinkuy Style',
      img_url: '/images/product/ejemplo3.jpg',
    },
    {
      title: 'Wool Gloves',
      discountPrice: 20,
      price: 25,
      store_name: 'Tinkuy Accessories',
      img_url: '/images/product/ejemplo1.jpg',
    },
    {
      title: 'Handmade Scarf',
      discountPrice: 45,
      price: 60,
      store_name: 'Tinkuy Artisan',
      img_url: '/images/product/ejemplo2.jpg',
    },
  ];

  return (
    <section className="relative flex w-full justify-center bg-[#F3F3F3] py-16">
      <div className="relative w-[1600px]">
        {/* 📝 Título superior */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-800">
            Explore more products about (Nombre del proveedor)
          </h2>
        </div>

        {/* 🔙 Botón izquierda */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-12 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 shadow-md transition hover:scale-105"
        >
          <ChevronLeft className="size-6" />
        </button>

        <div>
          {products.map((product, index) => (
            <ItemProductCard
              key={index}
              title={product.title}
              price={product.price}
              discountPrice={product.discountPrice}
              store_name={product.store_name}
              img_url={product.img_url}
            />
          ))}
        </div>

        {/* 🔜 Botón derecha */}
        <button
          onClick={() => scroll('right')}
          className="absolute -right-12 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 shadow-md transition hover:scale-105"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>
    </section>
  );
}
