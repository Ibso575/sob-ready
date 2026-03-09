import { useState, useEffect } from "react";
import {
  FaUser,
  FaShoppingCart,
  FaMoon,
  FaSun,
  FaGlobe
} from "react-icons/fa";

export default function Header({ lang, setLang }) {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // translation object
  const text = {
    EN: {
      home: "Home",
      category: "Category",
      shop: "Shop",
      blog: "Blog",
      page: "Page"
    },
    UZ: {
      home: "Bosh sahifa",
      category: "Kategoriya",
      shop: "Do‘kon",
      blog: "Blog",
      page: "Sahifa"
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const changeLang = () => {
    setLang(lang === "EN" ? "UZ" : "EN");
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm transition">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* LOGO */}
        <div className="text-2xl font-bold cursor-pointer">
          <span className="text-red-500">SOB</span>
          <span className="text-black dark:text-white ml-1">READY</span>
        </div>

        {/* MENU */}
        <nav className="flex gap-8 text-gray-700 dark:text-gray-200 font-medium">
          <a className="hover:text-red-500 transition cursor-pointer">
            {text[lang].home}
          </a>
          <a className="hover:text-red-500 transition cursor-pointer">
            {text[lang].category}
          </a>
          <a className="hover:text-red-500 transition cursor-pointer">
            {text[lang].shop}
          </a>
          <a className="hover:text-red-500 transition cursor-pointer">
            {text[lang].blog}
          </a>
          <a className="hover:text-red-500 transition cursor-pointer">
            {text[lang].page}
          </a>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* LANGUAGE */}
          <button
            onClick={changeLang}
            className="flex items-center gap-2 px-3 py-2 rounded bg-red-50 text-red-500 hover:bg-red-100 transition"
          >
            <FaGlobe />
            {lang}
          </button>

          {/* DARK MODE */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded bg-red-50 text-red-500 hover:bg-red-100 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* USER */}
          <button className="p-3 rounded bg-red-50 text-red-500 hover:bg-red-100 transition">
            <FaUser />
          </button>

          {/* CART */}
          <button className="p-3 rounded bg-red-50 text-red-500 hover:bg-red-100 transition relative">
            <FaShoppingCart />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
