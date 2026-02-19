import { Aside } from '@/components/Aside';
import { Banner } from '@/components/Banner';
import { Item } from '../components/Item';
import itemsData from '../data/dataItems.json';
import { SubNav } from '@/components/SubNav';
import { Newsletter } from '@/components/Newsletter';
import { CustomerReview } from '../components/CustomerReview';
import customerReviews from '../data/dataCustomerReviews.json';

export default function Home() {
  return (
    <div className="relative  ">
      <SubNav />

      {/* Aside, Daily Deals */}
      <div className="flex flex-col bg-[#F3F3F3] md:flex-row ">
        {/* Aside Categories */}
        <div className="hidden w-52  shrink-0 bg-[#F3F3F3] md:block">
          <Aside />
        </div>

        {/* contenido principal */}
        <div className="w-full grow bg-[#F3F3F3] md:flex-1">
          <Banner />

          <div className="relative bg-[#F3F3F3]">
            <h2 className="my-12 text-center text-5xl font-semibold">
              Daily Deals
            </h2>
            {/*Items*/}

            <div className="flex flex-wrap justify-center pb-12">
              {itemsData.map((item, index) => (
                <Item {...item} key={index} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* W-full newsletter */}
      <Newsletter />
      <div className="w-full bg-[#F3F3F3] py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-2xl text-tinkuySecondary sm:text-3xl md:text-4xl">
            WHAT OUR CUSTOMERS SAY
          </h2>

          <CustomerReview reviews={customerReviews} />
        </div>
      </div>
    </div>
  );
}
