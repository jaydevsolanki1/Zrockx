import React from "react";
import { Link } from "react-router-dom";

/* ======================================================
   PROJECT PAGE COMPONENT
   ------------------------------------------------------
   Purpose:
   - Showcases featured projects
   - Displays portfolio work in grid layout
   - Includes CTA section for navigation
====================================================== */

function Project() {
  /* ======================================================
     PROJECT DATA (STATIC LIST)
  ====================================================== */
  const projects = [
    {
      title: "Portfolio System",
      category: "Frontend Development",
      description:
        "Modern portfolio experience built with React, Tailwind CSS, and Firebase authentication system.",
      tech: "React • Firebase • Tailwind",
    },
    {
      title: "Visual Storytelling",
      category: "Creative Direction",
      description:
        "Cinematic visual concepts combining photography, editing, and storytelling aesthetics.",
      tech: "Photography • Visual Design",
    },
    {
      title: "Authentication UI",
      category: "UI/UX Development",
      description:
        "Professional authentication dashboard with login, signup, reset password, and routing system.",
      tech: "Firebase Auth • React Router",
    },
    {
      title: "Creative Brand Identity",
      category: "Brand Design",
      description:
        "Building the ZROCKX identity through visuals, typography, motion, and digital presence.",
      tech: "Branding • Visual Systems",
    },
  ];

  return (
    /* ======================================================
       MAIN PAGE WRAPPER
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
         HERO SECTION
      ====================================================== */}
      <section
        className="
        relative z-10
        px-6 sm:px-10 lg:px-20
        pt-32 pb-20
        text-center
      "
      >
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
          Projects • Creative Work • Digital Systems
        </p>

        {/* ---------- MAIN TITLE ---------- */}
        <h1 className="text-5xl md:text-7xl font-black leading-tight">
          Featured
          <span
            className="
            block
            bg-gradient-to-r
            from-blue-500 to-purple-500
            bg-clip-text
            text-transparent
          "
          >
            Projects
          </span>
        </h1>

        {/* ---------- DESCRIPTION ---------- */}
        <p
          className="
          mt-8
          text-gray-600 dark:text-gray-400
          text-lg
          leading-relaxed
          max-w-3xl
          mx-auto
        "
        >
          A collection of frontend systems, visual concepts, creative branding,
          cinematic storytelling, and modern UI experiences.
        </p>
      </section>

      {/* ======================================================
         PROJECT GRID SECTION
      ====================================================== */}
      <section
        className="
        relative z-10
        px-6 sm:px-10 lg:px-20
        pb-24
      "
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ======================================================
             PROJECT CARD LOOP
          ====================================================== */}
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-white dark:bg-white/5
                border border-black/10 dark:border-white/10
                rounded-3xl
                p-8
                backdrop-blur-xl
                shadow-lg dark:shadow-2xl
                hover:-translate-y-2
                hover:border-blue-500/30
                transition-all duration-500
              "
            >
              {/* ---------- CATEGORY ---------- */}
              <p
                className="
                text-gray-500 dark:text-gray-400
                text-sm
                uppercase
                tracking-[0.2em]
                mb-4
              "
              >
                {project.category}
              </p>

              {/* ---------- TITLE ---------- */}
              <h2 className="text-3xl font-bold mb-5 leading-tight">
                {project.title}
              </h2>

              {/* ---------- DESCRIPTION ---------- */}
              <p
                className="
                text-gray-600 dark:text-gray-400
                leading-relaxed
                mb-8
                text-lg
              "
              >
                {project.description}
              </p>

              {/* ======================================================
                 FOOTER (TECH + BUTTON)
              ====================================================== */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                {/* ---------- TECH STACK TAG ---------- */}
                <div
                  className="
                  px-4 py-2
                  bg-gray-100 dark:bg-black/40
                  border border-black/10 dark:border-white/10
                  rounded-xl
                  text-sm
                  text-gray-700 dark:text-gray-300
                "
                >
                  {project.tech}
                </div>

                {/* ---------- VIEW BUTTON ---------- */}
                <button
                  className="
                  px-5 py-3
                  rounded-2xl
                  bg-black text-white
                  dark:bg-white dark:text-black
                  font-semibold
                  hover:scale-105
                  transition-all duration-300
                "
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================
         CALL TO ACTION SECTION
      ====================================================== */}
      <section
        className="
        relative z-10
        px-6 sm:px-10 lg:px-20
        pb-20
      "
      >
        <div
          className="
          bg-white dark:bg-white/5
          border border-black/10 dark:border-white/10
          rounded-3xl
          p-10
          text-center
          backdrop-blur-xl
          shadow-lg dark:shadow-none
        "
        >
          {/* ---------- LABEL ---------- */}
          <p
            className="
            uppercase
            tracking-[0.3em]
            text-gray-600 dark:text-gray-400
            text-sm
            mb-4
          "
          >
            Future Vision
          </p>

          {/* ---------- TITLE ---------- */}
          <h2 className="text-4xl md:text-5xl font-black leading-tight">
            Building Premium
            <span
              className="
              block
              bg-gradient-to-r
              from-blue-500 to-purple-500
              bg-clip-text
              text-transparent
            "
            >
              Creative Ecosystems
            </span>
          </h2>

          {/* ---------- DESCRIPTION ---------- */}
          <p
            className="
            mt-6
            text-gray-600 dark:text-gray-400
            text-lg
            max-w-2xl
            mx-auto
            leading-relaxed
          "
          >
            Expanding into advanced frontend systems, cinematic portfolio
            experiences, visual storytelling platforms, and creative products.
          </p>

          {/* ======================================================
             CTA BUTTONS
          ====================================================== */}
          <div
            className="
            flex items-center justify-center
            gap-5
            mt-10
            flex-wrap
          "
          >
            {/* ---------- CONTACT BUTTON ---------- */}
            <Link
              to="/contact"
              className="
                px-6 py-3
                rounded-2xl
                bg-black text-white
                dark:bg-white dark:text-black
                font-semibold
                hover:scale-105
                transition-all duration-300
              "
            >
              Contact Me
            </Link>

            {/* ---------- ABOUT BUTTON ---------- */}
            <Link
              to="/about"
              className="
                px-6 py-3
                rounded-2xl
                border border-black/10 dark:border-white/20
                hover:bg-black/5 dark:hover:bg-white/10
                transition-all duration-300
              "
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Project;
