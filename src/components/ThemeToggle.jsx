import React from "react";

import { useTheme } from "../Context/ThemeContext.jsx";

/* ======================================================
   THEME TOGGLE COMPONENT
   ------------------------------------------------------
   Used to switch website theme between:
   - Dark Mode
   - Light Mode

   Context Used:
   - darkMode     → current theme state
   - toggleTheme  → function to change theme
====================================================== */

function ThemeToggle() {
  /* ---------- GET THEME DATA FROM CONTEXT ---------- */
  const { darkMode, toggleTheme } = useTheme();

  return (
    /* ---------- TOGGLE BUTTON ---------- */
    <button
      onClick={toggleTheme}
      className="
        px-4 py-2 rounded-xl
        border border-black/10 dark:border-white/10
        bg-gray-100 dark:bg-white/5
        text-black dark:text-white
        hover:scale-105
        transition-all duration-300
        font-medium
      "
    >
      {/* ---------- BUTTON TEXT ---------- */}
      {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}

export default ThemeToggle;
