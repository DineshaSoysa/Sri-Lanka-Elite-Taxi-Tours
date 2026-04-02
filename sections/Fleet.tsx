export default function Fleet() {
  const vehicles = [
    {
      name: "Luxury Sedan",
      img: "/prius.jpg",
      pax: "3 Pax",
      desc: "Ideal for couples or solo travelers looking for maximum comfort.",
    },
    {
      name: "Premium SUV",
      img: "/vezel.jfif",
      pax: "4 Pax",
      desc: "Extra space and power for hill country roads and longer trips.",
    },
    {
      name: "Luxury Van",
      img: "/kdh.jfif",
      pax: "7 Pax",
      desc: "Perfect for families or small groups requiring ample luggage space.",
    },
  ];

  return (
    <section className="py-20 bg-[#dbe7f1]">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#0b1e3a]">
          Our Premium Fleet
        </h2>

        <p className="text-gray-600 mt-3">
          Choose the perfect vehicle for your journey.
        </p>

        {/* Cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">

          {vehicles.map((car, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
            >

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={car.img}
                  className="h-48 w-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5 text-left">

                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-[#0b1e3a]">
                    {car.name}
                  </h3>

                  <span className="text-sm text-gray-500">
                    {car.pax}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                  {car.desc}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}