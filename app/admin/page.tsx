"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {

  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
    } else {
      setBookings(data || []);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-6xl font-bold mb-10">
        Admin Dashboard
      </h1>

      <div className="grid gap-6">

        {bookings.map((booking) => (

          <div
            key={booking.id}
            className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6"
          >

            <h2 className="text-3xl font-bold mb-3">
              {booking.name}
            </h2>

            <div className="space-y-2 text-gray-300">

              <p>Email: {booking.email}</p>

              <p>Date: {booking.booking_date}</p>

              <p>Time: {booking.booking_time}</p>

              <p>Guests: {booking.guests}</p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}