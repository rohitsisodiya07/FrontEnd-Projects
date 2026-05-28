import React from "react";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import { IoHeart, IoTrash, IoArrowBack } from "react-icons/io5";

import { FiShoppingCart } from "react-icons/fi";

import { FaStar } from "react-icons/fa";

import UseTheme from "./UseTheme";

import { addToCart } from "./slice/cartSlice";

import { removeFromWishlist } from "./slice/wishlistSlice";

const Wishlist = () => {
  const { theme } = UseTheme();

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { wishlistItems } = useSelector((state) => state.wishlist);

  const { cartItems } = useSelector((state) => state.cart);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  const handleRemoveWishlist = (id) => {
    dispatch(removeFromWishlist(id));
  };

  return (
    <div
      className={`min-h-screen px-4 py-6 transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-br from-[#fffaf5] via-orange-50 to-amber-50"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-linear-to-r from-orange-500 to-amber-400 flex items-center justify-center text-white text-xl shadow-lg">
              <IoHeart />
            </div>

            <div>
              <h1
                className={`text-3xl font-black
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                My Wishlist
              </h1>

              <p
                className={`text-sm mt-1
                ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
              >
                Your saved premium products
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="h-11 px-5 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white text-sm font-bold flex items-center gap-2 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <IoArrowBack className="text-lg" />
            Continue Shopping
          </button>
        </div>

        {wishlistItems.length === 0 ? (
          <div
            className={`rounded-[28px] p-10 text-center border shadow-lg
            ${
              theme === "dark"
                ? "bg-slate-900 border-slate-800"
                : "bg-white/80 border-orange-100 backdrop-blur-xl"
            }`}
          >
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-linear-to-r from-orange-500 to-amber-400 flex items-center justify-center text-white text-5xl shadow-xl">
                <IoHeart />
              </div>
            </div>

            <h1
              className={`text-4xl font-black mt-8
              ${theme === "dark" ? "text-white" : "text-gray-900"}`}
            >
              Wishlist Empty
            </h1>

            <p
              className={`mt-4 text-sm max-w-lg mx-auto
              ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
            >
              Save your favourite products and they will appear here beautifully
              ✨
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-8 h-12 px-7 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white text-sm font-bold hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <div>
                <h2
                  className={`text-2xl font-black
                  ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                >
                  {wishlistItems.length} Saved Products
                </h2>

                <p
                  className={`mt-1 text-sm
                  ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                >
                  Created by you
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className={`group rounded-[26px] overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-1 shadow-md hover:shadow-2xl
                  ${
                    theme === "dark"
                      ? "bg-slate-900 border border-slate-800"
                      : "bg-white/80 border border-orange-100 backdrop-blur-xl"
                  }`}
                >
                  <div
                    className={`relative h-52 flex items-center justify-center overflow-hidden
                    ${
                      theme === "dark"
                        ? "bg-linear-to-br from-slate-800 to-slate-900"
                        : "bg-linear-to-br from-orange-50 via-white to-amber-50"
                    }`}
                  >
                    <div className="absolute top-3 left-3 bg-linear-to-r from-orange-500 to-amber-400 text-white text-[10px] px-3 py-1 rounded-full font-bold shadow-lg">
                      WISHLIST
                    </div>

                    <button
                      onClick={() => handleRemoveWishlist(item.id)}
                      className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white text-red-500 flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300"
                    >
                      <IoTrash className="text-sm" />
                    </button>

                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-32 object-contain transition-all duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-orange-500 text-[10px] font-bold uppercase tracking-[2px]">
                      {item.brand || "Premium"}
                    </p>

                    <h1
                      className={`text-xl font-black mt-2 line-clamp-1
                      ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                    >
                      {item.title}
                    </h1>

                    <p
                      className={`text-sm mt-2 line-clamp-2 flex-1
                      ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-yellow-100 flex items-center justify-center">
                          <FaStar className="text-yellow-500 text-xs" />
                        </div>

                        <span
                          className={`font-bold text-sm
                          ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                        >
                          {item.rating}
                        </span>
                      </div>

                      <div className="text-emerald-500 text-xs font-bold">
                        {item.stock} Left
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <h1 className="text-3xl font-black text-orange-500">
                        ${item.price}
                      </h1>

                      <div className="text-[10px] bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full font-bold">
                        In Stock
                      </div>
                    </div>

                    <div className="flex gap-3 mt-5">
                      <button
                        onClick={() => handleAddToCart(item)}
                        className={`flex-1 h-11 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:scale-[1.02]
                        ${
                          cartItems.find((cart) => cart.id === item.id)
                            ? "bg-green-500 text-white"
                            : "bg-linear-to-r from-orange-500 to-amber-400 text-white"
                        }`}
                      >
                        <FiShoppingCart className="text-base" />

                        {cartItems.find((cart) => cart.id === item.id)
                          ? "Added"
                          : "Add To Cart"}
                      </button>

                      <button
                        onClick={() => handleRemoveWishlist(item.id)}
                        className="h-11 w-11 rounded-xl border border-red-200 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300"
                      >
                        <IoTrash className="text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
