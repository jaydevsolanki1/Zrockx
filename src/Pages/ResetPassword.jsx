import React, { useState } from "react";

import { auth } from "../Firebase/firebase";
import { sendPasswordResetEmail } from "firebase/auth";

/* ======================================================
   RESET PASSWORD COMPONENT
   ------------------------------------------------------
   Purpose:
   - Allows user to reset password via Firebase Auth
   - Sends password reset email to user
====================================================== */

function ResetPassword() {
  /* ======================================================
     STATE MANAGEMENT
  ====================================================== */
  const [email, setEmail] = useState("");

  /* ======================================================
     RESET PASSWORD HANDLER
     ------------------------------------------------------
     Uses Firebase sendPasswordResetEmail:
     - Sends reset email to user
     - Shows success or error alert
  ====================================================== */
  const handleReset = async () => {
    try {
      await sendPasswordResetEmail(auth, email);

      alert("Reset email sent ✅");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    /* ======================================================
       MAIN WRAPPER
       ------------------------------------------------------
       Full screen centered layout with theme support
    ====================================================== */
    <div
      className="
      min-h-screen
      bg-gray-50 dark:bg-black
      flex items-center justify-center
      px-6
      transition-colors duration-300
    "
    >
      {/* ======================================================
         RESET PASSWORD CARD
      ====================================================== */}
      <div
        className="
        w-full max-w-md
        bg-white dark:bg-white/5
        border border-black/10 dark:border-white/10
        rounded-3xl
        p-8
        shadow-2xl
        backdrop-blur-xl
      "
      >
        {/* ======================================================
           HEADER SECTION
        ====================================================== */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-black dark:text-white">
            Reset Password
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mt-3">
            Enter your email to receive reset instructions.
          </p>
        </div>

        {/* ======================================================
           FORM SECTION
        ====================================================== */}
        <div className="space-y-5">
          {/* ---------- EMAIL INPUT ---------- */}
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

          {/* ---------- SUBMIT BUTTON ---------- */}
          <button
            onClick={handleReset}
            className="
              w-full
              py-4
              rounded-2xl
              bg-black text-white
              dark:bg-white dark:text-black
              font-bold
              hover:scale-[1.02]
              transition-all duration-300
            "
          >
            Send Reset Link
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
