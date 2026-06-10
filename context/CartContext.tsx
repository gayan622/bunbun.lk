"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";
import { MenuItem, CartItem, OrderPayload } from "@/types/index";
import { submitOrder } from "@/lib/api";

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  checkout: (orderData: OrderPayload) => Promise<void>;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("bunbun-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  const cartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("bunbun-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menu_item_id === item.id);
      if (existing) {
        return prev.map((i) => 
          i.menu_item_id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { 
        menu_item_id: item.id, 
        name: item.name, 
        price: item.price, 
        image: item.image,
        quantity: 1 
      }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.menu_item_id !== id));
  };

  const clearCart = () => setCart([]);

  const checkout = async (orderData: OrderPayload) => {
    await submitOrder(orderData);
    clearCart();
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, checkout, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}