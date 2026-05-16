export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#f5f1eb]/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        
        <h1 className="text-3xl font-bold tracking-wide text-black">
          Ithy Eats
        </h1>

        <div className="flex gap-10 text-lg font-medium text-black">
          <a href="#hours" className="hover:text-orange-600 transition">
            Hours
          </a>

          <a href="#menu" className="hover:text-orange-600 transition">
            Menu
          </a>

          <a href="#gallery" className="hover:text-orange-600 transition">
            Gallery
          </a>

          <a href="#contact" className="hover:text-orange-600 transition">
            Contact
          </a>
        </div>

        <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-full transition shadow-lg">
          Call Now
        </button>

      </div>
    </nav>
  );
}