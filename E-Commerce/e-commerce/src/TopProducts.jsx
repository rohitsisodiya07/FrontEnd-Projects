import React from "react";
import Img1 from "../src/assets/Top Rated/shirt1.jpg";
import Img2 from "../src/assets/Top Rated/shirt2.jpg";
import Img3 from "../src/assets/Top Rated/shirt3.jpg";

import { FaStar, FaCartShopping, FaHeart } from "react-icons/fa6";

import { FiEye } from "react-icons/fi";

import UseTheme from "./UseTheme";

import { useNavigate } from "react-router-dom";

const TopProducts = () => {
  const { theme } = UseTheme();

  const navigate = useNavigate();

  const ProductsData = [
    {
      id: 1,
      img: Img1,
      title: "Premium Casual Shirt",
      description:
        "Modern premium casual wear crafted with luxury comfort and timeless street fashion.",
      price: "₹2,499",
      category: "Premium Wear",
      rating: "5.0",
    },

    {
      id: 2,
      img: Img2,
      title: "Luxury Printed Style",
      description:
        "Elegant printed fashion collection designed for modern lifestyle and premium looks.",
      price: "₹3,199",
      category: "Luxury Fashion",
      rating: "4.9",
    },

    {
      id: 3,
      img: Img3,
      title: "Women Fashion Wear",
      description:
        "Experience trendy women fashion with premium quality fabric and stylish designs.",
      price: "₹2,899",
      category: "Trending Outfit",
      rating: "4.8",
    },
  ];

  return (
    <div
      id="top-rated"
      className={`py-20 sm:py-[120px] overflow-hidden transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-b from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-b from-[#fffaf5] via-orange-50 to-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        <div className="text-center mb-14 sm:mb-20 max-w-3xl mx-auto">
          <span
            className={`inline-block px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-[3px] sm:tracking-[4px] border backdrop-blur-xl shadow-lg
            ${
              theme === "dark"
                ? "bg-slate-800/70 border-orange-400/20 text-orange-300"
                : "bg-white/80 border-orange-100 text-orange-500"
            }`}
          >
            BEST SELLING PRODUCTS
          </span>

          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-black mt-6 tracking-tight
            ${theme === "dark" ? "text-white" : "text-gray-900"}`}
          >
            Top Rated Collection
          </h1>

          <p
            className={`mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-lg
            ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}
          >
            Explore premium best-selling fashion collections crafted with
            elegance, modern luxury & trending streetwear vibes ✨
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-10">
          {ProductsData.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl sm:rounded-[36px]
              transition-all duration-500 hover:-translate-y-3 sm:hover:-translate-y-4 hover:rotate-[0.5deg]
              ${
                theme === "dark"
                  ? "bg-slate-900/80 border border-slate-800 shadow-[0_15px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_25px_90px_rgba(255,140,0,0.18)]"
                  : "bg-white/80 backdrop-blur-xl border border-orange-100 shadow-[0_15px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_80px_rgba(255,140,0,0.18)]"
              }`}
            >
              <div
                className={`relative h-64 sm:h-80 overflow-hidden flex items-center justify-center
                ${
                  theme === "dark"
                    ? "bg-linear-to-br from-slate-800 via-slate-900 to-black"
                    : "bg-linear-to-br from-orange-50 via-white to-amber-50"
                }`}
              >
                <div className="absolute top-4 sm:top-5 left-4 sm:left-5 z-20">
                  <span className="rounded-full bg-linear-to-r from-orange-500 to-amber-400 px-3 sm:px-4 py-1 text-[9px] sm:text-[10px] font-bold tracking-wider text-white shadow-lg">
                    TOP RATED
                  </span>
                </div>

                <div className="absolute top-4 sm:top-5 right-4 sm:right-5 z-20">
                  <button className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-white/90 text-rose-500 flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300">
                    <FaHeart />
                  </button>
                </div>

                <div className="absolute h-40 w-40 sm:h-52 sm:w-52 rounded-full bg-orange-300/20 blur-3xl"></div>

                <img
                  src={item.img}
                  alt={item.title}
                  className="relative z-10 h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3 sm:gap-4">
                  <button className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-all duration-300">
                    <FiEye />
                  </button>

                  <button className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white text-orange-500 flex items-center justify-center hover:scale-110 transition-all duration-300">
                    <FaCartShopping />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] uppercase text-orange-500 font-bold">
                    {item.category}
                  </p>

                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400 text-xs sm:text-sm" />

                    <span
                      className={`font-bold text-xs sm:text-sm
                      ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}
                    >
                      {item.rating}
                    </span>
                  </div>
                </div>

                <h1
                  className={`mt-4 text-2xl sm:text-3xl font-black leading-tight transition-all duration-300
                  ${
                    theme === "dark"
                      ? "text-white group-hover:text-orange-400"
                      : "text-gray-900 group-hover:text-orange-500"
                  }`}
                >
                  {item.title}
                </h1>

                <p
                  className={`mt-4 sm:mt-5 text-xs sm:text-sm leading-6 sm:leading-7 transition-all duration-300
                  ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}
                >
                  {item.description}
                </p>

                <div className="mt-5 sm:mt-6 flex items-center justify-between gap-3">
                  <h2 className="text-2xl sm:text-4xl font-black text-orange-500">
                    {item.price}
                  </h2>

                  <div
                    className={`px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap
                    ${
                      theme === "dark"
                        ? "bg-orange-500/10 text-orange-300"
                        : "bg-orange-50 text-orange-500"
                    }`}
                  >
                    Free Shipping
                  </div>
                </div>

                <button
                  onClick={() => navigate("/mens")}
                  className="group/btn mt-6 sm:mt-7 flex w-full items-center justify-center gap-3 rounded-2xl
                  bg-linear-to-r from-orange-500 via-amber-500 to-yellow-400
                  py-3 sm:py-4 text-xs sm:text-sm font-bold text-white
                  shadow-[0_12px_35px_rgba(255,140,0,0.35)]
                  transition-all duration-300 hover:scale-[1.03]
                  hover:shadow-[0_18px_45px_rgba(255,140,0,0.45)]"
                >
                  <FaCartShopping className="transition-all duration-300 group-hover/btn:rotate-12" />
                  Shop Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
