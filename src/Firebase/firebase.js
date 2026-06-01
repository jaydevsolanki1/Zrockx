import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

/* ======================================================
   FIREBASE CONFIGURATION
   ------------------------------------------------------
   Initializes Firebase app and services
   Used for:
   - Authentication (Login / SignUp / Reset Password)
====================================================== */

/* ---------- FIREBASE CONFIG OBJECT ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyDTkCvR-ITuG-CtFBK3LN9DTo9zzd3ON40",
  authDomain: "zrockx-848e8.firebaseapp.com",
  projectId: "zrockx-848e8",
  storageBucket: "zrockx-848e8.appspot.com",
  messagingSenderId: "271013693481",
  appId: "1:271013693481:web:eeec25a25ad3d0dfab3438",
};

/* ======================================================
   INITIALIZE FIREBASE APP
====================================================== */
const app = initializeApp(firebaseConfig);

/* ======================================================
   AUTH SERVICE
   ------------------------------------------------------
   Firebase Authentication instance
   Used across the app for:
   - Sign In
   - Sign Up
   - Password Reset
   - User session management
====================================================== */
export const auth = getAuth(app);
