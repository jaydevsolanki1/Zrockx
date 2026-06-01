import React from "react";

/* ======================================================
   ABOUT PAGE COMPONENT
   ------------------------------------------------------
   Purpose:
   - Personal/portfolio introduction page
   - Shows creative identity, skills, and vision
   - Designed with modern glass + gradient UI system
====================================================== */

function About() {
  return (
    /* ======================================================
       MAIN PAGE WRAPPER
       ------------------------------------------------------
       Handles:
       - Full screen layout
       - Dark/Light theme support
       - Background glow effects
    ====================================================== */
    <div
      className="
      min-h-screen
      bg-gray-50 dark:bg-black
      text-black dark:text-white
      overflow-hidden
      relative
      transition-colors duration-300
    "
    >
      {/* ======================================================
         BACKGROUND GLOW EFFECTS
      ====================================================== */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full" />

      {/* ======================================================
         HERO / MAIN SECTION
      ====================================================== */}
      <section
        className="
        relative z-10
        px-6 sm:px-10 lg:px-20
        pt-32 pb-20
        grid lg:grid-cols-2
        gap-16
        items-center
      "
      >
        {/* ======================================================
           LEFT CONTENT (INTRO + SKILLS)
        ====================================================== */}
        <div>
          {/* ---------- SECTION LABEL ---------- */}
          <p
            className="
            uppercase
            tracking-[0.3em]
            text-gray-600 dark:text-gray-400
            text-sm
            mb-5
          "
          >
            About • Vision • Creative Identity
          </p>

          {/* ---------- MAIN TITLE ---------- */}
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Creative
            <span
              className="
              block
              bg-gradient-to-r
              from-blue-500 to-purple-500
              bg-clip-text
              text-transparent
            "
            >
              Developer
            </span>
          </h1>

          {/* ---------- DESCRIPTION ---------- */}
          <p
            className="
            mt-8
            text-gray-600 dark:text-gray-400
            text-lg
            leading-relaxed
            max-w-2xl
          "
          >
            I’m building digital experiences that combine frontend development,
            cinematic visuals, storytelling, photography, and creative design.
            My focus is creating modern interfaces with strong visual identity.
          </p>

          <p
            className="
            mt-6
            text-gray-500 dark:text-gray-500
            leading-relaxed
            max-w-2xl
          "
          >
            Passionate about React, Firebase, UI systems, visual direction,
            filmmaking concepts, and modern portfolio experiences.
          </p>

          {/* ======================================================
             SKILLS SECTION
          ====================================================== */}
          <div className="flex flex-wrap gap-4 mt-10">
            {/* ---------- SKILL TAGS ---------- */}
            {[
              "React",
              "Firebase",
              "Tailwind CSS",
              "Photography",
              "Cinematic Visuals",
              "Storytelling",
            ].map((skill, index) => (
              <div
                key={index}
                className="
                  px-5 py-3
                  bg-white dark:bg-white/5
                  border border-black/10 dark:border-white/10
                  rounded-2xl
                  shadow-md dark:shadow-none
                "
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* ======================================================
           RIGHT CONTENT (VISION CARD)
        ====================================================== */}
        <div>
          <div
            className="
            bg-white dark:bg-white/5
            backdrop-blur-xl
            border border-black/10 dark:border-white/10
            rounded-3xl
            p-8
            shadow-xl dark:shadow-2xl
          "
          >
            {/* ---------- HEADER ---------- */}
            <div className="mb-8">
              <p
                className="
                text-gray-600 dark:text-gray-400
                text-sm
                uppercase
                tracking-[0.2em]
                mb-3
              "
              >
                ZROCKX Vision
              </p>

              <h2 className="text-3xl font-bold leading-tight">
                Building Modern Creative Systems 🚀
              </h2>
            </div>

            {/* ---------- INFO CARDS ---------- */}
            <div className="space-y-5">
              <div
                className="
                bg-gray-100 dark:bg-black/30
                border border-black/10 dark:border-white/10
                rounded-2xl
                p-5
              "
              >
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Creative Focus
                </p>

                <h3 className="text-lg font-semibold mt-2">
                  Visual Storytelling & Digital Experiences
                </h3>
              </div>

              <div
                className="
                bg-gray-100 dark:bg-black/30
                border border-black/10 dark:border-white/10
                rounded-2xl
                p-5
              "
              >
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Development Stack
                </p>

                <h3 className="text-lg font-semibold mt-2">
                  React • Firebase • Tailwind
                </h3>
              </div>

              <div
                className="
                bg-gray-100 dark:bg-black/30
                border border-black/10 dark:border-white/10
                rounded-2xl
                p-5
              "
              >
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Current Mission
                </p>

                <h3 className="text-lg font-semibold mt-2">
                  Creating Premium Portfolio Ecosystem
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
         BOTTOM FEATURE SECTION
      ====================================================== */}
      <section className="relative z-10 px-6 sm:px-10 lg:px-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* ---------- CARD 1 ---------- */}
          <div
            className="
            bg-white dark:bg-white/5
            border border-black/10 dark:border-white/10
            rounded-3xl
            p-8
            shadow-md dark:shadow-none
            hover:-translate-y-2
            transition-all duration-300
          "
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Creative Direction
            </p>
            <h2 className="text-2xl font-bold">UI • Visuals • Concepts</h2>
          </div>

          {/* ---------- CARD 2 ---------- */}
          <div
            className="
            bg-white dark:bg-white/5
            border border-black/10 dark:border-white/10
            rounded-3xl
            p-8
            shadow-md dark:shadow-none
            hover:-translate-y-2
            transition-all duration-300
          "
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Creative Fields
            </p>
            <h2 className="text-2xl font-bold">Photography • Films • Design</h2>
          </div>

          {/* ---------- CARD 3 ---------- */}
          <div
            className="
            bg-white dark:bg-white/5
            border border-black/10 dark:border-white/10
            rounded-3xl
            p-8
            shadow-md dark:shadow-none
            hover:-translate-y-2
            transition-all duration-300
          "
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3">Development</p>
            <h2 className="text-2xl font-bold">
              Frontend • Firebase • Modern UI
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
