const images = [
  "/gallery1.png",
  "/gallery2.png",
  "/gallery3.png",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-32 px-8 bg-[#f5f1eb] text-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[5px] text-orange-600 mb-5">
            Our Space
          </p>

          <h2 className="text-7xl font-bold">
            Gallery
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl shadow-xl"
            >

              <img
                src={img}
                alt="Gallery"
                className="w-full h-[450px] object-cover hover:scale-110 transition duration-500"
              />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}