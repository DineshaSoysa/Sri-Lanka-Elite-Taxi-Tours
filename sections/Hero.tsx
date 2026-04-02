"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const images = ["/hero.png", "/beach.png", "/train.png"];
  const [index, setIndex] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);

  const message =
    "Hi, I’m interested in booking a private tour in Sri Lanka. Can you share details?";
  const whatsappUrl = `https://wa.me/94766310358?text=${encodeURIComponent(
    message
  )}`;

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Swipe (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!startX) return;
    const diff = startX - e.changedTouches[0].clientX;

    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();

    setStartX(null);
  };

  return (
    <section
      className="relative w-full pt-20 h-[65vh] md:h-[75vh] overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={images[index]}
          alt="Sri Lanka"
          className="w-full h-full object-cover transition-all duration-700"
        />

        {/* Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-5 md:px-6 text-white">
        <div className="max-w-2xl w-full text-center md:text-left">

          {/* MOBILE (clean & minimal) */}
          <div className="block md:hidden">
            <h1 className="text-xl font-semibold leading-tight">
              Explore Sri Lanka
            </h1>

            <p className="mt-2 text-sm text-gray-400 leading-relaxed">
              Private driver tours & airport transfers
            </p>
          </div>

          {/* DESKTOP (full premium text) */}
          <div className="hidden md:block">
            <h1 className="text-5xl font-bold leading-tight text-gray-100">
              Explore Sri Lanka with Your Private Driver
            </h1>

            <p className="mt-5 text-lg text-gray-300 leading-relaxed">
              Experience the comfort of luxury travel tailored to your schedule.
              Reliable, professional drivers for tours, airport transfers, and vehicle rentals.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-4 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center md:justify-start">

            <a
              href={whatsappUrl}
              target="_blank"
              className="bg-[#7ea4c4] hover:bg-[#6b93b3] text-black px-5 py-2.5 sm:px-7 sm:py-3 rounded-lg shadow-md font-medium text-sm sm:text-base text-center transition"
            >
              Book on WhatsApp
            </a>

            <button className="border border-white/60 px-5 py-2.5 sm:px-7 sm:py-3 rounded-lg text-sm sm:text-base hover:bg-white hover:text-black transition">
              Airport Pickup
            </button>
          </div>

          {/* Desktop only */}
          <div className="mt-6 hidden md:flex gap-6 text-sm text-gray-300">
            <span>Licensed Drivers</span>
            <span>24/7 Support</span>
          </div>

        </div>
      </div>

      {/* Desktop Arrows */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full text-white bg-black/40 hover:bg-black/60 transition"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full text-white bg-black/40 hover:bg-black/60 transition"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index ? "bg-white scale-110" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}