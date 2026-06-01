import { createContext, useContext, useEffect, useState } from "react";

/* ======================================================
   THEME CONTEXT
   ------------------------------------------------------
   Provides global theme state management:
   - Dark / Light mode toggle
   - Persistent UI theme control across app
====================================================== */

/* ---------- CREATE CONTEXT ---------- */
// const ThemeContext = createContext();
const ThemeContext = createContext({
  darkMode: false,
  toggleTheme: () => {},
});

/* ======================================================
   THEME PROVIDER COMPONENT
   ------------------------------------------------------
   Wraps entire app to provide theme state globally
====================================================== */

export function ThemeProvider({ children }) {
  /* ---------- THEME STATE ---------- */
  const [darkMode, setDarkMode] = useState(false);

  /* ---------- TOGGLE THEME FUNCTION ---------- */
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  /* ======================================================
     APPLY THEME TO HTML ROOT
     ------------------------------------------------------
     Adds/removes "dark" class on <html> element
     Used by Tailwind CSS dark mode system
  ====================================================== */
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    /* ---------- CONTEXT PROVIDER ---------- */
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/* ======================================================
   CUSTOM HOOK: useTheme
   ------------------------------------------------------
   Used to easily access theme context anywhere in app
====================================================== */

// export function useTheme() {
//   return useContext(ThemeContext);
// }
export function useTheme() {
  const context = useContext(ThemeContext);

  console.log("Theme Context:", context);

  return context;
}
