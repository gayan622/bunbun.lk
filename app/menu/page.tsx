"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getBranches, getBranchMenu, getMenu } from "@/lib/api"; 
import type { Branch, MenuItem } from "@/types/index";
import { useEffect, useMemo, useState } from "react";
import CartDrawer from "@/components/CartDrawer";  
import MenuCard from "@/components/menu/MenuCard";

const fallbackCategories = [
  "All",
  "Burgers",
  "Submarines",
  "Hotdogs",
  "French Fries",
  "Cheese Foods",
  "Milkshakes",
  "Nescafe",
  "Cardamom Chai",
];


export default function MenuPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [branchId, setBranchId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getBranches(), getMenu()])
      .then(([branchData, menuData]) => {
        setBranches(branchData ?? []);
        setItems(menuData ?? []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const apiCategories = items
      .map((item) => item.category?.name)
      .filter(Boolean) as string[];

    return ["All", ...Array.from(new Set([...apiCategories, ...fallbackCategories.slice(1)]))];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;

    return items.filter(
      (item) =>
        item.category?.name?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [items, activeCategory]);

  async function selectBranch(id: number | null) {
    setBranchId(id);
    setActiveCategory("All");
    setLoading(true);

    try {
      const data = id ? await getBranchMenu(id) : await getMenu();
      setItems(data ?? []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

   const [isCartOpen, setIsCartOpen] = useState(false);
   const [cart, setCart] = useState([]);

  return (
    <main className="bg-[#FAF6EE]">
      <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />

        {/* Cart Drawer component */}
      <CartDrawer open={isCartOpen} setOpen={setIsCartOpen}  cart={cart}  />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[36px] bg-[#E50914] p-8 text-white shadow-2xl md:p-12">
            <p className="font-black uppercase tracking-[0.25em] text-[#FFC700]">
              BunBun Menu
            </p>

            <h1 className="mt-3 text-5xl font-black leading-none md:text-7xl">
              Pick Your Branch & Order Fresh.
            </h1>

            <p className="mt-5 max-w-2xl text-white/80">
              Choose a branch to see only the food items available for that
              outlet.
            </p>
          </div>

          <div className="mt-8 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            <button
              onClick={() => selectBranch(null)}
              className={`min-h-[48px] shrink-0 rounded-full px-6 font-black ${
                branchId === null
                  ? "bg-[#E50914] text-white"
                  : "bg-white text-[#1C1A17]"
              }`}
            >
              All Branches
            </button>

            {branches.map((branch) => (
              <button
                key={branch.id}
                onClick={() => selectBranch(branch.id)}
                className={`min-h-[48px] shrink-0 rounded-full px-6 font-black ${
                  branchId === branch.id
                    ? "bg-[#E50914] text-white"
                    : "bg-white text-[#1C1A17]"
                }`}
              >
                {branch.name}
              </button>
            ))}
          </div>

          <div className="mt-5 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[48px] shrink-0 rounded-full px-5 text-sm font-black ${
                  activeCategory === category
                    ? "bg-[#FFC700] text-[#1C1A17]"
                    : "bg-white text-black/70"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="mt-10 rounded-3xl bg-white p-10 text-center font-black text-[#E50914]">
              Loading menu...
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}

              {filteredItems.length === 0 && (
                <div className="col-span-full rounded-3xl bg-white p-10 text-center text-black/60">
                  No menu items available.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
