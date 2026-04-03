"use client";

import { useRef, useState, useEffect } from "react";
import { getTours } from "@/lib/getTours";
import { urlFor } from "@/lib/sanityImage";
import Link from "next/link";

export default function Tours({
  mode = "slider",
  limit,
}: {
  mode?: "slider" | "grid";
  limit?: number;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tours, setTours] = useState<any[]>([]);

  useEffect(() => {
    async function loadTours() {
      const data = await getTours();
      setTours(data || []);
    }
    loadTours();
  }, []);

  const displayTours = limit ? tours.slice(0, limit) : tours;

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: dir === "right" ? 340 : -340,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 bg-white">
      <div
        className={
          mode === "grid"
            ? "max-w-[1200px] mx-auto px-6"
            : "w-full px-10"
        }
      >
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0b1e3a]">
            Popular Tours
          </h2>
          <p className="text-gray-500 mt-1">
            Discover our most requested itineraries
          </p>
        </div>

        {/* ================= GRID ================= */}
        {mode === "grid" && (
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {displayTours.map((tour) => (
              <Link
                key={tour.slug?.current}
                href={`/tours/${tour.slug?.current}`}
              >
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col h-full cursor-pointer">
                  
                  {/* Image */}
                  <div className="relative">
                    {tour.mainImage && (
                      <img
                        src={urlFor(tour.mainImage).url()}
                        className="h-52 w-full object-cover"
                      />
                    )}

                    <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                      {tour.location}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold text-[#0b1e3a]">
                      {tour.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {tour.duration} days • Flexible itinerary
                    </p>

                    <div className="flex justify-between items-center mt-auto">
                      <span className="text-lg font-bold text-[#0b1e3a]">
                        ${tour.price}
                      </span>

                      {/* FIXED BUTTON */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation(); // 🔥 important
                          const msg = `Hi, I'm interested in ${tour.title}`;
                          window.open(
                            `https://wa.me/94766940563?text=${encodeURIComponent(msg)}`
                          );
                        }}
                        className="bg-[#0b1e3a] text-white px-4 py-1 rounded-full text-sm"
                      >
                        Chat
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* ================= SLIDER ================= */}
        {mode === "slider" && (
          <div
            className="relative"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {displayTours.length > 4 && (
              <>
                <button
                  onClick={() => scroll("left")}
                  className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-3 rounded-full transition ${
                    hovered ? "opacity-100" : "opacity-0"
                  }`}
                >
                  ‹
                </button>

                <button
                  onClick={() => scroll("right")}
                  className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-3 rounded-full transition ${
                    hovered ? "opacity-100" : "opacity-0"
                  }`}
                >
                  ›
                </button>
              </>
            )}

            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-1 snap-x snap-mandatory"
            >
              {displayTours.map((tour) => (
                <Link
                  key={tour.slug?.current}
                  href={`/tours/${tour.slug?.current}`}
                >
                  <div className="min-w-[300px] h-[420px] snap-start rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition duration-300 flex flex-col cursor-pointer">

                    {/* Image */}
                    <div className="relative">
                      {tour.mainImage && (
                        <img
                          src={urlFor(tour.mainImage).url()}
                          className="h-52 w-full object-cover"
                        />
                      )}

                      <div className="absolute top-4 left-4 bg-white text-[#0b1e3a] text-sm px-3 py-1 rounded-full shadow">
                        ${tour.price}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="font-semibold text-lg text-[#0b1e3a] line-clamp-2">
                        {tour.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-2">
                        {tour.duration} days • Flexible itinerary
                      </p>

                      <div className="mt-auto">
                        <span className="text-sm font-medium text-[#0b1e3a]">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}