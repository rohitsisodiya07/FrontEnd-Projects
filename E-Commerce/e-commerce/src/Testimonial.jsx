import React from "react";
import UseTheme from "./UseTheme";

import { FaStar, FaQuoteRight, FaCheckCircle } from "react-icons/fa";

const Testimonial = () => {
  const { theme } = UseTheme();

  const TestimonialData = [
    {
      id: 1,
      name: "Victor",
      role: "Fashion Influencer",
      text: "Amazing quality products and premium experience. Everything feels smooth, modern and luxurious.",
      img: "https://picsum.photos/101/101",
    },

    {
      id: 2,
      name: "Satya Nadella",
      role: "Tech Enthusiast",
      text: "The collection is stylish and premium. One of the best ecommerce experiences with beautiful UI.",
      img: "https://picsum.photos/102/102",
    },

    {
      id: 3,
      name: "Virat Kohli",
      role: "Premium Customer",
      text: "Excellent customer service and trending products. Shopping experience feels really premium.",
      img: "https://picsum.photos/104/104",
    },

    {
      id: 4,
      name: "Sachin Tendulkar",
      role: "Fashion Lover",
      text: "Beautiful interface with premium product quality and smooth animations everywhere.",
      img: "https://picsum.photos/103/103",
    },
  ];

  return (
    <div
      className={`relative overflow-hidden py-20 sm:py-[120px] transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-b from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-b from-[#fffaf5] via-orange-50 to-white"
      }`}
    >
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 h-80 w-80 sm:h-[500px] sm:w-[500px] rounded-full blur-3xl
        ${theme === "dark" ? "bg-orange-500/10" : "bg-orange-300/20"}`}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-5 relative z-10">
        <div className="text-center mb-14 sm:mb-20 max-w-3xl mx-auto">
          <span
            className={`inline-block px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-[3px] sm:tracking-[4px] border backdrop-blur-xl shadow-lg
            ${
              theme === "dark"
                ? "bg-slate-800/70 border-orange-400/20 text-orange-300"
                : "bg-white/80 border-orange-100 text-orange-500"
            }`}
          >
            CUSTOMER REVIEWS
          </span>

          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-black mt-6 tracking-tight
            ${theme === "dark" ? "text-white" : "text-gray-900"}`}
          >
            What Customers Say
          </h1>

          <p
            className={`mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-lg
            ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}
          >
            Thousands of happy customers trust RoyalMart for premium quality,
            luxury fashion & smooth shopping experience ✨
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-8">
          {TestimonialData.map((data) => (
            <div
              key={data.id}
              className={`group relative overflow-hidden rounded-3xl sm:rounded-[36px] p-5 sm:p-8 transition-all duration-500 hover:-translate-y-3 sm:hover:-translate-y-4 hover:rotate-[0.5deg]
              ${
                theme === "dark"
                  ? "bg-slate-900/80 border border-slate-800 shadow-[0_15px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_25px_90px_rgba(255,140,0,0.18)]"
                  : "bg-white/80 backdrop-blur-xl border border-orange-100 shadow-[0_15px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_80px_rgba(255,140,0,0.18)]"
              }`}
            >
              <div className="absolute top-4 sm:top-5 right-4 sm:right-5 opacity-10">
                <FaQuoteRight
                  className={`text-5xl sm:text-7xl
                  ${theme === "dark" ? "text-orange-400" : "text-orange-300"}`}
                />
              </div>

              <div
                className={`absolute h-32 w-32 sm:h-44 sm:w-44 rounded-full blur-3xl -top-10 -right-10
                ${theme === "dark" ? "bg-orange-500/10" : "bg-orange-200/30"}`}
              ></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative">
                  <img
                    src={data.img}
                    alt={data.name}
                    className="w-[88px] h-[88px] sm:w-28 sm:h-28 rounded-full object-cover border-4 border-orange-400 shadow-2xl transition-all duration-500 group-hover:scale-110"
                  />

                  <div className="absolute -bottom-1 -right-1 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center">
                    <FaCheckCircle className="text-white text-xs sm:text-sm" />
                  </div>
                </div>

                <div className="flex items-center gap-1 mt-5 sm:mt-6">
                  <FaStar className="text-yellow-400 text-sm" />
                  <FaStar className="text-yellow-400 text-sm" />
                  <FaStar className="text-yellow-400 text-sm" />
                  <FaStar className="text-yellow-400 text-sm" />
                  <FaStar className="text-yellow-400 text-sm" />
                </div>

                <h2
                  className={`mt-4 sm:mt-5 text-xl sm:text-2xl font-black
                  ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                >
                  {data.name}
                </h2>

                <p className="text-orange-500 text-xs sm:text-sm font-semibold mt-1 tracking-wide">
                  {data.role}
                </p>

                <p
                  className={`mt-4 sm:mt-5 text-xs sm:text-sm leading-7 sm:leading-8
                  ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}
                >
                  {data.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
