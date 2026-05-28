import React, { useState } from "react";

import Sale from "../src/assets/sale.png";
import Shopping from "../src/assets/shopping.png";
import Women from "../src/assets/women.png";

import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi";

import UseTheme from "./UseTheme";

import Products from "./Products";
import TopProducts from "./TopProducts";
import Banner from "./Banner";
import Testimonial from "./Testimonial";

import { useNavigate } from "react-router-dom";

const Home = () => {
  const { theme } = UseTheme();

  const navigate = useNavigate();

  const ImageList = [
    {
      id: 1,
      img: Women,
      title: "Elevate Your Style",
      description:
        "Discover premium women's fashion with elegant designs, modern trends, and timeless collections made for every moment.",
    },

    {
      id: 2,
      img: Shopping,
      title: "Couple Fashion Trends",
      description:
        "Explore matching outfits, trendy streetwear, and luxury couple collections crafted for a bold fashion statement.",
    },

    {
      id: 3,
      img: Sale,
      title: "Biggest Fashion Sale",
      description:
        "Shop the latest fashion, accessories, and lifestyle essentials with exclusive discounts and premium deals.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % ImageList.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? ImageList.length - 1 : prev - 1));
  };

  const handleTopRated = () => {
    const section = document.getElementById("top-rated");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const handleTrending = () => {
    const section = document.getElementById("trending-products");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div
        className={`relative overflow-hidden min-h-screen flex items-center px-4 sm:px-6 pt-32 sm:pt-24 lg:pt-20 pb-10 transition-all duration-500
        ${
          theme === "dark"
            ? "bg-linear-to-br from-slate-950 via-slate-900 to-black"
            : "bg-linear-to-br from-[#fffaf5] via-orange-50 to-amber-50"
        }`}
      >
        <div
          className={`absolute top-0 left-0 h-full w-full opacity-40
          ${
            theme === "dark"
              ? "bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.12),transparent_40%)]"
              : "bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.18),transparent_40%)]"
          }`}
        ></div>

        <div
          className={`absolute -top-52 left-1/2 h-[700px] w-[700px]
          -translate-x-1/2 rotate-45 rounded-[100px] blur-3xl
          ${
            theme === "dark"
              ? "bg-linear-to-br from-orange-500/10 to-yellow-500/5"
              : "bg-linear-to-br from-orange-300/20 to-amber-200/10"
          }`}
        ></div>

        <div className="absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 sm:gap-4 flex-wrap justify-center px-4">
          <button
            onClick={handleTopRated}
            className={`rounded-full px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold tracking-wide shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-105
            ${
              theme === "dark"
                ? "bg-slate-800/80 border border-slate-700 text-white hover:bg-orange-500"
                : "bg-white/80 border border-orange-100 text-gray-800 hover:bg-orange-500 hover:text-white"
            }`}
          >
            Top Rated Products
          </button>

          <button
            onClick={handleTrending}
            className={`rounded-full px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold tracking-wide shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-105
            ${
              theme === "dark"
                ? "bg-slate-800/80 border border-slate-700 text-white hover:bg-orange-500"
                : "bg-white/80 border border-orange-100 text-gray-800 hover:bg-orange-500 hover:text-white"
            }`}
          >
            Trending Products
          </button>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-4 sm:px-5 py-2 text-[10px] sm:text-xs font-bold tracking-[2px] sm:tracking-[3px] shadow-lg backdrop-blur-xl
                ${
                  theme === "dark"
                    ? "border-orange-400/20 bg-slate-800/70 text-orange-300"
                    : "border-orange-200 bg-white/80 text-orange-500"
                }`}
              >
                <FiShoppingBag />
                ROYALMART PREMIUM 2026
              </span>

              <h1
                className={`mt-6 sm:mt-7 text-3xl sm:text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                {ImageList[current].title}
              </h1>

              <p
                className={`mt-6 sm:mt-7 max-w-2xl text-sm sm:text-lg leading-7 sm:leading-8
                ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}
              >
                {ImageList[current].description}
              </p>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5 justify-center lg:justify-start">
                <button
                  onClick={() => navigate("/women")}
                  className="group flex items-center gap-3 rounded-2xl bg-linear-to-r from-orange-500 via-amber-500 to-yellow-400 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-white font-bold shadow-[0_15px_50px_rgba(255,140,0,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(255,140,0,0.45)]"
                >
                  Shop Now
                  <FaArrowRight className="transition-all duration-300 group-hover:translate-x-1" />
                </button>

                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    onClick={prevSlide}
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white
                    ${
                      theme === "dark"
                        ? "bg-slate-800 border border-slate-700 text-white"
                        : "bg-white border border-orange-100 text-gray-700"
                    }`}
                  >
                    <FaArrowLeft className="text-base sm:text-lg" />
                  </button>

                  <button
                    onClick={nextSlide}
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white
                    ${
                      theme === "dark"
                        ? "bg-slate-800 border border-slate-700 text-white"
                        : "bg-white border border-orange-100 text-gray-700"
                    }`}
                  >
                    <FaArrowRight className="text-base sm:text-lg" />
                  </button>
                </div>
              </div>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-6 sm:gap-8 justify-center lg:justify-start">
                <div>
                  <h2
                    className={`text-2xl sm:text-3xl font-black
                    ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                  >
                    10K+
                  </h2>

                  <p
                    className={`text-xs sm:text-sm mt-1
                    ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Premium Products
                  </p>
                </div>

                <div>
                  <h2
                    className={`text-2xl sm:text-3xl font-black
                    ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                  >
                    5K+
                  </h2>

                  <p
                    className={`text-xs sm:text-sm mt-1
                    ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Happy Customers
                  </p>
                </div>

                <div>
                  <h2
                    className={`text-2xl sm:text-3xl font-black
                    ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                  >
                    4.9★
                  </h2>

                  <p
                    className={`text-xs sm:text-sm mt-1
                    ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Customer Rating
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative flex items-center justify-center">
                <div
                  className={`absolute h-[350px] w-[350px] rounded-full blur-3xl
                  ${
                    theme === "dark" ? "bg-orange-500/20" : "bg-orange-300/30"
                  }`}
                ></div>

                <div
                  className={`absolute h-[280px] w-[280px] sm:h-[400px] sm:w-[400px] lg:h-[520px] lg:w-[520px] rounded-full border
                  ${
                    theme === "dark"
                      ? "border-orange-400/10"
                      : "border-orange-200/40"
                  }`}
                ></div>

                <div
                  className={`relative rounded-[30px] sm:rounded-[50px] p-4 sm:p-6 backdrop-blur-xl border shadow-[0_25px_80px_rgba(0,0,0,0.15)]
                  ${
                    theme === "dark"
                      ? "bg-slate-900/70 border-slate-800"
                      : "bg-white/50 border-orange-100"
                  }`}
                >
                  <img
                    src={ImageList[current].img}
                    alt={ImageList[current].title}
                    className="relative z-10 w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] lg:w-[500px] lg:h-[500px]
                    object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.35)]
                    transition-all duration-700 hover:scale-105"
                  />
                </div>

                <div className="absolute bottom-10 left-0 hidden lg:block">
                  <div
                    className={`rounded-3xl px-6 py-4 shadow-2xl backdrop-blur-xl border
                    ${
                      theme === "dark"
                        ? "bg-slate-900/80 border-slate-800"
                        : "bg-white/80 border-orange-100"
                    }`}
                  >
                    <p className="text-orange-500 font-bold text-sm">
                      Limited Offer
                    </p>

                    <h3
                      className={`text-xl font-black mt-1
                      ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                    >
                      Up To 50% OFF
                    </h3>
                  </div>
                </div>

                <div className="absolute top-12 right-0 hidden lg:block">
                  <div
                    className={`rounded-3xl px-6 py-4 shadow-2xl backdrop-blur-xl border
                    ${
                      theme === "dark"
                        ? "bg-slate-900/80 border-slate-800"
                        : "bg-white/80 border-orange-100"
                    }`}
                  >
                    <p className="text-emerald-500 font-bold text-sm">
                      Fast Delivery
                    </p>

                    <h3
                      className={`text-xl font-black mt-1
                      ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                    >
                      Free Shipping
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="trending-products">
        <Products />
      </div>

      <div id="top-rated">
        <TopProducts />
      </div>

      <Banner />

      <div className="mt-10">
        <Testimonial />
      </div>
    </>
  );
};

export default Home;
