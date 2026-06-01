import React, { useState } from "react";

import { auth } from "../Firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

/* ======================================================
   SIGN UP COMPONENT
   ------------------------------------------------------
   Purpose:
   - Handles new user registration using Firebase Auth
   - Creates account with email + password
====================================================== */

function SignUp() {
  /* ======================================================
     STATE MANAGEMENT
  ====================================================== */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ======================================================
     SIGN UP HANDLER
     ------------------------------------------------------
     Uses Firebase createUserWithEmailAndPassword:
     - Creates new user account
     - Returns success or error
  ====================================================== */
  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      alert("Signup Successful ✅");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    /* ======================================================
       SIGN UP FORM WRAPPER
    ====================================================== */
    <div className="w-full">
      {/* ======================================================
         FORM SECTION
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
            placeholder="Create password"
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
           SUBMIT BUTTON
        ====================================================== */}
        <button
          onClick={handleSignup}
          className="
            w-full
            py-4
            rounded-2xl
            bg-blue-600 text-white
            font-bold
            hover:bg-blue-700
            hover:scale-[1.02]
            transition-all duration-300
            shadow-lg
          "
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default SignUp;
