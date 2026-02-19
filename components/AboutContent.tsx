'use client';

import { RowComponent } from '@/components/RowComponent';
import Image from 'next/image';
import VideoPlayer from './VideoPlayer';
export const AboutContent = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <section className="w-full bg-white">
      {/* Sección 1: About Tinkuy, Contact Us, Quality */}
      <RowComponent
        title="Tinkuy"
        icon="/icons/llama.png"
        isVisible={isVisible}
        showSeparator
        iconSizes={{
          mobile: { width: 70, height: 80 },
          desktop: { width: 192, height: 175 },
        }}
        extraIconClass="md:mb-4"
      >
        <div className="flex flex-col gap-y-12 sm:px-12 md:flex-row md:gap-x-4 md:px-2 lg:px-56">
          {/* Bloque 1: About Tinkuy */}
          <div className="flex flex-1 flex-col items-center gap-4 text-center md:px-2 md:text-left lg:px-10">
            <div className="flex items-center gap-3">
              <Image
                src="/icons/about-tinkuy.png"
                alt="About Tinkuy"
                width={63}
                height={53}
              />
              <h3 className="text-2xl font-normal text-gray-700">
                About Tinkuy
              </h3>
            </div>
            <p className="text-center text-sm leading-relaxed text-gray-700">
              Many artisans don’t have access to the internet or don’t know how
              to sell their products in a website. Knowing this situation Tinkuy
              offer them the chance to show their products in our...
            </p>
          </div>

          {/* Bloque 2: Contact Us */}
          <div className="flex flex-1 flex-col items-center gap-4 text-center md:px-2">
            <div className="flex items-center gap-3">
              <Image
                src="/icons/contact.png"
                alt="Contact Us"
                width={63}
                height={49}
              />
              <div className="mt-2 flex flex-col">
                <h3 className="text-2xl font-normal leading-tight text-gray-700">
                  Contact Us
                </h3>
                <p className="pl-2 text-xs text-gray-600">+1 (347) 701-2738</p>
              </div>
            </div>
            <div className="text-sm leading-relaxed text-gray-700">
              <p>10885-B Hazelhurst Dr. #21085</p>
              <p>Houston, TX 77043 USA</p>
              <p>Restauración 1403, Breña, Lima Perú</p>
            </div>
            <div className="mt-2 flex w-full justify-center">
              <a
                href="https://wa.me/13477012738"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-tinkuyPrimary px-4 py-2 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-80"
              >
                <Image
                  src="/icons/whatsapp.png"
                  alt="WhatsApp Icon"
                  width={24}
                  height={24}
                />
                Whatsapp
              </a>
            </div>
          </div>

          {/* Bloque 3: Quality */}
          <div className="flex flex-1 flex-col items-center gap-4 text-center md:px-2 md:text-left lg:px-10">
            <div className="flex items-center gap-3">
              <Image
                src="/icons/quality.png"
                alt="Quality"
                width={47}
                height={48}
              />
              <h3 className="text-2xl font-normal text-gray-700">Quality</h3>
            </div>
            <p className="text-center text-sm leading-relaxed text-gray-700">
              Tinkuy is a textile company specializing in high-quality alpaca
              clothing. Their garments are soft, warm, and durable, crafted with
              attention to detail using traditional techniques...
            </p>
          </div>
        </div>
      </RowComponent>
      {/* Sección 2: About Us */}
      <RowComponent
        title="About Us"
        icon="/icons/about-us.png"
        isVisible={isVisible}
        showSeparator
        iconSizes={{
          mobile: { width: 90, height: 90 },
          desktop: { width: 180, height: 180 },
        }}
        extraIconClass="md:mb-4 sm:justify-center md:justify-center lg:justify-center"
      >
        <div className="mx-auto mb-8 flex max-w-4xl flex-col gap-16 text-center text-[14px] leading-loose text-gray-700 sm:text-xl sm:leading-[48px] md:text-[22px] md:leading-[56px] lg:text-2xl lg:leading-[64px]">
          {' '}
          <p>
            {' '}
            Many artisans don’t have access to the internet or don’t know how to
            sell their products in a website. Knowing this situation{' '}
            <span className="font-semibold text-tinkuyPrimary">
              Tinkuy
            </span>{' '}
            offers them the chance to show their products in our website and
            have the opportunity to sell their precious pieces.{' '}
          </p>{' '}
          <p>
            {' '}
            We give them the chance to expand their vision, arrive to other
            countries.{' '}
            <span className="font-semibold text-tinkuyPrimary">Tinkuy</span> is
            a word in Quechua (the Andes language), this word means{' '}
            <span className="font-bold">“Meeting Point”</span> and it is exactly
            what we are for all our customers and producers, because in Tinkuy
            they can have an interaction and get a handmade world in{' '}
            <span className="font-semibold text-tinkuyPrimary">
              our platform
            </span>
            .{' '}
          </p>{' '}
          <p>
            {' '}
            We are the bridge between the producers, sellers and customers
            around the world. We are the marketplace in which they can show
            their work and make sales because this is the way that thanks to
            your purchase done, so they can support their families.{' '}
          </p>{' '}
        </div>
      </RowComponent>
      {/* Sección 3: Why Choose Us */}
      <RowComponent
        title="Why Choose Us"
        icon="/icons/question.png"
        isVisible={isVisible}
        showSeparator
        iconSizes={{
          mobile: { width: 108, height: 168 },
          desktop: { width: 216, height: 336 },
        }}
        extraIconClass="md:mb-4"
      >
        <div className="mx-auto mb-8 flex max-w-4xl flex-col gap-16 text-center text-[14px] leading-loose text-gray-700 sm:text-xl sm:leading-[48px] md:text-[22px] md:leading-[56px] lg:text-2xl lg:leading-[64px]">
          <p>
            <span className="font-bold text-tinkuyPrimary">* Quality</span>: We
            only offer fabrics of the highest quality so you can enjoy durable
            and comfortable garments.
          </p>
          <p>
            <span className="font-bold text-tinkuyPrimary">* Variety</span>: Our
            online store offers an extensive collection, from casual wear to
            garments for special occasions.
          </p>
          <p>
            <span className="font-bold text-tinkuyPrimary">
              * Customer Service
            </span>
            : We believe in personalized attention and fast, efficient service
            to ensure your shopping experience is always positive.
          </p>
          <p>
            <span className="font-bold text-tinkuyPrimary">
              * Commitment to the Environment
            </span>
            : We work with brands that promote sustainable production practices,
            aiming to reduce our impact on the planet.
          </p>
        </div>
      </RowComponent>
      {/* Sección 4: Eco Friendly */}
      <RowComponent
        title="Eco Friendly"
        icon="/icons/eco-friendly.png"
        isVisible={isVisible}
        showSeparator
        iconSizes={{
          mobile: { width: 117, height: 100 },
          desktop: { width: 288, height: 264 },
        }}
        extraIconClass="md:mb-4"
      >
        <div className="mx-auto mb-8 flex max-w-4xl flex-col gap-16 text-center text-[14px] leading-loose text-gray-700 sm:text-xl sm:leading-[48px] md:text-[22px] md:leading-[56px] lg:text-2xl lg:leading-[64px]">
          <p>
            <span className="font-semibold text-tinkuyPrimary">Tinkuy</span> is
            an eco-friendly enterprise, which means that we are committed to
            care for the environment. We want to help our planet by reducing the
            pollution. The handmade production is less aggressive with the
            environment than the massive production. Tinkuy believes that is
            possible for a company to be sustainable, which is why day by day we
            strive to be sustainable.
          </p>
          <p>
            Likewise we have a commitment with all our sellers because their
            well-being is our greatest concern that is why we provide them with
            all the tools that are at our disposal so that they can grow as
            artisans and entrepreneurs, achieve to export of their products, and
            that more countries get their{' '}
            <span className="font-semibold text-tinkuyPrimary">
              manufactured products
            </span>
          </p>
          <p>
            At <span className="font-semibold text-tinkuyPrimary">Tinkuy</span>
            you will find manufactures as clothes, fabrics, shoes, decoration,
            crafts and more pieces made by Peruvian producers. There is a huge
            variety of products, if you want to get something nice, high quality
            and handmade, Tinkuy is the best choice for you.
          </p>
        </div>
      </RowComponent>
      {/* Sección 5: Watch Our Videos */}
      <RowComponent
        title="Watch Our Videos"
        icon="/icons/watch-video.png"
        isVisible={isVisible}
        iconSizes={{
          mobile: { width: 106, height: 71 },
          desktop: { width: 330, height: 249 },
        }}
        extraIconClass="md:mb-4"
      >
        <div className="mx-auto mb-8 flex max-w-4xl flex-col gap-6">
          <VideoPlayer />
        </div>
      </RowComponent>
    </section>
  );
};
