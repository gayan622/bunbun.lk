"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";  

import Link from "next/link";
import { useCartStore } from "@/store/cart.store";
import { storageUrl } from "@/lib/api";

export default function CartPage() {
 
const [cart, setCart] = useState([])
   const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <main className="bg-[#FAF6EE]">

   
    </main>
  );
}