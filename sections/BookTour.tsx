"use client";

import { useState } from "react";

const destinations = ["Ella", "Sigiriya", "Galle", "Kandy", "Yala"];

export default function BookTour() {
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
    let total = vehicle.price * days;

    places.forEach((p) => {
      if (p === "Yala") total += 7000;
      if (p === "Ella") total += 5000;
      if (p === "Sigiriya") total += 3000;
    });

    return total;
  };

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-LK").format(p);

  const handleSubmit = () => {
    const message = `Tour Booking Request:

Pickup: ${pickup}
Destinations: ${places.join(", ") || "-"}
Days: ${days}
Travelers: ${travelers}
Vehicle: ${getVehicle().name}
Estimated Price: LKR ${formatPrice(calculatePrice())}

Notes: ${notes || "None"}`;

    window.open(
      `https://wa.me/94766940563?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section className="bg-[var(--bg-main)] pt-28 pb-16">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* LEFT FORM */}
          <div className="bg-[var(--card-bg)] p-6 rounded-2xl shadow-sm border">
            <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6">
              Plan Your Tour
            </h2>

            {/* Pickup */}
            <div className="mb-5">
              <label className="text-sm text-[var(--text-secondary)]">
                Pickup Location
              </label>
              <input
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full mt-2 border rounded-md px-3 py-2 focus:ring-2 focus:ring-[var(--accent)]"
                placeholder="Airport / Hotel"
              />
            </div>

            {/* Destinations */}
            <div className="mb-5">
              <label className="text-sm text-[var(--text-secondary)]">
                Destinations
              </label>

              <div className="flex flex-wrap gap-2 mt-2">
                {destinations.map((d) => (
                  <button
                    key={d}
                    onClick={() => togglePlace(d)}
                    className={`px-3 py-1 rounded-full text-sm border transition ${
                      places.includes(d)
                        ? "bg-[var(--primary)] text-white"
                        : "hover:bg-[var(--primary)] hover:text-white"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Days */}
            <div className="mb-5">
              <label className="text-sm text-[var(--text-secondary)]">
                Number of Days
              </label>
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full mt-2 border rounded-md px-3 py-2"
              >
                <option value={1}>1 Day</option>
                <option value={2}>2 Days</option>
                <option value={3}>3 Days</option>
                <option value={5}>5 Days</option>
              </select>
            </div>

            {/* Travelers */}
            <div className="mb-5">
              <label className="text-sm text-[var(--text-secondary)]">
                Travelers
              </label>

              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={() =>
                    setTravelers(Math.max(1, travelers - 1))
                  }
                  className="px-3 py-1 border rounded"
                >
                  -
                </button>

                <span className="font-medium">{travelers}</span>

                <button
                  onClick={() => setTravelers(travelers + 1)}
                  className="px-3 py-1 border rounded"
                >
                  +
                </button>
              </div>
            </div>

            {/* Notes */}
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border rounded-md px-3 py-2 mt-2"
              placeholder="Any special requests..."
            />
          </div>

          {/* RIGHT SUMMARY */}
          <div className="bg-[var(--card-bg)] p-6 rounded-2xl shadow-sm border sticky top-28 h-fit">
            <h3 className="font-semibold text-[var(--text-primary)] mb-4">
              Summary
            </h3>

            <p className="text-sm text-[var(--text-secondary)]">
              {pickup || "Pickup not selected"}
            </p>

            <div className="mt-4 text-sm">
              🚗 {getVehicle().name}
            </div>

            <div className="mt-4">
              <p className="text-sm text-[var(--text-secondary)]">
                Estimated Price
              </p>

              <p className="text-2xl font-bold text-[var(--primary)]">
                LKR {formatPrice(calculatePrice())}
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="mt-6 w-full bg-[var(--accent)] text-black py-3 rounded-md font-medium hover:opacity-90 transition"
            >
              Book via WhatsApp
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}