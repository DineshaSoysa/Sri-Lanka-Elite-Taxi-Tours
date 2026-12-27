
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Tours", href: "/tours" },
    { label: "Activities", href: "/activities" },
    { label: "Vehicles", href: "#" },
    { label: "Drivers", href: "#" },
    { label: "Transfers", href: "/onedaytransfers" },
    { label: "Pricing", href: "#" },
    { label: "Reviews", href: "/reviews" },
  ];

  const isActive = (href: string) => {
    if (href === "#") return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#101f35] text-white shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 lg:px-10">

        {/* LOGO */}
        <Link
          href="/"
          className="shrink-0 font-serif text-lg tracking-wide text-white md:text-xl"
        >
          Sri Lanka <span className="text-[#d2b477]">Elite</span>
          <span className="ml-1 hidden text-xs font-normal tracking-wide text-gray-300 sm:inline">
            Taxi & Tours
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative py-2 text-[13px] tracking-wide transition-colors duration-200 hover:text-[#d2b477]
                ${
                  isActive(item.href)
                    ? "text-[#d2b477] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#d2b477]"
                    : "text-gray-100"
                }`}
            >
              {item.label}
            </Link>
          ))}

          <a
            href="https://wa.me/94766310358"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 bg-[#d2b477] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#101f35] transition-colors duration-200 hover:bg-white"
          >
            Book Now
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="text-2xl text-[#d2b477] lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-white/10 bg-[#101f35] px-6 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`border-b border-white/10 py-3 text-sm transition-colors hover:text-[#d2b477]
                  ${
                    isActive(item.href)
                      ? "text-[#d2b477]"
                      : "text-gray-100"
                  }`}
              >
                {item.label}
              </Link>
            ))}

            <a
              href="https://wa.me/94766310358"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 bg-[#d2b477] px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-[#101f35] transition hover:bg-white"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
