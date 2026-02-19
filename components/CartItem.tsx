// components/CartItem.tsx
import React from 'react';
import { TrashIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

type Item = {
  id: string;
  store: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  delivery?: string;
  shipping?: number;
};

type Props = {
  item: Item;
  onRemove?: (id: string) => void;
};

export default function CartItem({ item, onRemove }: Props) {
  return (
    <section>
      <div className="rounded-t bg-tinkuySecondary px-6 py-3 font-semibold text-white">
        {item.store}
      </div>

      <div className="rounded-b border border-slate-200 bg-white p-4 shadow-sm sm:p-5 md:p-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          {/* Imagen + info */}
          <div className="flex flex-1 items-start gap-6">
            <Image
              src="/icons/oso1.png"
              alt="Teddy Bear"
              width={112}
              height={112}
              className="rounded object-cover"
            />

            <div className="flex w-full flex-col">
              <h3 className="mb-2 text-base font-semibold">{item.name}</h3>
              <div className="text-sm text-gray-500">
                Color: {item.color || '—'} <span className="mx-1">|</span> Size:{' '}
                {item.size || '—'}
              </div>
              <div className="mt-2 text-sm text-gray-400">
                Shipping:{' '}
                {item.shipping === 0
                  ? 'Free'
                  : `US $${item.shipping?.toFixed(2)}`}
              </div>
              <div className="text-sm text-gray-400">
                Estimated Delivery on {item.delivery}
              </div>
            </div>
          </div>

          {/* Precio + eliminar */}
          <div className="flex w-full items-start justify-end md:w-48">
            <div className="w-full text-right">
              <div className="flex items-center justify-end gap-4">
                <label className="text-sm text-gray-600">Qty</label>
                <select
                  aria-label={`Cantidad ${item.id}`}
                  title="Cantidad"
                  className="rounded border px-2 py-1 text-sm"
                  defaultValue={String(item.quantity)}
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>

                <div className="ml-4 text-sm text-gray-500">US</div>
                <div className="text-lg font-semibold md:text-xl">
                  ${item.price.toFixed(2)}
                </div>
              </div>

              <div className="mt-4 text-right">
                <button
                  onClick={() => onRemove?.(item.id)}
                  aria-label={`remove-${item.id}`}
                  className="text-gray-500 hover:text-red-600"
                >
                  <TrashIcon className="inline size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
