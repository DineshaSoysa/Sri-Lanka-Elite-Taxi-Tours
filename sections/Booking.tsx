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
    <section className="py-16 bg-[#f7f9fc]">
      <div className="max-w-5xl mx-auto px-5">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0b1e3a]">
            Quick Booking
          </h2>
          <p className="text-gray-500 mt-2">
            Get a quick quote and confirm your ride instantly
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <div className="flex gap-2 mb-6 justify-center">
    <button className="bg-[#0b1e3a] text-white px-5 py-2 rounded-lg text-sm md:text-base">
      Transfers
    </button>

    

<Link
  href="/tours"
  className="bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300 inline-block"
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
              className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7ea4c4]"
            />

            <input
              type="text"
              placeholder="Drop location"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7ea4c4]"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7ea4c4]"
            />

            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7ea4c4]"
            >
              <option>1-2</option>
              <option>3-4</option>
              <option>5-6</option>
              <option>7+</option>
            </select>

          </div>

          {/* Button */}
          <div className="mt-6 text-center">
            <button
              onClick={handleSubmit}
              className="bg-[#0b1e3a] hover:bg-[#132b50] text-white px-8 py-3 rounded-lg font-medium transition"
            >
              Get Price on WhatsApp
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}