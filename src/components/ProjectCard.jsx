import React from "react";

/* ======================================================
   PROJECT CARD COMPONENT
   ------------------------------------------------------
   Reusable UI card for showing project information.
   Use this component anywhere instead of repeating code.

   Props:
   - title        → Project Name
   - description  → Short Project Details
====================================================== */

function ProjectCard({ title, description }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      {/* ---------- PROJECT TITLE ---------- */}
      <h2 className="text-2xl font-bold mb-3">{title}</h2>

      {/* ------- PROJECT DESCRIPTION ------- */}
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

export default ProjectCard;
