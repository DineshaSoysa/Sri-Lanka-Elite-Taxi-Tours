export default function Navbar() {
  return (
    //<nav className="fixed top-0 left-0 w-full z-50 bg-[#0f172a] border-b border-white/10 py-5">
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0b2545] py-4">
      <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between text-white">
        
        {/* Logo */}
        <h1 className="text-xl font-semibold">
          SriLanka Rides
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm">
          <li className="cursor-pointer hover:text-gray-300">Tours</li>
          <li className="cursor-pointer hover:text-gray-300">Vehicles</li>
          <li className="cursor-pointer hover:text-gray-300">Drivers</li>
          <li className="cursor-pointer hover:text-gray-300">Transfers</li>
          <li className="cursor-pointer hover:text-gray-300">Pricing</li>
          <li className="cursor-pointer hover:text-gray-300">Reviews</li>
        </ul>

        {/* Language Button */}
        <button className="border border-white/30 px-3 py-1 rounded-md text-sm hover:bg-white hover:text-black transition">
          EN
        </button>

      </div>
    </nav>
  );
}