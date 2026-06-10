"use client";

import { useEffect, useState } from "react";
import { getHeroes } from "@/lib/api";

type Hero = {
  id: number;
  badge?: string;
  title: string;
  description?: string;
  primary_button_text?: string;
  secondary_button_text?: string;
  image?: string;
};

export default function Hero() {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    getHeroes().then((data) => {
      const heroList = Array.isArray(data) ? data : (data.data || []);
      setHeroes(heroList);
    });
  }, []);

  // Timer logic for auto-rotation
  useEffect(() => {
    if (heroes.length <= 1) return;

    const interval = setInterval(() => {
      setIsFading(true); // Start fade-out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % heroes.length);
        setIsFading(false); // Fade-in new content
      }, 500); // Wait for the transition to complete
    }, 10000); // 10-second delay

    return () => clearInterval(interval);
  }, [heroes.length]);

  const hero = heroes[currentIndex];
  if (!hero) return <div className="min-h-[500px]">Loading banner...</div>;

  return (
    <section className="bg-[#FAF6EE] px-4 py-12">
      {/* Container with Opacity Transition */}
      <div 
        className={`mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 transition-opacity duration-500 ease-in-out ${
          isFading ? "opacity-0" : "opacity-100"
        }`}
      >
        <div>
          <p className="mb-4 text-lg font-bold italic text-[#E50914]">
            {hero.badge}
          </p>
          <h1 className="text-5xl font-black leading-none text-[#E50914] md:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-black/70">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-yellow-400 px-6 py-4 font-bold text-black">
              {hero.primary_button_text}
            </button>
            <button className="rounded-full border-2 border-[#E50914] px-6 py-4 font-bold text-[#E50914]">
              {hero.secondary_button_text}
            </button>
          </div>
        </div>

        <div className="relative mx-auto">
          <div className="overflow-hidden rounded-full border-[12px] border-[#E50914]">
            <img
              alt={hero.title}
              src={`${process.env.NEXT_PUBLIC_API_URL}/storage/${hero.image}`}
              className="h-[500px] w-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}