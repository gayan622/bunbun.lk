"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import MenuGrid from "@/components/MenuGrid";
import BeverageHub from "@/components/BeverageHub";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import TodayOffer from "@/components/TodayOffer";
import CartDrawer from "@/components/CartDrawer";

export default function HomePage() {
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  
  return (
    <div className="bg-[#FAF6EE] min-h-screen">
      {/* Pass cart to Header for the badge */}
      <Header onOpenCart={() => setIsCartOpen(true)}  />

      {/* Pass cart to Drawer to display items */}
      <CartDrawer 
        open={isCartOpen} 
        setOpen={setIsCartOpen} 
        
      />

      <main> 
        <Hero />
        <TodayOffer />
        <div className="checker-divider" />
        
        <Categories 
          activeCategory={activeCategory} 
          onSelect={setActiveCategory} 
        />
        
        {/* Pass addToCart function to MenuGrid */}
        <MenuGrid 
          activeCategory={activeCategory} 
          
        />
        
        <div className="checker-divider" />
        <BeverageHub />
        <div className="checker-divider" />
        <BookingSection />
        <Footer />
      </main>
    </div>
  );
}