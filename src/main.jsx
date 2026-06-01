import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { ThemeProvider } from "./Context/ThemeContext.jsx";

/* ======================================================
   APPLICATION ENTRY POINT
   ------------------------------------------------------
   Purpose:
   - Boots the React application
   - Attaches app to DOM root
   - Wraps app with global providers
====================================================== */

ReactDOM.createRoot(document.getElementById("root")).render(
  /* ======================================================
     STRICT MODE WRAPPER
     ------------------------------------------------------
     Helps detect potential issues in development
  ====================================================== */
  <React.StrictMode>
    {/* ======================================================
       GLOBAL THEME PROVIDER
       ------------------------------------------------------
       Provides dark/light mode state across entire app
    ====================================================== */}
    <ThemeProvider>
      {/* ---------- MAIN APP ---------- */}
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
