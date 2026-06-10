"use client";

import { useEffect, useState } from "react";
import { getTodayOffer } from "@/lib/api";

export default function TodayOffer() {
  const [offer, setOffer] = useState<any>(null);

  useEffect(() => {
    getTodayOffer().then(setOffer);
  }, []);

  if (!offer) return null;

  return (
    <section className="px-4 py-8 bg-[#FAF6EE]">
      <div className="mx-auto max-w-7xl rounded-[30px] bg-[#E50914] p-6 text-white md:flex md:items-center md:justify-between">
        <div>
          <p className="text-yellow-400 font-black uppercase">
            Today Offer
          </p>

          <h2 className="text-4xl font-black">
            {offer.title}
          </h2>

          <p className="mt-2">
            Special price for today only.
          </p>
        </div>

        <div className="mt-5 md:mt-0">
          <p className="text-4xl font-black text-yellow-400">
            Rs. {offer.offer_price}
          </p>

          <button className="mt-3 rounded-full bg-yellow-400 px-6 py-3 font-black text-black">
            Buy Offer
          </button>
        </div>
      </div>
    </section>
  );
}