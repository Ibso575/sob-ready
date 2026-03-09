import mobileimg from "../assets/socialimg.png";

const content = {
  EN: {
    title: "Make your online shop ready with our mobile app",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.",
  },
  UZ: {
    title: "Onlayn do‘koningizni bizning mobil ilovamiz bilan tayyorlang",
    desc: "Lorem Ipsum matnining ko‘plab variantlari mavjud, ammo ularning aksariyati hazil qo‘shilishi yoki o‘zgartirilishi orqali buzilgan.",
  },
};

export default function Mobile({ lang }) {
  return (
    <section className="bg-gray-100 py-20">
      <div className="containers w-full flex items-center justify-between ">

        {/* LEFT */}
        <div>
          <h2 className="text-4xl font-semibold text-gray-800">
            {content[lang].title}
          </h2>

          <p className="text-gray-500 mt-4 max-w-md">
            {content[lang].desc}
          </p>

          {/* STORE BUTTONS */}
          <div className="flex gap-4 mt-8">
            <a
              href="https://play.google.com/"
              target="_blank"
              className="bg-black text-white px-5 py-3 rounded-lg flex items-center gap-3 hover:scale-105 transition"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                className="h-6"
              />
            </a>

            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              className="bg-black text-white px-5 py-3 rounded-lg flex items-center gap-3 hover:scale-105 transition"
            >
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                className="h-6"
              />
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <img
          src={mobileimg}
          className="hover:rotate-15 duration-300 rounded-xl"
        />
      </div>
    </section>
  );
}
