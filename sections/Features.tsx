
const features = [
  {
    icon: "♧",
    title: "Safe & Reliable",
    description:
      "Professional, vetted drivers with years of experience on Sri Lankan roads.",
  },
  {
    icon: "▦",
    title: "Flexible Schedules",
    description:
      "Travel at your own pace with customised journeys and convenient timings.",
  },
  {
    icon: "◇",
    title: "Fair Pricing",
    description:
      "Transparent and competitive rates with no hidden fees.",
  },
  {
    icon: "✿",
    title: "Local Expertise",
    description:
      "Friendly, knowledgeable drivers who know Sri Lanka best.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#fbfaf7] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b38a32]">
            Our Promise
          </p>

          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0b1e3a] md:text-3xl">
            Why Travel With Us
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-500">
            More than just transport — we deliver a safe, flexible and
            memorable journey across Sri Lanka.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-0">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`px-4 text-center md:px-6 ${
                index !== 0 ? "md:border-l md:border-[#dfc78f]" : ""
              }`}
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f5ecd6] text-2xl text-[#ad842f]">
                {feature.icon}
              </div>

              <h3 className="text-sm font-bold text-[#0b1e3a] md:text-base">
                {feature.title}
              </h3>

              <p className="mx-auto mt-2 max-w-[220px] text-xs leading-relaxed text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
