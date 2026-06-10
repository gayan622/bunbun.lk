"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Image from "next/image";

export default function AboutPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([])

  return (
    <main className="bg-[#FAF6EE] min-h-screen text-[#1C1A17]">
      <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />
      <CartDrawer open={isCartOpen} setOpen={setIsCartOpen} />

      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl space-y-16">
          
         {/* Improved Hero Section */}
<div className="relative mx-auto max-w-7xl px-4 py-16">
  <div className="grid lg:grid-cols-2 gap-12 items-center">
    
    {/* Text Content */}
    <div className="space-y-6">
      <p className="inline-block rounded-full bg-[#FFC700] px-4 py-1 font-black uppercase tracking-widest text-[#1C1A17]">
        About BunBun
      </p>
      <h1 className="text-6xl md:text-8xl font-black text-[#1C1A17] leading-[0.9]">
        Fresh Food.<br />
        <span className="text-[#E50914]">Great Moments.</span>
      </h1>
      <p className="text-lg text-black/70 max-w-md leading-relaxed">
        Experience the authentic taste of premium burgers, submarines, and more. 
        Crafted with passion, served with perfection.
      </p>
    </div>

    {/* Team Image Container - Using 88397a42-17d4-4574-8dfa-484f1b72ebab.png */}
    <div className="relative group">
      {/* Decorative background glow */}
      <div className="absolute inset-0 bg-[#E50914] rounded-[40px] rotate-3 opacity-20 blur-2xl"></div>
      
      <div className="relative bg-white p-4 rounded-[40px] shadow-2xl border border-black/5">
        <Image 
          src="/images/about-hero.png" 
          alt="BunBun Team"
          width={1200}
          height={600}
          className="rounded-[32px] w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]"
          priority
        />
      </div>
    </div>
  </div>
</div>

          {/* Our Story Section */}
          <div className="rounded-[40px] bg-white p-12 shadow-sm border border-black/5">
            <h2 className="text-5xl font-black text-[#E50914]">Our Story</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-12 text-lg leading-relaxed text-black/70">
              <p>
                BunBun was created with one simple goal: serving quality food at affordable prices. 
                We focus on fresh ingredients, delicious recipes, and absolute customer satisfaction. 
                From the very first kitchen, we dreamed of a place where people could enjoy comfort food 
                without compromising on quality.
              </p>
              <p>
                Today, BunBun continues to expand with multiple branches, efficient online ordering, 
                reliable delivery services, and vibrant party catering. We have grown from a small 
                idea into a community favorite, one bun at a time.
              </p>
            </div>
          </div>

          {/* Mission, Vision & Group Image */}
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="relative h-[500px] w-full overflow-hidden rounded-[32px] shadow-lg border-4 border-white">
              <Image 
                src="/images/bunbun-team.jpg" 
                alt="BunBun Team"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="space-y-6">
              {[
                { title: "Our Mission", text: "To serve high-quality, fresh, and delicious meals that bring people together, while maintaining excellence in every bite." },
                { title: "Our Vision", text: "To become the leading casual dining brand, recognized for innovation, flavor, and unforgettable customer experiences." }
              ].map((item) => (
                <div key={item.title} className="rounded-[32px] bg-white p-8 shadow-sm border border-black/5">
                  <h2 className="text-2xl font-black text-[#E50914]">{item.title}</h2>
                  <p className="mt-3 text-lg text-black/70 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CEO Message */}
          <div className="relative rounded-[40px] bg-[#1C1A17] p-12 text-white shadow-xl overflow-hidden">
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-4xl font-black text-[#FFC700]">Message from the CEO</h2>
              <p className="mt-8 text-xl italic leading-relaxed text-white/90">
                "At BunBun, we believe that food is more than just sustenance—it's a celebration. Every burger, submarine, and shake we serve is a testament to our commitment to freshness and the joy of sharing a great meal with loved ones."
              </p>
              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-2xl font-black">Nadeeka Perera</p>
                <p className="text-[#FFC700] uppercase tracking-widest text-sm mt-1">Founder & CEO, BunBun.lk</p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Branches", value: "5+" },
              { label: "Customers", value: "10K+" },
              { label: "Orders", value: "50K+" },
              { label: "Events", value: "500+" },
            ].map((item) => (
              <div key={item.label} className="rounded-[32px] bg-white p-8 text-center shadow-sm border border-black/5">
                <h3 className="text-5xl font-black text-[#E50914]">{item.value}</h3>
                <p className="mt-2 font-bold text-black/50 uppercase tracking-wider text-sm">{item.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}