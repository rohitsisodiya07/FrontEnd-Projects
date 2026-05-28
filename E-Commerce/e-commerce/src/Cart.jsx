import React, { useMemo, useState } from "react";

import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";

import { FaStar } from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "./slice/cartSlice";

import UseTheme from "./UseTheme";

const Cart = () => {
  const dispatch = useDispatch();

  const { theme } = UseTheme();

  const { cartItems } = useSelector((state) => state.cart);

  const [mainCategory, setMainCategory] = useState("all");

  const [productCategory, setProductCategory] = useState("all");

  const [priceSort, setPriceSort] = useState("");

  const [ratingSort, setRatingSort] = useState("");

  const categoryMap = {
    mens: ["mens-shirts", "mens-shoes", "mens-watches"],

    women: [
      "womens-dresses",
      "womens-shoes",
      "womens-bags",
      "womens-jewellery",
      "tops",
    ],

    kids: ["beauty", "fragrances", "groceries"],

    electronics: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  };

  const filteredMainCategory = useMemo(() => {
    let filtered = [...cartItems];

    if (mainCategory !== "all") {
      filtered = filtered.filter((item) =>
        categoryMap[mainCategory]?.includes(item.category),
      );
    }

    return filtered;
  }, [cartItems, mainCategory]);

  const dynamicCategories = [
    "all",
    ...new Set(filteredMainCategory.map((item) => item.category)),
  ];

  const filteredCart = useMemo(() => {
    let filtered = [...filteredMainCategory];

    if (productCategory !== "all") {
      filtered = filtered.filter((item) => item.category === productCategory);
    }

    if (ratingSort === "high") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (ratingSort === "low") {
      filtered.sort((a, b) => a.rating - b.rating);
    }

    if (priceSort === "low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (priceSort === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [filteredMainCategory, productCategory, priceSort, ratingSort]);

  const totalPrice = filteredCart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div
      className={`min-h-screen px-4 sm:px-5 py-6 sm:py-10 transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-br from-[#fffaf5] via-orange-50 to-amber-50"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 sm:gap-8">
        {/* SIDEBAR */}
        <div className="w-full lg:w-64">
          <div
            className={`rounded-3xl sm:rounded-[28px] overflow-hidden lg:sticky lg:top-24 border shadow-lg
            ${
              theme === "dark"
                ? "bg-slate-900 border-slate-800"
                : "bg-white/80 border-orange-100 backdrop-blur-xl"
            }`}
          >
            {/* FILTER TITLE */}
            <div
              className={`px-5 py-4 border-b
              ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
            >
              <h1
                className={`text-2xl sm:text-3xl font-black
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                Filters
              </h1>
            </div>

            {/* MAIN CATEGORY */}
            <div
              className={`px-5 py-5 border-b
              ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
            >
              <h2
                className={`text-sm sm:text-base font-black uppercase mb-4
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                Categories
              </h2>

              <div className="flex flex-wrap lg:flex-col gap-3">
                {["all", "mens", "women", "kids", "electronics"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setMainCategory(cat);

                      setProductCategory("all");
                    }}
                    className={`text-left text-sm sm:text-base transition-all duration-300
                    ${
                      mainCategory === cat
                        ? "text-orange-500 font-black"
                        : theme === "dark"
                          ? "text-gray-300 hover:text-orange-400"
                          : "text-gray-700 hover:text-orange-500"
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* PRICE */}
            <div
              className={`px-5 py-5 border-b
              ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
            >
              <h2
                className={`text-sm sm:text-base font-black uppercase mb-4
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                Price
              </h2>

              <div className="flex flex-wrap lg:flex-col gap-3">
                <button
                  onClick={() => setPriceSort("low")}
                  className={`text-left text-sm transition-all duration-300
                  ${
                    priceSort === "low"
                      ? "text-orange-500 font-black"
                      : theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  Low To High
                </button>

                <button
                  onClick={() => setPriceSort("high")}
                  className={`text-left text-sm transition-all duration-300
                  ${
                    priceSort === "high"
                      ? "text-orange-500 font-black"
                      : theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  High To Low
                </button>
              </div>
            </div>

            {/* RATING */}
            <div
              className={`px-5 py-5 border-b
              ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
            >
              <h2
                className={`text-sm sm:text-base font-black uppercase mb-4
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                Rating
              </h2>

              <div className="flex flex-wrap lg:flex-col gap-3">
                <button
                  onClick={() => setRatingSort("high")}
                  className={`text-left text-sm transition-all duration-300
                  ${
                    ratingSort === "high"
                      ? "text-orange-500 font-black"
                      : theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  High To Low
                </button>

                <button
                  onClick={() => setRatingSort("low")}
                  className={`text-left text-sm transition-all duration-300
                  ${
                    ratingSort === "low"
                      ? "text-orange-500 font-black"
                      : theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  Low To High
                </button>
              </div>
            </div>

            {/* CLEAR FILTER */}
            <div className="px-5 py-5">
              <button
                onClick={() => {
                  setMainCategory("all");

                  setProductCategory("all");

                  setPriceSort("");

                  setRatingSort("");
                }}
                className="w-full h-10 sm:h-11 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white text-sm font-bold hover:scale-105 transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="flex-1">
          {/* CATEGORY BUTTONS */}
          <div className="mb-5 sm:mb-6 flex flex-wrap gap-3">
            {dynamicCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setProductCategory(cat)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl capitalize text-xs sm:text-sm font-semibold transition-all duration-300
                ${
                  productCategory === cat
                    ? "bg-linear-to-r from-orange-500 to-amber-400 text-white shadow-lg"
                    : theme === "dark"
                      ? "bg-slate-900 border border-slate-800 text-gray-200 hover:bg-slate-800"
                      : "bg-white/80 border border-orange-100 text-gray-700 hover:bg-orange-50 backdrop-blur-xl"
                }`}
              >
                {cat.replace("-", " ")}
              </button>
            ))}
          </div>

          {/* EMPTY CART */}
          {filteredCart.length === 0 ? (
            <div
              className={`rounded-3xl sm:rounded-[30px] p-8 sm:p-12 text-center border shadow-lg
              ${
                theme === "dark"
                  ? "bg-slate-900 border-slate-800"
                  : "bg-white/80 border-orange-100 backdrop-blur-xl"
              }`}
            >
              <div className="text-6xl sm:text-7xl mb-5">🛒</div>

              <h1
                className={`text-3xl sm:text-4xl font-black
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                Cart is Empty
              </h1>

              <p
                className={`mt-3 text-sm
                ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
              >
                Add products to continue shopping
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* CART ITEMS */}
              {filteredCart.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-3xl sm:rounded-[28px] p-4 border flex flex-col lg:flex-row gap-5 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-xl
                  ${
                    theme === "dark"
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white/80 border-orange-100 backdrop-blur-xl"
                  }`}
                >
                  {/* IMAGE */}
                  <div
                    className={`h-36 w-full lg:w-40 rounded-[20px] sm:rounded-[22px] flex items-center justify-center overflow-hidden
                    ${theme === "dark" ? "bg-slate-800" : "bg-orange-50"}`}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-24 object-contain hover:scale-110 transition-all duration-500"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1">
                    <p className="text-orange-500 text-[10px] font-bold uppercase tracking-[2px]">
                      {item.brand}
                    </p>

                    <h1
                      className={`text-xl sm:text-2xl font-black mt-1
                      ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                    >
                      {item.title}
                    </h1>

                    <p
                      className={`mt-2 text-xs sm:text-sm line-clamp-2
                      ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {item.description}
                    </p>

                    {/* RATING */}
                    <div className="flex items-center gap-2 mt-4">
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

                    {/* PRICE + QUANTITY */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-5">
                      <h2 className="text-2xl sm:text-3xl font-black text-orange-500">
                        ${item.price}
                      </h2>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          className="h-9 w-9 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white flex items-center justify-center"
                        >
                          <FiMinus />
                        </button>

                        <span
                          className={`text-lg font-black
                          ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                        >
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => dispatch(increaseQuantity(item.id))}
                          className="h-9 w-9 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white flex items-center justify-center"
                        >
                          <FiPlus />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* TOTAL + DELETE */}
                  <div className="flex lg:flex-col justify-between items-center gap-4">
                    <h1 className="text-2xl sm:text-3xl font-black text-orange-500">
                      ${(item.price * item.quantity).toFixed(2)}
                    </h1>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="h-10 w-10 rounded-xl bg-red-500 text-white flex items-center justify-center hover:scale-110 transition-all duration-300"
                    >
                      <FiTrash2 className="text-base" />
                    </button>
                  </div>
                </div>
              ))}

              {/* TOTAL SECTION */}
              <div
                className={`rounded-3xl sm:rounded-[28px] p-5 sm:p-6 border shadow-lg
                ${
                  theme === "dark"
                    ? "bg-slate-900 border-slate-800"
                    : "bg-white/80 border-orange-100 backdrop-blur-xl"
                }`}
              >
                <div className="flex flex-col md:flex-row items-center justify-between gap-5">
                  <div>
                    <p
                      className={`text-sm
                      ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                    >
                      Final Total
                    </p>

                    <h1
                      className={`text-3xl sm:text-4xl font-black mt-2
                      ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                    >
                      ${totalPrice.toFixed(2)}
                    </h1>
                  </div>

                  <button className="w-full md:w-auto h-12 sm:h-14 px-6 sm:px-8 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
                    <FiShoppingBag />
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
