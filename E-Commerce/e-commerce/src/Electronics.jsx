import React, { useEffect, useState } from "react";

import { FaStar } from "react-icons/fa";

import { IoFlashSharp, IoHeart, IoHeartOutline } from "react-icons/io5";

import { FiShoppingCart, FiEye, FiCheck } from "react-icons/fi";

import UseTheme from "./UseTheme";

import { LazyLoadImage } from "react-lazy-load-image-component";

import "react-lazy-load-image-component/src/effects/blur.css";

import { useDispatch, useSelector } from "react-redux";

import { fetchElectronicData } from "./slice/electronicSlice";

import { addToCart } from "./slice/cartSlice";

import { addToWishlist, removeFromWishlist } from "./slice/wishlistSlice";

const Electronics = ({ search }) => {
  const dispatch = useDispatch();

  const { data, loading } = useSelector((state) => state.electronic);

  const { cartItems } = useSelector((state) => state.cart);

  const { wishlistItems } = useSelector((state) => state.wishlist);

  const [sort, setSort] = useState("");

  const [selectedBrand, setSelectedBrand] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [showPreview, setShowPreview] = useState(false);

  const { theme } = UseTheme();

  useEffect(() => {
    dispatch(fetchElectronicData());
  }, [dispatch]);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  const handleWishlist = (item) => {
    const exists = wishlistItems.find((wish) => wish.id === item.id);

    if (exists) {
      dispatch(removeFromWishlist(item.id));
    } else {
      dispatch(addToWishlist(item));
    }
  };

  const brands = [...new Set(data.map((item) => item.brand))];

  const categories = [...new Set(data.map((item) => item.category))];

  const filteredData = data
    .filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.brand?.toLowerCase().includes(search.toLowerCase()) ||
        item.category?.toLowerCase().includes(search.toLowerCase()),
    )

    .filter((item) => (selectedBrand ? item.brand === selectedBrand : true))

    .filter((item) =>
      selectedCategory ? item.category === selectedCategory : true,
    )

    .sort((a, b) => {
      if (sort === "premium") {
        return b.rating - a.rating;
      }

      if (sort === "reviews") {
        return a.rating - b.rating;
      }

      if (sort === "luxury") {
        return b.price - a.price;
      }

      if (sort === "deals") {
        return a.price - b.price;
      }

      return 0;
    });

  return (
    <div
      className={`min-h-screen overflow-hidden px-4 sm:px-5 py-6 sm:py-10 transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-br from-cyan-50 via-white to-blue-50"
      }`}
    >
      <div className="relative mx-auto max-w-7xl">
        {/* TOP GLOW */}
        <div
          className={`absolute -top-20 sm:-top-32 left-1/2 h-72 w-72 sm:h-100 sm:w-100 -translate-x-1/2 rotate-45 rounded-[50px] sm:rounded-[80px] blur-3xl
          ${theme === "dark" ? "bg-cyan-500/10" : "bg-cyan-300/20"}`}
        ></div>

        {/* HEADING */}
        <div className="relative z-10 text-center mb-10 sm:mb-14">
          <span
            className={`border px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-sm font-semibold tracking-[2px] sm:tracking-[3px] shadow-md backdrop-blur-xl
            ${
              theme === "dark"
                ? "border-cyan-400/20 bg-slate-800/70 text-cyan-300"
                : "border-cyan-200 bg-white/70 text-cyan-500"
            }`}
          >
            ELECTRONICS COLLECTION
          </span>

          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-black mt-5 sm:mt-6 tracking-tight leading-tight
            ${theme === "dark" ? "text-white" : "text-gray-900"}`}
          >
            Smart Gadgets Store
          </h1>

          <p
            className={`mt-4 text-xs sm:text-sm lg:text-base max-w-2xl mx-auto leading-relaxed px-3
            ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
          >
            Explore trending smartphones, laptops, accessories & premium gadgets
            ⚡
          </p>
        </div>

        {/* MAIN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
          {/* FILTERS */}
          <div
            className={`w-full lg:w-65 h-fit lg:sticky lg:top-24 rounded-3xl sm:rounded-[30px] overflow-hidden
            ${
              theme === "dark"
                ? "bg-slate-900 border border-slate-700"
                : "bg-white border border-cyan-100 shadow-xl"
            }`}
          >
            <div className="p-5 sm:p-6 border-b">
              <h1 className="text-xl sm:text-2xl font-black">Filters</h1>
            </div>

            {/* SORT */}
            <div className="p-5 sm:p-6 border-b">
              <h2 className="font-bold uppercase text-xs sm:text-sm mb-4 sm:mb-5">
                Sort By
              </h2>

              <div className="flex flex-wrap lg:flex-col gap-3 sm:gap-4">
                <button
                  onClick={() => setSort("premium")}
                  className={`text-left text-sm transition-all duration-300 hover:text-cyan-500 cursor-pointer
                  ${sort === "premium" ? "text-cyan-500 font-bold" : ""}`}
                >
                  Premium Picks
                </button>

                <button
                  onClick={() => setSort("reviews")}
                  className={`text-left text-sm transition-all duration-300 hover:text-cyan-500 cursor-pointer
                  ${sort === "reviews" ? "text-cyan-500 font-bold" : ""}`}
                >
                  Customer Reviews
                </button>

                <button
                  onClick={() => setSort("luxury")}
                  className={`text-left text-sm transition-all duration-300 hover:text-cyan-500 cursor-pointer
                  ${sort === "luxury" ? "text-cyan-500 font-bold" : ""}`}
                >
                  Luxury Collection
                </button>

                <button
                  onClick={() => setSort("deals")}
                  className={`text-left text-sm transition-all duration-300 hover:text-cyan-500 cursor-pointer
                  ${sort === "deals" ? "text-cyan-500 font-bold" : ""}`}
                >
                  Best Deals
                </button>
              </div>
            </div>

            {/* BRANDS */}
            <div className="p-5 sm:p-6 border-b">
              <h2 className="font-bold uppercase text-xs sm:text-sm mb-4 sm:mb-5">
                Brands
              </h2>

              <div className="flex flex-wrap lg:flex-col gap-3 sm:gap-4 max-h-64 overflow-y-auto">
                {brands.map((brand, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedBrand(brand)}
                    className={`text-left text-sm transition-all duration-300 hover:text-cyan-500 cursor-pointer
                    ${
                      selectedBrand === brand ? "text-cyan-500 font-bold" : ""
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* CATEGORY */}
            <div className="p-5 sm:p-6">
              <h2 className="font-bold uppercase text-xs sm:text-sm mb-4 sm:mb-5">
                Categories
              </h2>

              <div className="flex flex-wrap lg:flex-col gap-3 sm:gap-4">
                {categories.map((cat, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-sm capitalize transition-all duration-300 hover:text-cyan-500 cursor-pointer
                    ${
                      selectedCategory === cat ? "text-cyan-500 font-bold" : ""
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-8">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div
                    key={index}
                    className={`rounded-3xl sm:rounded-[30px] overflow-hidden animate-pulse
                      ${
                        theme === "dark"
                          ? "bg-slate-900 border border-slate-700"
                          : "bg-white border border-cyan-100 shadow-lg"
                      }`}
                  >
                    <div
                      className={`h-48 sm:h-56
                        ${theme === "dark" ? "bg-slate-800" : "bg-cyan-100"}`}
                    ></div>

                    <div className="p-4 sm:p-5">
                      <div
                        className={`h-3 w-20 rounded-full
                          ${theme === "dark" ? "bg-slate-700" : "bg-cyan-100"}`}
                      ></div>

                      <div
                        className={`h-6 w-full rounded-xl mt-4
                          ${theme === "dark" ? "bg-slate-700" : "bg-cyan-100"}`}
                      ></div>

                      <div
                        className={`h-4 w-full rounded-xl mt-4
                          ${theme === "dark" ? "bg-slate-700" : "bg-cyan-100"}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-8">
                {filteredData.map((item) => (
                  <div
                    key={item.id}
                    className={`group rounded-3xl sm:rounded-[30px] overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                    ${
                      theme === "dark"
                        ? "border border-slate-700 bg-slate-900/80 hover:border-cyan-400/40"
                        : "border border-cyan-100 bg-white/80 shadow-md hover:shadow-2xl hover:border-cyan-300"
                    }`}
                  >
                    {/* IMAGE */}
                    <div
                      className={`relative h-48 sm:h-56 flex items-center justify-center overflow-hidden
                      ${
                        theme === "dark"
                          ? "bg-linear-to-br from-slate-800 via-slate-900 to-black"
                          : "bg-linear-to-br from-cyan-50 via-white to-blue-50"
                      }`}
                    >
                      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-black text-white text-[9px] sm:text-[10px] px-3 py-1 rounded-full z-20">
                        TECH
                      </div>

                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-linear-to-r from-cyan-500 to-blue-500 text-white text-[9px] sm:text-[10px] px-3 py-1 rounded-full z-20 shadow-lg">
                        {item.discountPercentage?.toFixed(0)}% OFF
                      </div>

                      <LazyLoadImage
                        src={item.thumbnail}
                        alt={item.title}
                        effect="blur"
                        className="relative z-10 h-28 sm:h-36 object-contain transition-all duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                        <button
                          onClick={() => {
                            setSelectedProduct(item);

                            setShowPreview(true);
                          }}
                          className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white text-black flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300 shadow-xl"
                        >
                          <FiEye />
                        </button>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1">
                      <p className="text-cyan-500 text-[10px] sm:text-[11px] font-bold uppercase tracking-[2px]">
                        {item.brand || "Premium"}
                      </p>

                      <h2
                        className={`text-lg sm:text-xl font-black mt-2 line-clamp-1
                        ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                      >
                        {item.title}
                      </h2>

                      <p
                        className={`text-xs sm:text-sm mt-3 line-clamp-2 flex-1
                        ${
                          theme === "dark" ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {item.description}
                      </p>

                      {/* RATING */}
                      <div className="flex items-center justify-between mt-5">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-yellow-100">
                            <FaStar className="text-yellow-500 text-xs" />
                          </div>

                          <span className="text-xs sm:text-sm font-bold">
                            {item.rating}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-emerald-500 text-[10px] sm:text-xs font-semibold">
                          <IoFlashSharp />
                          {item.stock} Left
                        </div>
                      </div>

                      {/* PRICE */}
                      <div className="mt-5 sm:mt-6 flex items-center justify-between">
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                          ${item.price}
                        </h2>
                      </div>

                      {/* BUTTONS */}
                      <div className="flex gap-3 mt-6 sm:mt-7">
                        <button
                          onClick={() => handleAddToCart(item)}
                          className={`flex-1 h-11 sm:h-12 flex items-center justify-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold shadow-md transition-all duration-300 cursor-pointer hover:shadow-xl hover:scale-[1.02]
                          ${
                            cartItems.find((cart) => cart.id === item.id)
                              ? "bg-green-500 text-white"
                              : "bg-linear-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white"
                          }`}
                        >
                          {cartItems.find((cart) => cart.id === item.id) ? (
                            <>
                              <FiCheck />
                              Added
                            </>
                          ) : (
                            <>
                              <FiShoppingCart />
                              Add To Cart
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => handleWishlist(item)}
                          className={`h-11 w-11 sm:h-12 sm:w-12 flex items-center justify-center rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer hover:scale-110
                          ${
                            wishlistItems.find((wish) => wish.id === item.id)
                              ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                              : theme === "dark"
                                ? "border border-slate-700 text-cyan-400 hover:bg-slate-800"
                                : "border border-cyan-100 text-cyan-500 hover:bg-cyan-50"
                          }`}
                        >
                          {wishlistItems.find((wish) => wish.id === item.id) ? (
                            <IoHeart className="text-lg sm:text-xl" />
                          ) : (
                            <IoHeartOutline className="text-lg sm:text-xl" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MODAL */}
        {showPreview && selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start sm:items-center justify-center px-4 py-6 overflow-y-auto">
            <div
              className={`relative w-full max-w-3xl rounded-3xl sm:rounded-[30px] overflow-y-auto max-h-[95vh] shadow-2xl
              ${
                theme === "dark"
                  ? "bg-slate-900 border border-slate-700"
                  : "bg-white"
              }`}
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() => setShowPreview(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-50 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-red-500 text-white text-lg sm:text-xl font-bold hover:scale-110 transition-all duration-300 cursor-pointer"
              >
                ×
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className={`flex items-center justify-center p-5 sm:p-6 min-h-65 sm:min-h-80
                  ${theme === "dark" ? "bg-slate-950" : "bg-cyan-50"}`}
                >
                  <img
                    src={selectedProduct.thumbnail}
                    alt={selectedProduct.title}
                    className="h-44 sm:h-56 object-contain hover:scale-105 transition-all duration-500"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-center">
                  <p className="text-cyan-500 uppercase text-[10px] sm:text-xs font-bold tracking-[3px]">
                    {selectedProduct.brand}
                  </p>

                  <h1
                    className={`text-2xl sm:text-3xl font-black mt-3 leading-tight
                    ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                  >
                    {selectedProduct.title}
                  </h1>

                  <p
                    className={`mt-4 text-xs sm:text-sm leading-relaxed line-clamp-3
                    ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {selectedProduct.description}
                  </p>

                  <div className="flex items-center gap-4 mt-5">
                    <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-yellow-100">
                      <FaStar className="text-yellow-500 text-sm" />
                    </div>

                    <div>
                      <h2 className="font-bold text-base sm:text-lg">
                        {selectedProduct.rating}
                      </h2>

                      <p
                        className={`text-[10px] sm:text-xs
                        ${
                          theme === "dark" ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        Product Rating
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h1 className="text-3xl sm:text-4xl font-black text-cyan-500">
                      ${selectedProduct.price}
                    </h1>

                    <p className="text-emerald-500 font-semibold mt-1 text-xs sm:text-sm">
                      {selectedProduct.stock} Items Left
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <div
                      className={`p-3 rounded-2xl
                      ${theme === "dark" ? "bg-slate-800" : "bg-cyan-50"}`}
                    >
                      <p className="text-[10px] sm:text-[11px] text-gray-400">
                        Availability
                      </p>

                      <h2 className="font-bold text-emerald-500 mt-1 text-[11px] sm:text-xs">
                        {selectedProduct.availabilityStatus}
                      </h2>
                    </div>

                    <div
                      className={`p-3 rounded-2xl
                      ${theme === "dark" ? "bg-slate-800" : "bg-cyan-50"}`}
                    >
                      <p className="text-[10px] sm:text-[11px] text-gray-400">
                        Shipping
                      </p>

                      <h2 className="font-bold mt-1 text-[11px] sm:text-xs">
                        {selectedProduct.shippingInformation}
                      </h2>
                    </div>

                    <div
                      className={`p-3 rounded-2xl
                      ${theme === "dark" ? "bg-slate-800" : "bg-cyan-50"}`}
                    >
                      <p className="text-[10px] sm:text-[11px] text-gray-400">
                        Warranty
                      </p>

                      <h2 className="font-bold mt-1 text-[11px] sm:text-xs">
                        {selectedProduct.warrantyInformation}
                      </h2>
                    </div>

                    <div
                      className={`p-3 rounded-2xl
                      ${theme === "dark" ? "bg-slate-800" : "bg-cyan-50"}`}
                    >
                      <p className="text-[10px] sm:text-[11px] text-gray-400">
                        Return Policy
                      </p>

                      <h2 className="font-bold mt-1 text-[11px] sm:text-xs">
                        {selectedProduct.returnPolicy}
                      </h2>
                    </div>
                  </div>

                  <div
                    className={`mt-4 p-3 rounded-2xl
                    ${theme === "dark" ? "bg-slate-800" : "bg-cyan-50"}`}
                  >
                    <p className="text-[10px] sm:text-[11px] text-gray-400">
                      Category
                    </p>

                    <h2 className="font-bold capitalize mt-1 text-xs sm:text-sm">
                      {selectedProduct.category}
                    </h2>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => handleAddToCart(selectedProduct)}
                      className="flex-1 h-11 sm:h-12 rounded-2xl bg-linear-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white text-xs sm:text-sm font-bold hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
                    >
                      <FiShoppingCart />
                      Add To Cart
                    </button>

                    <button
                      onClick={() => handleWishlist(selectedProduct)}
                      className={`h-11 w-11 sm:h-12 sm:w-12 rounded-2xl flex items-center justify-center text-xl sm:text-2xl transition-all duration-300 cursor-pointer
                      ${
                        wishlistItems.find(
                          (wish) => wish.id === selectedProduct.id,
                        )
                          ? "bg-red-500 text-white"
                          : theme === "dark"
                            ? "border border-slate-700 text-white"
                            : "border border-cyan-100 text-cyan-500"
                      }`}
                    >
                      {wishlistItems.find(
                        (wish) => wish.id === selectedProduct.id,
                      ) ? (
                        <IoHeart />
                      ) : (
                        <IoHeartOutline />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Electronics;
