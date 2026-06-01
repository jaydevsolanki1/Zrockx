import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// ======================================================
// LAYOUTS
// ======================================================
import MainLayout from "./layouts/MainLayout";

// ======================================================
// AUTH PAGES
// ======================================================
import AuthPage from "./Auth/AuthPage";
import ResetPassword from "./Pages/ResetPassword";

// ======================================================
// MAIN PAGES
// ======================================================
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Project from "./Pages/Project";

/* ======================================================
   APP COMPONENT (ROUTER CONFIGURATION)
   ------------------------------------------------------
   Handles all application routing:
   - Auth routes
   - Protected/main website routes
   - Layout-based nested routing
====================================================== */

function App() {
  return (
    /* ======================================================
       BROWSER ROUTER WRAPPER
    ====================================================== */
    <BrowserRouter>
      {/* ======================================================
         ROUTE DEFINITIONS
      ====================================================== */}
      <Routes>
        {/* ======================================================
           AUTH ROUTES (PUBLIC)
        ====================================================== */}
        <Route path="/" element={<AuthPage />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* ======================================================
           MAIN WEBSITE ROUTES (WITH LAYOUT)
        ====================================================== */}
        <Route path="/" element={<MainLayout />}>
          {/* ---------- HOME PAGE ---------- */}
          <Route path="home" element={<Home />} />

          {/* ---------- ABOUT PAGE ---------- */}
          <Route path="about" element={<About />} />

          {/* ---------- PROJECT PAGE ---------- */}
          <Route path="project" element={<Project />} />

          {/* ---------- CONTACT PAGE ---------- */}
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
