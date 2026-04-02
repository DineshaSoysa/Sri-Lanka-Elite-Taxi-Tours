"use client";
import { useState } from "react";

export default function PlanTrip() {
  const PHONE = "94766940563";

  const locations = [
    "Colombo",
    "Airport",
    "Kandy",
    "Ella",
    "Nuwara Eliya",
    "Galle",
    "Mirissa",
    "Sigiriya",
    "Dambulla",
    "Yala",
    "Trincomalee",
    "Arugam Bay",
  ];

  const routes: any = {
    "Colombo-Kandy": 115,
    "Colombo-Ella": 200,
    "Colombo-Galle": 130,
    "Airport-Kandy": 100,
    "Airport-Ella": 180,
    "Kandy-Ella": 140,
    "Galle-Mirissa": 50,
  };

  const PRICE_PER_KM = 120;

  const getDistance = (pickup: string, drop: string) => {
    const key = `${pickup}-${drop}`;
    const reverseKey = `${drop}-${pickup}`;
    return routes[key] || routes[reverseKey] || 0;
  };

  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    passengers: "1-3 Passengers",
    notes: "",
  });

  const [price, setPrice] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState(false);

const handleChange = (e: any) => {
  const updated = { ...form, [e.target.name]: e.target.value };
  setForm(updated);

  if (!updated.pickup || !updated.drop) {
    setPrice(null);
    return;
  }

  const distance = getDistance(updated.pickup, updated.drop);

  if (distance > 0) {
    setPrice(distance * PRICE_PER_KM);
  } else {
    setPrice(5000); // fallback price
  }
};

  const handleSubmit = () => {
    const message = `
Hi, I would like to book a trip.

Pickup: ${form.pickup}
Drop-off: ${form.drop}
Date: ${form.date}
Passengers: ${form.passengers}
Estimated Price: ${price ? "LKR " + price : "N/A"}
Notes: ${form.notes}
    `;

    const whatsappUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);

    setForm({
      pickup: "",
      drop: "",
      date: "",
      passengers: "1-3 Passengers",
      notes: "",
    });

    setPrice(null);
  };

  return (
    <section className="py-20 bg-[#dbe7f1]">
      <div className="max-w-4xl mx-auto px-6">

        <div className="bg-white rounded-2xl shadow-md p-8">

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-center text-[#0b1e3a]">
            Plan Your Trip
          </h2>

          <p className="text-center text-gray-500 mt-2 text-sm">
            Fill out the form and get an instant estimate.
          </p>

          {/* Form */}
          <div className="mt-8 grid md:grid-cols-2 gap-5">

            {/* Pickup */}
            <select
              name="pickup"
              value={form.pickup}
              onChange={handleChange}
              className="border rounded-md px-4 py-3 w-full"
            >
              <option value="">Pickup Location</option>
              {locations.map((loc, i) => (
                <option key={i}>{loc}</option>
              ))}
            </select>

            {/* Drop */}
            <select
              name="drop"
              value={form.drop}
              onChange={handleChange}
              className="border rounded-md px-4 py-3 w-full"
            >
              <option value="">Drop-off Location</option>
              {locations.map((loc, i) => (
                <option key={i}>{loc}</option>
              ))}
            </select>

            {/* Date */}
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="border rounded-md px-4 py-3 w-full"
            />

            {/* Passengers */}
            <select
              name="passengers"
              value={form.passengers}
              onChange={handleChange}
              className="border rounded-md px-4 py-3 w-full"
            >
              <option>1-3 Passengers</option>
              <option>4-6 Passengers</option>
              <option>7+ Passengers</option>
            </select>

            {/* Notes */}
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Additional Notes"
              className="border rounded-md px-4 py-3 w-full md:col-span-2"
              rows={4}
            />

          </div>

          {/* Price */}
          {price && (
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">Estimated Price</p>
              <p className="text-2xl font-semibold text-[#0b1e3a]">
                LKR {price.toLocaleString()}
              </p>
            </div>
          )}

          {/* Button */}
          <div className="text-center mt-6">
            <button
              onClick={handleSubmit}
              className="bg-[#7ea4c4] hover:bg-[#6b93b3] text-black px-8 py-3 rounded-md"
            >
              Request Quote
            </button>
          </div>

        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl text-center w-[300px]">

            <h3 className="text-lg font-semibold text-[#0b1e3a]">
              Request Sent
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              WhatsApp opened with your trip details.
            </p>

            <button
              onClick={closePopup}
              className="mt-4 bg-[#7ea4c4] px-6 py-2 rounded-md"
            >
              OK
            </button>

          </div>
        </div>
      )}
    </section>
  );
}