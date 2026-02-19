'use client';

import { useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { Nav } from '@/components/Nav';
import { SubNav } from '@/components/SubNav';
import Carousel from '@/components/Carousel';
import ProductDetailInfo from '@/components/ProductDetailInfo';
import ProductOverview from '@/components/ProductOverview';
import ProductActions from '@/components/ProductActions';
import ProductTrustInfo from '@/components/ProductTrustInfo';
import ItemCardsCarousel from '@/components/ItemCardsCarousel';

export default function PageProduct() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula un tiempo de carga
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#F3F3F3] text-black">
      {/* NAVBAR */}
      {loading ? (
        <div className="flex h-20 w-full items-center justify-between bg-white px-10 shadow-md">
          <Skeleton width={200} height={30} />
          <Skeleton width={150} height={30} />
        </div>
      ) : (
        <Nav />
      )}

      {/* SUBNAV */}
      {loading ? (
        <div className="flex h-16 w-full items-center justify-center bg-white shadow-sm">
          <Skeleton width={300} height={25} />
        </div>
      ) : (
        <SubNav />
      )}

      {/* CONTENIDO PRINCIPAL */}
      <section className="flex w-full justify-center py-8">
        <div className="flex w-[1600px] gap-10">
          {/* Columna Izquierda */}
          <div className="flex flex-1 flex-col">
            {loading ? (
              <div className="flex flex-col gap-6">
                <Skeleton height={450} /> {/* Carrusel */}
                <Skeleton height={200} /> {/* ProductOverview */}
              </div>
            ) : (
              <>
                <Carousel />
                <div className="mt-10">
                  <ProductOverview />
                </div>
              </>
            )}
          </div>

          {/* Columna Derecha */}
          <div className="flex flex-1 flex-col gap-6">
            {loading ? (
              <>
                <Skeleton height={350} /> {/* ProductDetailInfo */}
                <Skeleton height={150} /> {/* ProductActions */}
                <Skeleton height={120} /> {/* ProductTrustInfo */}
              </>
            ) : (
              <>
                <ProductDetailInfo />
                <ProductActions />
                <ProductTrustInfo />
              </>
            )}
          </div>
        </div>
      </section>

      {/* ⚡ ESTA PARTE NO TIENE SKELETON ⚡ */}
      <ItemCardsCarousel />
      <ItemCardsCarousel />
    </main>
  );
}
