"use client";

import { useEffect, useState, useMemo } from "react";
import { getMenu } from "@/lib/api";
import MenuCard from "@/components/menu/MenuCard";
import type { MenuItem } from "@/types/index";

export default function MenuGrid({ activeCategory }: { activeCategory: string }) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMenu()
      .then((data) => {
        // Standardized mapping: Ensure every field is explicitly defined
        const formatted = data.map((item: any) => ({
          id: item.id,
          category_id: item.category_id,
          name: item.name || item.title, // Fallback to handle both API responses
          slug: item.slug,
          description: item.description,
          price: parseFloat(item.price),
          selling_price: item.selling_price ? parseFloat(item.selling_price) : undefined,
          image: item.image,
          badge: item.badge,
          is_available: !!item.is_available,
          is_featured: !!item.is_featured,
          category: item.category
        }));
        setItems(formatted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter(
      (item) => item.category?.name?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [items, activeCategory]);

  if (loading) return <div className="text-center py-20">Loading menu...</div>;

  return (
    <section id="menu" className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-4xl font-black text-[#E50914]">
          {activeCategory === "All" ? "Popular Picks" : activeCategory}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => <MenuCard key={item.id} item={item} />)
          ) : (
            <p className="col-span-full text-center text-gray-500">No items found.</p>
          )}
        </div>
      </div>
    </section>
  );
}