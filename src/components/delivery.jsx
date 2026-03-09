import React from "react";
import { FaTruck, FaLeaf } from "react-icons/fa";
import deliveryimg from "../assets/deliveryimg.png";

const content = {
  EN: {
    title: "Fresh Product Directly To Your Door With Free Delivery",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.",
    truck: "Free Delivery For All Orders",
    leaf: "Only Fresh Food",
    button: "Find Now",
  },
  UZ: {
    title: "Yangi mahsulotlar eshigingizgacha bepul yetkazib beriladi",
    desc: "Lorem Ipsum matnining ko‘plab variantlari mavjud, ammo ularning aksariyati hazil qo‘shilishi yoki o‘zgartirilishi orqali buzilgan.",
    truck: "Barcha buyurtmalar uchun bepul yetkazib berish",
    leaf: "Faqat yangi oziq-ovqat",
    button: "Toping",
  },
};

const DeliverySection = ({ lang }) => {
  return (
    <section className="px-8 py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Chap taraf - rasm */}
        <div className="flex justify-center">
          <img
            src={deliveryimg}
            alt="Fresh Product"
            className="w-full max-w-md rounded-lg shadow-lg transition-transform duration-500 hover:scale-105 hover:rotate-3"
          />
        </div>

        {/* O'ng taraf - content */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 leading-snug">
            {content[lang].title}
          </h2>
          <p className="text-gray-600">{content[lang].desc}</p>

          {/* Icon list */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <FaTruck className="text-pink-500 text-xl" />
              <span className="text-gray-700 font-medium">{content[lang].truck}</span>
            </div>
            <div className="flex items-center gap-3">
              <FaLeaf className="text-pink-500 text-xl" />
              <span className="text-gray-700 font-medium">{content[lang].leaf}</span>
            </div>
          </div>

          <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold transition-transform duration-300 hover:scale-105">
            {content[lang].button}
          </button>
        </div>

      </div>
    </section>
  );
};

export default DeliverySection;
