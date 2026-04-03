import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[var(--primary)] border-b border-white/10 py-4">
      
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-white">

        {/* Logo */}
        <Link href="/" className="text-xl font-semibold">
          Sri Lanka Elite taxi & Tours
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm">

          <li>
            <Link href="/tours" className="hover:text-gray-300 transition">
              Tours
            </Link>
          </li>

          <li>
            <Link href="/vehicles" className="hover:text-gray-300 transition">
              Vehicles
            </Link>
          </li>

          <li>
            <Link href="/drivers" className="hover:text-gray-300 transition">
              Drivers
            </Link>
          </li>

          <li>
            <Link href="/transfers" className="hover:text-gray-300 transition">
              Transfers
            </Link>
          </li>

          <li>
            <Link href="/pricing" className="hover:text-gray-300 transition">
              Pricing
            </Link>
          </li>

          <li>
            <Link href="/reviews" className="hover:text-[var(--accent)] transition">
              Reviews
            </Link>
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Language */}
          <button className="border border-white/30 px-3 py-1 rounded-md text-sm hover:bg-white hover:text-black transition">
            EN
          </button>

          {/* CTA Button (NEW 🔥) */}
          <Link
            href="/booking"
            className="hidden md:inline-block bg-[var(--accent)] text-black px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition"
          >
            Book Now
          </Link>

        </div>

      </div>
    </nav>
  );
}