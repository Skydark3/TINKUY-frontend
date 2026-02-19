import Image from 'next/image';

export const Newsletter = () => {
  return (
    <div className="bg-tinkuySecondary py-8 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          {/* Imagen de correo */}
          <div className="flex justify-center sm:ml-3 sm:w-2/4">
            <Image
              src="/email.png"
              width={1920}
              height={1080}
              alt="email-Icon"
              className="w-40 sm:size-80"
            />
          </div>

          {/* Texto y formulario */}
          <div className="w-full sm:w-3/4">
            <div className="mx-auto max-w-xl text-center sm:max-w-2xl sm:text-left">
              {/* Título */}
              <h2 className="mb-4 font-inter text-2xl sm:mb-6 sm:text-4xl">
                <span className="text-white">SUBSCRIBE TO</span>{' '}
                <span className="text-tinkuyPrimary">OUR NEWSLETTERS</span>
              </h2>

              {/* Descripción */}
              <p className="mb-6 text-center font-inter text-white sm:mb-8 sm:text-2xl">
                Be the first to know about new arrivals, buzzy
                <br className="hidden sm:block" />
                sales, & other very nice things.
              </p>

              {/* Campo de Email */}
              <div className="mx-auto mb-6 w-full sm:mb-8 sm:w-4/5">
                <input
                  type="email"
                  placeholder="Email*"
                  className="w-full rounded-full border-2 border-white bg-white p-2 text-sm text-tinkuySecondary placeholder:text-gray-500 focus:outline-none sm:p-3 sm:text-base"
                />
              </div>

              <div className="mx-auto mb-6 flex w-full flex-col items-start text-sm sm:mb-8 sm:w-5/6 sm:flex-row sm:justify-end sm:text-base">
                <span
                  id="terms"
                  className="ml-2 mt-2 text-left font-inter text-white sm:mt-0"
                >
                  * By entering your email you agree to receive the Hostinger
                  <br className="hidden sm:block" />
                  newsletters. You can unsubscribe at any time. See our{' '}
                  <a
                    href="/privacy"
                    className="text-white hover:text-tinkuyPrimary"
                  >
                    privacy policy.
                  </a>
                </span>
              </div>

              {/* Botón */}
              <div className="flex w-full justify-center sm:w-5/6 sm:justify-end">
                <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#60605F] transition-colors hover:bg-tinkuyPrimary hover:text-white sm:px-6 sm:text-base">
                  Sign me up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

<div className="bg-tinkuySecondary py-8 sm:py-12">
  <div className="container mx-auto px-4">
    <div className="flex flex-col items-center sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      {/* Imagen */}
      <div className="flex justify-center sm:w-1/3">
        <Image
          src="/email.png"
          width={1920}
          height={1080}
          alt="email-Icon"
          className="w-32 sm:w-48"
        />
      </div>

      {/* Contenido */}
      <div className="w-full sm:w-2/3">
        <div className="mx-auto max-w-xl text-center sm:max-w-full sm:text-left">
          {/* Título */}
          <h2 className="mb-3 font-inter text-2xl sm:mb-4 sm:text-4xl">
            <span className="text-white">SUBSCRIBE TO</span>{' '}
            <span className="text-tinkuyPrimary">OUR NEWSLETTERS</span>
          </h2>

          {/* Descripción */}
          <p className="mb-4 font-inter text-base text-white sm:mb-6 sm:text-lg">
            Be the first to know about new arrivals, buzzy sales, & other very
            nice things.
          </p>

          {/* Email */}
          <div className="mb-2 sm:mb-4">
            <input
              type="email"
              placeholder="Email*"
              className="w-full rounded-full border-2 border-white bg-white p-2 text-sm text-tinkuySecondary placeholder:text-gray-500 focus:outline-none sm:p-3 sm:text-base"
            />
          </div>

          {/* Aviso legal */}
          <p className="mb-4 text-xs text-white sm:mb-6 sm:text-sm">
            * By entering your email you agree to receive the Hostinger
            newsletters. You can unsubscribe at any time. See our{' '}
            <a
              href="/privacy"
              className="text-white underline hover:text-tinkuyPrimary"
            >
              privacy policy
            </a>
            .
          </p>

          {/* Botón */}
          <div className="flex justify-center sm:justify-start">
            <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#60605F] transition-colors hover:bg-tinkuyPrimary hover:text-white sm:px-6 sm:text-base">
              Sign me up
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>;
