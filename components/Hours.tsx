export default function Hours() {
  return (
    <section
      id="hours"
      className="py-32 px-8 bg-[#f5f1eb] text-black"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">

        <div>
          <p className="uppercase tracking-[5px] text-orange-600 mb-5">
            Visit Us
          </p>

          <h2 className="text-6xl font-bold mb-10">
            Hours
          </h2>

          <div className="space-y-8 text-xl">

            <div className="flex justify-between border-b border-gray-300 pb-4">
              <span>Monday–Thursday</span>
              <span>11:00 AM – 9:30 PM</span>
            </div>

            <div className="flex justify-between border-b border-gray-300 pb-4">
              <span>Friday–Saturday</span>
              <span>11:00 AM – 10:30 PM</span>
            </div>

            <div className="flex justify-between border-b border-gray-300 pb-4">
              <span>Sunday</span>
              <span>12:00 PM – 8:00 PM</span>
            </div>

          </div>
        </div>

        <div>
          <p className="uppercase tracking-[5px] text-orange-600 mb-5">
            Contact
          </p>

          <h2 className="text-6xl font-bold mb-10">
            Find Us
          </h2>

          <div className="space-y-6 text-xl">
            <p>Bengaluru, India</p>

            <p>+91 91647 68057</p>

            <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full transition shadow-lg">
              Get Directions
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}