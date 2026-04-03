"use client";
import { useState } from "react";
import Link from "next/link";

export default function QuickBooking() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1-2");

  const handleSubmit = () => {
    const message = `Hi, I want to book a ride:

Pickup: ${pickup}
Drop: ${drop}
Date: ${date}
Passengers: ${passengers}`;

    const url = `https://wa.me/94766940563?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-16 bg-[var(--bg-main)]">
      <div className="max-w-5xl mx-auto px-5">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)]">
            Quick Booking
          </h2>

          <p className="text-[var(--text-secondary)] mt-2">
            Get a quick quote and confirm your ride instantly
          </p>
        </div>

        {/* Card */}
        <div className="bg-[var(--card-bg)] rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">

          {/* Tabs */}
          <div className="flex gap-2 mb-6 justify-center">

            <button className="bg-[var(--primary)] text-white px-5 py-2 rounded-lg text-sm md:text-base">
              Transfers
            </button>

            <Link
              href="/tours"
              className="bg-gray-100 text-[var(--text-secondary)] px-5 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              Tours
            </Link>

          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            <input
              type="text"
              placeholder="Pickup location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            />

            <input
              type="text"
              placeholder="Drop location"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            />

            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            >
              <option>1-2</option>
              <option>3-4</option>
              <option>5-6</option>
              <option>7+</option>
            </select>

          </div>

          {/* CTA */}
          <div className="mt-6 text-center">
            <button
              onClick={handleSubmit}
              className="bg-[var(--accent)] text-black px-8 py-3 rounded-lg font-medium hover:opacity-90 transition"
            >
              Get Price on WhatsApp
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}