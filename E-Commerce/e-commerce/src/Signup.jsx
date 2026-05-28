import React, { useState } from "react";

import { FiMail, FiLock, FiUser } from "react-icons/fi";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import UseTheme from "./UseTheme";

const Signup = () => {
  const navigate = useNavigate();

  const { theme } = UseTheme();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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
      (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
    );

    if (existingUser) {
      setErrors({
        email: "Email already exists",
      });

      setSuccess("");

      setIsSubmitting(false);

      return;
    }

    const newUser = {
      ...formData,
      email: formData.email.toLowerCase(),
    };

    users.push(newUser);

    localStorage.setItem("ECommerceUsers", JSON.stringify(users));

    setTimeout(() => {
      setSuccess("Account created successfully 🎉");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setErrors({});

      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 sm:px-5 py-6 sm:py-10 transition-all duration-500 overflow-hidden
      ${
        theme === "dark"
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-black"
          : "bg-linear-to-br from-orange-100 via-white to-amber-100"
      }`}
    >
      <div
        className={`relative overflow-hidden w-full max-w-md rounded-3xl sm:rounded-[35px] shadow-2xl p-5 sm:p-8 transition-all duration-500
        ${
          theme === "dark" ? "bg-slate-900 border border-slate-800" : "bg-white"
        }`}
      >
        {/* GLOW */}
        <div
          className={`absolute -top-16 sm:-top-20 -right-16 sm:-right-20 h-36 w-36 sm:h-52 sm:w-52 rounded-full blur-3xl
          ${theme === "dark" ? "bg-orange-500/10" : "bg-orange-300/20"}`}
        ></div>

        {/* HEADER */}
        <div className="relative z-10 text-center">
          <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🛍️</div>

          <h1
            className={`text-3xl sm:text-4xl font-black leading-tight
            ${theme === "dark" ? "text-white" : "text-gray-800"}`}
          >
            Create Account
          </h1>

          <p
            className={`mt-2 sm:mt-3 text-sm sm:text-base
            ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
          >
            Signup to continue shopping
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-7 sm:mt-10 space-y-4 sm:space-y-5"
        >
          {/* NAME */}
          <div>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base sm:text-lg" />

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border pl-11 sm:pl-12 pr-4 outline-none text-sm sm:text-base transition-all duration-300
                ${
                  errors.name
                    ? "border-red-500"
                    : theme === "dark"
                      ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-orange-400"
                      : "border-gray-200 focus:border-orange-400"
                }`}
              />
            </div>

            {errors.name && (
              <p className="text-red-500 text-xs sm:text-sm mt-2">
                {errors.name}
              </p>
            )}
          </div>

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
                      ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-orange-400"
                      : "border-gray-200 focus:border-orange-400"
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
                      ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-orange-400"
                      : "border-gray-200 focus:border-orange-400"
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

          {/* CONFIRM PASSWORD */}
          <div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base sm:text-lg" />

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border pl-11 sm:pl-12 pr-4 outline-none text-sm sm:text-base transition-all duration-300
                ${
                  errors.confirmPassword
                    ? "border-red-500"
                    : theme === "dark"
                      ? "bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-orange-400"
                      : "border-gray-200 focus:border-orange-400"
                }`}
              />
            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-xs sm:text-sm mt-2">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-linear-to-r from-orange-500 to-amber-400 text-white font-bold text-sm sm:text-lg hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? "Creating Account..." : "Sign Up"}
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
          Already have an account?{" "}
          <span
            onClick={() => navigate("/Login")}
            className="text-orange-500 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
