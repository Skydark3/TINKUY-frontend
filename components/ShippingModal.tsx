'use client';
import { Fragment, useEffect, useState } from 'react';
import Image from 'next/image';
import { Dialog, Transition, Listbox } from '@headlessui/react';
import shippingOptions from '@/data/ShippingOptions.json';
import { getCountries, Country } from '@/services/countryService';

type ShippingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedCountry: Country | null;
  setSelectedCountry: (country: Country) => void;
};

type shippingOptions = {
  id: number;
  delivery: string;
  cost: string;
  tracking: boolean;
  carrier: string;
};

export default function ShippingModal({
  isOpen,
  onClose,
  selectedCountry,
  setSelectedCountry,
}: ShippingModalProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [countries, setCountries] = useState<Country[]>([]);
  const selected = selectedCountry
    ? countries.find((c) => c.cca2 === selectedCountry.cca2)
    : undefined;
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(
    selectedCountry?.cca2 ?? '',
  );

  useEffect(() => {
    getCountries().then(setCountries);
  }, []);

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 items-center justify-center bg-black/50 px-4 py-6 sm:px-6" />
        </Transition.Child>

        {/* Modal container */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="scale-95 opacity-0"
            enterTo="scale-100 opacity-100"
            leave="ease-in duration-200"
            leaveFrom="scale-100 opacity-100"
            leaveTo="scale-95 opacity-0"
          >
            <Dialog.Panel
              className=" h-[380px] w-[370px]
                  overflow-visible rounded-lg        bg-white shadow-xl sm:h-auto
                  sm:w-full md:h-[616px] md:w-[950px] lg:max-h-[616px] lg:max-w-[1030px] "
            >
              <div className="relative flex items-center justify-between bg-tinkuySecondary px-4 py-3 text-white sm:px-6 sm:py-4 md:px-8 md:py-5">
                <h2 className="text-[22px] font-semibold sm:text-[32px] md:text-[40px] lg:text-[48px]">
                  Ship To:
                </h2>
              </div>

              {/*  Botón de cierre */}
              <button
                onClick={onClose}
                className="absolute right-[-32px] top-[-32px] text-xl font-bold text-gray-500 hover:text-gray-700 focus:outline-none"
                aria-label="Close modal"
              >
                <Image src="/close.png" width={50} height={30} alt="Close" />
              </button>

              {/* Contenido del modal */}
              <div className="p-6 ">
                {/* Opciones de envío, botón Apply, etc. */}
                {/* Country selector */}
                {countries.length > 0 && (
                  <div className="mb-4 flex justify-start px-2 sm:justify-center sm:px-4 md:justify-start md:px-6">
                    <Listbox
                      value={selectedCountryCode}
                      onChange={setSelectedCountryCode}
                    >
                      {({ open }) => (
                        <div className="relative ml-2 h-[25px] w-[192px] sm:ml-4 sm:h-auto sm:w-[420px]">
                          <Listbox.Button className="flex size-full items-center justify-between rounded-md border border-[#60605F] bg-white px-2 py-1 font-inter text-[14px] text-[#60605F] shadow-sm sm:px-4 sm:py-3 sm:text-[22px]">
                            {selected && (
                              <div className="flex items-center space-x-2 sm:space-x-3">
                                <Image
                                  src={selected.flags.png}
                                  alt={selected.name.common}
                                  width={24}
                                  height={16}
                                  className="rounded sm:h-[30px] sm:w-[50px]"
                                />
                                <span className="truncate font-normal">
                                  {selected.name.common}
                                </span>
                              </div>
                            )}
                            <Image
                              src="/icons/flecha.png"
                              alt="Dropdown arrow"
                              width={12}
                              height={12}
                              className="ml-1 sm:ml-2"
                            />
                          </Listbox.Button>

                          {open && (
                            <Listbox.Options className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-md border border-[#60605F] bg-white font-inter text-[14px] text-[#60605F] shadow-lg sm:text-[20px]">
                              {countries.map((country) => (
                                <Listbox.Option
                                  key={country.cca2}
                                  value={country.cca2}
                                  className="flex cursor-pointer items-center space-x-2 px-3 py-2 hover:bg-gray-100 sm:space-x-3 sm:px-4 sm:py-3"
                                >
                                  <Image
                                    src={country.flags.png}
                                    alt={country.name.common}
                                    width={24}
                                    height={16}
                                    className="rounded sm:h-[28px] sm:w-[40px]"
                                  />
                                  <span className="font-normal">
                                    {country.name.common}
                                  </span>
                                </Listbox.Option>
                              ))}
                            </Listbox.Options>
                          )}
                        </div>
                      )}
                    </Listbox>
                  </div>
                )}

                {/* Título de sección */}
                <div className="space-y-4 p-1 sm:space-y-8 sm:p-6 md:space-y-10">
                  <h5 className="ml-5 text-[16px] font-semibold text-gray-800 sm:text-[22px] md:text-[26px] lg:text-[28px]">
                    Shipping method:
                  </h5>

                  <table
                    className="w-[360px] border-collapse
                                text-[12px] sm:w-full sm:text-[14px]
                                    md:text-[16px]"
                  >
                    <thead>
                      <tr className="text-left font-inter text-[14px] font-light text-[#60605F] sm:text-center sm:text-[20px] md:text-[24px]">
                        <th className="px-[6px] py-1 sm:px-2 md:px-4"></th>
                        <th className="px-[6px] py-1 sm:px-2 md:px-4">
                          Estimated delivery
                        </th>
                        <th className="px-[6px] py-1 sm:px-2 md:px-4">Cost</th>
                        <th className="px-[6px] py-1 sm:px-2 md:px-4">
                          Tracking
                        </th>
                        <th className="px-[6px] py-1 sm:px-2 md:px-4">
                          Carrier
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {shippingOptions.map((option) => (
                        <tr
                          key={option.id}
                          onClick={() => setSelectedId(option.id)}
                          className="cursor-pointer text-left text-[12px] sm:text-center sm:text-[16px] md:text-[20px]"
                        >
                          <td className="py-5 sm:py-4 md:py-4 ">
                            <div
                              className={`size-[15px] rounded-full border-2 sm:h-7 sm:w-4 md:size-7  ${
                                selectedId === option.id
                                  ? 'border-tinkuyPrimary bg-tinkuyPrimary'
                                  : 'border-gray-600'
                              }`}
                            />
                          </td>
                          <td className="p-1 sm:p-2 md:p-4">
                            {option.delivery}
                          </td>
                          <td className="p-1 sm:p-2 md:p-4">{option.cost}</td>
                          <td className="p-1 sm:p-2 md:p-4">
                            <Image
                              src={
                                option.tracking
                                  ? '/icons/check-green.png'
                                  : '/icons/check-back.png'
                              }
                              width={16}
                              height={16}
                              alt={
                                option.tracking
                                  ? 'Tracking available'
                                  : 'No tracking'
                              }
                              className="mx-auto block sm:size-[24px] md:size-[30px]"
                            />
                          </td>
                          <td className="p-1 sm:p-2 md:p-4">
                            {option.carrier}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="flex justify-center ">
                    <button
                      onClick={() => {
                        const selected = countries.find(
                          (c) => c.cca2 === selectedCountryCode,
                        );
                        if (selected) {
                          setSelectedCountry(selected); // ← actualiza en Nav
                        }
                        onClose(); // ← cierra el modal
                      }}
                      className="h-[28px] w-[130px] rounded-md bg-tinkuyPrimary p-2 text-[15px] font-medium text-white transition sm:size-auto sm:px-4 sm:py-3 sm:text-[20px] md:px-12 md:py-4 md:text-[22px]"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
