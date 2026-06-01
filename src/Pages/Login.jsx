import React, { useState } from "react";

import { auth } from "../Firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

/* ======================================================
   LOGIN COMPONENT
   ------------------------------------------------------
   Purpose:
   - Handles user login using Firebase Auth
   - Takes email + password input
   - Redirects user after successful login
====================================================== */

function Login() {
  /* ======================================================
     STATE MANAGEMENT
  ====================================================== */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ---------- ROUTER NAVIGATION ---------- */
  const navigate = useNavigate();

  /* ======================================================
     LOGIN HANDLER
     ------------------------------------------------------
     Uses Firebase signInWithEmailAndPassword
     - Authenticates user
     - Redirects to /home on success
  ====================================================== */
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login Successful ✅");

      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    /* ======================================================
       LOGIN FORM WRAPPER
    ====================================================== */
    <div className="w-full">
      {/* ======================================================
         FORM FIELDS
      ====================================================== */}
      <div className="space-y-5">
        {/* ======================================================
           EMAIL INPUT
        ====================================================== */}
        <div>
          <label
            className="
            block text-sm mb-2
            text-gray-700 dark:text-gray-300
          "
          >
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              bg-gray-100 dark:bg-black/40
              border border-black/10 dark:border-white/10
              rounded-2xl
              px-5 py-4
              text-black dark:text-white
              placeholder:text-gray-500
              outline-none
              focus:border-blue-500
              transition-all duration-300
            "
          />
        </div>

        {/* ======================================================
           PASSWORD INPUT
        ====================================================== */}
        <div>
          <label
            className="
            block text-sm mb-2
            text-gray-700 dark:text-gray-300
          "
          >
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              bg-gray-100 dark:bg-black/40
              border border-black/10 dark:border-white/10
              rounded-2xl
              px-5 py-4
              text-black dark:text-white
              placeholder:text-gray-500
              outline-none
              focus:border-purple-500
              transition-all duration-300
            "
          />
        </div>

        {/* ======================================================
           FORGOT PASSWORD LINK
        ====================================================== */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/reset-password")}
            className="
              text-sm
              text-blue-600 dark:text-blue-400
              hover:underline
            "
          >
            Forgot Password?
          </button>
        </div>

        {/* ======================================================
           LOGIN BUTTON
        ====================================================== */}
        <button
          onClick={handleLogin}
          className="
            w-full
            py-4
            rounded-2xl
            bg-black text-white
            dark:bg-white dark:text-black
            font-bold
            hover:scale-[1.02]
            transition-all duration-300
            shadow-lg
          "
        >
          Login Account
        </button>
      </div>
    </div>
  );
}

export default Login;
