
"use client";

import { useState } from "react";

type Vehicle = {
  name: string;
  price?: number;
};

type Props = {
  pickupLocation: string;
  dropoffLocation: string;
  duration?: string;
  startingPrice?: number;
  priceNote?: string;
  vehicles: Vehicle[];
};

const WHATSAPP_NUMBER = "94766310358";

export default function TransferBookingPanel({
  pickupLocation,
  dropoffLocation,
  duration,
  startingPrice,
  priceNote,
  vehicles,
}: Props) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [vehicle, setVehicle] = useState(vehicles[0]?.name || "");

  function handleEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const selectedVehicle = vehicles.find(
      (item) => item.name === vehicle
    );

    const message = `
Hello Sri Lanka Elite Taxi & Tours,

I would like to inquire about a private transfer.

Pickup: ${pickupLocation}
Destination: ${dropoffLocation}
Journey Date: ${date}
Pickup Time: ${time}
Selected Vehicle: ${vehicle || "Not selected"}
Vehicle Price: ${
      selectedVehicle?.price != null
        ? `LKR ${selectedVehicle.price.toLocaleString("en-US")}`
        : "Please confirm"
    }
${duration ? `Estimated Duration: ${duration}` : ""}

Please confirm availability and the final price.

Thank you.
    `.trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <aside className="h-fit border border-gray-200 bg-white p-7 lg:sticky lg:top-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
        Plan Your Journey
      </p>

      <h2 className="mt-3 font-serif text-2xl text-[#172a43]">
        Book Your Private Transfer
      </h2>

      <p className="mt-4 text-sm leading-7 text-gray-500">
        Travel comfortably with a private transfer from{" "}
        {pickupLocation} to {dropoffLocation}.
      </p>

      {startingPrice != null && (
        <div className="mt-7 border-y border-gray-200 py-5">
          <p className="text-xs uppercase tracking-wider text-gray-400">
            Starting From
          </p>

          <p className="mt-2 font-serif text-3xl text-[#172a43]">
            LKR {startingPrice.toLocaleString("en-US")}
          </p>

          {priceNote && (
            <p className="mt-2 text-xs text-gray-500">{priceNote}</p>
          )}
        </div>
      )}

      <form onSubmit={handleEnquiry} className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Journey Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toLocaleDateString("en-CA")}
            required
            className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-[#26364a] outline-none focus:border-[#c9a96e]"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Pickup Time
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-[#26364a] outline-none focus:border-[#c9a96e]"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Select Vehicle
          </label>

          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            required
            className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-[#26364a] outline-none focus:border-[#c9a96e]"
          >
            {vehicles.length === 0 && (
              <option value="">Please enquire about vehicles</option>
            )}

            {vehicles.map((item, index) => (
              <option key={index} value={item.name}>
                {item.name}
                {item.price != null
                  ? ` - LKR ${item.price.toLocaleString("en-US")}`
                  : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3 border-t border-gray-200 pt-5 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Pickup</span>
            <span className="text-right font-medium">{pickupLocation}</span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Destination</span>
            <span className="text-right font-medium">{dropoffLocation}</span>
          </div>

          {duration && (
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Duration</span>
              <span className="text-right font-medium">{duration}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#c9a96e] px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#172a43] transition hover:bg-[#b18b4e]"
        >
          Inquire on WhatsApp
        </button>

        <p className="text-center text-xs leading-6 text-gray-400">
          Send your journey details to us via WhatsApp to confirm availability.
        </p>
      </form>
    </aside>
  );
}
