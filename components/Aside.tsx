'use client';

import Image from 'next/image';
import { useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import categoriesData from './../data/categories.json';

export const Aside = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Delay de 8 segundos
  const ImageLoading = async () => {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    setIsLoaded(true);
  };

  ImageLoading();
  function capitalize(word: string) {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  function capitalizeWords(sentence: string) {
    if (!sentence) return '';
    return sentence
      .split(' ')
      .map((word) => capitalize(word))
      .join(' ');
  }

  return (
    <aside className="sticky top-20 z-20 hidden h-[calc(100vh-5rem)] overflow-y-auto bg-[#F3F3F3] px-6 py-2 md:block">
      <div className="mb-2 flex items-center py-1">
        {!isLoaded ? (
          <>
            <Skeleton
              width={50}
              height={30}
              baseColor="#e5e7eb"
              highlightColor="#f3f4f6"
              className="mr-2"
            />
            <Skeleton
              width={100}
              height={30}
              baseColor="#e5e7eb"
              highlightColor="#f3f4f6"
            />
          </>
        ) : (
          <>
            <Image
              src="/categories.png"
              alt="categories"
              width={46}
              height={30}
              className="h-[18px] w-auto"
            />
            <span className="text-xl font-semibold">Categories</span>
          </>
        )}
      </div>

      <ul>
        {!isLoaded
          ? categoriesData.map((_, index) => (
              <li key={index} className="mb-1">
                <Skeleton
                  width={150}
                  height={20}
                  baseColor="#e5e7eb"
                  highlightColor="#f3f4f6"
                />
              </li>
            ))
          : categoriesData.map((category, index) => (
              <li
                key={index}
                className="mb-1 cursor-pointer font-medium hover:bg-tinkuyPrimary"
              >
                {capitalizeWords(category)}
              </li>
            ))}
      </ul>
    </aside>
  );
};
