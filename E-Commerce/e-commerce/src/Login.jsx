import React, { useState } from "react";

import { FiMail, FiLock } from "react-icons/fi";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

import UseTheme from "./UseTheme";

const Login = () => {
  const navigate = useNavigate();

  const { theme } = UseTheme();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      setSuccess("");

      return;
    }

    setIsSubmitting(true);

    const users = JSON.parse(localStorage.getItem("ECommerceUsers")) || [];

    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase() &&
        user.password === formData.password,
    );

    if (!existingUser) {
      setErrors({
        email: "Invalid email or password",
      });

      setSuccess("");

      setIsSubmitting(false);

      return;
    }

    localStorage.setItem("LoggedInUser", JSON.stringify(existingUser));

    setTimeout(() => {
      setSuccess("Login Successful 🎉");

      setFormData({
        email: "",
        password: "",
      });

      setErrors({});

      setIsSubmitting(false);

      navigate("/");
    }, 1500);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 sm:px-5 py-6 sm:py-10 transition-all duration-500 overflow-hidden
      ${
        theme === "dark"
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-br from-cyan-100 via-white to-blue-100"
      }`}
    >
      <div
        className={`relative overflow-hidden w-full max-w-md rounded-3xl sm:rounded-[35px] p-5 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.15)] border backdrop-blur-xl transition-all duration-500
        ${
          theme === "dark"
            ? "bg-slate-900/80 border-slate-800"
            : "bg-white/80 border-cyan-100"
        }`}
      >
        {/* GLOW */}
        <div
          className={`absolute -top-16 sm:-top-20 -right-16 sm:-right-20 h-36 w-36 sm:h-52 sm:w-52 rounded-full blur-3xl
          ${theme === "dark" ? "bg-cyan-500/10" : "bg-cyan-300/20"}`}
        ></div>

        {/* HEADER */}
        <div className="relative z-10 text-center">
          <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🔐</div>

          <h1
            className={`text-3xl sm:text-4xl font-black leading-tight
            ${theme === "dark" ? "text-white" : "text-gray-900"}`}
          >
            Welcome Back
          </h1>

          <p
            className={`mt-2 sm:mt-3 text-sm sm:text-base
            ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
          >
            Login to continue shopping
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-7 sm:mt-10 space-y-4 sm:space-y-5"
        >
          {/* EMAIL */}
          <div>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base sm:text-lg" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={`w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border pl-11 sm:pl-12 pr-4 outline-none text-sm sm:text-base transition-all duration-300
                ${
                  errors.email
                    ? "border-red-500"
                    : theme === "dark"
                      ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-cyan-400"
                      : "bg-white border-cyan-100 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400"
                }`}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-xs sm:text-sm mt-2">
                {errors.email}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base sm:text-lg" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border pl-11 sm:pl-12 pr-12 outline-none text-sm sm:text-base transition-all duration-300
                ${
                  errors.password
                    ? "border-red-500"
                    : theme === "dark"
                      ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-cyan-400"
                      : "bg-white border-cyan-100 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm sm:text-base"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-xs sm:text-sm mt-2">
                {errors.password}
              </p>
            )}
          </div>

          {/* OPTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm">
            <label
              className={`flex items-center gap-2
              ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
            >
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              to="/ForgotPassword"
              className="text-cyan-500 font-medium hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-linear-to-r from-cyan-500 via-sky-500 to-blue-500 text-white font-bold text-sm sm:text-lg shadow-[0_15px_40px_rgba(0,180,255,0.35)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Logging In..." : "Login"}
          </button>

          {/* SUCCESS */}
          {success && (
            <div className="bg-green-100 text-green-700 text-xs sm:text-sm p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center font-medium">
              {success}
            </div>
          )}
        </form>

        {/* FOOTER */}
        <p
          className={`text-center mt-6 sm:mt-8 text-sm sm:text-base
          ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
        >
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-cyan-500 font-semibold cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
