"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import CartDrawer from "@/components/CartDrawer";

export default function ReservationPage() {
  const [success, setSuccess] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  return (
    <main className="bg-[#FAF6EE]">
      <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />
      
                {/* Cart Drawer component */}
                    <CartDrawer open={isCartOpen} setOpen={setIsCartOpen}    />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-5xl font-black text-[#E50914] md:text-7xl">
            Table Reservation
          </h1>

          {success ? (
            <div className="mt-8 rounded-[32px] bg-white p-10 shadow-xl">
              <h2 className="text-3xl font-black text-green-600">
                Reservation request submitted.
              </h2>
              <p className="mt-3 text-black/60">
                Our team will confirm your booking soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSuccess(true);
              }}
              className="mt-8 grid gap-5 rounded-[32px] bg-white p-6 shadow-xl md:p-8"
            >
              <input
                required
                placeholder="Name"
                className="min-h-[52px] rounded-xl border p-4"
              />

              <input
                required
                placeholder="Phone"
                className="min-h-[52px] rounded-xl border p-4"
              />

              <div className="grid gap-5 md:grid-cols-3">
                <input
                  type="date"
                  required
                  className="min-h-[52px] rounded-xl border p-4"
                />

                <input
                  type="time"
                  required
                  className="min-h-[52px] rounded-xl border p-4"
                />

                <input
                  type="number"
                  min="1"
                  required
                  placeholder="Guest Count"
                  className="min-h-[52px] rounded-xl border p-4"
                />
              </div>

              <textarea
                placeholder="Special note"
                className="min-h-[130px] rounded-xl border p-4"
              />

              <button className="min-h-[56px] rounded-2xl bg-[#E50914] font-black text-white">
                Reserve Table
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
