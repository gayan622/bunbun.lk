"use client";

import { X } from "lucide-react";

export default function MobileDrawer({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60">
      <div className="ml-auto h-full w-[80%] bg-[#E50914] p-6 text-white">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-black italic">
            bunbun.lk
          </h2>

          <button title="Close" onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>

        <div className="grid gap-4">          
          <a href="/" className="hover:text-yellow-400 transition-colors">Home</a>
            <a href="/about" className="hover:text-yellow-400 transition-colors">AboutUs</a>
            <a href="/menu" className="hover:text-yellow-400 transition-colors">Menu</a>
            <a href="/gallery" className="hover:text-yellow-400 transition-colors">Our Gallery</a>
            <a href="/booking" className="hover:text-yellow-400 transition-colors">Booking</a>
            <a href="/contact" className="hover:text-yellow-400 transition-colors">Contact</a>
        </div>
      </div>
    </div>
  );
}