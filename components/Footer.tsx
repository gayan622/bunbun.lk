export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#1C1A17] px-4 py-12 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <h2 className="text-3xl font-black italic text-yellow-400">
            bunbun.lk
          </h2>

          <p className="mt-4 text-white/70">
            Fresh buns, bold flavors.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>

          <div className="mt-4 grid gap-2 text-white/70">
            <a href="#">Home</a>
            <a href="#menu">Menu</a>
            <a href="#booking">Booking</a>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Contact</h3>

          <div className="mt-4 space-y-2 text-white/70">
            <p>070 5 78 78 78</p>
            <p>info@bunbun.lk</p>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Newsletter</h3>

          <input
            placeholder="Your Email"
            className="mt-4 w-full rounded-xl border border-white/10 bg-white/10 p-4"
          />

          <button className="mt-4 w-full rounded-xl bg-yellow-400 p-4 font-bold text-black">
            Subscribe
          </button>
        </div>
      </div>

      <p className="mt-10 text-center text-white/50">
        IndNO1 @ all rights reserved 2026
      </p>
    </footer>
  );
}