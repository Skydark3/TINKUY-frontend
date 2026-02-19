'use client';

import React from 'react';

export default function ProductOverview() {
  return (
    <div>
      {/* Título Overview */}
      <h2 className="mb-3 font-inter text-[36px] font-semibold leading-[100%] text-[#60605F]">
        Overview :
      </h2>

      {/* Marco que envuelve solo el contenido */}
      <div className="box-border h-[288px] w-[882px] overflow-hidden border border-tinkuySecondary p-[12px_18px]">
        <p className="m-0 h-[276px] w-[864px] overflow-y-auto whitespace-pre-line font-inter text-[16px] font-normal leading-[100%] text-[#60605F]">
          {`The devil is in the details, reads the saying, and this handmade boucle alpaca sweater proves that. If you want to stand out with something unique and different, this boucle is your best option.
            It has 90% alpaca wool and polyamide (only 10%), in order to look so much exclusive. Warm and feminine as well.
            As for the knitting, this product uses classic stitches with slight bas-relief stitches that both provide consistency.
            - Weight: 409 grams / 0.9 lbs
            - 90% alpaca wool & 10% polyamide
            - Hand-knit
            - Made in Peru
            - Soft: Ultra soft to the touch
            - Available in all sizes
            - Colors to choose from
            - If you wish, adapt size to your requirements contacting us
            - Free Shipping`}
        </p>
      </div>
    </div>
  );
}
