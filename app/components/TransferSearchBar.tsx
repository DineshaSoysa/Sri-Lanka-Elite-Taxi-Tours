
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Transfer = {
  slug: string;
  pickupLocation: string;
  dropoffLocation: string;
};

type Props = {
  transfers: Transfer[];
};

export default function TransferSearchBar({ transfers }: Props) {
  const router = useRouter();

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalize = (value: string) =>
      value.trim().toLowerCase().replace(/\s+/g, " ");

    const match = transfers.find(
      (item) =>
        normalize(item.pickupLocation).includes(normalize(pickup)) &&
        normalize(item.dropoffLocation).includes(normalize(dropoff))
    );

    if (match) {
      router.push(`/onedaytransfers/${match.slug}`);
      return;
    }

    const message = `
Hello Sri Lanka Elite Taxi & Tours,

I would like to inquire about a private transfer.

Pickup Location: ${pickup}
Drop-off Location: ${dropoff}
Journey Date: ${date}
Passengers: ${passengers}

Please let me know the availability and price.

Thank you.
    `.trim();

    window.open(
      `https://wa.me/94766310358?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="relative z-10 mx-auto -mt-2 max-w-7xl px-6">
      <form
        onSubmit={handleSearch}
        className="grid gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-lg md:grid-cols-2 lg:grid-cols-[1.5fr_1.5fr_1fr_0.8fr_auto] lg:items-end lg:p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#172a43]">
            Pickup Location
          </label>
          <input
            list="pickup-locations"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="e.g. Airport (CMB)"
            required
            className="w-full rounded-md border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#c9a96e]"
          />
          <datalist id="pickup-locations">
            {transfers.map((item, index) => (
              <option key={index} value={item.pickupLocation} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#172a43]">
            Drop-off Location
          </label>
          <input
            list="dropoff-locations"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            placeholder="e.g. Ella"
            required
            className="w-full rounded-md border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#c9a96e]"
          />
          <datalist id="dropoff-locations">
            {transfers.map((item, index) => (
              <option key={index} value={item.dropoffLocation} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#172a43]">
            Journey Date
          </label>
          <input
            type="date"
            value={date}
            min={new Date().toLocaleDateString("en-CA")}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-md border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#c9a96e]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#172a43]">
            Passengers
          </label>
          <select
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#c9a96e]"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
              <option key={number} value={number}>
                {number}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-md bg-[#e5bd52] px-6 py-3 text-sm font-semibold text-[#10243c] transition hover:bg-[#f1d477]"
        >
          Search Transfer
          <span>→</span>
        </button>
      </form>
    </section>
  );
}
