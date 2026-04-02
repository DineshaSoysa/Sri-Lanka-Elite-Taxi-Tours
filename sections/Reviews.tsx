"use client";

import { useEffect, useRef, useState } from "react";
import { getReviews } from "@/lib/getReviews";

export default function Reviews() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    getReviews().then(setReviews);
  }, []);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({ left: 320, behavior: "smooth" });
  };

  const tripadvisorLink =
    "https://www.tripadvisor.com/Attraction_Review-g297896-d34132153-Reviews-Sri_Lanka_Elite_Taxi_Tours-Galle_Galle_District_Southern_Province.html";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#0b1e3a]">
          What Our Customers Say
        </h2>

        <p className="text-gray-500 mt-3">
          Trusted by travelers worldwide
        </p>

        {/* Rating summary */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="text-yellow-500 text-xl">★★★★★</div>
          <p className="text-[#0b1e3a] font-semibold">
            4.9 from Google Reviews
          </p>
        </div>

        {/* Slider */}
        <div className="mt-12 relative">

          {/* Arrows (hide if <= 3) */}
          {reviews.length > 3 && (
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

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                className="min-w-[300px] bg-[#f8fafc] p-6 rounded-2xl shadow-sm hover:shadow-lg transition text-left"
              >
                {/* Stars */}
                <div className="text-yellow-500 mb-2">
                  {"★".repeat(review.rating)}
                </div>

                {/* Text */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  “{review.text}”
                </p>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between">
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
                    className="inline-block mt-3 text-orange-500 text-sm"
                  >
                    Read full review →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* External links */}
        <div className="mt-12 flex flex-col md:flex-row justify-center gap-4">

          <a
            href="https://www.google.com/search?q=Sri+Lanka+Elite+Taxi+%26+Tours"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-xl border border-gray-300 bg-white/80 backdrop-blur-md text-gray-800 font-medium shadow-sm hover:shadow-md hover:border-gray-400 hover:bg-white transition-all duration-300"
          >
            View on Google
          </a>

          <a
            href={tripadvisorLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#34e0a1] px-6 py-3 rounded-md text-black font-medium"
          >
            View on Tripadvisor
          </a>

        </div>

      </div>
    </section>
  );
}