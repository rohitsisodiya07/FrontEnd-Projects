import React from "react";
import footerLogo from "../src/assets/logo2.png";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaLocationArrow,
  FaMobileAlt,
  FaHeadset,
  FaEnvelope,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import UseTheme from "./UseTheme";

const Footer = () => {
  const { theme } = UseTheme();

  const navigate = useNavigate();

  const FooterLinks = [
    {
      title: "Home",
      link: "/",
    },

    {
      title: "Mens Wear",
      link: "/Mens",
    },

    {
      title: "Kids Wear",
      link: "/Kids",
    },

    {
      title: "Women",
      link: "/Women",
    },

    {
      title: "Electronics",
      link: "/Electronics",
    },
  ];

  return (
    <footer
      className={`relative overflow-hidden transition-all duration-500
      ${
        theme === "dark"
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-black text-white"
          : "bg-linear-to-br from-[#fffaf5] via-orange-50 to-white text-gray-900"
      }`}
    >
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 h-80 w-80 sm:h-125 sm:w-125 rounded-full blur-3xl
        ${theme === "dark" ? "bg-orange-500/10" : "bg-orange-300/20"}`}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-14 py-16 sm:py-20 border-b
          ${theme === "dark" ? "border-slate-800" : "border-orange-100"}`}
        >
          <div className="space-y-6 sm:space-y-7">
            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className={`p-2 sm:p-3 rounded-2xl sm:rounded-3xl shadow-xl
                ${
                  theme === "dark"
                    ? "bg-slate-900 border border-slate-800"
                    : "bg-white border border-orange-100"
                }`}
              >
                <img
                  src={footerLogo}
                  alt="logo"
                  className="w-14 h-14 sm:w-18 sm:h-18 object-contain"
                />
              </div>

              <div>
                <h1
                  className={`text-3xl sm:text-4xl font-black tracking-tight
                  ${
                    theme === "dark"
                      ? "bg-linear-to-r from-orange-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent"
                      : "bg-linear-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent"
                  }`}
                >
                  RoyalMart
                </h1>

                <p className="text-orange-400 text-xs sm:text-sm tracking-[2px] sm:tracking-[3px] font-semibold uppercase">
                  Premium Ecommerce
                </p>
              </div>
            </div>

            <p
              className={`leading-7 sm:leading-8 max-w-md text-sm sm:text-base
              ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}
            >
              Discover premium fashion collections, trending gadgets & luxury
              shopping experiences with RoyalMart ✨
            </p>

            <div className="flex items-center gap-3 sm:gap-4 pt-2 flex-wrap">
              <a
                href="https://github.com/rohitsisodiya07"
                target="_blank"
                rel="noreferrer"
                className={`
                  group h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-2xl
                  transition-all duration-300 hover:-translate-y-2 hover:scale-110
                  ${
                    theme === "dark"
                      ? "bg-slate-900 border border-slate-800 hover:bg-black"
                      : "bg-white border border-orange-100 hover:bg-black hover:text-white shadow-lg"
                  }
                `}
              >
                <FaGithub />
              </a>

              <a
                href="https://github.com/rohitsisodiya07"
                target="_blank"
                rel="noreferrer"
                className={`
                  group h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-2xl
                  transition-all duration-300 hover:-translate-y-2 hover:scale-110
                  ${
                    theme === "dark"
                      ? "bg-slate-900 border border-slate-800 hover:bg-linear-to-r hover:from-pink-500 hover:to-orange-400"
                      : "bg-white border border-orange-100 hover:bg-linear-to-r hover:from-pink-500 hover:to-orange-400 hover:text-white shadow-lg"
                  }
                `}
              >
                <FaInstagram />
              </a>

              <a
                href="https://github.com/rohitsisodiya07"
                target="_blank"
                rel="noreferrer"
                className={`
                  group h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-2xl
                  transition-all duration-300 hover:-translate-y-2 hover:scale-110
                  ${
                    theme === "dark"
                      ? "bg-slate-900 border border-slate-800 hover:bg-blue-500"
                      : "bg-white border border-orange-100 hover:bg-blue-500 hover:text-white shadow-lg"
                  }
                `}
              >
                <FaFacebook />
              </a>

              <a
                href="https://www.linkedin.com/in/rohit-sisodiya25/"
                target="_blank"
                rel="noreferrer"
                className={`
                  group h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-2xl
                  transition-all duration-300 hover:-translate-y-2 hover:scale-110
                  ${
                    theme === "dark"
                      ? "bg-slate-900 border border-slate-800 hover:bg-cyan-500"
                      : "bg-white border border-orange-100 hover:bg-cyan-500 hover:text-white shadow-lg"
                  }
                `}
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className="lg:mx-auto">
            <h1 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 text-orange-500">
              Quick Links
            </h1>

            <ul className="space-y-4 sm:space-y-5">
              {FooterLinks.map((link) => (
                <li
                  key={link.title}
                  onClick={() => navigate(link.link)}
                  className={`
                    cursor-pointer text-sm sm:text-base font-medium transition-all duration-300
                    hover:translate-x-2 hover:text-orange-500
                    ${theme === "dark" ? "text-gray-300" : "text-gray-700"}
                  `}
                >
                  {link.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 text-orange-500">
              Help & Support
            </h1>

            <div className="space-y-5">
              <div
                className={`rounded-3xl p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1
                ${
                  theme === "dark"
                    ? "bg-slate-900/70 border border-slate-800"
                    : "bg-white/80 border border-orange-100 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-3">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-2xl bg-orange-100 flex items-center justify-center">
                    <FaHeadset className="text-orange-500 text-lg sm:text-xl" />
                  </div>

                  <div>
                    <h2 className="font-bold text-base sm:text-lg">
                      AI Support
                    </h2>

                    <p
                      className={
                        theme === "dark"
                          ? "text-gray-400 text-xs sm:text-sm"
                          : "text-gray-500 text-xs sm:text-sm"
                      }
                    >
                      Smart RoyalMart AI Assistant
                    </p>
                  </div>
                </div>

                <button
                  className="w-full mt-2 rounded-2xl bg-orange-500 py-3 text-sm sm:text-base text-white font-semibold hover:bg-orange-600 transition-all duration-300 cursor-pointer"
                  onClick={() => navigate("/HelpSupport")}
                >
                  Contact Support
                </button>
              </div>

              <div
                className={`rounded-3xl p-4 sm:p-5
                ${
                  theme === "dark"
                    ? "bg-slate-900/70 border border-slate-800"
                    : "bg-white/80 border border-orange-100 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                    <FaEnvelope className="text-blue-500 text-lg sm:text-xl" />
                  </div>

                  <div>
                    <p className="text-orange-500 text-xs sm:text-sm font-semibold">
                      Email Support
                    </p>

                    <p
                      className={`max-w-60 wrap-break-word text-[11px] sm:text-xs
                      ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}
                    >
                      rohitsisodiya2503@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 text-orange-500">
              Contact Info
            </h1>

            <div className="space-y-5 sm:space-y-6">
              <div
                className={`flex items-center gap-4 sm:gap-5 rounded-3xl p-4 sm:p-5
                ${
                  theme === "dark"
                    ? "bg-slate-900/70 border border-slate-800"
                    : "bg-white/80 border border-orange-100 shadow-sm"
                }`}
              >
                <div className="h-11 w-11 sm:h-14 sm:w-14 rounded-2xl bg-orange-100 flex items-center justify-center shadow-md">
                  <FaLocationArrow className="text-orange-500 text-lg sm:text-xl" />
                </div>

                <div>
                  <p className="text-orange-500 text-xs sm:text-sm font-semibold">
                    Location
                  </p>

                  <p
                    className={`text-sm sm:text-base
                    ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}
                  >
                    Jaipur, Rajasthan, India
                  </p>
                </div>
              </div>

              <div
                className={`flex items-center gap-4 sm:gap-5 rounded-3xl p-4 sm:p-5
                ${
                  theme === "dark"
                    ? "bg-slate-900/70 border border-slate-800"
                    : "bg-white/80 border border-orange-100 shadow-sm"
                }`}
              >
                <div className="h-11 w-11 sm:h-14 sm:w-14 rounded-2xl bg-green-100 flex items-center justify-center shadow-md">
                  <FaMobileAlt className="text-green-500 text-lg sm:text-xl" />
                </div>

                <div>
                  <p className="text-orange-500 text-xs sm:text-sm font-semibold">
                    Phone
                  </p>

                  <p
                    className={`text-sm sm:text-base
                    ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}
                  >
                    +91 7877825967
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 sm:py-7 text-center">
          <p
            className={`text-sm sm:text-base
            ${theme === "dark" ? "text-gray-500" : "text-gray-600"}`}
          >
            © 2026 RoyalMart. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
