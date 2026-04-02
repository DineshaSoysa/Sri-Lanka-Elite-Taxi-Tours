export default function Footer() {
  return (
    <footer className="bg-[#0b1e3a] text-gray-300 pt-16 pb-8 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-white text-xl font-semibold">
            SriLanka Rides
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Private driver tours, airport transfers, and vehicle rentals across Sri Lanka.
            Travel comfortably with trusted local drivers.
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-white">Facebook</a>
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">WhatsApp</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-medium mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white">Tours</a></li>
            <li><a href="#" className="hover:text-white">Vehicles</a></li>
            <li><a href="#" className="hover:text-white">Drivers</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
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
            className="inline-block mt-5 bg-[#7ea4c4] text-black px-5 py-2 rounded-md text-sm font-medium hover:bg-[#6b93b3] transition"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} SriLanka Rides. All rights reserved.
      </div>

    </footer>
  );
}