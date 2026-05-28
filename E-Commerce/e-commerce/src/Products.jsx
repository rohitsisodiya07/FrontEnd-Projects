import React from "react";
import Img1 from "../src/assets/Products/women1.jpg";
import Img2 from "../src/assets/Products/women2.jpg";
import Img3 from "../src/assets/Products/women3.jpg";
import Img4 from "../src/assets/Products/women4.jpg";
import Img5 from "../src/assets/Products/women5.jpg";

import { FaStar, FaCartShopping, FaHeart } from "react-icons/fa6";

import { FiEye } from "react-icons/fi";

import UseTheme from "./UseTheme";

import { useNavigate } from "react-router-dom";

const Products = () => {
  const { theme } = UseTheme();

  const navigate = useNavigate();

  const ProductsData = [
    {
      id: 1,
      img: Img1,
      title: "Luxury Women Dress",
      rating: 5.0,
      price: "₹2,999",
      category: "Premium Fashion",
    },

    {
      id: 2,
      img: Img2,
      title: "Modern Street Style",
      rating: 4.5,
      price: "₹1,999",
      category: "Trending Outfit",
    },

    {
      id: 3,
      img: Img3,
      title: "Classic Sunglasses",
      rating: 4.7,
      price: "₹999",
      category: "Accessories",
    },

    {
      id: 4,
      img: Img4,
      title: "Elegant One Piece Dress",
      rating: 4.6,
      price: "₹3,499",
      category: "Luxury Fashion",
    },

    {
      id: 5,
      img: Img5,
      title: "Premium Blue Coat",
      rating: 4.8,
      price: "₹4,999",
      category: "Winter Collection",
    },
  ];

  return (
    <div
      id="products"
      className={`py-20 sm:py-28 transition-all duration-500 overflow-hidden
      ${
        theme === "dark"
          ? "bg-linear-to-b from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-b from-[#fffaf5] via-orange-50 to-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        <div className="text-center mb-14 sm:mb-18 max-w-3xl mx-auto">
          <span
            className={`inline-block px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-[3px] sm:tracking-[4px] border backdrop-blur-xl shadow-lg
            ${
              theme === "dark"
                ? "bg-slate-800/70 border-orange-400/20 text-orange-300"
                : "bg-white/80 border-orange-100 text-orange-500"
            }`}
          >
            TRENDING COLLECTION
          </span>

          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-black mt-6 tracking-tight
            ${theme === "dark" ? "text-white" : "text-gray-900"}`}
          >
            Featured Products
          </h1>

          <p
            className={`mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-lg
            ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}
          >
            Explore premium fashion collections crafted with elegance,
            streetwear trends & modern luxury aesthetics for your lifestyle ✨
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-8">
          {ProductsData.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl sm:rounded-4xl
              transition-all duration-500 hover:-translate-y-3 sm:hover:-translate-y-4 hover:rotate-[0.5deg]
              ${
                theme === "dark"
                  ? "bg-slate-900/80 border border-slate-800 shadow-[0_10px_50px_rgba(0,0,0,0.45)] hover:shadow-[0_25px_80px_rgba(255,140,0,0.18)]"
                  : "bg-white/80 backdrop-blur-xl border border-orange-100 shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_80px_rgba(255,140,0,0.18)]"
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
                <div className="absolute top-4 left-4 z-20">
                  <span className="rounded-full bg-linear-to-r from-orange-500 to-amber-400 px-3 sm:px-4 py-1 text-[9px] sm:text-[10px] font-bold tracking-wider text-white shadow-lg">
                    TRENDING
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-20">
                  <button className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/90 text-rose-500 flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300">
                    <FaHeart />
                  </button>
                </div>

                <div className="absolute h-36 w-36 sm:h-44 sm:w-44 rounded-full bg-orange-300/20 blur-3xl"></div>

                <img
                  src={item.img}
                  alt={item.title}
                  className="relative z-10 h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3">
                  <button className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-all duration-300">
                    <FiEye />
                  </button>

                  <button className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white text-orange-500 flex items-center justify-center hover:scale-110 transition-all duration-300">
                    <FaCartShopping />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] uppercase text-orange-500 font-bold">
                  {item.category}
                </p>

                <h3
                  className={`mt-3 text-lg sm:text-2xl font-black line-clamp-1
                  ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                >
                  {item.title}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-yellow-100 flex items-center justify-center">
                      <FaStar className="text-yellow-500 text-xs sm:text-sm" />
                    </div>

                    <span
                      className={`text-sm sm:text-base font-bold
                      ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}
                    >
                      {item.rating}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-2xl font-black text-orange-500">
                    {item.price}
                  </h2>
                </div>

                <button
                  onClick={() => navigate("/women")}
                  className="group/btn mt-5 sm:mt-6 flex w-full items-center justify-center gap-3 rounded-2xl
                  bg-linear-to-r from-orange-500 via-amber-500 to-yellow-400
                  py-3 text-xs sm:text-sm font-bold text-white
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

export default Products;
