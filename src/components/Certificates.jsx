import React from "react";
import {
  ShieldCheck,
  Globe,
  Code2,
  Atom,
} from "lucide-react";

const certificates = [
  {
    title: "Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2025",
    icon: <ShieldCheck size={26} />,
    color: "from-cyan-500 to-blue-500",
  },

  {
    title: "Networking",
    issuer: "Cisco Networking Academy",
    year: "2025",
    icon: <Globe size={26} />,
    color: "from-pink-500 to-purple-500",
  },

  {
    title: "Java",
    issuer: "Softpro India",
    year: "2024",
    icon: <Code2 size={26} />,
    color: "from-orange-500 to-red-500",
  },

  {
    title: "React JS",
    issuer: "Frontend Development",
    year: "2025",
    icon: <Atom size={26} />,
    color: "from-cyan-400 to-sky-500",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-[#050816] text-white py-24 px-4"
    >

      {/* Heading */}
      <div className="text-center mb-16">

        <h2 className="text-4xl md:text-5xl font-bold">
          Certificates
        </h2>

        <p className="text-gray-400 mt-4">
          My professional certifications
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {certificates.map((cert, index) => (
          <div
            key={index}
            className="
              bg-[#f8f8f8]
              p-[4px]
              border-4
              border-[#d6c08d]
              rounded-2xl
              shadow-[0_10px_30px_rgba(0,0,0,0.35)]
              hover:-translate-y-2
              transition-all
              duration-500
            "
          >

            {/* Inner Frame */}
            <div
              className="
                border
                border-[#eadcb7]
                rounded-xl
                bg-[#fcfbf7]
                overflow-hidden
                h-full
              "
            >

              {/* Top Gradient */}
              <div
                className={`h-3 bg-gradient-to-r ${cert.color}`}
              ></div>

              {/* Content */}
              <div className="p-5 text-black">

                {/* Top Row */}
                <div className="flex items-center justify-between">

                  {/* Logo */}
                  <div
                    className={`
                      w-14 h-14
                      rounded-lg
                      bg-gradient-to-r ${cert.color}
                      flex items-center justify-center
                      text-white
                      shadow-md
                    `}
                  >
                    {cert.icon}
                  </div>

                  {/* Date */}
                  <div
                    className={`
                      px-3 py-2
                      rounded-full
                      text-white
                      text-xs
                      font-semibold
                      bg-gradient-to-r ${cert.color}
                    `}
                  >
                    Issued • {cert.year}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mt-6 leading-tight">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-gray-500 mt-2 text-sm">
                  {cert.issuer}
                </p>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-6 mt-5">
                  Successfully completed certification
                  training and demonstrated practical
                  technical skills.
                </p>

                
                {/* Button */}
                <button
                  className={`
                    mt-7
                    w-full
                    py-3
                    rounded-lg
                    text-white
                    font-semibold
                    bg-gradient-to-r ${cert.color}
                    hover:scale-[1.02]
                    transition
                  `}
                >
                  View Certificate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}