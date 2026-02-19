'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Country } from '@/services/countryService';
import { ShipTo } from './ShitTo';
import { MobileNavMenu } from './MobileNavMenu';

export const Nav = () => {
  const [openModal, setOpenModal] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState<Country>({
    name: { common: 'United States' },
    flags: { png: 'https://flagcdn.com/w320/us.png' }, // o la URL que te da la API
    cca2: 'US',
  });

  return (
    <nav className="fixed top-0 z-50 w-full bg-tinkuySecondary">
      {/*Mobile*/}
      <div className="flex items-center justify-between px-4 py-3 md:hidden">
        <MobileNavMenu />

        {/* Logo */}
        <div className="h-8">
          <Image
            src="/logo.png"
            width={150}
            height={54}
            alt="logo"
            className="h-full w-auto"
          />
        </div>

        {/* Ship to */}
        <div className="relative w-[95px] text-white">
          <button
            onClick={() => setOpenModal(!openModal)}
            className="flex w-full items-center justify-between focus:outline-none"
          >
            <span>Ship to</span>
            <Image
              src={selectedCountry.flags.png}
              width={30}
              height={30}
              alt={selectedCountry.name.common}
            />
          </button>

          {/* Modal para mobile */}
          {openModal && (
            <>
              {/* Overlay para mobile */}
              <div
                className="fixed inset-0 z-40 bg-black/50 sm:hidden"
                onClick={() => setOpenModal(false)}
              />

              {/* Modal centrado en mobile */}
              <div className="fixed inset-0 z-50 flex items-center justify-center sm:hidden">
                <ShipTo
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  onClose={() => setOpenModal(false)}
                />
              </div>

              {/* Modal flotante en tablet y desktop */}
              <div className="absolute left-0 top-full z-50 mt-[20px] hidden sm:block">
                <ShipTo
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  onClose={() => setOpenModal(false)}
                />
              </div>
            </>
          )}
        </div>

        {/* Carrito */}
        <div className="h-7">
          <Image
            src="/cart.png"
            width={40}
            height={40}
            alt="cart"
            className="h-full w-auto"
          />
        </div>

        {/* Cuenta*/}
        <div className="h-6">
          <Image
            src="/user.png"
            width={25}
            height={15}
            alt="account"
            className="h-full w-auto"
          />
        </div>
      </div>

      {/*Busqueda*/}
      <div className="px-4 pb-3 md:hidden">
        <form action="/search" className="flex w-full">
          <input
            type="text"
            placeholder="Search for anything"
            className="flex-1 rounded-l-md border-2 border-white p-2 font-medium text-black focus:border-tinkuyPrimary focus:outline-none"
          />
          <button className="rounded-r-md border-2 border-tinkuyPrimary bg-tinkuyPrimary px-4 py-2 font-medium text-black">
            GO
          </button>
        </form>
      </div>

      {/* Desktop*/}
      <div className="hidden md:flex md:items-center md:justify-evenly md:px-6 md:py-4">
        <div className="h-10">
          <Image
            src="/logo.png"
            width={150}
            height={54}
            alt="logo"
            className="h-full w-auto"
          />
        </div>
        <form action="/search" className="flex w-2/5">
          <input
            type="text"
            placeholder="Search Keywords"
            className="w-5/6 min-w-[240px] rounded-l-md border-2 border-white p-1 pl-3 font-medium text-black focus:border-tinkuyPrimary focus:outline-none"
          />
          <button className="w-1/6 rounded-r-md border-2 border-tinkuyPrimary bg-tinkuyPrimary px-2 py-1 font-medium text-black">
            Search
          </button>
        </form>
        {/* Ship to */}
        <div className="relative w-[95px] text-white">
          <button
            onClick={() => setOpenModal(!openModal)}
            className="flex w-full items-center justify-between focus:outline-none"
          >
            <span>Ship to</span>
            <Image
              src={selectedCountry.flags.png}
              width={30}
              height={30}
              alt={selectedCountry.name.common}
            />
          </button>

          {/* Modal para mobile */}
          {openModal && (
            <>
              {/* Overlay para mobile */}
              <div
                className="fixed inset-0 z-40 bg-black/50 sm:hidden"
                onClick={() => setOpenModal(false)}
              />

              {/* Modal centrado en mobile */}
              <div className="fixed inset-0 z-50 flex items-center justify-center sm:hidden">
                <ShipTo
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  onClose={() => setOpenModal(false)}
                />
              </div>

              {/* Modal flotante en tablet y desktop */}
              <div className="absolute left-0 top-full z-50 mt-[20px] hidden sm:block">
                <ShipTo
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  onClose={() => setOpenModal(false)}
                />
              </div>
            </>
          )}
        </div>

        {/* carrito */}
        <div className="flex h-7 items-center justify-center">
          <Image
            src="/cart.png"
            width={40}
            height={40}
            alt="cart"
            className="h-full w-auto"
          />
        </div>
        <div className="flex w-[95px] items-center justify-between text-white">
          <Image
            src="/user.png"
            width={25}
            height={15}
            alt="account"
            className="h-[16px] w-auto"
          />
          <span>Account</span>
        </div>
      </div>
    </nav>
  );
};
