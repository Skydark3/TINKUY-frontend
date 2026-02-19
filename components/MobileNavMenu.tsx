'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import mainMenu from '../data/mainMenu.json';
import subcategories from '../data/subcategories.json';

export const MobileNavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<'main' | 'categories'>('main');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  return (
    <>
      {/* Botón nav-menu */}
      <button onClick={() => setIsOpen(true)} aria-label="Open navigation menu">
        <div className="size-6">
          <Image
            src="/nav-menu.png"
            width={50}
            height={50}
            alt="menu"
            className="size-full object-contain"
          />
        </div>
      </button>

      {/* Panel lateral */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50">
          <div
            className="absolute left-0 top-0 rounded-r-lg bg-white shadow-lg"
            style={{ width: '330px', height: '519px' }}
          >
            {/* Header */}
            {view === 'main' ? (
              <div className="flex items-center justify-between bg-tinkuySecondary p-3">
                <Image
                  src="/logo.png"
                  width={150}
                  height={40}
                  alt="TINKUY logo"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                >
                  <Image
                    src="/exit.png"
                    width={35}
                    height={20}
                    alt="close"
                    className="object-contain transition-transform hover:scale-105"
                  />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-tinkuySecondary p-3">
                <Image
                  src="/nav-menu.png"
                  width={24}
                  height={24}
                  alt="menu icon"
                />
                <h2 className="text-lg font-semibold text-white">Categories</h2>

                <button
                  onClick={() => {
                    if (expandedCategory) {
                      setExpandedCategory(null);
                    } else {
                      setView('main');
                    }
                  }}
                  className="ml-auto text-sm text-white hover:text-gray-300"
                >
                  Back
                </button>
              </div>
            )}

            {/* Cuerpo */}
            {view === 'main' ? (
              <div className="h-[calc(519px-80px)] overflow-y-auto px-3 py-4">
                <ul className="space-y-4">
                  {mainMenu.map((item) => (
                    <li key={item.key}>
                      {item.key === 'categories' ? (
                        <button
                          onClick={() => setView('categories')}
                          className="block font-inter text-lg"
                          style={{ color: '#232F3E' }}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <Link
                          href={`/${item.key}`}
                          onClick={() => setIsOpen(false)}
                          className="block font-inter text-lg"
                          style={{ color: '#232F3E' }}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="h-[calc(519px-80px)] overflow-y-auto px-3 py-4">
                <ul className="space-y-4">
                  {Object.keys(subcategories).map((category) => (
                    <li key={category}>
                      <button
                        onClick={() =>
                          setExpandedCategory(
                            expandedCategory === category ? null : category,
                          )
                        }
                        className="w-full text-left text-base font-medium text-tinkuySecondary"
                      >
                        {category}
                      </button>

                      {expandedCategory === category && (
                        <ul className="ml-4 mt-2 space-y-1 text-sm text-gray-700">
                          {(subcategories as Record<string, string[]>)[
                            category
                          ].map((subItem) => (
                            <li key={subItem}>
                              <Link
                                href={`/category/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                                onClick={() => setIsOpen(false)}
                                className="block"
                              >
                                {subItem}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
