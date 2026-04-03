"use client";

import { useEffect, useRef, useState } from "react";
import { getReviews } from "@/lib/getReviews";

export default function Reviews({ isPage = false }: { isPage?: boolean }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getReviews().then(setReviews);
  }, []);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({ left: 320, behavior: "smooth" });
  };

  // 🔥 Filter logic
  const filteredReviews =
    filter === "All"
      ? reviews
      : reviews.filter((r) => r.platform === filter);

  const displayedReviews = isPage
    ? filteredReviews.slice(0, visibleCount)
    : filteredReviews;

  const tripadvisorLink =
    "https://www.tripadvisor.com/Attraction_Review-g297896-d34132153-Reviews-Sri_Lanka_Elite_Taxi_Tours-Galle_Galle_District_Southern_Province.html";

  return (
    <section className="py-20 bg-[#f9fafb]">
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#0b1e3a]">
          What Our Customers Say
        </h2>

        <p className="text-gray-400 mt-3">
          Trusted by travelers worldwide
        </p>

        {/* Divider */}
        <div className="w-20 h-1 bg-[#34e0a1] mx-auto mt-6 rounded-full"></div>

        {/* Rating */}
        <div className="mt-6">
          <div className="text-yellow-500 text-xl">★★★★★</div>
          <p className="text-[#0b1e3a] font-semibold">
            4.9 from Google Reviews
          </p>
        </div>

        {/* 🔥 FILTER TABS */}
        {isPage && (
          <div className="mt-10 flex justify-center gap-4">
            {["All", "Google", "Tripadvisor"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  filter === type
                    ? "bg-[#34e0a1] text-black"
                    : "bg-white border text-gray-600 hover:bg-gray-100"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}

        {/* Layout */}
        <div className="mt-14 relative">

          {/* Arrows (homepage only) */}
          {!isPage && reviews.length > 3 && (
            <>
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full z-10"
              >
                ◀
              </button>

              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full z-10"
              >
                ▶
              </button>
            </>
          )}

          {/* Grid / Slider */}
          <div
            ref={sliderRef}
            className={
              isPage
                ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                : "flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
            }
          >
            {displayedReviews.map((review, i) => (
              <div
                key={i}
                className={`${
                  isPage ? "" : "min-w-[300px]"
                } bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 text-left h-full flex flex-col justify-between opacity-0 animate-fadeIn`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Stars */}
                <div className="text-yellow-500 mb-2">
                  {"★".repeat(review.rating)}
                </div>

                {/* Text */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  “{review.text}”
                </p>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-3">

                    {/* 🔥 Avatar */}
                    <div className="w-10 h-10 rounded-full bg-[#34e0a1] text-black flex items-center justify-center font-semibold">
                      {review.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-semibold text-[#0b1e3a] text-sm">
                        {review.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {review.platform} •{" "}
                        {new Date(review.date).toLocaleDateString("en-US", {
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-md ${
                      review.platform === "Google"
                        ? "bg-green-100 text-green-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {review.platform}
                  </span>
                </div>

                {/* Link */}
                {review.link && (
                  <a
                    href={review.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-orange-500 text-sm hover:underline"
                  >
                    Read full review →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 🔥 LOAD MORE */}
        {isPage && visibleCount < filteredReviews.length && (
          <div className="mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-6 py-3 bg-[#34e0a1] rounded-md font-medium hover:opacity-90 transition"
            >
              Load More
            </button>
          </div>
        )}

        {/* External links (homepage only) */}
        {!isPage && (
          <div className="mt-14 flex flex-col md:flex-row justify-center gap-4">
            <a
              href="https://www.google.com/search?q=Sri+Lanka+Elite+Taxi+%26+Tours"
              target="_blank"
              className="px-8 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 font-medium shadow-sm hover:shadow-md transition"
            >
              View on Google
            </a>

            <a
              href={tripadvisorLink}
              target="_blank"
              className="bg-[#34e0a1] px-6 py-3 rounded-md text-black font-medium"
            >
              View on Tripadvisor
            </a>
          </div>
        )}
      </div>
    </section>
  );
}