'use client';

import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface SkeletonWrapperProps {
  children: React.ReactNode;
  loading: boolean;
}

export default function SkeletonWrapper({
  children,
  loading,
}: SkeletonWrapperProps) {
  return (
    <SkeletonTheme baseColor="#E5E7EB" highlightColor="#F3F4F6">
      {loading ? (
        <div className="animate-pulse space-y-5 px-6 py-10">
          {/* Simulación del layout de ProductPage */}
          <div className="mx-auto max-w-6xl">
            {/* Imagen principal */}
            <Skeleton height={400} />

            {/* Título */}
            <div className="mt-6">
              <Skeleton height={30} width="60%" />
            </div>

            {/* Precio original y descuento */}
            <div className="mt-2 flex flex-col gap-2">
              <Skeleton height={20} width="30%" />
              <Skeleton height={25} width="40%" />
            </div>

            {/* Estrellas y tienda */}
            <div className="mt-3">
              <Skeleton height={20} width="50%" />
            </div>

            {/* Botones */}
            <div className="mt-6 flex gap-4">
              <Skeleton height={45} width={140} />
              <Skeleton height={45} width={140} />
            </div>
          </div>
        </div>
      ) : (
        children
      )}
    </SkeletonTheme>
  );
}
