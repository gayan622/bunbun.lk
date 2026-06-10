"use client";

import { useEffect, useState } from "react";
import { getBranches, submitQuotation } from "@/lib/api";

interface Branch {
  id: number;
  name: string;
  address: string;
}

export default function BookingSection() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loadingBranches, setLoadingBranches] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    branch_id: "",
    event_type: "birthday_party",
    guest_count: 20,
    event_date: "",
    event_time: "",
    message: "",
  });

  useEffect(() => {
    getBranches()
      .then(setBranches)
      .catch(console.error)
      .finally(() => setLoadingBranches(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitQuotation(form);
      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Failed to submit quotation.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="booking" className="bg-[#FAF6EE] px-4 py-16">
      {/* Container is now a single column */}
      <div className="mx-auto max-w-4xl space-y-12">
        
        {/* Book Your Event Section */}
        <div>
          <h2 className="text-4xl font-black italic text-[#1C1A17]">Book Your Event</h2>
          <p className="mt-2 text-gray-600">Plan your special occasion with bunbun.lk</p>

          {success ? (
            <div className="mt-8 rounded-3xl bg-white p-8 shadow-lg border-2 border-green-500">
              <h2 className="text-3xl font-black text-green-600">Request Submitted!</h2>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl bg-white p-8 shadow-sm">
              <input required placeholder="Full Name" className="w-full rounded-xl border p-4" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required placeholder="Phone Number" className="rounded-xl border p-4" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input type="email" placeholder="Email Address" className="rounded-xl border p-4" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>

              <select required className="w-full rounded-xl border p-4 bg-white" value={form.branch_id} onChange={(e) => setForm({ ...form, branch_id: e.target.value })}>
                <option value="">Select a Branch</option>
                {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select className="rounded-xl border p-4 bg-white" value={form.event_type} onChange={(e) => setForm({ ...form, event_type: e.target.value })}>
                  <option value="birthday_party">Birthday Party</option>
                  <option value="office_party">Office Party</option>
                </select>
                <input type="number" required className="rounded-xl border p-4" value={form.guest_count} onChange={(e) => setForm({ ...form, guest_count: Number(e.target.value) })} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="date" required className="rounded-xl border p-4" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} />
                <input type="time" required className="rounded-xl border p-4" value={form.event_time} onChange={(e) => setForm({ ...form, event_time: e.target.value })} />
              </div>

              <textarea placeholder="Special Requests" className="w-full rounded-xl border p-4 h-24" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />

              <button disabled={isSubmitting} className="w-full rounded-2xl bg-[#E50914] py-4 font-black text-white">
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          )}
        </div>

        {/* Visit Us Section moved below the form */}
        <div className="rounded-[30px] bg-[#1C1A17] p-8 text-white">
          <h2 className="text-4xl font-black italic">Visit Us</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {loadingBranches ? <p>Loading locations...</p> : branches.map((branch) => (
              <div key={branch.id} className="border-l-4 border-yellow-400 pl-4">
                <h3 className="font-bold text-lg text-yellow-400">{branch.name}</h3>
                <p className="text-gray-300 text-sm">{branch.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}