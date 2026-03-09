import React from "react";
import serviceimg from "../assets/service-img.png";

const content = {
  EN: {
    title: "Our Special Service Fresh Beef",
    desc: "We provide fresh beef with free delivery and special service for our customers.",
    oldPrice: "$20.00",
    price: "$18.00",
    button: "SHOP NOW",
  },
  UZ: {
    title: "Bizning maxsus xizmatimiz - Yangi mol go‘shti",
    desc: "Biz mijozlarimizga bepul yetkazib berish va maxsus xizmat bilan yangi mol go‘shti taqdim etamiz.",
    oldPrice: "$20.00",
    price: "$18.00",
    button: "HOZIR SOTIB OLISH",
  },
};

const ServiceSection = ({ lang }) => {
  return (
    <section className="px-8 py-16 bg-gray-50">
      <div className="containers mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Chap taraf - rasm */}
        <div className="flex justify-center">
          <img
            src={serviceimg}
            alt="Fresh Beef"
            className="w-full max-w-md rounded-lg transition-transform duration-500 hover:scale-105 hover:rotate-3"
          />
        </div>

        {/* O'ng taraf - yozuv */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">
            {content[lang].title}
          </h2>
          <p className="text-gray-600">{content[lang].desc}</p>
          <div className="flex items-center gap-3">
            <span className="line-through text-gray-400">{content[lang].oldPrice}</span>
            <span className="text-pink-500 font-bold">{content[lang].price}</span>
          </div>
          <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold transition-transform duration-300 hover:scale-105">
            {content[lang].button}
          </button>
        </div>

      </div>
    </section>
  );
};

export default ServiceSection;
