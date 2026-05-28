import React, { useState } from "react";

import { FiMail, FiLock } from "react-icons/fi";

import { FaEye, FaEyeSlash } from "react-icons/fa";

const ForgotPassword = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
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

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.newPassword !== formData.confirmPassword) {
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

    const userIndex = users.findIndex(
      (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
    );

    if (userIndex === -1) {
      setErrors({
        email: "Email not found",
      });

      setSuccess("");

      setIsSubmitting(false);

      return;
    }

    users[userIndex].password = formData.newPassword;

    localStorage.setItem("ECommerceUsers", JSON.stringify(users));

    setTimeout(() => {
      setSuccess("Password updated successfully 🎉");

      setFormData({
        email: "",
        newPassword: "",
        confirmPassword: "",
      });

      setErrors({});

      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-rose-100 via-white to-pink-100 px-4 sm:px-5 py-6 sm:py-10">
      <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-[35px] shadow-2xl p-5 sm:p-8">
        {/* HEADER */}
        <div className="text-center">
          <div className="text-5xl sm:text-6xl mb-4">🔑</div>

          <h1 className="text-3xl sm:text-4xl font-black text-gray-800 leading-tight">
            Reset Password
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Enter your email and new password
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-8 sm:mt-10 space-y-5">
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
                    : "border-gray-200 focus:border-rose-400"
                }`}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-xs sm:text-sm mt-2">
                {errors.email}
              </p>
            )}
          </div>

          {/* NEW PASSWORD */}
          <div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base sm:text-lg" />

              <input
                type={showPassword ? "text" : "password"}
                name="newPassword"
                placeholder="New Password"
                value={formData.newPassword}
                onChange={handleChange}
                className={`w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border pl-11 sm:pl-12 pr-12 outline-none text-sm sm:text-base transition-all duration-300
                ${
                  errors.newPassword
                    ? "border-red-500"
                    : "border-gray-200 focus:border-rose-400"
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

            {errors.newPassword && (
              <p className="text-red-500 text-xs sm:text-sm mt-2">
                {errors.newPassword}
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
                    : "border-gray-200 focus:border-rose-400"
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
            className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-linear-to-r from-cyan-500 via-sky-500 to-blue-500 text-white font-bold text-sm sm:text-lg hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? "Updating Password..." : "Reset Password"}
          </button>

          {/* SUCCESS */}
          {success && (
            <div className="bg-green-100 text-green-700 text-xs sm:text-sm p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center font-medium">
              {success}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
