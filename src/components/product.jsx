import React from "react";
import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";
import product4 from "../assets/product4.png";
import fish from "../assets/fish.svg";
import hamir from "../assets/hamir.svg";
import karam from "../assets/karam.svg";
import meat from "../assets/meat.svg";
import orange from "../assets/orange.svg";
import pasta from "../assets/pasta.svg";
import sweet from "../assets/sweet.svg";

const products = [
  {
    id: 1,
    titleEN: "Fresh Vegetable",
    titleUZ: "Yangi sabzavot",
    oldPrice: "$40.00",
    price: "$30.00",
    weight: "1kg",
    img: product1,
  },
  {
    id: 2,
    titleEN: "Bakery Bread Viennoiserie",
    titleUZ: "Non mahsulotlari",
    oldPrice: "$40.00",
    price: "$30.00",
    weight: "1kg",
    img: product2,
  },
  {
    id: 3,
    titleEN: "Ice Cream Cones Sundae",
    titleUZ: "Muzqaymoq",
    oldPrice: "$20.00",
    price: "$15.00",
    weight: "450ml",
    img: product3,
  },
  {
    id: 4,
    titleEN: "Papaya Seed Auglis Fruit",
    titleUZ: "Papayya mevalari",
    oldPrice: "$45.00",
    price: "$35.00",
    weight: "1.5kg",
    img: product4,
  },
];

const categories = {
  EN: ["Fruits", "Vegetables", "Semi-finished", "Bakery", "Meat", "Pasta", "Sweets"],
  UZ: ["Mevalar", "Sabzavotlar", "Yarim tayyor", "Non mahsulotlari", "Go‘sht", "Pasta", "Shirinliklar"],
};

const Product = ({ lang }) => {
  return (
    <section className="px-8 py-16 bg-gray-50">
      <div className="containers max-w-6xl mx-auto">
        {/* Categories */}
        <div className="px-8 mb-[50px] bg-gray-50">
          <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-6">
            {[orange, karam, fish, hamir, meat, pasta, sweet].map((icon, i) => (
              <div
                key={i}
                className="flex flex-col items-center bg-white rounded-lg shadow-md p-4 transition-transform duration-300 hover:scale-105 group"
              >
                <img
                  src={icon}
                  alt={categories[lang][i]}
                  className="w-16 h-16 object-contain transition-transform duration-500 group-hover:rotate-12"
                />
                <p className="mt-3 font-semibold text-gray-700">
                  {categories[lang][i]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl text-center font-bold mb-10 text-gray-900">
          {lang === "EN" ? "New Products" : "Yangi Mahsulotlar"}
        </h2>

        {/* Products */}
        <div className="grid md:grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <img
                src={item.img}
                alt={lang === "EN" ? item.titleEN : item.titleUZ}
                className="w-full h-66 object-cover"
              />
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-semibold text-gray-800">
                  {lang === "EN" ? item.titleEN : item.titleUZ}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="line-through text-gray-400">
                    {item.oldPrice}
                  </span>
                  <span className="text-pink-500 font-bold">{item.price}</span>
                </div>
                <p className="text-sm text-gray-500">{item.weight}</p>
                <button className="mt-4 w-full bg-pink-500 text-white py-2 rounded-lg font-semibold transition-transform duration-300 hover:scale-105">
                  {lang === "EN" ? "Order Now" : "Buyurtma berish"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
