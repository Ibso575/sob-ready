import React from 'react';
import { useState ,useEffect} from "react";
import Header from './components/header';
import Hero from './components/hero';
import Product from './components/product';
import Service from './components/service';
import BestSelling from './components/selling';
import DeliverySection from './components/delivery';
import Buy from './components/buy';
import Mobile from './components/mobile';
import Footer from './components/footer';

const App = () => {

   // localStorage’dan o‘qish
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "EN";
  });

  // lang o‘zgarganda localStorage’ga yozib
  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  return (
    <div>
      <Header lang={lang} setLang={setLang}/>
      <Hero lang={lang}/>
      <Product lang={lang}/>
      <Service lang = {lang}/>
      <BestSelling lang={lang}/>
      <DeliverySection lang ={lang}/>
      <Buy lang={lang}/>
      <Mobile lang={lang}/>
      <Footer lang={lang}/>
    </div>
  );
}

export default App;
