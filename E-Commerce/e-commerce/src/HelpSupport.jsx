import React, { useState } from "react";

import { FaPaperPlane, FaRobot, FaCrown, FaMagic } from "react-icons/fa";

import UseTheme from "./UseTheme";

import { useNavigate } from "react-router-dom";

const HelpSupport = () => {
  const { theme } = UseTheme();

  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cartItems")) || [];

  const wishlist = JSON.parse(localStorage.getItem("wishlistItems")) || [];

  const loggedInUser = JSON.parse(localStorage.getItem("LoggedInUser")) || {};

  const userName = loggedInUser.name || "User";

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const wishlistItems = wishlist.length;

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      type: "bot",
      text: `Hey ${userName} 👋 Welcome to RoyalMart AI Support. Ask me anything ✨`,
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage = {
      type: "user",
      text: message,
    };

    let botReply =
      "Sorry 😅 I couldn't understand that. Try asking something else.";

    const msg = message.toLowerCase();

    if (
      msg.includes("hy") ||
      msg.includes("hey") ||
      msg.includes("hello") ||
      msg.includes("wassup") ||
      msg.includes("whatsapp") ||
      msg.includes("yo")
    ) {
      botReply = `Hey ${userName} 👋 Wassup! Welcome back to RoyalMart ✨`;
    } else if (msg.includes("cart") && msg.includes("item")) {
      botReply = `You currently have ${totalItems} items in your cart 🛒`;
    } else if (
      msg.includes("cart") &&
      (msg.includes("price") || msg.includes("total"))
    ) {
      botReply = `Your total cart price is ₹${totalPrice.toFixed(2)} 💰`;
    } else if (msg.includes("wishlist")) {
      botReply = `You currently have ${wishlistItems} items in your wishlist ❤️`;
    } else if (msg.includes("shipping")) {
      botReply = "Shipping usually takes 3-7 business days 🚚";
    } else if (msg.includes("delivery")) {
      botReply = "Delivery is fast and secure with RoyalMart 🚀";
    } else if (msg.includes("return")) {
      botReply = "Products can be returned within 7 days 🔄";
    } else if (msg.includes("payment")) {
      botReply = "We support UPI, Debit Cards, Credit Cards & COD 💳";
    } else if (msg.includes("cancel")) {
      botReply = "Orders can be cancelled before shipping.";
    } else if (msg.includes("support")) {
      botReply = "RoyalMart support is available 24/7 🔥";
    } else if (msg.includes("coupon")) {
      botReply = "Coupons can be applied during checkout 🏷️";
    } else if (msg.includes("offer")) {
      botReply = "Latest premium offers are live right now 🎉";
    } else if (msg.includes("discount")) {
      botReply = "Big discounts are available on trending products 🔥";
    } else if (msg.includes("fashion")) {
      botReply = "RoyalMart has premium fashion collections 👗";
    } else if (msg.includes("electronics")) {
      botReply = "Latest electronics are available with huge deals ⚡";
    } else if (msg.includes("mens")) {
      botReply = "Premium mens collections are trending 👕";
    } else if (msg.includes("women")) {
      botReply = "Luxury women collections are available 💃";
    } else if (msg.includes("kids")) {
      botReply = "Cute kids collections are available 🧸";
    } else if (msg.includes("order")) {
      botReply = "You can place orders directly from product pages 🛍️";
    } else if (msg.includes("secure")) {
      botReply = "RoyalMart payments are 100% secure 🔒";
    } else if (msg.includes("refund")) {
      botReply = "Refunds are processed within 5-7 business days 💸";
    } else if (msg.includes("membership")) {
      botReply = "Premium membership gives exclusive benefits 👑";
    } else if (msg.includes("premium")) {
      botReply = "RoyalMart premium collections are trending ✨";
    } else if (msg.includes("ai")) {
      botReply = "I am RoyalMart AI Assistant 🤖";
    } else if (msg.includes("good")) {
      botReply = "Glad to hear that 😄";
    } else if (msg.includes("bad")) {
      botReply = "Sorry for the inconvenience 😔";
    } else if (msg.includes("thanks")) {
      botReply = "You're welcome ❤️";
    } else if (msg.includes("bye")) {
      botReply = `Goodbye ${userName} 👋 Have a great day ✨`;
    } else if (msg.includes("login") || msg.includes("sign in")) {
      botReply = "Redirecting you to Login page 🔐";

      setTimeout(() => {
        navigate("/Login");
      }, 1500);
    } else if (
      msg.includes("signup") ||
      msg.includes("register") ||
      msg.includes("create account")
    ) {
      botReply = "Redirecting you to Signup page ✨";

      setTimeout(() => {
        navigate("/Signup");
      }, 1500);
    } else if (
      msg.includes("forgot password") ||
      msg.includes("password") ||
      msg.includes("not remember")
    ) {
      botReply = "No worries 👋 Redirecting you to Forgot Password page...";

      setTimeout(() => {
        navigate("/ForgotPassword");
      }, 1500);
    }

    const botMessage = {
      type: "bot",
      text: botReply,
    };

    setChat([...chat, userMessage, botMessage]);

    setMessage("");
  };

  return (
    <div
      className={`min-h-screen px-4 sm:px-6 py-6 sm:py-10 transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-br from-black via-slate-950 to-slate-900 text-white"
          : "bg-linear-to-br from-[#fffaf5] via-orange-50 to-white text-gray-900"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {/* HEADING */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-4 sm:mb-5">
            <div className="relative">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-linear-to-r from-orange-500 to-amber-400 flex items-center justify-center shadow-[0_15px_50px_rgba(255,140,0,0.45)]">
                <FaRobot className="text-white text-2xl sm:text-3xl" />
              </div>

              <div className="absolute -top-1 -right-1 h-6 w-6 sm:h-7 sm:w-7 rounded-full bg-white flex items-center justify-center shadow-lg">
                <FaMagic className="text-orange-500 text-xs sm:text-sm" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black mb-3 bg-linear-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
            AI Support
          </h1>

          <p
            className={`max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-6 sm:leading-8 px-2
            ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}
          >
            Smart RoyalMart AI Assistant for cart, wishlist, orders, fashion,
            electronics, delivery & more.
          </p>
        </div>

        {/* CHAT CONTAINER */}
        <div
          className={`relative overflow-hidden rounded-3xl sm:rounded-[35px] border backdrop-blur-xl
          ${
            theme === "dark"
              ? "bg-slate-900/70 border-slate-800"
              : "bg-white/80 border-orange-100 shadow-[0_20px_80px_rgba(255,140,0,0.12)]"
          }`}
        >
          <div className="absolute top-0 right-0 h-32 w-32 sm:h-52 sm:w-52 rounded-full bg-orange-500/10 blur-3xl"></div>

          {/* TOP BAR */}
          <div
            className={`p-4 sm:p-5 border-b flex items-center gap-3 sm:gap-4
            ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
          >
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-linear-to-r from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shrink-0">
              <FaCrown className="text-white text-xl sm:text-2xl" />
            </div>

            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl font-black truncate">
                RoyalMart AI
              </h2>

              <p
                className={`text-xs sm:text-sm mt-1 truncate
                ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}
              >
                Hey {userName} 👋 Ask me anything...
              </p>
            </div>
          </div>

          {/* CHAT AREA */}
          <div className="h-105 sm:h-125 overflow-y-auto p-4 sm:p-5 space-y-4">
            {chat.map((item, index) => (
              <div
                key={index}
                className={`flex
                ${item.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[90%] sm:max-w-[80%] px-4 sm:px-5 py-3 rounded-[22px] sm:rounded-3xl text-xs sm:text-base leading-6 sm:leading-7 shadow-lg wrap-break-word
                  ${
                    item.type === "user"
                      ? "bg-linear-to-r from-orange-500 to-amber-400 text-white"
                      : theme === "dark"
                        ? "bg-slate-800 text-gray-200"
                        : "bg-orange-50 text-gray-700"
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}
          </div>

          {/* INPUT */}
          <div
            className={`p-3 sm:p-4 border-t flex items-center gap-2 sm:gap-3
            ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
          >
            <input
              type="text"
              placeholder={`Ask something ${userName}...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`flex-1 h-11 sm:h-14 rounded-xl sm:rounded-2xl px-4 sm:px-5 text-xs sm:text-base outline-none border transition-all duration-300
              ${
                theme === "dark"
                  ? "bg-slate-800 border-slate-700 text-white focus:border-orange-500"
                  : "bg-orange-50 border-orange-100 text-gray-800 focus:border-orange-400"
              }`}
            />

            <button
              onClick={handleSend}
              className="h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl bg-linear-to-r from-orange-500 to-amber-400 text-white flex items-center justify-center text-base sm:text-lg shadow-lg hover:scale-105 transition-all duration-300 shrink-0"
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;
