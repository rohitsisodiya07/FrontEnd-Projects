import React from "react";

import logo from "../src/assets/logo2.png";

import { IoMdSearch } from "react-icons/io";

import { FaCartShopping, FaHeart } from "react-icons/fa6";

import { MdDarkMode, MdLightMode } from "react-icons/md";

import { Link, useNavigate } from "react-router-dom";

import UseTheme from "./UseTheme";

import { useSelector } from "react-redux";

const Header = ({ search, setSearch }) => {
  const { theme, toggleTheme } = UseTheme();

  const navigate = useNavigate();

  const { cartItems } = useSelector((state) => state.cart);

  const { wishlistItems } = useSelector((state) => state.wishlist);

  return (
    <div className="sticky top-0 z-50">
      <header
        className={`backdrop-blur-xl border-b transition-all duration-500
        ${
          theme === "dark"
            ? "bg-slate-950/90 border-slate-800"
            : "bg-[#fffaf5]/90 border-orange-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 py-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center justify-between gap-5">
              <Link
                to="/"
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div
                  className={`p-2 sm:p-3 rounded-2xl sm:rounded-3xl transition-all duration-500 shadow-lg flex items-center justify-center
  ${
    theme === "dark"
      ? "bg-linear-to-br from-slate-800 to-slate-900 border border-slate-700 group-hover:border-orange-500"
      : "bg-linear-to-br from-orange-100 via-amber-50 to-[#fffaf5] border border-orange-200 group-hover:border-orange-400"
  }`}
                >
                  <img
                    src={logo}
                    alt="logo"
                    className="w-16 h-16 sm:w-22 sm:h-22 object-contain transition-all duration-500 group-hover:scale-110"
                  />
                </div>

                <div>
                  <h1
                    className={`text-2xl sm:text-4xl font-black tracking-tight leading-none
                    ${
                      theme === "dark"
                        ? "bg-linear-to-r from-orange-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
                        : "bg-linear-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent"
                    }`}
                  >
                    RoyalMart
                  </h1>

                  <p
                    className={`text-[11px] font-bold tracking-[5px] mt-1 uppercase
                    ${
                      theme === "dark"
                        ? "text-orange-300/80"
                        : "text-orange-500"
                    }`}
                  >
                    Luxury Shopping
                  </p>
                </div>
              </Link>

              <div className="flex lg:hidden items-center gap-3">
                <button
                  onClick={() => navigate("/Wishlist")}
                  className="relative h-12 w-12 rounded-2xl flex items-center justify-center bg-linear-to-r from-rose-500 to-pink-500 text-white text-lg shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <FaHeart />

                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 rounded-full bg-white text-rose-500 text-[10px] font-bold flex items-center justify-center shadow-md">
                      {wishlistItems.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => navigate("/Cart")}
                  className="relative h-12 w-12 rounded-2xl flex items-center justify-center bg-linear-to-r from-orange-500 to-amber-400 text-white text-lg shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <FaCartShopping />

                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 rounded-full bg-white text-orange-500 text-[10px] font-bold flex items-center justify-center shadow-md">
                      {cartItems.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={toggleTheme}
                  className={`
                    h-12 w-12 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-105 cursor-pointer
                    ${
                      theme === "dark"
                        ? "bg-slate-800 border border-slate-700 text-yellow-300"
                        : "bg-white border border-orange-100 text-orange-500 shadow-sm"
                    }
                  `}
                >
                  {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center gap-4">
              <div className="relative flex-1">
                <IoMdSearch
                  className={`absolute left-5 top-1/2 -translate-y-1/2 text-xl
                  ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                />

                <input
                  type="search"
                  placeholder="Search premium products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`
                    w-full h-14 rounded-3xl border pl-14 pr-5 outline-none transition-all duration-300
                    ${
                      theme === "dark"
                        ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-orange-400"
                        : "bg-white border-orange-100 text-gray-900 placeholder:text-gray-400 focus:border-orange-400 shadow-sm"
                    }
                  `}
                />
              </div>

              <div className="hidden lg:flex items-center gap-3">
                <button
                  onClick={() => navigate("/Wishlist")}
                  className="relative h-14 w-14 rounded-2xl flex items-center justify-center bg-linear-to-r from-rose-500 to-pink-500 text-white text-xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <FaHeart />

                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 h-6 min-w-6 px-1 rounded-full bg-white text-rose-500 text-xs font-bold flex items-center justify-center shadow-md">
                      {wishlistItems.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => navigate("/Cart")}
                  className="relative h-14 w-14 rounded-2xl flex items-center justify-center bg-linear-to-r from-orange-500 to-amber-400 text-white text-xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <FaCartShopping />

                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 h-6 min-w-6 px-1 rounded-full bg-white text-orange-500 text-xs font-bold flex items-center justify-center shadow-md">
                      {cartItems.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={toggleTheme}
                  className={`
                    h-14 w-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-105 cursor-pointer
                    ${
                      theme === "dark"
                        ? "bg-slate-800 border border-slate-700 text-yellow-300"
                        : "bg-white border border-orange-100 text-orange-500 shadow-sm"
                    }
                  `}
                >
                  {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-7">
            <ul
              className={`flex flex-wrap justify-center items-center gap-2 sm:gap-4 px-6 py-4 rounded-3xl border backdrop-blur-xl
              ${
                theme === "dark"
                  ? "bg-slate-900/70 border-slate-800"
                  : "bg-white/80 border-orange-100 shadow-md"
              }`}
            >
              {[
                {
                  name: "Home",
                  path: "/",
                },

                {
                  name: "Kids",
                  path: "/kids",
                },

                {
                  name: "Mens",
                  path: "/mens",
                },

                {
                  name: "Women",
                  path: "/women",
                },

                {
                  name: "Electronics",
                  path: "/Electronics",
                },
                {
                  name: "Login",
                  path: "/Login",
                },
                {
                  name: "Signup",
                  path: "/Signup",
                },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer
                    ${
                      theme === "dark"
                        ? "text-gray-300 hover:bg-orange-500 hover:text-white"
                        : "text-gray-700 hover:bg-orange-500 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
