"use client";

import foodItems from "@/components/FoodData";
import Image from "next/image";

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-[#f5f1eb] px-8 py-20">

      <div className="max-w-7xl mx-auto">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[5px] text-orange-600 mb-4">
            Online Ordering
          </p>

          <h1 className="text-7xl font-bold text-black">
            Order Your Favorites
          </h1>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {foodItems.map((food) => (

            <div
              key={food.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
            >

              <div className="relative h-80">

                <Image
                  src={food.image}
                  alt={food.name}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-8">

                <h2 className="text-3xl font-bold mb-3 text-black">
                  {food.name}
                </h2>

                <p className="text-2xl text-orange-600 mb-6">
                  {food.price}
                </p>

                <button
                  className="w-full bg-black text-white py-4 rounded-full hover:bg-orange-600 transition"
                >
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}