"use client";

import { useState } from "react";
import { submitQuotation } from "@/lib/api";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";  

export default function PartyBookingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    event_type: "birthday_party",
    guest_count: 20,
    event_date: "",
    event_time: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await submitQuotation({
        ...form,
        event_type: form.event_type as
          | "office_party"
          | "birthday_party"
          | "other",
        guest_count: Number(form.guest_count),
      });

      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Quotation request failed");
    }
  }
const [cart, setCart] = useState([])
     const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <main className="bg-[#FAF6EE]">

         <Header onOpenCart={() => setIsCartOpen(true)}  cart={cart} />
              
                      {/* Cart Drawer component */}
                    <CartDrawer open={isCartOpen} setOpen={setIsCartOpen} />
                       <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-black text-[#E50914]">
          Party Booking
        </h1>

        {success ? (
          <div className="mt-8 rounded-3xl bg-white p-8 shadow">
            <h2 className="text-3xl font-black text-green-600">
              Request Submitted!
            </h2>
            <p className="mt-3">Our team will contact you soon.</p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="mt-8 grid gap-5 rounded-3xl bg-white p-8 shadow"
          >
            <input
              required
              title="Name"
              placeholder="Name"
              className="rounded-xl border p-4"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              required
              placeholder="Phone"
              className="rounded-xl border p-4"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />

            <input
            title="Email"
              placeholder="Email"
              className="rounded-xl border p-4"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <select
              className="rounded-xl border p-4"
              title="Event Type"
              value={form.event_type}
              onChange={(e) =>
                setForm({ ...form, event_type: e.target.value })
              }
            >
              <option value="birthday_party">Birthday Party</option>
              <option value="office_party">Office Party</option>
              <option value="other">Other</option>
            </select>

            <input
            title="Guest Count"
              type="number"
              required
              placeholder="Guest Count"
              className="rounded-xl border p-4"
              value={form.guest_count}
              onChange={(e) =>
                setForm({
                  ...form,
                  guest_count: Number(e.target.value),
                })
              }
            />

            <input
            title="Event Date"
              type="date"
              required
              className="rounded-xl border p-4"
              value={form.event_date}
              onChange={(e) =>
                setForm({ ...form, event_date: e.target.value })
              }
            />

            <input
              title="Event Time"
              type="time"
              className="rounded-xl border p-4"
              value={form.event_time}
              onChange={(e) =>
                setForm({ ...form, event_time: e.target.value })
              }
            />

            <textarea
              placeholder="Message"
              className="rounded-xl border p-4"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />

            <button className="rounded-2xl bg-[#E50914] py-4 font-black text-white">
              Submit Request
            </button>
          </form>
        )}
      </div>
</section>
          <Footer />
    </main>
  );
}