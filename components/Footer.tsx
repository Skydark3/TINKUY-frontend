import Link from 'next/link';
import Image from 'next/image';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaPinterest,
} from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white px-4 pb-8 pt-12 text-tinkuySecondary md:px-8 md:pb-0">
      {/* Mobile */}
      <div className="flex flex-col items-center space-y-6 md:hidden">
        {/* About Tinkuy */}
        <div className="space-y-2 text-center">
          <h3 className="text-lg font-bold text-[#60605F]">About Tinkuy</h3>
          <Link href="/about-us" className="block text-sm">
            Company Info
          </Link>
          <Link href="/blog" className="block text-sm">
            Blog
          </Link>
          <Link href="/contact" className="block text-sm">
            Contact
          </Link>
        </div>

        {/* Stay Connected */}
        <div className="space-y-2 text-center">
          <h3 className="text-lg font-bold text-[#60605F]">Stay Connected</h3>
          <div className="flex justify-center space-x-4">
            <Link href="https://facebook.com" className="text-gray-600">
              <FaFacebook size={20} />
            </Link>
            <Link href="https://twitter.com" className="text-gray-600">
              <FaTwitter size={20} />
            </Link>
            <Link href="https://instagram.com" className="text-gray-600">
              <FaInstagram size={20} />
            </Link>
            <Link href="https://pinterest.com" className="text-gray-600">
              <FaPinterest size={20} />
            </Link>
          </div>
        </div>

        {/* Buy */}
        <div className="space-y-2 text-center">
          <h3 className="text-lg font-bold text-[#60605F]">Buy</h3>
          <Link href="/registration" className="block text-sm">
            Registration
          </Link>
          <Link href="/buyer-protection" className="block text-sm">
            Buyer Protection
          </Link>
          <Link href="/payment-options" className="block text-sm">
            Payment Options
          </Link>
          <Link href="/delivery-options" className="block text-sm">
            Delivery Options
          </Link>
          <Link href="/faq" className="block text-sm">
            Frequently Asked Questions
          </Link>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 gap-y-6 px-6">
          {[
            {
              src: '/images/greatValue.png',
              alt: 'Great Value',
              title: 'Great Value',
              desc: 'We offer unique products of South America on our rich range of products.',
            },
            {
              src: '/images/worldDelivery.png',
              alt: 'Worldwide Delivery',
              title: 'Worldwide Delivery',
              desc: 'We ship to over 100 countries and regions.',
            },
            {
              src: '/images/Payment.png',
              alt: 'Safe Payment',
              title: 'Safe Payment',
              desc: "Pay with the world's most popular and secure payments methods.",
            },
            {
              src: '/images/Confidence.png',
              alt: 'Shop Confidence',
              title: 'Shop with Confidence',
              desc: 'Our buyer protection covers your purchase from click to delivery.',
            },
          ].map(({ src, alt, title, desc }) => (
            <div
              key={title}
              className="mx-auto flex max-w-xs flex-col items-center px-2 text-center"
            >
              <div className="mb-2 size-12">
                <Image
                  src={src}
                  alt={alt}
                  width={48}
                  height={48}
                  className="size-full object-contain"
                />
              </div>
              <h4 className="mb-1 text-sm font-bold text-[#60605F]">{title}</h4>
              <p className="text-xs leading-tight text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop */}
      <div className="container mx-auto hidden grid-cols-2 gap-4 pb-8 md:grid md:grid-cols-4 lg:grid-cols-5">
        {/* About Tinkuy */}
        <div className="col-span-2 space-y-3 md:col-span-1">
          <h3 className="mb-2 text-lg font-bold text-[#60605F]">
            About Tinkuy
          </h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/about-us" className="hover:text-tinkuyPrimary">
                Company Info
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-tinkuyPrimary">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-tinkuyPrimary">
                Contact
              </Link>
            </li>
          </ul>

          <div className="mt-6">
            <h3 className="mb-2 text-lg font-bold text-[#60605F]">
              Stay Connected
            </h3>
            <div className="flex space-x-3">
              <Link
                href="https://facebook.com"
                className="text-gray-600 hover:text-tinkuyPrimary"
              >
                <FaFacebook className="size-5" />
              </Link>
              <Link
                href="https://twitter.com"
                className="text-gray-600 hover:text-tinkuyPrimary"
              >
                <FaTwitter className="size-5" />
              </Link>
              <Link
                href="https://instagram.com"
                className="text-gray-600 hover:text-tinkuyPrimary"
              >
                <FaInstagram className="size-5" />
              </Link>
              <Link
                href="https://pinterest.com"
                className="text-gray-600 hover:text-tinkuyPrimary"
              >
                <FaPinterest className="size-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Buy */}
        <div className="space-y-3">
          <h3 className="mb-2 text-lg font-bold text-[#60605F]">Buy</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/registration" className="hover:text-tinkuyPrimary">
                Registration
              </Link>
            </li>
            <li>
              <Link
                href="/buyer-protection"
                className="hover:text-tinkuyPrimary"
              >
                Buyer Protection
              </Link>
            </li>
            <li>
              <Link
                href="/payment-options"
                className="hover:text-tinkuyPrimary"
              >
                Payment Options
              </Link>
            </li>
            <li>
              <Link
                href="/delivery-options"
                className="hover:text-tinkuyPrimary"
              >
                Delivery Options
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-tinkuyPrimary">
                Frequently Asked Questions
              </Link>
            </li>
          </ul>
        </div>

        {/* Highlights */}
        <div className="col-span-2 grid grid-cols-2 gap-2 md:col-span-2 md:grid-cols-4 lg:col-span-3">
          {[
            {
              src: '/images/greatValue.png',
              alt: 'Great Value',
              title: 'Great Value',
              desc: 'We offer unique products of South America on our rich range of products.',
            },
            {
              src: '/images/worldDelivery.png',
              alt: 'Worldwide Delivery',
              title: 'Worldwide Delivery',
              desc: 'We ship to over 100 countries and regions.',
            },
            {
              src: '/images/Payment.png',
              alt: 'Safe Payment',
              title: 'Safe Payment',
              desc: "Pay with the world's most popular and secure payment methods.",
            },
            {
              src: '/images/Confidence.png',
              alt: 'Shop Confidence',
              title: 'Shop Confidence',
              desc: 'Our buyer protection covers your purchase from click to delivery.',
            },
          ].map(({ src, alt, title, desc }) => (
            <div key={title} className="p-2 text-center">
              <div className="mx-auto mb-2 size-8">
                <Image
                  src={src}
                  alt={alt}
                  width={50}
                  height={50}
                  className="size-full object-contain"
                />
              </div>
              <h4 className="mb-1 text-sm font-bold text-[#60605F]">{title}</h4>
              <p className="px-2 text-xs leading-tight text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
