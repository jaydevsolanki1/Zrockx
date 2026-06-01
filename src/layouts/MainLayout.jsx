import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";

/* ======================================================
   MAIN LAYOUT COMPONENT
   ------------------------------------------------------
   Acts as the base layout wrapper for the application:
   - Contains global Navbar
   - Renders nested routes via Outlet
   - Applies global theme styles
====================================================== */

function MainLayout() {
  return (
    /* ======================================================
       APP WRAPPER
       ------------------------------------------------------
       Handles:
       - Full page layout
       - Theme-based background/text colors
       - Smooth theme transition
    ====================================================== */
    <div
      className="
      min-h-screen
      bg-white dark:bg-black
      text-black dark:text-white
      transition-colors duration-300
    "
    >
      {/* ======================================================
         GLOBAL NAVIGATION BAR
      ====================================================== */}
      <Navbar />

      {/* ======================================================
         PAGE CONTENT AREA
         ------------------------------------------------------
         Renders child routes dynamically using React Router
         - Login
         - Signup
         - Dashboard
         - Other pages
      ====================================================== */}
      <main className="pt-20">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
