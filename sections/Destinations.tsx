
"use client";

import { useRef } from "react";
import Link from "next/link";

type Destination = {
  _id: string;
  title: string;
  slug: string;
  region?: string;
  shortDescription?: string;
  imageUrl?: string;
};

export default function Destinations({
  destinations = [],
}: {
  destinations: Destination[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    sliderRef.current?.scrollBy({
      left: direction === "right" ? 400 : -400,
      behavior: "smooth",
    });
  };

  if (!destinations.length) return null;

  return (
    <section className="overflow-hidden bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b38a32]">
            Discover Sri Lanka
          </p>

          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0b1e3a] md:text-3xl">
            Explore Iconic Destinations
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            From ancient cities to misty hills and golden beaches,
            discover the best of Sri Lanka.
          </p>
        </div>

        {/* Slider */}
        <div className="relative">

          {/* Desktop arrows */}
          {destinations.length > 3 && (
            <>
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Previous destinations"
                className="absolute -left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white p-3 text-xl text-[#0b1e3a] shadow-lg transition hover:bg-[#e9cc82] md:block"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Next destinations"
                className="absolute -right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white p-3 text-xl text-[#0b1e3a] shadow-lg transition hover:bg-[#e9cc82] md:block"
              >
                ›
              </button>
            </>
          )}

          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
          >
            {destinations.map((item) => (
              <Link
                key={item._id}
                href={`/destinations/${item.slug}`}
                className="group relative h-[300px] min-w-[85%] snap-start overflow-hidden rounded-2xl bg-slate-200 shadow-sm sm:min-w-[55%] md:h-[320px] md:min-w-[calc((100%-2rem)/3)]"
              >
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                )}

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07172c]/90 via-[#07172c]/15 to-transparent" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  {item.region && (
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[#e9cc82]">
                      {item.region}
                    </p>
                  )}

                  <h3 className="font-serif text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85">
                    {item.shortDescription}
                  </p>

                  <span className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e9cc82] text-lg text-[#0b1e3a] transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* More destinations */}
        <div className="mt-5 text-center">
          <Link
            href="/destinations"
            className="inline-flex rounded-full border border-[#c9a24a] px-7 py-2.5 text-xs font-semibold text-[#0b1e3a] transition hover:bg-[#c9a24a]"
          >
            Explore All Destinations →
          </Link>
        </div>

      </div>
    </section>
  );
}
