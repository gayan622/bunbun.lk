"use client";

import { useState } from "react";

export default function PartyQuotationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    event_type: "office_party",
    guest_count: "",
    event_date: "",
    message: "",
  });

  async function submitForm(e: React.FormEvent) {
    e.preventDefault();

    await fetch("https://cms.bunbun.lk/api/party-quotations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Quotation request sent successfully");
  }

  return (
    <form onSubmit={submitForm} className="rounded-[30px] bg-white p-6 shadow-xl">
      <h2 className="text-3xl font-black text-[#E50914]">
        Party & Office Orders
      </h2>

      <div className="mt-5 grid gap-4">
        <input className="rounded-xl border p-4" placeholder="Name" title="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded-xl border p-4" placeholder="Phone" title="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />

        <select title="Event Type" className="rounded-xl border p-4" onChange={(e) => setForm({ ...form, event_type: e.target.value })}>
          <option value="office_party">Office Party</option>
          <option value="birthday_party">Birthday Party</option>
          <option value="other">Other</option>
        </select>

        <input className="rounded-xl border p-4" placeholder="Guest Count" title="Guest Count" onChange={(e) => setForm({ ...form, guest_count: e.target.value })} />
        <input className="rounded-xl border p-4" type="date" title="Event Date" onChange={(e) => setForm({ ...form, event_date: e.target.value })} />

        <textarea className="rounded-xl border p-4" placeholder="Message" title="Message" onChange={(e) => setForm({ ...form, message: e.target.value })} />

        <button className="rounded-xl bg-[#E50914] p-4 font-black text-white">
          Request Quotation
        </button>
      </div>
    </form>
  );
}