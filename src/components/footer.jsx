import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaBehance,
  FaDribbble
} from "react-icons/fa";

import applepay from "../assets/applepay.png";
import googlepay from "../assets/googlepay.png";
import visa from "../assets/visa.png";
import mastercard from "../assets/mastercard.png";

const content = {
  EN: {
    slogan: "Sophisticated simplicity for the independent mind.",
    help: "Help & Information",
    about: "About Us",
    categories: "Categories",
    helpLinks: ["Pagination", "Terms & Conditions", "Contact", "Home page", "Term of use"],
    aboutLinks: ["Help Center", "Address Store", "Privacy Policy", "Receivers & Amplifiers", "Clothings"],
    categoryLinks: ["Delivery", "Legal Notice", "Documentation", "Secure payment"],
    copyright: "© Copyright 2022 | Woodbar By Graphicraz."
  },
  UZ: {
    slogan: "Mustaqil fikr uchun sodda va nafislik.",
    help: "Yordam va Ma’lumot",
    about: "Biz haqimizda",
    categories: "Kategoriyalar",
    helpLinks: ["Sahifalash", "Qoidalar va Shartlar", "Aloqa", "Bosh sahifa", "Foydalanish shartlari"],
    aboutLinks: ["Yordam markazi", "Do‘kon manzili", "Maxfiylik siyosati", "Qabul qiluvchilar va kuchaytirgichlar", "Kiyim-kechak"],
    categoryLinks: ["Yetkazib berish", "Huquqiy eslatma", "Hujjatlar", "Xavfsiz to‘lov"],
    copyright: "© Mualliflik huquqi 2022 | Woodbar Graphicraz tomonidan."
  }
};

export default function Footer({ lang }) {
  return (
    <footer className="bg-gray-200 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* TOP */}
        <div className="grid md:grid-cols-4 gap-10">

          {/* LOGO */}
          <div>
            <h2 className="text-2xl font-bold">
              <span className="text-red-500">SOB</span> READY
            </h2>
            <p className="text-gray-500 text-sm mt-4">
              {content[lang].slogan}
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-6 text-gray-500 text-lg">
              <a href="https://facebook.com" target="_blank" className="hover:text-red-500 transition"><FaFacebookF /></a>
              <a href="https://linkedin.com" target="_blank" className="hover:text-red-500 transition"><FaLinkedinIn /></a>
              <a href="https://instagram.com" target="_blank" className="hover:text-red-500 transition"><FaInstagram /></a>
              <a href="https://behance.net" target="_blank" className="hover:text-red-500 transition"><FaBehance /></a>
              <a href="https://dribbble.com" target="_blank" className="hover:text-red-500 transition"><FaDribbble /></a>
            </div>
          </div>

          {/* HELP */}
          <div>
            <h3 className="font-semibold mb-4">{content[lang].help}</h3>
            <ul className="space-y-2 text-gray-500 text-sm">
              {content[lang].helpLinks.map((link, i) => (
                <li key={i}><a href="#" className="hover:text-red-500 transition">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* ABOUT */}
          <div>
            <h3 className="font-semibold mb-4">{content[lang].about}</h3>
            <ul className="space-y-2 text-gray-500 text-sm">
              {content[lang].aboutLinks.map((link, i) => (
                <li key={i}><a href="#" className="hover:text-red-500 transition">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="font-semibold mb-4">{content[lang].categories}</h3>
            <ul className="space-y-2 text-gray-500 text-sm">
              {content[lang].categoryLinks.map((link, i) => (
                <li key={i}><a href="#" className="hover:text-red-500 transition">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex justify-between items-center mt-12 border-t pt-6">
          <p className="text-gray-500 text-sm">{content[lang].copyright}</p>
          <div className="flex items-center gap-4">
            <img src={applepay} alt="applepay" className="h-6 hover:scale-110 transition" />
            <img src={googlepay} alt="googlepay" className="h-6 hover:scale-110 transition" />
            <img src={visa} alt="visa" className="h-6 hover:scale-110 transition" />
            <img src={mastercard} alt="mastercard" className="h-6 hover:scale-110 transition" />
          </div>
        </div>
      </div>
    </footer>
  );
}
