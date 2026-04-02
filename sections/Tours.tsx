"use client";

import { useRef, useState, useEffect } from "react";
import { getTours } from "@/lib/getTours";

export default function Tours() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tours, setTours] = useState<any[]>([]);

  useEffect(() => {
    async function loadTours() {
      const data = await getTours();
      setTours(data);
    }
    loadTours();
  }, []);

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;

    const cardWidth = 340;

    sliderRef.current.scrollBy({
      left: dir === "right" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 bg-white">
      <div className="w-full px-10">

        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[#0b1e3a]">
              Popular Tours
            </h2>
            <p className="text-gray-500 mt-2">
              Discover our most requested itineraries.
            </p>
          </div>

          <button className="text-[#0b1e3a] text-sm font-medium hover:underline">
            View all tours →
          </button>
        </div>

        {/* Slider */}
        <div
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >

          {/* Arrows */}
          {tours.length > 4 && (
  <>
    <button
      onClick={() => scroll("left")}
      className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-3 rounded-full transition ${
        hovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      }`}
    >
      ‹
    </button>

    <button
      onClick={() => scroll("right")}
      className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-3 rounded-full transition ${
        hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
      }`}
    >
      ›
    </button>
  </>
)}

          {/* Cards */}
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto scroll-smooth no-scrollbar px-1 snap-x snap-mandatory"
          >
            {tours.map((tour, i) => (
              <div
                key={i}
                className="min-w-[320px] snap-start rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition duration-300"
              >

                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={tour.imageUrl}
                    className="h-60 w-full object-cover hover:scale-105 transition duration-500"
                  />

                  {/* Price */}
                  <div className="absolute top-4 left-4 bg-white text-[#0b1e3a] text-sm px-3 py-1 rounded-full shadow">
                    From LKR {tour.price}
                  </div>

                  {/* Wishlist */}
                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
                    ❤️
                  </div>

                  {/* Days */}
                  <div className="absolute bottom-4 right-4 text-white text-sm">
                    {tour.duration}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-[#0b1e3a]">
                    {tour.name}
                  </h3>

                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <span className="text-yellow-500">★</span>
                    <span className="font-medium">4.8</span>
                    <span className="text-gray-500">(120 reviews)</span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    Private driver • Flexible itinerary • Comfortable ride
                  </p>

                  <button className="mt-4 text-sm font-medium text-[#0b1e3a] border-b border-transparent hover:border-[#0b1e3a]">
                    View Details →
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}