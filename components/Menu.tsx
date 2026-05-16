const items = [
  {
    name: "Classic Alfredo Pasta",
    desc: "Creamy white sauce pasta with herbs and parmesan.",
    price: "₹349",
    image: "/food1.jpg.jpeg",
  },

  {
    name: "Margherita Pizza",
    desc: "Fresh mozzarella, basil, rich tomato sauce.",
    price: "₹499",
    image: "/food2.jpg.jpeg",
  },

  {
    name: "Loaded Chicken Burger",
    desc: "Crispy chicken, cheese, lettuce, spicy mayo.",
    price: "₹399",
    image: "/food3.jpg.jpeg",
  },

  {
    name: "Cold Coffee Delight",
    desc: "Chilled coffee blended with cream and chocolate.",
    price: "₹199",
    image: "/food4.jpg.jpeg",
  },
];

export default function Menu() {
  return (
    <section
      id="menu"
      className="py-32 px-8 bg-white text-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[5px] text-orange-600 mb-5">
            Fresh From Kitchen
          </p>

          <h2 className="text-7xl font-bold">
            Menu
          </h2>

          <p className="mt-5 text-2xl text-gray-600">
            Crafted fresh daily with premium ingredients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {items.map((item, index) => (
            <div
              key={index}
              className="bg-[#f5f1eb] rounded-3xl p-10 shadow-lg hover:-translate-y-2 transition border border-gray-200"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover rounded-2xl mb-6"
              />

              <div className="flex justify-between items-start mb-5">
                <h3 className="text-3xl font-bold">
                  {item.name}
                </h3>

                <span className="text-orange-600 text-2xl font-bold">
                  {item.price}
                </span>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}