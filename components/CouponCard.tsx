export default function CouponCard() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-7xl rounded-[30px] bg-yellow-400 p-6 text-black md:flex md:items-center md:justify-between">
        <div>
          <p className="font-black uppercase text-[#E50914]">
            Regular Customer Coupon
          </p>

          <h2 className="text-4xl font-black">
            Spend More, Save Next Order
          </h2>

          <p className="mt-2">
            Use coupon code on your next order and enjoy special discounts.
          </p>
        </div>

        <div className="mt-5 rounded-2xl bg-white px-6 py-4 text-center md:mt-0">
          <p className="text-sm font-bold">Coupon Code</p>
          <p className="text-3xl font-black text-[#E50914]">
            BUNBUN10
          </p>
        </div>
      </div>
    </section>
  );
}