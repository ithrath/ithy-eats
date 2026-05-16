"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      <div className="w-full h-full bg-black/50 flex items-center">
        <div className="max-w-6xl mx-auto px-8 text-white">

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-bold leading-tight max-w-4xl"
          >
            Flavourful cafe eats made fresh daily.
          </motion.h1>

          <p className="mt-8 text-xl max-w-3xl text-gray-200 leading-relaxed">
            Tucked away in the heart of Bengaluru, Ithy Eats serves up
            delicious cafe-style comfort food crafted with fresh ingredients
            and a whole lot of love.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition">
              View Menu
            </button>

            <button className="border border-white px-8 py-4 rounded-full text-lg hover:bg-white hover:text-black transition">
              +91 91647 68057
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}