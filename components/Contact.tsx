export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-8 bg-[#f5f1eb] text-black"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">

        <div>

          <p className="uppercase tracking-[5px] text-orange-600 mb-5">
            Contact Us
          </p>

          <h2 className="text-7xl font-bold mb-10">
            Visit Ithy Eats
          </h2>

          <div className="space-y-6 text-xl text-gray-700">

            <p>
              Bengaluru, India
            </p>

            <p>
              +91 91647 68057
            </p>

            <p>
              ithyeats@gmail.com
            </p>

            <p>
              Monday–Thursday:
              11:00 AM – 9:30 PM
            </p>

            <p>
              Friday–Saturday:
              11:00 AM – 10:30 PM
            </p>

            <p>
              Sunday:
              12:00 PM – 8:00 PM
            </p>

          </div>

        </div>

        <div className="rounded-3xl overflow-hidden shadow-2xl">

          <iframe
            src="https://maps.google.com/maps?q=Bengaluru&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="500"
            loading="lazy"
          />

        </div>

      </div>
    </section>
  );
}