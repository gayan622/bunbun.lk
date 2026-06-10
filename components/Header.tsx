"use client";

import { Menu, Phone, ShoppingCart } from "lucide-react";
import { useState  } from "react";
import MobileDrawer from "./MobileDrawer"; 
import { useCart } from "@/context/CartContext";
import { useMounted } from "@/hooks/useMounted";

interface HeaderProps {
  onOpenCart: () => void; 
}

export default function Header({ onOpenCart }: HeaderProps) {
 
  const [open, setOpen] = useState(false);  
  const isMounted = useMounted();
 const { cartCount } = useCart(); 

 
const totalItems = isMounted ? cartCount : 0;

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#E50914] text-white shadow-lg">
        {/* Top Bar */}
        <div className="border-b border-white/10 bg-black/5">
          <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4">
            <p className="text-xs font-bold uppercase tracking-wider">
              Select Branch: Nawam Mawatha, Colombo 02
            </p>
            <a href="tel:+94705787878" className="flex items-center gap-2 text-xs font-bold">
              <Phone size={14} />070 5 78 78 78
            </a>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
          <h1 className="text-3xl font-black italic">
            bunbun<span className="text-yellow-400">.lk</span>
          </h1>

          <nav className="hidden gap-8 font-medium md:flex">
            <a href="/" className="hover:text-yellow-400 transition-colors">Home</a>           
            <a href="/about" className="hover:text-yellow-400 transition-colors">About</a>
             <a href="/menu" className="hover:text-yellow-400 transition-colors">Menu</a>
            <a href="/gallery" className="hover:text-yellow-400 transition-colors">Gallery</a>
            
            <a href="/contact" className="hover:text-yellow-400 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Cart Button with Relative positioning */}
            <button 
              title="View Cart"
              onClick={onOpenCart} 
              className="relative flex items-center gap-2 rounded-full p-2 hover:bg-white/10 transition-colors"
            >
              <ShoppingCart size={22} />
              
              {/* Notification Badge */}
              {isMounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-black text-black shadow-sm">
                  {totalItems}  
                </span>
              )}
            </button>

            <button className="hidden rounded-full bg-yellow-400 px-6 py-2.5 font-bold text-black transition-transform hover:scale-105 md:block">
              Order Online
            </button>

            <button
              title="Open Menu"
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 md:hidden hover:bg-white/10"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={open} setOpen={setOpen} />
    </>
  );
}