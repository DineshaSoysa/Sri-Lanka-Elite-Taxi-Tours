
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

type Transfer = {
  _id: string;
  title: string;
  slug: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  shortDescription?: string;
  imageUrl?: string;
  startingPrice?: number;
  priceNote?: string;
  duration?: string;
  distance?: string;
};

export default function Tours({
  transfers = [],
  mode = "slider",
  limit,
}: {
  transfers: Transfer[];
  mode?: "slider" | "grid";
  limit?: number;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const displayTransfers = limit
    ? transfers.slice(0, limit)
    : transfers;

  const scroll = (direction: "left" | "right") => {
    sliderRef.current?.scrollBy({
      left: direction === "right" ? 340 : -340,
      behavior: "smooth",
    });
  };

  if (!displayTransfers.length) return null;

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        <div className="mb-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b38a32]">
            Top Experiences
          </p>

          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0b1e3a] md:text-3xl">
            Popular Tours
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Discover our most requested routes and explore Sri Lanka
            comfortably.
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {mode === "slider" && displayTransfers.length > 3 && (
            <>
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Previous transfers"
                className={`absolute -left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 text-xl text-[#0b1e3a] shadow-md transition md:-left-5 ${
                  hovered ? "opacity-100" : "md:opacity-0"
                }`}
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Next transfers"
                className={`absolute -right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 text-xl text-[#0b1e3a] shadow-md transition md:-right-5 ${
                  hovered ? "opacity-100" : "md:opacity-0"
                }`}
              >
                ›
              </button>
            </>
          )}

          <div
            ref={sliderRef}
            className={
              mode === "slider"
                ? "flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-4 no-scrollbar"
                : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {displayTransfers.map((transfer) => (
              <Link
                key={transfer._id}
                href={`/onedaytransfers/${transfer.slug}`}
                className={
                  mode === "slider"
                    ? "w-[280px] min-w-[280px] snap-start sm:w-[calc((100%-2.5rem)/3)] sm:min-w-[calc((100%-2.5rem)/3)]"
                    : ""
                }
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    {transfer.imageUrl && (
                      <img
                        src={transfer.imageUrl}
                        alt={transfer.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">

                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#a47c27]">
                      {transfer.pickupLocation} → {transfer.dropoffLocation}
                    </p>

                    <h3 className="mt-2 line-clamp-2 text-base font-bold text-[#0b1e3a]">
                      {transfer.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-relaxed text-slate-500">
                      {transfer.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-500">
                      {transfer.duration && (
                        <span>◷ {transfer.duration}</span>
                      )}

                      {transfer.distance && (
                        <span>↔ {transfer.distance}</span>
                      )}
                    </div>

                    <div className="mt-auto pt-4">
                      <p className="text-[10px] text-slate-500">
                        Starting from
                      </p>

                      <p className="text-lg font-bold text-[#0b1e3a]">
                        {transfer.startingPrice != null
                          ? `LKR ${transfer.startingPrice.toLocaleString("en-US")}`
                          : "Contact for price"}
                      </p>

                      <div className="mt-3 rounded-lg bg-[#e9cc82] py-2.5 text-center text-xs font-bold text-[#0b1e3a] transition hover:bg-[#dcb95e]">
                        View Details →
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-7 text-center">
          <Link
            href="/onedaytransfers"
            className="inline-flex rounded-full border border-[#c9a24a] px-7 py-2.5 text-xs font-semibold text-[#0b1e3a] transition hover:bg-[#c9a24a]"
          >
            More Tours →
          </Link>
        </div>

      </div>
    </section>
  );
}
