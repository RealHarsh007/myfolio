
import React from "react";

const projects = [
  {
    title: "Nyaya AI",
    tech: "React • JavaScript • AI/ML • Firebase",
    desc:
      "Developed an AI-powered legal assistance platform with an interactive and user-friendly interface to help users access and understand legal information. Built responsive React components and focused on creating an accessible, modern user experience.",
  },

  {
    title: "E-commerce with AI",
    tech: "React • JavaScript • Tailwind CSS • AI",
    desc:
      "Developed a responsive AI-enabled e-commerce application featuring product browsing and interactive shopping experiences. Implemented reusable React components and modern responsive layouts optimized for desktop and mobile devices.",
  },

  {
    title: "Coffee House",
    tech: "HTML5 • CSS3 • JavaScript",
    desc:
      "Created a responsive coffee house website featuring product showcases, service sections, and interactive elements. Implemented JavaScript functionality, attractive UI components, and responsive layouts for a smooth browsing experience.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#050816] text-white py-20 px-6"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">
          Projects
        </h2>

        <p className="text-gray-400 mt-3 text-sm">
          Featured projects showcasing my frontend
          development and problem-solving skills.
        </p>
      </div>

      {/* Project Cards */}
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-cyan-400 transition duration-300"
          >
            {/* Top Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>
                <h3 className="text-2xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-cyan-400 text-sm mt-2">
                  {project.tech}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button className="px-4 py-2 text-sm rounded-xl bg-blue-600 hover:bg-blue-700 transition">
                  Live Demo
                </button>

                <button className="px-4 py-2 text-sm rounded-xl border border-gray-600 hover:border-cyan-400 hover:text-cyan-400 transition">
                  GitHub
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 mt-5 text-sm leading-7">
              {project.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
