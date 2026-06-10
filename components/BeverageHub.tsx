"use client";

import { useEffect, useState } from "react";
import { getMenu } from "@/lib/api"; // Ensure this fetches your menu items

export default function BeverageHub() {
  const [hotDrinks, setHotDrinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMenu()
      .then((data) => {
        // Filter items that belong to the "Hot Drinks" category
        const filtered = data.filter(
          (item: any) => item.category?.name?.toLowerCase() === "hot drinks"
        );
        setHotDrinks(filtered);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null; // Or a loading spinner

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-4xl font-black text-[#1C1A17]">Hot Drinks</h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          {hotDrinks.map((item) => (
            <div 
              key={item.id} 
              className={`rounded-[30px] p-8 text-white ${
                item.name.toLowerCase().includes("nescafe") ? "bg-[#4B5D2A]" : "bg-[#7B4A20]"
              }`}
            >
              <h3 className="text-4xl font-black">{item.name}</h3>
              <p className="mt-3">{item.description}</p>
              <p className="mt-5 text-3xl font-black text-yellow-400">
                Rs. {Number(item.price).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}