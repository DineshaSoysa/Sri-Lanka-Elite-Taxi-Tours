
const vehicles = [
  {
    name: "Luxury Sedan",
    image: "/prius.jpg",
    passengers: "3 Passengers",
    description:
      "Ideal for couples and solo travellers seeking a comfortable and relaxing journey.",
    tag: "Perfect for Couples",
  },
  {
    name: "Premium SUV",
    image: "/vezel.jfif",
    passengers: "4 Passengers",
    description:
      "Extra comfort and space for families and scenic journeys through the hill country.",
    tag: "Extra Comfort",
  },
  {
    name: "Luxury Van",
    image: "/kdh.jfif",
    passengers: "7 Passengers",
    description:
      "Spacious and comfortable transportation for families and small travel groups.",
    tag: "Ideal for Groups",
  },
];

export default function Fleet() {
  return (
    <section className="bg-[#f5f3ee] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        {/* Heading */}
        <div className="mb-9 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b38a32]">
            Travel in Comfort
          </p>

          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0b1e3a] md:text-3xl">
            Our Premium Fleet
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Choose the perfect vehicle for your Sri Lankan journey.
          </p>
        </div>

        {/* Vehicle cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {vehicles.map((vehicle) => (
            <article
              key={vehicle.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold text-[#0b1e3a]">
                  {vehicle.tag}
                </span>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#0b1e3a]">
                    {vehicle.name}
                  </h3>

                  <span className="whitespace-nowrap rounded-full bg-[#f5ecd6] px-3 py-1 text-[10px] font-semibold text-[#8c6925]">
                    {vehicle.passengers}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  {vehicle.description}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
