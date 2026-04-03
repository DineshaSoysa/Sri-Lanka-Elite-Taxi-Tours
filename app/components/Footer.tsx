export default function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-[var(--text-muted)] pt-16 pb-8 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-white text-xl font-semibold">
            SriLanka Rides
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
            Private driver tours, airport transfers, and vehicle rentals across Sri Lanka.
            Travel comfortably with trusted local drivers.
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-6 text-sm">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">WhatsApp</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-medium mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition">Tours</a></li>
            <li><a href="#" className="hover:text-white transition">Vehicles</a></li>
            <li><a href="#" className="hover:text-white transition">Drivers</a></li>
            <li><a href="#" className="hover:text-white transition">Pricing</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-medium mb-4">Services</h3>
          <ul className="space-y-3 text-sm">
            <li>Airport Transfers</li>
            <li>Private Tours</li>
            <li>Custom Itineraries</li>
            <li>Hotel Pickup</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-medium mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li>📍 Sri Lanka</li>
            <li>📞 +94 766 940 563</li>
            <li>✉️ info@srilankarides.com</li>
          </ul>

          {/* CTA */}
          <a
            href="https://wa.me/94766940563"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-5 bg-[var(--accent)] text-black px-5 py-2 rounded-md text-sm font-medium hover:opacity-90 transition"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-[var(--text-muted)]">
        © {new Date().getFullYear()} SriLanka Rides. All rights reserved.
      </div>

    </footer>
  );
}