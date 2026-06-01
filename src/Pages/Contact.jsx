import React from "react";

/* ======================================================
   CONTACT PAGE COMPONENT
   ------------------------------------------------------
   Purpose:
   - Showcase contact information
   - Provide message form for collaboration
   - Display social + location details
====================================================== */

function Contact() {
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
      relative overflow-hidden
      transition-colors duration-300
    "
    >
      {/* ======================================================
         BACKGROUND GLOW EFFECTS
      ====================================================== */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full" />

      {/* ======================================================
         MAIN SECTION (CONTENT + FORM)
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
           LEFT CONTENT SECTION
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
            Contact • Collaborate • Create
          </p>

          {/* ---------- MAIN TITLE ---------- */}
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Let’s Build
            <span
              className="
              block
              bg-gradient-to-r
              from-blue-500 to-purple-500
              bg-clip-text
              text-transparent
            "
            >
              Something Creative
            </span>
          </h1>

          {/* ---------- DESCRIPTION ---------- */}
          <p
            className="
            mt-8
            text-gray-600 dark:text-gray-400
            text-lg
            leading-relaxed
            max-w-xl
          "
          >
            Open for creative collaborations, frontend projects, visual
            storytelling, photography concepts, cinematic ideas, and digital
            experiences.
          </p>

          {/* ======================================================
             CONTACT INFO CARDS
          ====================================================== */}
          <div className="mt-12 space-y-5">
            {/* ---------- EMAIL CARD ---------- */}
            <div
              className="
              bg-white dark:bg-white/5
              border border-black/10 dark:border-white/10
              rounded-2xl
              p-5
              backdrop-blur-xl
              shadow-md dark:shadow-none
              hover:border-blue-500/40
              transition-all duration-300
            "
            >
              <p className="text-gray-600 dark:text-gray-400 text-sm">Email</p>

              <h3 className="text-lg font-semibold mt-2 break-all">
                jaydevsolanki673@gmail.com
              </h3>
            </div>

            {/* ---------- INSTAGRAM CARD ---------- */}
            <div
              className="
              bg-white dark:bg-white/5
              border border-black/10 dark:border-white/10
              rounded-2xl
              p-5
              backdrop-blur-xl
              shadow-md dark:shadow-none
              hover:border-purple-500/40
              transition-all duration-300
            "
            >
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Instagram
              </p>

              <h3 className="text-lg font-semibold mt-2">@jaydev_s0lanki_</h3>
            </div>

            {/* ---------- LOCATION CARD ---------- */}
            <div
              className="
              bg-white dark:bg-white/5
              border border-black/10 dark:border-white/10
              rounded-2xl
              p-5
              backdrop-blur-xl
              shadow-md dark:shadow-none
              hover:border-black/20 dark:hover:border-white/30
              transition-all duration-300
            "
            >
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Location
              </p>

              <h3 className="text-lg font-semibold mt-2">
                India • Creative Developer
              </h3>
            </div>
          </div>
        </div>

        {/* ======================================================
           RIGHT SIDE FORM SECTION
        ====================================================== */}
        <div
          className="
          bg-white dark:bg-white/5
          border border-black/10 dark:border-white/10
          backdrop-blur-2xl
          rounded-3xl
          p-8 md:p-10
          shadow-xl dark:shadow-2xl
        "
        >
          {/* ---------- FORM HEADER ---------- */}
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
              Send Message
            </p>

            <h2 className="text-3xl font-bold">Start a Conversation 🚀</h2>
          </div>

          {/* ======================================================
             CONTACT FORM
          ====================================================== */}
          <form className="space-y-6">
            {/* ---------- NAME INPUT ---------- */}
            <div>
              <label
                className="
                block text-sm
                text-gray-600 dark:text-gray-400
                mb-2
              "
              >
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="
                  w-full
                  bg-gray-100 dark:bg-black/40
                  border border-black/10 dark:border-white/10
                  text-black dark:text-white
                  rounded-2xl
                  px-5 py-4
                  outline-none
                  focus:border-blue-500
                  transition-all duration-300
                "
              />
            </div>

            {/* ---------- EMAIL INPUT ---------- */}
            <div>
              <label
                className="
                block text-sm
                text-gray-600 dark:text-gray-400
                mb-2
              "
              >
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  bg-gray-100 dark:bg-black/40
                  border border-black/10 dark:border-white/10
                  text-black dark:text-white
                  rounded-2xl
                  px-5 py-4
                  outline-none
                  focus:border-purple-500
                  transition-all duration-300
                "
              />
            </div>

            {/* ---------- MESSAGE TEXTAREA ---------- */}
            <div>
              <label
                className="
                block text-sm
                text-gray-600 dark:text-gray-400
                mb-2
              "
              >
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="
                  w-full
                  bg-gray-100 dark:bg-black/40
                  border border-black/10 dark:border-white/10
                  text-black dark:text-white
                  rounded-2xl
                  px-5 py-4
                  outline-none
                  focus:border-black/30 dark:focus:border-white/40
                  transition-all duration-300
                  resize-none
                "
              />
            </div>

            {/* ---------- SUBMIT BUTTON ---------- */}
            <button
              type="submit"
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
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ======================================================
         FOOTER SECTION
      ====================================================== */}
      <footer
        className="
        relative z-10
        border-t border-black/10 dark:border-white/10
        py-8
        text-center
        text-gray-600 dark:text-gray-500
        text-sm
      "
      >
        © 2026 ZROCKX Crafted with creativity and code.
      </footer>
    </div>
  );
}

export default Contact;
