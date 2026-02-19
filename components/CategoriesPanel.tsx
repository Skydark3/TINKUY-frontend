'use client';

import Image from 'next/image';
import Link from 'next/link';
import subcategories from '../data/subcategories.json';

interface CategoryPanelProps {
  onBack: () => void;
}

export const CategoryPanel = ({}: CategoryPanelProps) => {
  return (
    <div
      className="absolute left-0 top-0 rounded-r-lg bg-white shadow-lg"
      style={{ width: '330px', height: '519px' }}
    >
      {/* Header con nav-menu.png y título */}
      <div className="flex items-center gap-2 bg-tinkuySecondary px-3 py-2">
        <Image src="/nav-menu.png" width={24} height={24} alt="menu icon" />
        <h2 className="text-lg font-semibold text-white">Categories</h2>
      </div>

      {/* Subcategorías */}
      <div className="h-[calc(519px-60px)] overflow-y-auto p-4">
        <ul className="space-y-4">
          {Object.keys(subcategories).map((category) => (
            <li key={category}>
              <details>
                <summary className="cursor-pointer text-base font-medium text-tinkuySecondary">
                  {category}
                </summary>
                <ul className="ml-4 mt-2 space-y-1 text-sm text-gray-700">
                  {subcategories[category as keyof typeof subcategories].map(
                    (subItem) => (
                      <li key={subItem}>
                        <Link
                          href={`/category/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block"
                        >
                          {subItem}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
