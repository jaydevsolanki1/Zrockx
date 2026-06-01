import React, { useState, useCallback } from "react";

import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import ThemeToggle from "../components/ThemeToggle";

/* ======================================================
   AUTH PAGE COMPONENT
   ------------------------------------------------------
   Handles:
   - Login / SignUp UI switching
   - Theme toggle integration
   - Auth layout design (glassmorphism UI)
====================================================== */

function AuthPage() {
  /* ---------- AUTH STATE (LOGIN / SIGNUP TOGGLE) ---------- */
  const [isLogin, setIsLogin] = useState(true);

  /* ---------- TOGGLE AUTH MODE ---------- */
  const toggleAuthMode = useCallback(() => {
    setIsLogin((prev) => !prev);
  }, []);

  return (
    /* ======================================================
       MAIN WRAPPER
    ====================================================== */
    <div
      className="
      min-h-screen
      bg-white dark:bg-black
      text-black dark:text-white
      transition-colors duration-300
      relative overflow-hidden
      flex items-center justify-center
      px-5
    "
    >
      {/* ======================================================
         BACKGROUND EFFECTS (GLOW ORBS)
      ====================================================== */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full" />

      {/* ======================================================
         THEME TOGGLE BUTTON
      ====================================================== */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* ======================================================
         AUTH CONTAINER CARD
      ====================================================== */}
      <div className="relative z-10 w-full max-w-md">
        <div
          className="
          bg-gray-100 dark:bg-white/5
          border border-black/10 dark:border-white/10
          backdrop-blur-2xl
          rounded-3xl
          p-8
          shadow-2xl
          min-h-[560px]
          flex flex-col justify-between
        "
        >
          {/* ======================================================
             HEADER SECTION
          ====================================================== */}
          <div>
            {/* ---------- BRAND TEXT ---------- */}
            <p
              className="
              uppercase
              tracking-[0.25em]
              text-xs
              text-gray-500 dark:text-gray-400
              mb-4
              text-center
            "
            >
              ZROCKX AUTH SYSTEM
            </p>

            {/* ---------- TITLE ---------- */}
            <h1 className="text-4xl font-black text-center">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>

            {/* ---------- DESCRIPTION ---------- */}
            <p
              className="
              text-center
              text-gray-600 dark:text-gray-400
              mt-4
              text-sm
              leading-relaxed
            "
            >
              {isLogin
                ? "Login to continue your creative dashboard experience."
                : "Create your account and start building modern digital experiences."}
            </p>
          </div>

          {/* ======================================================
             FORM SECTION
          ====================================================== */}
          <div className="mt-10 flex-1 flex items-center">
            <div className="w-full">{isLogin ? <Login /> : <SignUp />}</div>
          </div>

          {/* ======================================================
             FOOTER TOGGLE SECTION
          ====================================================== */}
          <div className="pt-8">
            <p
              className="
              text-center
              text-sm
              text-gray-600 dark:text-gray-400
            "
            >
              {isLogin ? "Don’t have an account?" : "Already have an account?"}

              {/* ---------- TOGGLE BUTTON ---------- */}
              <button
                onClick={toggleAuthMode}
                type="button"
                className="
                  ml-2
                  font-semibold
                  text-blue-500
                  hover:opacity-80
                  transition
                "
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
