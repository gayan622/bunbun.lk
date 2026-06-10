"use client";

import { useEffect, useState } from "react";
import { getCategories } from "@/lib/api";
import type { Category } from "@/types/index";

export default function Categories({ 
  onSelect, 
  activeCategory 
}: { 
  onSelect: (category: string) => void, 
  activeCategory: string 
}) {
  // Store objects instead of just strings
  const [categories, setCategories] = useState<Category[]>([{ id: 0, name: "All" }]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then((data: Category[]) => {
        setCategories([{ id: 0, name: "All" }, ...data]);
      })
      .catch((err) => console.error("Failed to fetch categories:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="sticky top-[64px] z-40 bg-[#FAF6EE] px-4 py-4 shadow-md">
      <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto no-scrollbar">
        {loading ? (
          <div className="text-sm font-bold text-gray-400">Loading...</div>
        ) : (
          categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.name)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 font-bold shadow transition-all ${
                activeCategory === cat.name 
                  ? "bg-[#E50914] text-white" 
                  : "bg-white text-gray-800 hover:bg-gray-50"
              }`}
            >
              {/* Render icon if it exists */}
              {cat.icon && <span>{cat.icon}</span>}
              {cat.name}
            </button>
          ))
        )}
      </div>
    </section>
  );
}