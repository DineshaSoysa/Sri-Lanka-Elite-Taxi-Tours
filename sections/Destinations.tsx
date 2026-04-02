"use client";
import { useState } from "react";

const destinations = [
  { title: "Sigiriya", image: "/hero.png", desc: "Ancient rock fortress." },
  { title: "Ella", image: "/train.png", desc: "Scenic train rides." },
  { title: "Negombo", image: "/beach.png", desc: "Relax by the beach." },
  { title: "Yala", image: "/hero.png", desc: "Wildlife safari." },
  { title: "Galle", image: "/beach.png", desc: "Colonial coastal city." },
];

export default function Destinations() {
  const [index, setIndex] = useState(0);

  // Swipe states (mobile)
  const [startX, setStartX] = useState<number | null>(null);
  const [currentX, setCurrentX] = useState<number | null>(null);

  // Desktop navigation (3 cards)
  const nextDesktop = () => {
    if (index < destinations.length - 3) setIndex(index + 1);
  };

  const prevDesktop = () => {
    if (index > 0) setIndex(index - 1);
  };

  // Mobile navigation (snap)
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setCurrentX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (startX === null || currentX === null) return;

    const diff = startX - currentX;

    if (diff > 50 && index < destinations.length - 1) {
      setIndex(index + 1);
    } else if (diff < -50 && index > 0) {
      setIndex(index - 1);
    }

    setStartX(null);
    setCurrentX(null);
  };

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="px-5 md:px-10">

        {/* Header */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0b1e3a]">
            Explore Sri Lankan Destinations
          </h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Discover the most beautiful places across the island
          </p>
        </div>

        {/* ================= DESKTOP ================= */}
        <div className="hidden md:block relative overflow-hidden">

          <div
            className="flex gap-6 transition-transform duration-500"
            style={{
              transform: `translateX(-${index * 33.333}%)`,
            }}
          >
            {destinations.map((item, i) => (
              <div
                key={i}
                className="min-w-[33.333%] rounded-2xl overflow-hidden shadow-md"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    className="w-full h-[320px] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  <div className="absolute bottom-5 left-5 text-white">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={prevDesktop}
            disabled={index === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full text-white
              ${index === 0 ? "bg-black/20" : "bg-black/50 hover:bg-black/70"}`}
          >
            ‹
          </button>

          <button
            onClick={nextDesktop}
            disabled={index >= destinations.length - 3}
            className={`absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full text-white
              ${index >= destinations.length - 3 ? "bg-black/20" : "bg-black/50 hover:bg-black/70"}`}
          >
            ›
          </button>

        </div>

        {/* ================= MOBILE (PEEK + SNAP) ================= */}
        <div
          className="md:hidden overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(calc(-${index * 85}% + 7.5%))`,
              transition: "transform 0.4s ease",
            }}
          >
            {destinations.map((item, i) => (
              <div key={i} className="min-w-[85%] px-2">
                <div className="relative rounded-2xl overflow-hidden shadow-md">

                  <img
                    src={item.image}
                    className="w-full h-[300px] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  <div className="absolute bottom-5 left-5 text-white">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-sm">{item.desc}</p>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {destinations.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === index ? "bg-[#0b1e3a]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}