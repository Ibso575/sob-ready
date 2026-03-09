import { Star } from "lucide-react";

const products = [
  {
    nameEN: "Low Fat Peanut Oil",
    nameUZ: "Past yog‘li yer yong‘oq moyi",
    old: "$25.00",
    price: "$20.00",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  },
  {
    nameEN: "Prime Beef",
    nameUZ: "Yuqori sifatli mol go‘shti",
    old: "$35.00",
    price: "$28.00",
    img: "https://images.unsplash.com/photo-1603048719539-9ecb8b2c2f9b",
  },
  {
    nameEN: "Mulberry",
    nameUZ: "Tut mevalari",
    old: "$25.00",
    price: "$20.00",
    img: "https://images.unsplash.com/photo-1592928303267-4f5fba1dd2c1",
  },
  {
    nameEN: "Coconut Milk",
    nameUZ: "Kokos suti",
    old: "$8.00",
    price: "$6.00",
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
  },
  {
    nameEN: "Cream Cake",
    nameUZ: "Kremli tort",
    old: "$17.00",
    price: "$12.00",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  },
  {
    nameEN: "Crown Daisy",
    nameUZ: "Xrizantema",
    old: "$22.00",
    price: "$15.00",
    img: "https://images.unsplash.com/photo-1506806732259-39c2d0268443",
  },
  {
    nameEN: "Delicious Milk",
    nameUZ: "Mazali sut",
    old: "$12.00",
    price: "$8.00",
    img: "https://images.unsplash.com/photo-1563636619-e9143da7973b",
  },
  {
    nameEN: "Fresh Apple",
    nameUZ: "Yangi olma",
    old: "$12.00",
    price: "$8.00",
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    nameEN: "Chicken Meat",
    nameUZ: "Tovuq go‘shti",
    old: "$15.00",
    price: "$10.00",
    img: "https://images.unsplash.com/photo-1604908811978-3c7d1d3e7c2a",
  },
  {
    nameEN: "Fresh Fish",
    nameUZ: "Yangi baliq",
    old: "$18.00",
    price: "$12.00",
    img: "https://images.unsplash.com/photo-1611171711912-4e6d46ee3665",
  },
  {
    nameEN: "Mix Ready Juc",
    nameUZ: "Aralash sharbat",
    old: "$15.00",
    price: "$8.00",
    img: "https://images.unsplash.com/photo-1577805947697-89e18249d767",
  },
  {
    nameEN: "Kiwifruit Food",
    nameUZ: "Kivi mevalari",
    old: "$8.00",
    price: "$5.00",
    img: "https://images.unsplash.com/photo-1585059895524-72359e06133a",
  },
];

const categories = {
  EN: ["Fruits", "Vegetable", "Meal", "Milk", "Cakes", "Drinks"],
  UZ: ["Mevalar", "Sabzavotlar", "Taomlar", "Sut", "Tortlar", "Ichimliklar"],
};

export default function BestSelling({ lang }) {
  return (
    <div className="bg-gray-100 py-16">
      <div className="containers mx-auto">

        {/* title */}
        <h2 className="text-center text-2xl font-semibold mb-8">
          {lang === "EN" ? "— Best Selling —" : "— Eng ko‘p sotilgan —"}
        </h2>

        {/* category */}
        <div className="flex justify-center gap-6 text-gray-600 mb-10">
          {categories[lang].map((cat, i) => (
            <span
              key={i}
              className={`${
                i === 0 ? "text-red-500 border-b-2 border-red-500 pb-1" : ""
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* cards */}
        <div className="grid rounded-md grid-cols-3 gap-6">
          {products.map((item, index) => (
            <div
              key={index}
              className="flex items-center w-[300px] rounded-md gap-4 bg-white p-4 shadow-sm hover:shadow-md transition"
            >
              {/* image */}
              <img
                src={item.img}
                alt={lang === "EN" ? item.nameEN : item.nameUZ}
                className="w-20 h-20 object-cover rounded-md transition-transform duration-500 hover:rotate-12"
              />

              {/* content */}
              <div>
                <h3 className="text-gray-700 text-sm font-medium">
                  {lang === "EN" ? item.nameEN : item.nameUZ}
                </h3>

                <div className="flex gap-2 text-sm">
                  <span className="line-through text-gray-400">{item.old}</span>
                  <span className="text-red-500 font-semibold">{item.price}</span>
                </div>

                <button className="border mb-[14px] border-red-500 text-red-500 px-3 py-1 text-sm mt-2 hover:bg-red-500 hover:text-white transition">
                  {lang === "EN" ? "Buy Now" : "Sotib olish"}
                </button>

                {/* stars */}
                <div className="flex text-red-500 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
