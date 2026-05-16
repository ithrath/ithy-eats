"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Booking() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    booking_date: "",
    booking_time: "",
    guests: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const { data, error } = await supabase
      .from("bookings")
      .insert([form]);

    if (error) {
      alert(JSON.stringify(error));
      console.log(error);
    } else {
      alert("Table booked successfully 😎🔥");

      setForm({
        name: "",
        email: "",
        booking_date: "",
        booking_time: "",
        guests: "",
      });
    }
  };

  return (
    <section
      id="booking"
      className="py-32 px-8 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[5px] text-orange-500 mb-5">
            Reservation
          </p>

          <h2 className="text-7xl font-bold">
            Book a Table
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-8"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-4"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-4"
          />

          <input
            type="date"
            name="booking_date"
            value={form.booking_date}
            onChange={handleChange}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-4"
          />

          <input
            type="time"
            name="booking_time"
            value={form.booking_time}
            onChange={handleChange}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-4"
          />

          <input
            type="number"
            name="guests"
            placeholder="Guests"
            value={form.guests}
            onChange={handleChange}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-4"
          />

          <button
            type="submit"
            className="bg-orange-500 text-black font-bold rounded-xl px-6 py-4 hover:bg-orange-600 transition"
          >
            Book Now
          </button>

        </form>
      </div>
    </section>
  );
}