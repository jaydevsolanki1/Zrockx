import React from "react";

/* ======================================================
   HOME PAGE COMPONENT
   ------------------------------------------------------
   Purpose:
   - Landing page of portfolio system
   - Showcases hero section, status card, and stats
   - Acts as main entry UI after login
====================================================== */

function Home() {
  return (
    /* ======================================================
       MAIN WRAPPER
       ------------------------------------------------------
       Handles:
       - Full screen layout
       - Dark/light theme support
       - Background glow effects
    ====================================================== */
    <div
      className="
      min-h-screen
      bg-gray-50 dark:bg-black
      text-black dark:text-white
      transition-colors duration-300
      overflow-hidden
      relative
    "
    >
      {/* ======================================================
         BACKGROUND GLOW EFFECTS
      ====================================================== */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full" />

      {/* ======================================================
         MAIN CONTENT WRAPPER
      ====================================================== */}
      <div
        className="
        relative z-10
        max-w-7xl
        mx-auto
        px-6 sm:px-10 lg:px-16
        pt-32 pb-20
      "
      >
        {/* ======================================================
           HERO SECTION
        ====================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* ======================================================
             LEFT HERO CONTENT
          ====================================================== */}
          <div>
            {/* ---------- SECTION LABEL ---------- */}
            <p
              className="
              uppercase
              tracking-[0.25em]
              text-sm
              text-gray-600 dark:text-gray-400
              mb-5
            "
            >
              Creative Developer Portfolio
            </p>

            {/* ---------- MAIN HEADING ---------- */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
              Building
              <span
                className="
                block
                bg-gradient-to-r
                from-blue-500 to-purple-500
                bg-clip-text
                text-transparent
              "
              >
                Digital Experiences
              </span>
            </h1>

            {/* ---------- DESCRIPTION ---------- */}
            <p
              className="
              mt-8
              text-lg
              leading-relaxed
              text-gray-700 dark:text-gray-400
              max-w-xl
            "
            >
              Showcase your projects, visuals, photography, development work,
              and creative identity in one modern experience.
            </p>

            {/* ======================================================
               CTA BUTTONS
            ====================================================== */}
            <div className="flex flex-wrap gap-4 mt-10">
              {/* ---------- PRIMARY BUTTON ---------- */}
              <button
                className="
                px-7 py-3
                rounded-2xl
                bg-black text-white
                dark:bg-white dark:text-black
                font-semibold
                hover:scale-105
                transition-all duration-300
              "
              >
                Explore Projects
              </button>

              {/* ---------- SECONDARY BUTTON ---------- */}
              <button
                className="
                px-7 py-3
                rounded-2xl
                border border-black/10 dark:border-white/10
                hover:bg-black/5 dark:hover:bg-white/10
                transition-all duration-300
              "
              >
                View Portfolio
              </button>
            </div>
          </div>

          {/* ======================================================
             RIGHT STATUS CARD SECTION
          ====================================================== */}
          <div>
            <div
              className="
              rounded-3xl
              border border-black/10 dark:border-white/10
              bg-white dark:bg-white/5
              backdrop-blur-xl
              p-8
              shadow-xl dark:shadow-2xl
            "
            >
              {/* ---------- STATUS HEADER ---------- */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Status
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    Successfully Logged In ✅
                  </h2>
                </div>

                {/* ---------- ONLINE INDICATOR ---------- */}
                <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
              </div>

              {/* ======================================================
                 INFO CARDS
              ====================================================== */}
              <div className="space-y-5">
                {/* ---------- FRONTEND STACK ---------- */}
                <div
                  className="
                  rounded-2xl
                  border border-black/10 dark:border-white/10
                  bg-gray-100 dark:bg-black/30
                  p-5
                "
                >
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Frontend Stack
                  </p>

                  <h3 className="text-xl font-semibold mt-2">
                    React • Tailwind • Firebase
                  </h3>
                </div>

                {/* ---------- CREATIVE FIELD ---------- */}
                <div
                  className="
                  rounded-2xl
                  border border-black/10 dark:border-white/10
                  bg-gray-100 dark:bg-black/30
                  p-5
                "
                >
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Creative Fields
                  </p>

                  <h3 className="text-xl font-semibold mt-2">
                    Photography • Films • Visual Design
                  </h3>
                </div>

                {/* ---------- GOAL ---------- */}
                <div
                  className="
                  rounded-2xl
                  border border-black/10 dark:border-white/10
                  bg-gray-100 dark:bg-black/30
                  p-5
                "
                >
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Current Goal
                  </p>

                  <h3 className="text-xl font-semibold mt-2">
                    Building Professional Portfolio System
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
           STATS SECTION
        ====================================================== */}
        <section
          className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-6
          mt-20
        "
        >
          {/* ---------- PROJECTS ---------- */}
          <div
            className="
            rounded-3xl
            border border-black/10 dark:border-white/10
            bg-white dark:bg-white/5
            p-8
            shadow-md dark:shadow-none
            hover:-translate-y-2
            transition-all duration-300
          "
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3">Projects</p>

            <h2 className="text-5xl font-black">12+</h2>
          </div>

          {/* ---------- CREATIVE WORKS ---------- */}
          <div
            className="
            rounded-3xl
            border border-black/10 dark:border-white/10
            bg-white dark:bg-white/5
            p-8
            shadow-md dark:shadow-none
            hover:-translate-y-2
            transition-all duration-300
          "
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Creative Works
            </p>

            <h2 className="text-5xl font-black">50+</h2>
          </div>

          {/* ---------- EXPERIENCE ---------- */}
          <div
            className="
            rounded-3xl
            border border-black/10 dark:border-white/10
            bg-white dark:bg-white/5
            p-8
            shadow-md dark:shadow-none
            hover:-translate-y-2
            transition-all duration-300
          "
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3">Experience</p>

            <h2 className="text-4xl font-black leading-tight">
              Frontend Development
            </h2>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
