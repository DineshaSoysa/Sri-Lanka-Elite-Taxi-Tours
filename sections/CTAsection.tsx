export default function CTASection() {
  const message =
    "Hi, I’m interested in booking a private tour in Sri Lanka. Can you share details?";
  const whatsappUrl = `https://wa.me/94766940563?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="bg-[#0b1e3a] py-20 px-6">
      <div className="max-w-5xl mx-auto text-center text-white">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
          Ready to Explore Sri Lanka?
        </h2>

        {/* Sub text */}
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          Plan your trip with a trusted private driver. Get instant support,
          flexible itineraries, and the best travel experience across Sri Lanka.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-5 flex-wrap">

          {/* WhatsApp CTA (PRIMARY) */}
          <a
            href={whatsappUrl}
            target="_blank"
            className="bg-[#7ea4c4] hover:bg-[#6b93b3] text-black px-8 py-4 rounded-xl font-medium shadow-md hover:shadow-lg transition-all duration-300"
          >
            Book on WhatsApp
          </a>

          {/* Secondary CTA */}
          <a
            href="#plan-trip"
            className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition-all duration-300"
          >
            Plan Your Trip
          </a>
        </div>

        {/* Trust line */}
        <div className="mt-8 text-sm text-gray-400">
          ⭐ 4.9 from 7+ reviews • Licensed Drivers • 24/7 Support
        </div>

      </div>
    </section>
  );
}