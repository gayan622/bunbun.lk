"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  

  // Calculate total from cart items
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // API logic to send order to backend would go here
    console.log("Submitting order:", { cart, subtotal });
    
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API call
    setLoading(false);
    clearCart();
    alert("Order placed successfully!");
  };

  return (
    <main className="bg-[#FAF6EE] min-h-screen">
      <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />
      <CartDrawer open={isCartOpen} setOpen={setIsCartOpen} />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-black italic mb-8">Checkout</h1>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <input required placeholder="Full Name" className="p-4 rounded-xl border bg-gray-50" />
              <input required placeholder="Phone Number" className="p-4 rounded-xl border bg-gray-50" />
            </div>
            
            <textarea required placeholder="Delivery Address" className="w-full p-4 rounded-xl border bg-gray-50" rows={3} />

            <div className="border-t pt-6">
              <div className="flex justify-between items-center text-xl font-bold">
                <span>Total Amount:</span>
                <span className="text-[#E50914]">Rs. {subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              disabled={loading || cart.length === 0}
              className="w-full bg-[#E50914] text-white py-4 rounded-xl font-black hover:bg-red-700 transition disabled:opacity-50"
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}