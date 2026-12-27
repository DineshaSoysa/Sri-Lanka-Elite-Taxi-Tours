
"use client";

import { useState } from "react";

type Package = {
  name: string;
  price?: number;
  currency: string;
};

type Props = {
  activityTitle: string;
  packages: Package[];
  heading?: string;
  description?: string;
  buttonText?: string;
  enableDateSelection?: boolean;
  enableGuestSelection?: boolean;
  enablePickupLocation?: boolean;
  whatsappNumber: string;
};

export default function ActivityBooking({
  activityTitle,
  packages,
  heading,
  description,
  buttonText,
  enableDateSelection = true,
  enableGuestSelection = true,
  enablePickupLocation = true,
  whatsappNumber,
}: Props) {
  const [selectedPackage, setSelectedPackage] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [pickup, setPickup] = useState("");

  function handleBooking() {
    const message = [
      `Hi, I would like to book ${activityTitle}.`,
      `Package: ${selectedPackage || "Not selected"}`,
      enableDateSelection ? `Preferred date: ${date || "Not selected"}` : "",
      enableGuestSelection ? `Number of guests: ${guests}` : "",
      enablePickupLocation ? `Pickup location: ${pickup || "Not selected"}` : "",
      "Please confirm availability and booking details.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-[#102b46] text-white shadow-lg">
      <div className="grid md:grid-cols-[0.85fr_1.35fr]">
        <div className="flex flex-col justify-center bg-gradient-to-br from-[#315b7c] to-[#10243c] p-7 md:p-8">
          <h2 className="text-2xl font-bold">
            {heading || `Check Availability & Book Your ${activityTitle}`}
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/85">
            {description || "Plan your experience with us. Get the best availability and personalised service."}
          </p>
        </div>

        <div className="grid gap-4 p-6 md:grid-cols-2 md:p-8">
          {packages.length > 0 && (
            <label className="block text-sm font-semibold">
              Activity Package
              <select
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
                className="mt-2 w-full rounded-lg bg-white px-3 py-3 text-sm font-normal text-gray-800 outline-none"
              >
                <option value="">Select Package</option>
                {packages.map((item, index) => (
                  <option key={index} value={item.name}>
                    {item.name}
                    {item.price != null
                      ? ` - ${item.currency} ${item.price.toLocaleString("en-US")}`
                      : ""}
                  </option>
                ))}
              </select>
            </label>
          )}

          {enableDateSelection && (
            <label className="block text-sm font-semibold">
              Preferred Date
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 w-full rounded-lg bg-white px-3 py-3 text-sm font-normal text-gray-800 outline-none"
              />
            </label>
          )}

          {enableGuestSelection && (
            <label className="block text-sm font-semibold">
              Number of Guests
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-2 w-full rounded-lg bg-white px-3 py-3 text-sm font-normal text-gray-800 outline-none"
              >
                {Array.from({ length: 15 }, (_, i) => i + 1).map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </label>
          )}

          {enablePickupLocation && (
            <label className="block text-sm font-semibold">
              Pickup Location
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter your hotel or pickup location"
                className="mt-2 w-full rounded-lg bg-white px-3 py-3 text-sm font-normal text-gray-800 outline-none"
              />
            </label>
          )}

          <div className="flex items-end md:col-span-2">
            <button
              type="button"
              onClick={handleBooking}
              className="w-full rounded-lg bg-[#e5bd52] px-5 py-3 font-bold text-[#10243c] transition hover:bg-[#f1d477]"
            >
              {buttonText || "Check Availability"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
