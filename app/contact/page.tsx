"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import CartDrawer from "@/components/CartDrawer";

export default function ContactPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validation
    if (!formData.name.trim()) return alert("Name is required.");
    if (!validateEmail(formData.email)) return alert("Please enter a valid email.");
    if (formData.message.trim().split(/\s+/).length > 50) {
      return alert("Message must be 50 words or less.");
    }

    setLoading(true);
    try {
     const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send");
      }     
    
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#FAF6EE] min-h-screen">
      <Header onOpenCart={() => setIsCartOpen(true)} />
      <CartDrawer open={isCartOpen} setOpen={setIsCartOpen} />
      
      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-black italic text-[#1C1A17] mb-12">Let&apos;s Connect</h1>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold mb-2">Visit Us</h2>
                <p className="text-gray-600">
                  Head Office<br />
                  Nawam Mawatha, Colombo 02,<br />
                  Sri Lanka
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-2">Call Us</h2>
                <a href="tel:+94705787878" className="text-[#E50914] font-black text-xl hover:underline">
                  070 5 78 78 78
                </a>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-2">Hours</h2>
                <p className="text-gray-600">Daily: 08:00 AM - 08:00 PM</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <input 
                type="text" placeholder="Your Name" required 
                className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="email" placeholder="Your Email" required 
                className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <textarea 
                placeholder="How can we help? (Max 50 words)" rows={4} required
                className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
              
              <button 
                disabled={loading}
                className="w-full bg-[#E50914] text-white py-4 rounded-xl font-black hover:bg-red-700 transition disabled:bg-gray-400"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}