"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-[#0b1e3a] text-white z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div className="font-semibold text-lg">
          Sri Lanka Elite taxi & Tours
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 items-center">
          <Link href="/tours">Tours</Link>
          <Link href="#">Vehicles</Link>
          <Link href="#">Drivers</Link>
          <Link href="#">Transfers</Link>
          <Link href="#">Pricing</Link>
          <Link href="/reviews">Reviews</Link>

          <button className="bg-green-500 px-4 py-2 rounded-lg text-sm">
            Book Now
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-[#0b1e3a] px-6 pb-4 flex flex-col gap-4">
          <Link href="/tours" onClick={() => setOpen(false)}>Tours</Link>
          <Link href="#" onClick={() => setOpen(false)}>Vehicles</Link>
          <Link href="#" onClick={() => setOpen(false)}>Drivers</Link>
          <Link href="#" onClick={() => setOpen(false)}>Transfers</Link>
          <Link href="#" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/reviews" onClick={() => setOpen(false)}>Reviews</Link>

          <button className="bg-green-500 px-4 py-2 rounded-lg text-sm">
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}