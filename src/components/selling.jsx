import React from "react";
import { FaFire } from "react-icons/fa";
import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";
import product4 from "../assets/product4.png";

const products = [
  {
    id: 1,
    titleEN: "Bakery Bread",
    titleUZ: "Non mahsulotlari",
    oldPrice: "$40.00",
    price: "$30.00",
    weight: "1kg",
    img: product2,
  },
  {
    id: 2,
    titleEN: "Ice Cream Cones",
    titleUZ: "Muzqaymoq",
    oldPrice: "$20.00",
    price: "$15.00",
    weight: "450ml",
    img: product3,
  },
  {
    id: 3,
    titleEN: "Fresh Vegetables",
    titleUZ: "Yangi sabzavotlar",
    oldPrice: "$25.00",
    price: "$15.00",
    weight: "1.5kg",
    img: product1,
  },
  {
    id: 4,
    titleEN: "Papaya Seed",
    titleUZ: "Papayya urug‘i",
    oldPrice: "$45.00",
    price: "$35.00",
    weight: "1.5kg",
    img: product4,
  },
];

const BestSelling = ({ lang }) => {
  return (
    <section className="px-8 py-16 bg-[#F7F7F7]">
      <div className="containers mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
          {lang === "EN" ? "Best Selling Products" : "Eng ko‘p sotilgan mahsulotlar"}
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 group"
            >
              <img
                src={item.img}
                alt={lang === "EN" ? item.titleEN : item.titleUZ}
                className="w-full h-76 transition-transform duration-500 group-hover:rotate-3"
              />
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <FaFire className="text-pink-500" />
                  {lang === "EN" ? item.titleEN : item.titleUZ}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="line-through text-gray-400">
                    {item.oldPrice}
                  </span>
                  <span className="text-pink-500 font-bold">{item.price}</span>
                </div>
                <p className="text-sm text-gray-500">{item.weight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
