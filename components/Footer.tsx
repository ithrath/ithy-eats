export default function Footer() {
  return (
    <footer className="bg-[#111] text-white py-16 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">

        <div>
          <h2 className="text-4xl font-bold mb-5">
            Ithy Eats
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Tucked away in the heart of Bengaluru,
            Ithy Eats serves up delicious cafe-style
            comfort food crafted with fresh ingredients
            and a whole lot of love.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-5">
            Navigate
          </h3>

          <div className="space-y-3 text-gray-400">
            <p>Hours</p>
            <p>Menu</p>
            <p>Gallery</p>
            <p>Contact</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-5">
            Contact
          </h3>

          <div className="space-y-3 text-gray-400">
            <p>Bengaluru, India</p>
            <p>+91 91647 68057</p>
            <p>ithyeats@gmail.com</p>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-14 pt-8 text-center text-gray-500">
        © 2026 Ithy Eats. All rights reserved.
      </div>
    </footer>
  );
}