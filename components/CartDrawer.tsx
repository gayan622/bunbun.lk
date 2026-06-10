"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { X, Trash2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ApiError {
  message: string;
}

export default function CartDrawer({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const { cart, removeFromCart, checkout } = useCart();
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ customer_name: "", phone: "", address: "" });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
  // Regex to check if phone is exactly 10 digits and numbers only
  //const phoneRegex = /^[0-9]{10}$/;
  const phoneRegex = /^(\+94|0)[0-9]{9}$/;

  if (!formData.customer_name.trim()) {
    alert("Please enter your name.");
    return;
  }
  if (!formData.address.trim()) {
    alert("Please enter your delivery address.");
    return;
  }
  if (!phoneRegex.test(formData.phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  setLoading(true);
  try {
    await checkout({
      customer_name: formData.customer_name,
      phone: formData.phone,
      address: formData.address,
      payment_method: "cod",
      order_type: "delivery",
      items: cart.map(item => ({
        menu_item_id: item.menu_item_id,
        quantity: item.quantity
      })),
    });

    alert("Order placed successfully!");
    setIsSuccess(true);
    setOpen(false);
  } catch (err) {
    const error = err as ApiError;
    alert(error.message || "Checkout failed.");
  } finally {
     setIsSuccess(false);
    setLoading(false);
  }
};

// Reset success state when closing
  const handleClose = () => {
    setIsSuccess(false);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/50"
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Your Cart</h2>
              <button onClick={handleClose}><X /></button>
            </div>

            <div className="mt-6 flex-1 overflow-y-auto">
              {isSuccess ? (
                // SUCCESS VIEW
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <CheckCircle2 size={64} className="text-green-500" />
                  <p className="text-lg font-bold">Thank you for your order!</p>
                  <p className="text-gray-600">Your delicious food is being prepared.</p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.menu_item_id} className="flex items-center justify-between border-b pb-2 mb-4">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p>LKR {(item.price * item.quantity).toFixed(2)}</p>
                      <button onClick={() => removeFromCart(item.menu_item_id)} className="text-red-500">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-4 flex flex-col gap-3 border-t pt-4">
                <input placeholder="Your Name" className="border p-2 w-full rounded" 
                       value={formData.customer_name} onChange={(e) => setFormData({...formData, customer_name: e.target.value})} />
                <input placeholder="Address" className="border p-2 w-full rounded" 
                       value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
                 <input placeholder="Phone Number" className="border p-2 w-full rounded" 
                       value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                <div className="flex justify-between font-bold text-lg">
                  <p>Total</p>
                  <p>LKR {total.toFixed(2)}</p>
                </div>
                <button onClick={handleCheckout} disabled={loading} className="w-full bg-[#E50914] text-white py-3 rounded font-bold">
                  {loading ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}