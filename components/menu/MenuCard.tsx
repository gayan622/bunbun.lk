"use client";

import type { MenuItem } from "@/types/index";
import { storageUrl } from "@/lib/api";
import { useCart } from "@/context/CartContext"; // Import useCart instead of useCartStore
import { motion } from "framer-motion"; // Ensure framer-motion is installed

export default function MenuCard({ item }: { item: MenuItem }) {
  const { addToCart } = useCart(); // Use the context hook
  const price = Number(item.selling_price ?? item.price ?? 0);

  return (
    <article className="overflow-hidden rounded-[30px] border border-red-100 bg-white shadow-xl transition hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden bg-[#fff4df]">
        <img
          src={storageUrl(item.image)}
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
        />

        {item.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-[#FFC700] px-4 py-2 text-xs font-black text-[#1C1A17]">
            {item.badge}
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="text-sm font-bold text-[#E50914]">
          {item.category?.name ?? "BunBun Special"}
        </p>

        <h3 className="mt-1 text-2xl font-black text-[#1C1A17]">
          {item.name}
        </h3>

        <p className="mt-2 min-h-[44px] text-sm leading-6 text-black/60">
          {item.description ?? "Freshly prepared with BunBun flavor."}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-2xl font-black text-[#E50914]">
            Rs. {price.toFixed(2)}
          </p>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(item)}
            className="min-h-[48px] rounded-2xl bg-[#E50914] px-5 font-black text-white shadow-lg shadow-red-200 transition-colors hover:bg-red-700"
          >
            + Add
          </motion.button>
        </div>
      </div>
    </article>
  );
}