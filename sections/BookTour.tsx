"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { client } from "@/lib/sanity"

type Tour = {
  _id: string
  name: string
  price: number
  duration: string
  location?: string
  imageUrl: string
}

const tours: Tour[] = await client.fetch(`
  *[_type == "tour"]{
    _id,
    name,
    price,
    duration,
    location,
    "imageUrl": image.asset->url
  }
`)


 

const destinations = ["Ella", "Sigiriya", "Galle", "Kandy", "Yala"];

export default function BookTour() {
  const router = useRouter();

  const [pickup, setPickup] = useState("");
  const [places, setPlaces] = useState<string[]>([]);
  const [days, setDays] = useState(1);
  const [travelers, setTravelers] = useState(1);
  const [notes, setNotes] = useState("");

  const togglePlace = (place: string) => {
    setPlaces((prev) =>
      prev.includes(place)
        ? prev.filter((p) => p !== place)
        : [...prev, place]
    );
  };

  const getVehicle = () => {
    if (travelers <= 2) return { name: "Car", price: 18000 };
    if (travelers <= 4) return { name: "SUV", price: 20000 };
    if (travelers <= 6) return { name: "Van", price: 22000 };
    return { name: "Mini Bus", price: 30000 };
  };

  const calculatePrice = () => {
    const vehicle = getVehicle();
    let base = vehicle.price * days;

    places.forEach((p) => {
      if (p === "Yala") base += 7000;
      if (p === "Ella") base += 5000;
      if (p === "Sigiriya") base += 3000;
    });

    return base;
  };

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-LK").format(p);

  const handleSubmit = () => {
    const message = `Tour Request:

Pickup: ${pickup}
Destinations: ${places.join(", ") || "-"}
Days: ${days}
Travelers: ${travelers}
Vehicle: ${getVehicle().name}
Price: LKR ${formatPrice(calculatePrice())}

Notes: ${notes || "None"}`;

    window.open(
      `https://wa.me/94766940563?text=${encodeURIComponent(message)}`
    );
  };

  return (
    <main className="bg-white pt-5">

      {/* HEADER */}
  <section className="bg-[#0b1e3a] text-white pt-24 pb-0">

  <div className="max-w-6xl mx-auto px-4 pt-2">

    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

      <div>
        <h1 className="text-2xl md:text-3xl font-bold">
          Tours in Sri Lanka
        </h1>
        <p className="text-gray-300 text-sm mt-1">
          Browse popular routes, customize your trip, and book via WhatsApp.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() =>
            window.open("https://wa.me/94766940563", "_blank")
          }
          className="bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-full"
        >
          💬 Chat for Advice
        </button>

        <button className="bg-yellow-400 text-black text-sm px-4 py-2 rounded-full font-medium">
          Filters
        </button>
      </div>

    </div>

  </div>

  {/* CATEGORY BAR */}
  <div className="mt-6 border-t border-white/10 bg-[#12325a]">
    <div className="max-w-6xl mx-auto px-4 py-3 flex gap-2 flex-wrap">

      {["All", "Day Trips", "2–3 Days", "5–7 Days", "Wildlife", "Beaches", "Cultural"].map((item, i) => (
        <button
          key={i}
          className={`px-3 py-1 rounded-full text-sm ${
            i === 0
              ? "bg-white text-[#0b1e3a]"
              : "bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          {item}
        </button>
      ))}

    </div>
  </div>

</section>
      {/* FORM */}
      <section className="border-b">
  <div className="max-w-6xl mx-auto px-4 py-8">

    <div className="grid md:grid-cols-2 gap-6 items-stretch">

      {/* LEFT - FORM */}
      <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col justify-between">

        <div className="space-y-5">

          {/* Pickup */}
          <div>
            <label className="text-xs text-gray-500">Pickup Location</label>
            <input
              value={pickup || ""}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Colombo Airport / Hotel"
              className="w-full border rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#0b1e3a]/20"
            />
          </div>

          {/* Destinations */}
          <div>
            <label className="text-xs text-gray-500">Destinations</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {destinations.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => togglePlace(d)}
                  className={`px-3 py-1 rounded-full text-sm border transition ${
                    places.includes(d)
                      ? "bg-[#0b1e3a] text-white"
                      : "bg-white hover:bg-[#0b1e3a] hover:text-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Days + Travelers */}
          <div className="flex gap-3">
            <select
              value={days || 1}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full border rounded-md px-3 py-2"
            >
              <option value={1}>1 Day</option>
              <option value={2}>2 Days</option>
              <option value={3}>3 Days</option>
            </select>

            <div className="flex items-center gap-2 border px-3 rounded-md">
              <button
                type="button"
                onClick={() => setTravelers(Math.max(1, travelers - 1))}
              >
                -
              </button>

              <span>{travelers}</span>

              <button
                type="button"
                onClick={() => setTravelers(travelers + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Notes */}
          <textarea
            value={notes || ""}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
            placeholder="Notes"
          />

        </div>

      </div>

      {/* RIGHT - SUMMARY */}
      <div className="bg-[#f8fafc] p-6 rounded-2xl border flex flex-col justify-between">

        {/* TOP */}
        <div className="space-y-4">

          <div>
            <p className="text-xs text-gray-500">Summary</p>
            <p className="text-sm text-gray-700">
              {pickup || "Pickup not set"}
            </p>
          </div>

          <div className="border rounded-md p-3 flex items-center gap-2">
            🚗 <span>{getVehicle().name}</span>
          </div>

          <div className="border rounded-md p-3">
            <p className="text-xs text-gray-500">Estimated Price</p>
            <p className="text-lg font-bold text-[#0b1e3a]">
              LKR {formatPrice(calculatePrice())}
            </p>
          </div>

        </div>

        {/* CTA */}
        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-[#0b1e3a] text-white py-3 rounded-md hover:bg-[#163a63] transition"
        >
          WhatsApp →
        </button>

      </div>

    </div>

    {/* CONTEXT */}
    <p className="text-sm text-gray-500 mt-4">
      Popular routes: Colombo → Sigiriya → Kandy → Ella • Galle → Mirissa • Airport → Yala Safari
    </p>

  </div>
</section>

      {/* HOW IT WORKS */}
   <section className="bg-[#12325a] text-white">
  <div className="max-w-6xl mx-auto px-4 py-6 text-center">

    {/* TITLE */}
    <h2 className="text-lg font-semibold mb-4">
      How it works
    </h2>

    {/* STEPS */}
    <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-200">

      <div className="flex items-center gap-2">
        📍 <span>Choose destinations</span>
      </div>

      <div className="flex items-center gap-2">
        🚗 <span>Get driver & vehicle</span>
      </div>

      <div className="flex items-center gap-2">
        📲 <span>Confirm via WhatsApp</span>
      </div>

    </div>

  </div>
</section>

      {/* TOURS */}
      <section>
        <div className="max-w-6xl mx-auto px-4 py-8">

          <div className="text-center mb-10">
  <h2 className="text-2xl font-bold text-[#0b1e3a]">
    Popular Tours
  </h2>

  <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
    Handpicked tours across Sri Lanka — from beaches to hill country and wildlife safaris.
  </p>
</div>

         
          <div className="grid md:grid-cols-3 gap-6">
  {tours.map((tour, index) => (
    <div
      key={index}
      onClick={() => router.push(`/tours/${tour.name.toLowerCase()}`)}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden cursor-pointer"
    >

      {/* IMAGE */}
      <div className="relative">
        <img
          src={tour.imageUrl}
          className="h-48 w-full object-cover"
        />

        <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
          5+ Packages
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-2">

        <h3 className="font-semibold text-[#0b1e3a]">
          {tour.name} Tour
        </h3>

        <p className="text-xs text-gray-500">
          Flexible itinerary • Private driver • Customizable
        </p>

        {/* TAGS */}
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">
            Scenic
          </span>
          <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">
            Popular
          </span>
        </div>

        {/* PRICE + CTA */}
        <div className="flex items-center justify-between mt-3">

          <p className="font-semibold text-[#0b1e3a]">
            LKR {formatPrice(tour.price)}
          </p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSubmit();
            }}
            className="text-sm bg-[#0b1e3a] text-white px-3 py-1 rounded-full hover:bg-[#163a63]"
          >
            Chat
          </button>

        </div>

      </div>

    </div>
  ))}
</div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0b1e3a] text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">

          <h2 className="text-xl font-semibold">
            Get Your Custom Tour Plan
          </h2>

          <p className="mt-2 text-gray-300 text-sm">
            Tell us your plan and we’ll help you instantly.
          </p>

          <button
            onClick={() =>
              window.open("https://wa.me/94766940563", "_blank")
            }
            className="mt-5 bg-yellow-400 text-black px-5 py-2 rounded-full"
          >
            Chat on WhatsApp
          </button>

        </div>
      </section>

    </main>
  );
}