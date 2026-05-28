import React from "react";
import BannerImg from "../src/assets/Products/women1.jpg";

import { GrSecure } from "react-icons/gr";
import { GiFoodTruck } from "react-icons/gi";
import { MdOutlinePayments } from "react-icons/md";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa6";

import UseTheme from "./UseTheme";

const Banner = () => {
  const { theme } = UseTheme();

  const features = [
    {
      icon: <GrSecure className="text-xl sm:text-2xl text-violet-500" />,
      title: "Premium Quality",
      color: "bg-violet-100",
    },

    {
      icon: <GiFoodTruck className="text-xl sm:text-2xl text-orange-500" />,
      title: "Fast Delivery",
      color: "bg-orange-100",
    },

    {
      icon: (
        <MdOutlinePayments className="text-xl sm:text-2xl text-green-500" />
      ),
      title: "Secure Payment",
      color: "bg-green-100",
    },

    {
      icon: (
        <RiDiscountPercentFill className="text-xl sm:text-2xl text-yellow-500" />
      ),
      title: "Daily Offers",
      color: "bg-yellow-100",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className={`relative overflow-hidden py-16 sm:py-20 lg:py-24 transition-all duration-500
        ${
          theme === "dark"
            ? "bg-gradient-to-b from-slate-950 via-slate-900 to-black"
            : "bg-gradient-to-b from-[#fffaf5] via-orange-50 to-white"
        }`}
      >
        {/* Background Blur */}
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 h-64 w-64 sm:h-[500px] sm:w-[500px] rounded-full blur-2xl sm:blur-3xl
          ${theme === "dark" ? "bg-orange-500/10" : "bg-orange-300/20"}`}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* IMAGE SECTION */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-[280px] sm:max-w-[500px]">
                {/* Glow */}
                <div
                  className={`absolute inset-0 rounded-[30px] sm:rounded-[40px] blur-3xl
                  ${
                    theme === "dark" ? "bg-orange-500/15" : "bg-orange-300/30"
                  }`}
                />

                {/* Card */}
                <div
                  className={`relative rounded-[24px] sm:rounded-[36px] p-3 sm:p-5 backdrop-blur-xl border shadow-[0_25px_80px_rgba(0,0,0,0.15)]
                  ${
                    theme === "dark"
                      ? "bg-slate-900/70 border-slate-800"
                      : "bg-white/70 border-orange-100"
                  }`}
                >
                  <img
                    src={BannerImg}
                    alt="banner"
                    className="w-full aspect-[4/5] object-cover rounded-2xl sm:rounded-3xl
                    shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                    transition-all duration-700 sm:hover:scale-105"
                  />
                </div>

                {/* OFFER CARD */}
                <div className="absolute -bottom-5 -left-2 sm:-bottom-8 sm:-left-8 hidden lg:block">
                  <div
                    className={`rounded-3xl px-5 sm:px-6 py-3 sm:py-4 shadow-2xl backdrop-blur-xl border
                    ${
                      theme === "dark"
                        ? "bg-slate-900/80 border-slate-800"
                        : "bg-white/80 border-orange-100"
                    }`}
                  >
                    <p className="text-orange-500 font-bold text-xs sm:text-sm">
                      Limited Offer
                    </p>

                    <h3
                      className={`text-xl sm:text-2xl font-black mt-1
                      ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                    >
                      50% OFF
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-col justify-center">
              <span
                className={`inline-block w-fit px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-[2px] sm:tracking-[4px] border backdrop-blur-xl shadow-lg
                ${
                  theme === "dark"
                    ? "bg-slate-800/70 border-orange-400/20 text-orange-300"
                    : "bg-white/80 border-orange-100 text-orange-500"
                }`}
              >
                SUMMER COLLECTION
              </span>

              <h1
                className={`text-3xl sm:text-5xl lg:text-6xl font-black mt-6 leading-tight tracking-tight
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                Summer Sale Up To 50% Off
              </h1>

              <p
                className={`mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-lg max-w-2xl
                ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}
              >
                Discover premium fashion collections crafted with modern
                elegance, luxury comfort & exclusive seasonal offers designed
                for your perfect lifestyle ✨
              </p>

              {/* FEATURES */}
              <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {features.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl p-4 sm:p-5 transition-all duration-300 sm:hover:-translate-y-1
                    ${
                      theme === "dark"
                        ? "bg-slate-900/70 border border-slate-800"
                        : "bg-white/70 border border-orange-100 shadow-sm"
                    }`}
                  >
                    <div
                      className={`h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl ${item.color}
                      flex items-center justify-center shadow-md flex-shrink-0`}
                    >
                      {item.icon}
                    </div>

                    <p
                      className={`font-bold text-xs sm:text-sm
                      ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
                    >
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>

              {/* BUTTON */}
              <div className="mt-8 sm:mt-10">
                <button
                  onClick={() => {
                    const section = document.getElementById("products");

                    if (section) {
                      section.scrollIntoView({
                        behavior: "smooth",
                      });
                    }
                  }}
                  className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r
                  from-orange-500 via-amber-500 to-yellow-400 px-6 sm:px-8 py-3 sm:py-4
                  text-sm sm:text-base text-white font-bold shadow-[0_12px_35px_rgba(255,140,0,0.35)]
                  transition-all duration-300 sm:hover:scale-105
                  hover:shadow-[0_18px_45px_rgba(255,140,0,0.45)]"
                >
                  Shop Collection
                  <FaArrowRight className="transition-all duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section
        className={`relative overflow-hidden py-16 sm:py-20 transition-all duration-500
        ${
          theme === "dark"
            ? "bg-slate-950"
            : "bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div
            className={`rounded-[24px] sm:rounded-[40px] backdrop-blur-xl border px-5 sm:px-8 py-10 sm:py-14 text-center shadow-2xl
            ${
              theme === "dark"
                ? "bg-slate-900/80 border-slate-800"
                : "bg-white/10 border-white/20"
            }`}
          >
            <span className="uppercase tracking-[2px] sm:tracking-[5px] text-[10px] sm:text-xs font-bold text-orange-200">
              Stay Updated
            </span>

            <h1 className="mt-5 text-3xl sm:text-5xl font-black text-white leading-tight">
              Get Exclusive Updates
            </h1>

            <p
              className={`mt-5 sm:mt-6 text-sm sm:text-base leading-7 sm:leading-8 max-w-2xl mx-auto
              ${theme === "dark" ? "text-gray-300" : "text-orange-100"}`}
            >
              Subscribe now for premium collections, exclusive deals & trending
              fashion updates directly to your inbox ✨
            </p>

            {/* INPUT + BUTTON */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <input
                type="email"
                placeholder="Enter Your Email..."
                className={`w-full sm:w-[420px] rounded-2xl px-5 sm:px-6 py-3 sm:py-4
                outline-none shadow-xl placeholder:text-gray-400 text-sm
                ${
                  theme === "dark"
                    ? "bg-slate-800 text-white border border-slate-700"
                    : "bg-white text-gray-700"
                }`}
              />

              <button
                className="group w-full sm:w-auto rounded-2xl bg-black px-6 sm:px-8 py-3 sm:py-4
                text-sm sm:text-base text-white font-bold transition-all duration-300
                sm:hover:scale-105 hover:bg-gray-900 shadow-2xl flex items-center justify-center gap-3"
              >
                Subscribe
                <FaArrowRight className="transition-all duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
