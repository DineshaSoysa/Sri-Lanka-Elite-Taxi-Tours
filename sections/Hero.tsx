
"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const images = ["/hero.png", "/beach.png", "/train.png"];

  const [index, setIndex] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);

  const message =
    "Hi, I'm interested in booking a private tour in Sri Lanka. Can you share the details?";

  const whatsappUrl = `https://wa.me/94766310358?text=${encodeURIComponent(
    message
  )}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startX === null) return;

    const diff = startX - e.changedTouches[0].clientX;

    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();

    setStartX(null);
  };

  return (
    <section
      className="relative h-[65vh] min-h-[440px] max-h-[680px] w-full overflow-hidden md:h-[72vh]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background slider */}
      {images.map((image, i) => (
        <img
          key={image}
          src={image}
          alt="Discover Sri Lanka"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            index === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07172c]/50 via-[#07172c]/40 to-[#07172c]/70" />

      {/* Hero content */}
      <div className="relative z-10 flex h-full items-center justify-center px-5 text-center text-white">
        <div className="mx-auto max-w-4xl">

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e9cc82] md:text-xs">
            Airport Transfers · Private Tours · 24/7 Service
          </p>

          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
            Discover Sri Lanka
            <span className="mt-1 block font-normal text-[#e9cc82]">
              Your Journey, Our Expertise
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 md:text-lg">
            Explore the beauty of Sri Lanka with professional private
            drivers, comfortable vehicles and journeys designed around you.
          </p>

          {/* CTA buttons */}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#d6b45e] px-8 py-3 text-sm font-semibold text-[#0b1e3a] shadow-lg transition hover:bg-[#e9cc82]"
            >
              Book Your Journey →
            </a>

            <a
              href="#quick-booking"
              className="rounded-full border border-white/70 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#0b1e3a]"
            >
              Plan Your Trip
            </a>

          </div>

          {/* Trust indicators */}
          <div className="mt-8 hidden items-center justify-center gap-8 text-xs text-white/85 md:flex">
            <span>✓ Professional Drivers</span>
            <span>✓ Comfortable Vehicles</span>
            <span>✓ 24/7 Assistance</span>
          </div>

        </div>
      </div>

      {/* Desktop arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous image"
        className="absolute left-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/20 text-2xl text-white backdrop-blur-sm transition hover:bg-[#d6b45e] hover:text-[#0b1e3a] md:flex"
      >
        ‹
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next image"
        className="absolute right-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/20 text-2xl text-white backdrop-blur-sm transition hover:bg-[#d6b45e] hover:text-[#0b1e3a] md:flex"
      >
        ›
      </button>

      {/* Slider indicators */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === i ? "w-7 bg-[#e9cc82]" : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
