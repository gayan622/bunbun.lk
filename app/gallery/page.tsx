"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const galleryItems = [
  "/images/gallery/1.jpg",
  "/images/gallery/2.jpg",
  "/images/gallery/3.jpg",
  "/images/gallery/4.jpg",
  "/images/gallery/5.jpg",
  "/images/gallery/6.jpg",
  "/images/gallery/7.jpg",
  "/images/gallery/8.jpg",
];

export default function GalleryPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
const [cart, setCart] = useState([])
  return (
    <main className="bg-[#FAF6EE] min-h-screen">
      <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />

      <CartDrawer
        open={isCartOpen}
        setOpen={setIsCartOpen}
      />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-7xl">

          {/* Hero */}
          <div className="rounded-[36px] bg-[#E50914] p-8 text-white shadow-2xl md:p-12">
            <p className="font-black uppercase tracking-[0.25em] text-[#FFC700]">
              BunBun Gallery
            </p>

            <h1 className="mt-3 text-5xl font-black leading-none md:text-7xl">
              Food That
              <br />
              Looks As Good
              <br />
              As It Tastes.
            </h1>

            <p className="mt-5 max-w-2xl text-white/80">
              Explore our burgers, submarines, fries,
              beverages, events, catering and customer
              experiences.
            </p>
          </div>

          {/* Gallery */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((image, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-[30px] bg-white shadow-xl"
              >
                <img
                  src={image}
                  alt={`Gallery ${index}`}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-[36px] bg-[#1C1A17] p-10 text-center text-white">
            <h2 className="text-4xl font-black">
              Ready To Try BunBun?
            </h2>

            <p className="mt-4 text-white/70">
              Browse our menu and place your order today.
            </p>

            <a
              href="/menu"
              className="mt-6 inline-flex rounded-full bg-[#FFC700] px-8 py-4 font-black text-black"
            >
              View Menu
            </a>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}