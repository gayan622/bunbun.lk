"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import CartDrawer from "@/components/CartDrawer";

export default function TrackOrderPage() {
  const [cart, setCart] = useState([]);
  const [orderNo, setOrderNo] = useState("");
  const [searched, setSearched] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
   <main className="bg-[#FAF6EE]">
        <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />
        
                  {/* Cart Drawer component */}
                      <CartDrawer open={isCartOpen} setOpen={setIsCartOpen}    />
  
        <section className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-5xl font-black text-[#E50914]">
          Track Order
        </h1>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow">
          <input
            value={orderNo}
            onChange={(e) => setOrderNo(e.target.value)}
            placeholder="Enter Order Number"
            className="w-full rounded-xl border p-4"
          />

          <button
            onClick={() => setSearched(true)}
            className="mt-5 w-full rounded-2xl bg-[#E50914] py-4 font-black text-white"
          >
            Track
          </button>

          {searched && (
            <div className="mt-8 rounded-2xl bg-[#FAF6EE] p-5">
              <p className="font-black">Order: {orderNo}</p>
              <p className="mt-2 text-[#E50914] font-bold">
                Status: Preparing
              </p>
            </div>
          )}
        </div>
      </div>
          </section>
      
            <Footer />
    </main>
  );
}