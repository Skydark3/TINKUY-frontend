import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Listbox } from '@headlessui/react';

type Country = {
  name: { common: string };
  cca2: string;
  flags: { png: string };
};

type ShipToProps = {
  selectedCountry: Country;
  setSelectedCountry: (country: Country) => void;
  onClose: () => void;
};

export const ShipTo = ({
  selectedCountry,
  setSelectedCountry,
  onClose,
}: ShipToProps) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [countryCode, setCountryCode] = useState(selectedCountry.cca2);
  const [languageCode, setLanguageCode] = useState('en');
  const [currencyCode, setCurrencyCode] = useState('USD');

  useEffect(() => {
    const fetchCountries = async () => {
      const res = await fetch(
        'https://restcountries.com/v3.1/all?fields=name,cca2,flags',
      );
      const data = await res.json();
      const mapped: Country[] = data.map((country: Country) => ({
        name: { common: country.name.common },
        cca2: country.cca2,
        flags: { png: country.flags.png },
      }));
      const sorted = mapped.sort((a, b) =>
        a.name.common.localeCompare(b.name.common),
      );
      setCountries(sorted);
    };
    fetchCountries();
  }, []);

  const handleSave = () => {
    const selected = countries.find((c) => c.cca2 === countryCode);
    if (selected) {
      setSelectedCountry(selected);
    }
    onClose();
  };

  const baseSelectClasses =
    'w-full h-[30px] border border-gray-300 rounded-md bg-white text-black px-3 text-sm appearance-none ';

  const selected = countries.find((c) => c.cca2 === countryCode);

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-40 bg-black/50 " onClick={onClose} />
      {/* Modal wrapper */}
      <div className="fixed inset-2 z-50 flex items-center justify-center px-4 sm:ml-[20px] sm:items-start  sm:px-8 sm:pt-16 md:ml-[200px] lg:ml-[280px] xl:ml-[400px] 2xl:ml-[600px]">
        <div className="relative">
          {/* Flecha decorativa */}
          <Image
            src="/icons/complemento.png"
            alt="Arrow from ShipTo"
            width={30}
            height={30}
            className="absolute left-[70%] top-[-15px] hidden -translate-x-1/2 sm:block  "
          />

          {/* Modal content */}
          <div
            className="
            h-[450px] w-[340px] overflow-visible
            rounded-lg bg-white         p-6 text-black shadow-xl
            sm:h-auto sm:w-[500px]     md:h-[480px] md:w-[360px] lg:max-h-[460px]
            lg:w-[340px]
          "
          >
            {/* Botón de cierre */}
            <button
              onClick={onClose}
              className="
        absolute right-[-13px] top-[-13px]
        flex items-center justify-center
        focus:outline-none
          "
            >
              <Image
                src="/close.png" // tu imagen referencial
                alt="Close"
                width={40}
                height={30}
              />
            </button>

            {/* Header */}
            <div className="mb-2 space-y-1">
              <h2 className="text-center text-[24px] font-semibold">
                Update your settings
              </h2>
              <p className="py-0.5 text-center text-[12px] text-gray-600">
                Set your preferred region, language, and preferred currency.
              </p>
            </div>

            {/* Region */}
            <div className="relative mb-4">
              <label className="mb-1 block text-sm font-medium">Region:</label>
              <Listbox value={countryCode} onChange={setCountryCode}>
                <div className="relative">
                  <Listbox.Button
                    className={`
          ${baseSelectClasses}
          flex items-center justify-between
        `}
                  >
                    <div className="flex items-center gap-2">
                      {selected && (
                        <>
                          <Image
                            src={selected.flags.png}
                            alt={selected.name.common}
                            width={20}
                            height={15}
                            className="rounded-sm"
                          />
                          <span>{selected.name.common}</span>
                        </>
                      )}
                    </div>

                    {/* Flecha dentro del botón */}
                    <Image
                      src="/icons/flecha.png"
                      alt="Dropdown arrow"
                      width={10}
                      height={10}
                      className="pointer-events-none"
                    />
                  </Listbox.Button>

                  <Listbox.Options className="absolute top-full z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-300 bg-white text-black shadow-md">
                    {countries.map((c) => (
                      <Listbox.Option
                        key={c.cca2}
                        value={c.cca2}
                        className="flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-100"
                      >
                        <Image
                          src={c.flags.png}
                          alt={c.name.common}
                          width={20}
                          height={15}
                        />
                        <span>{c.name.common}</span>
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              </Listbox>
            </div>

            {/* Language */}
            <div className="relative mb-4">
              <label className="mb-1 block text-sm font-medium">
                Language:
              </label>
              <div className="relative">
                <select
                  value={languageCode}
                  onChange={(e) => setLanguageCode(e.target.value)}
                  className={`${baseSelectClasses} pr-10`}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="it">Italian</option>
                </select>

                {/* Flecha dentro del campo */}
                <Image
                  src="/icons/flecha.png"
                  alt="Dropdown arrow"
                  width={10}
                  height={10}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* Currency */}
            <div className="relative mb-4">
              <label className="mb-1 block text-sm font-medium">
                Currency:
              </label>
              <div className="relative">
                <select
                  value={currencyCode}
                  onChange={(e) => setCurrencyCode(e.target.value)}
                  className={`${baseSelectClasses} pr-10`}
                >
                  <option value="USD">USD (Dollar)</option>
                  <option value="EUR">EUR (Euro)</option>
                  <option value="PEN">PEN (Sol)</option>
                </select>

                {/* Flecha dentro del campo */}
                <Image
                  src="/icons/flecha.png"
                  alt="Dropdown arrow"
                  width={10}
                  height={10}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* Footer */}
            <p className="mb-3 text-center">
              Choose your country and we will show items that will ship to you
            </p>

            {/* Buttons */}
            <div className="mt-9 flex items-center justify-center gap-12">
              <button
                type="button"
                className="
    rounded-[10px] border-2
    border-tinkuySecondary
    bg-white
    px-9 py-0
    font-medium
    text-tinkuySecondary
    transition
    hover:bg-gray-100
  
  "
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                type="button"
                className="
    rounded-[10px] border-2
    border-tinkuySecondary
    bg-tinkuyPrimary
    px-10 py-0
    font-medium
    text-tinkuySecondary
    transition
    hover:bg-[#94b418]
    
  "
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
