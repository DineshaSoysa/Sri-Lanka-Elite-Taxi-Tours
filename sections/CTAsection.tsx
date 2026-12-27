
export default function CTASection() {
  const message =
    "Hi, I'm interested in booking a private tour in Sri Lanka. Can you share the details?";

  const whatsappUrl = `https://wa.me/94766310358?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative overflow-hidden bg-[#0b1e3a] px-5 py-16 md:py-20">
      {/* Decorative accents */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border border-[#d6b45e]/20" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-[#d6b45e]/20" />

      <div className="relative z-10 mx-auto max-w-4xl text-center text-white">

        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e9cc82]">
          Your Sri Lankan Journey Starts Here
        </p>

        <h2 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-4xl">
          Ready to Explore Sri Lanka?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
          Plan your trip with a trusted private driver. Enjoy comfortable
          journeys, flexible itineraries and friendly local assistance
          throughout your Sri Lankan adventure.
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#d6b45e] px-8 py-3.5 text-sm font-semibold text-[#0b1e3a] transition hover:bg-[#e9cc82]"
          >
            Book on WhatsApp →
          </a>

          <a
            href="#quick-booking"
            className="rounded-full border border-white/50 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1e3a]"
          >
            Plan Your Trip
          </a>

        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/65">
          <span>Professional Drivers</span>
          <span className="text-[#d6b45e]">✦</span>
          <span>24/7 Support</span>
          <span className="text-[#d6b45e]">✦</span>
          <span>Comfortable Vehicles</span>
        </div>

      </div>
    </section>
  );
}
