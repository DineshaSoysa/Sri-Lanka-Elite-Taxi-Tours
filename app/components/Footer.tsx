
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0b1e3a] text-white">

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-[1200px] px-6 py-14 md:py-16">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* BRAND */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="text-xl font-bold tracking-wide text-white">
                Sri Lanka Elite
              </h2>
              <p className="text-sm font-medium tracking-wider text-[#e5bd52]">
                TAXI & TOURS
              </p>
            </Link>

            <div className="mt-4 h-1 w-12 rounded-full bg-[#e5bd52]" />

            <p className="mt-5 text-sm leading-7 text-gray-300">
              Discover Sri Lanka with comfort and confidence.
              We offer private tours, airport transfers and
              personalised travel experiences with trusted local drivers.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <a href="#" className="transition hover:text-[#e5bd52]">
                Facebook
              </a>
              <a href="#" className="transition hover:text-[#e5bd52]">
                Instagram
              </a>
              <a href="#" className="transition hover:text-[#e5bd52]">
                TripAdvisor
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link href="/" className="transition hover:text-[#e5bd52]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tours" className="transition hover:text-[#e5bd52]">
                  Tours
                </Link>
              </li>
              <li>
                <Link href="/activities" className="transition hover:text-[#e5bd52]">
                  Activities
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="transition hover:text-[#e5bd52]">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/#about" className="transition hover:text-[#e5bd52]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-[#e5bd52]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Our Services
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>Airport Transfers</li>
              <li>Private Tours</li>
              <li>Wildlife Safaris</li>
              <li>Custom Itineraries</li>
              <li>Hotel Pickup</li>
              <li>Private Transportation</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Get in Touch
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-[#e5bd52]">📍</span>
                <span>Sri Lanka</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-[#e5bd52]">☎</span>
                <a href="tel:+94766940563" className="transition hover:text-[#e5bd52]">
                  +94 766 940 563
                </a>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-[#e5bd52]">✉</span>
                <a
                  href="mailto:info@srilankarides.com"
                  className="break-all transition hover:text-[#e5bd52]"
                >
                  info@srilankarides.com
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/94766940563"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#e5bd52] px-5 py-3 text-sm font-bold text-[#10243c] transition hover:bg-[#f1d477]"
            >
              Chat on WhatsApp
              <span>→</span>
            </a>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-gray-400 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Sri Lanka Elite Taxi & Tours.
            All rights reserved.
          </p>

          <p className="text-gray-500">
            Explore Sri Lanka. Travel with confidence.
          </p>
        </div>
      </div>

    </footer>
  );
}
