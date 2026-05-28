import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const [redirect, setRedirect] = useState(false);

  const user = JSON.parse(localStorage.getItem("LoggedInUser"));

  useEffect(() => {
    if (!user) {
      const timer = setTimeout(() => {
        setRedirect(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [user]);

  if (!user && redirect) {
    return <Navigate to="/login" />;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-br from-orange-50 via-white to-amber-50 overflow-hidden">
        {/* CARD */}
        <div className="w-full max-w-md bg-white/90 backdrop-blur-xl border border-orange-100 rounded-4xl shadow-2xl p-6 sm:p-8 md:p-10 text-center relative overflow-hidden">
          {/* GLOW */}
          <div className="absolute -top-20 -right-20 h-40 w-40 bg-orange-200 rounded-full blur-3xl opacity-40"></div>

          {/* ICON */}
          <div className="relative z-10">
            <div className="mx-auto h-20 w-20 rounded-full bg-linear-to-r from-orange-500 to-amber-400 flex items-center justify-center shadow-xl">
              <ShieldCheck className="text-white h-10 w-10" />
            </div>

            {/* LOADER */}
            <div className="mt-6 flex justify-center">
              <div className="h-12 w-12 border-[5px] border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            </div>

            {/* TEXT */}
            <h1 className="mt-6 text-2xl sm:text-3xl font-black text-gray-800 leading-tight">
              Checking Authentication...
            </h1>

            <p className="text-sm sm:text-base text-gray-500 mt-3 leading-7">
              Please wait while we verify your account and redirect you securely
              🔐
            </p>

            {/* STATUS */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-xs sm:text-sm font-bold">
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
              Redirecting to Login
            </div>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
