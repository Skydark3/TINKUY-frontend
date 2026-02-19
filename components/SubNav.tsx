import Link from 'next/link';
import subcategories from '../data/subcategories.json';

interface SubNavProps {
  className?: string;
}

const subNav = ['Women', 'Men', 'Peruvian Decor', 'Offers', 'Contact', 'Sell'];

export const SubNav = ({ className = '' }: SubNavProps) => {
  return (
    <div
      className={`sticky top-0 z-30 mt-20 hidden justify-center py-3 md:flex ${className}`}
    >
      {subNav.map((item, index) => (
        <div key={index} className="group relative mx-12 md:mx-7 lg:mx-12">
          <Link
            href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
            className="font-inter text-xl transition-colors hover:text-tinkuyPrimary"
          >
            {item}
          </Link>

          {subcategories[item as keyof typeof subcategories] && (
            <div className="absolute left-0 top-full z-40 hidden w-48 rounded bg-white shadow-md group-hover:block">
              <ul className="py-2 text-sm text-gray-800">
                {subcategories[item as keyof typeof subcategories].map(
                  (subItem: string) => (
                    <li key={subItem}>
                      <Link
                        href={`/category/${subItem.toLowerCase()}`}
                        className="block px-4 py-2 hover:bg-[#D9D9D9]"
                      >
                        {subItem}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
