
"use client";

import { useState } from "react";

type BookingType = "Transfers" | "Tours" | "Activities";

export default function QuickBooking() {
  const [activeTab, setActiveTab] = useState<BookingType>("Transfers");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1-2");

  const handleSubmit = () => {
    if (activeTab === "Transfers" && (!pickup.trim() || !drop.trim())) {
      alert("Please enter both pickup and drop-off locations.");
      return;
    }

    const message =
      activeTab === "Transfers"
        ? `Hi, I would like to enquire about a private transfer.

Pickup: ${pickup}
Drop-off: ${drop}
Travel date: ${date || "Not selected"}
Passengers: ${passengers}`
        : `Hi, I would like to enquire about ${activeTab.toLowerCase()} in Sri Lanka.

Travel date: ${date || "Not selected"}
Passengers: ${passengers}`;

    const url = `https://wa.me/94766310358?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const tabs: BookingType[] = ["Transfers", "Tours", "Activities"];

  return (
<section id="quick-booking" className="relative z-20 -mt-8 bg-transparent px-5 pb-8 md:-mt-12">      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-100 bg-white p-5 shadow-xl md:p-8">

        {/* Heading */}
        <div className="mb-5 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b38a32]">
            Plan Your Trip
          </p>

          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0b1e3a] md:text-3xl">
            Quick Booking
          </h2>

          <p className="mt-1 text-xs text-slate-500 md:text-sm">
            Get a quick quote and confirm your travel instantly.
          </p>
        </div>

        {/* Tabs */}
        <div className="mx-auto mb-6 flex max-w-xl rounded-full bg-slate-100 p-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-full px-3 py-2.5 text-xs font-semibold transition duration-300 md:text-sm ${
                activeTab === tab
                  ? "bg-[#0b1e3a] text-white shadow"
                  : "text-slate-600 hover:text-[#0b1e3a]"
              }`}
            >
              {tab === "Transfers" && "♧ "}
              {tab === "Tours" && "⌖ "}
              {tab === "Activities" && "♙ "}
              {tab}
            </button>
          ))}
        </div>

        {/* Booking fields */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">

          {activeTab === "Transfers" && (
            <>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Pickup location"
                aria-label="Pickup location"
                className="min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#c9a24a] focus:ring-1 focus:ring-[#c9a24a]"
              />

              <input
                type="text"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                placeholder="Drop-off location"
                aria-label="Drop-off location"
                className="min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#c9a24a] focus:ring-1 focus:ring-[#c9a24a]"
              />
            </>
          )}

          {activeTab !== "Transfers" && (
            <div className="flex items-center rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-500 md:col-span-2">
              {activeTab === "Tours"
                ? "Explore our Sri Lanka travel experiences"
                : "Discover activities across Sri Lanka"}
            </div>
          )}

          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Travel date"
            className="min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#c9a24a] focus:ring-1 focus:ring-[#c9a24a]"
          />

          <select
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            aria-label="Number of passengers"
            className="min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#c9a24a] focus:ring-1 focus:ring-[#c9a24a]"
          >
            <option value="1-2">1–2 Passengers</option>
            <option value="3-4">3–4 Passengers</option>
            <option value="5-6">5–6 Passengers</option>
            <option value="7+">7+ Passengers</option>
          </select>
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex w-full max-w-md items-center justify-center gap-2 rounded-full bg-[#138b32] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0e7429] md:w-auto"
          >
            <span>WhatsApp</span>
            Get Price on WhatsApp →
          </button>
        </div>

      </div>
    </section>
  );
}
