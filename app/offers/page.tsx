"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getTodayOffer, storageUrl } from "@/lib/api";
import { useCartStore } from "@/store/cart.store";
import { useEffect, useState } from "react";
import CartDrawer from "@/components/CartDrawer";  

export default function OffersPage() {
  const [offer, setOffer] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    getTodayOffer()
      .then(setOffer)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const item = offer?.menu_item ?? offer?.menuItem;

  return (
    <main className="bg-[#FAF6EE]">
       <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />

          {/* Cart Drawer component */}
              <CartDrawer open={isCartOpen} setOpen={setIsCartOpen}  />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-black text-[#E50914] md:text-7xl">
            Today&apos;s Offer
          </h1>

          {loading ? (
            <div className="mt-8 rounded-[32px] bg-white p-10 text-center font-black text-[#E50914] shadow-xl">
              Loading offer...
            </div>
          ) : !offer ? (
            <div className="mt-8 rounded-[32px] bg-white p-10 text-center shadow-xl">
              <h2 className="text-3xl font-black">No active offer today.</h2>
              <p className="mt-2 text-black/60">
                Please check again later.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid overflow-hidden rounded-[36px] bg-white shadow-2xl md:grid-cols-2">
              <div className="bg-[#fff4df]">
                <img
                  src={storageUrl(item?.image)}
                  alt={offer.title}
                  className="h-full min-h-[320px] w-full object-cover"
                />
              </div>

              <div className="p-8 md:p-10">
                <p className="font-black uppercase tracking-[0.25em] text-[#E50914]">
                  Limited Time
                </p>

                <h2 className="mt-3 text-4xl font-black text-[#1C1A17] md:text-6xl">
                  {offer.title}
                </h2>

                <p className="mt-4 text-xl text-black/70">
                  {item?.name}
                </p>

                <div className="mt-8 rounded-3xl bg-[#FAF6EE] p-6">
                  <p className="text-sm font-bold text-black/50">
                    Offer Price
                  </p>

                  <p className="text-5xl font-black text-[#E50914]">
                    Rs. {Number(offer.offer_price).toFixed(2)}
                  </p>
                </div>

                {item && (
                  <button
                    onClick={() =>
                      addItem({
                        ...item,
                        selling_price: Number(offer.offer_price),
                      })
                    }
                    className="mt-8 min-h-[56px] rounded-2xl bg-[#E50914] px-8 font-black text-white"
                  >
                    Add Offer To Cart
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
