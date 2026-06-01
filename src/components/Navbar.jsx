import React, { useState } from "react";

import { Link, NavLink } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";

import { Menu, X } from "lucide-react";

/* ======================================================
   NAVBAR COMPONENT
   ------------------------------------------------------
   Responsive navigation bar for entire website.

   Features:
   - Desktop Navigation
   - Mobile Menu
   - Active NavLink Highlight
   - Dark / Light Mode Toggle
   - Responsive Layout

   Hooks Used:
   - useState → controls mobile menu open/close
====================================================== */

function Navbar() {
  /* ---------- MOBILE MENU STATE ---------- */
  const [menuOpen, setMenuOpen] = useState(false);

  /* ---------- NAVIGATION LINKS ---------- */
  const navLinks = [
    {
      name: "Home",
      path: "/home",
    },
    {
      name: "Projects",
      path: "/project",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  return (
    /* ---------- NAVBAR WRAPPER ---------- */
    <header className="fixed top-0 left-0 z-50 w-full border-b border-black/10 dark:border-white/10 bg-white/90 dark:bg-black/80 backdrop-blur-2xl shadow-sm dark:shadow-none">
      {/* ---------- NAVBAR CONTAINER ---------- */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* ---------- LOGO ---------- */}
        <Link to="/home">
          <h1 className="text-2xl sm:text-3xl font-black tracking-[0.2em] text-black dark:text-white">
            ZROCKX
          </h1>
        </Link>

        {/* ---------- DESKTOP NAVIGATION ---------- */}
        <nav className="hidden md:flex items-center gap-8 text-sm lg:text-base font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-semibold"
                  : "text-gray-700 dark:text-gray-300 hover:text-blue-500 transition duration-300"
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* ---------- THEME TOGGLE BUTTON ---------- */}
          <ThemeToggle />
        </nav>

        {/* ---------- MOBILE RIGHT SIDE ---------- */}
        <div className="flex items-center gap-3 md:hidden">
          {/* THEME BUTTON */}
          <ThemeToggle />

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-white/5"
          >
            {menuOpen ? (
              <X size={22} className="text-black dark:text-white" />
            ) : (
              <Menu size={22} className="text-black dark:text-white" />
            )}
          </button>
        </div>
      </div>

      {/* ---------- MOBILE MENU ---------- */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-96 border-t border-black/10 dark:border-white/10"
            : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-5 gap-5 bg-white dark:bg-black">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-semibold"
                  : "text-gray-700 dark:text-gray-300 hover:text-blue-500 transition"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
