"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";  

import Link from "next/link";
import { useCartStore } from "@/store/cart.store";
import { storageUrl } from "@/lib/api";

export default function CartPage() {
 
const [cart, setCart] = useState([])
   const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <main className="bg-[#FAF6EE]">

  <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />

        {/* Cart Drawer component */}
      <CartDrawer open={isCartOpen} setOpen={setIsCartOpen} />
  <section className="px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-5xl font-black text-[#E50914]">
          Your Cart
        </h1>

        <div className="mt-8 space-y-4">
          {items.length === 0 && (
            <div className="rounded-3xl bg-white p-8 text-center shadow">
              Cart is empty.
            </div>
          )}

          {items.map((item) => (
            <div
              key={item.menu_item_id}
              className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow"
            >
              <img
                src={storageUrl(item.image)}
                className="h-24 w-24 rounded-2xl object-cover"
                alt={item.name}
              />

              <div className="flex-1">
                <h3 className="text-xl font-black">{item.name}</h3>
                <p className="text-[#E50914]">
                  Rs. {item.price.toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => decrease(item.menu_item_id)}
                  className="h-10 w-10 rounded-full bg-gray-100 font-black"
                >
                  -
                </button>

                <span className="font-black">{item.quantity}</span>

                <button
                  onClick={() => increase(item.menu_item_id)}
                  className="h-10 w-10 rounded-full bg-gray-100 font-black"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(item.menu_item_id)}
                className="rounded-xl bg-red-100 px-4 py-3 font-bold text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow">
          <div className="flex justify-between text-2xl font-black">
            <span>Total</span>
            <span>Rs. {subtotal().toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block rounded-2xl bg-[#E50914] py-4 text-center font-black text-white"
          >
            Checkout
          </Link>
        </div>
      </div>
</section>
        <Footer />
    </main>
  );
}