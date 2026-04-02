export default function Features() {
  return (
    <section className="py-20 bg-[#e6eef5]">
      
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#0b1e3a]">
          Why Travel With Us
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We prioritize your safety and comfort above all else, ensuring a seamless
          journey across our beautiful island.
        </p>

        {/* Cards */}
        <div className="mt-14 grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#c9a24a]" />
            <h3 className="text-lg font-semibold text-[#0b1e3a]">
              Safe & Reliable
            </h3>
            <p className="mt-2 text-gray-600">
              Professional, vetted drivers with years of experience on Sri Lankan roads.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#c9a24a]" />
            <h3 className="text-lg font-semibold text-[#0b1e3a]">
              Flexible Schedule
            </h3>
            <p className="mt-2 text-gray-600">
              Your tour, your way. Stop where you want, when you want, with no rush.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#c9a24a]" />
            <h3 className="text-lg font-semibold text-[#0b1e3a]">
              Fair Pricing
            </h3>
            <p className="mt-2 text-gray-600">
              Transparent rates with no hidden fees. Pay for quality service, nothing else.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}