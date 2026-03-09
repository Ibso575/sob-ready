import React from "react";
import heroimg from "../assets/heroimg.png";

const content = {
  EN: {
    title: "All You Need For Perfect Breakfast",
    category:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
    shop: "Buy now",
    shop2: "See more",
  },
  UZ: {
    title: "Sizga shunchaki mukammal nonushta kerak",
    category:
      "Bu matn aslida dizayn va layoutlarni sinash uchun ishlatiladigan “dummy text” bo‘lib, mazmuni yo‘q, faqat shaklni to‘ldirish uchun qo‘yiladi.",
    shop: "Sotib olish",
    shop2: "Batafsil",
  },
};

const Hero = ({ lang }) => {
  return (
    <section className="bg-white flex items-center justify-center px-8 py-16">
      <div className="containers">
        <div className="max-w-6xl grid md:grid-cols-2 gap-10 items-center">
          {/* Left text part */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              {content[lang].title}
            </h1>
            <p className="text-gray-600">{content[lang].category}</p>
            <div className="flex gap-4">
              <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold transition-transform duration-300 hover:scale-105">
                {content[lang].shop}
              </button>
              <button className="border border-pink-500 text-pink-500 px-6 py-3 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 hover:bg-pink-50">
                {content[lang].shop2}
              </button>
            </div>
          </div>

          {/* Right image part */}
          <div className="flex justify-center">
            <img src={heroimg} alt="Breakfast" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
