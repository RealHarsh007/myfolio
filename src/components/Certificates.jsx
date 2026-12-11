
import React, { useState } from "react";
import {
  ShieldCheck,
  Code2,
  Atom,
  BarChart3,
  ExternalLink,
  X,
  Award,
  Sparkles,
} from "lucide-react";

const certificates = [
  {
    title: "Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2025",
    icon: ShieldCheck,
    color: "from-cyan-400 to-blue-500",
   link: "https://drive.google.com/file/d/1KCGMm60pddmnooZbuuvBc2eBOsKGVW4K/preview",
  },
  {
    title: "React JS",
    issuer: "Frontend Development",
    year: "2025",
    icon: Atom,
    color: "from-cyan-400 to-indigo-500",
    link: "https://drive.google.com/file/d/1Z-h8d8cfne5VWqGFt_hSaXCDBfnWcLL3/preview",
  },
  {
    title: "Data Analytics",
    issuer: "Professional Certification",
    year: "2025",
    icon: BarChart3,
    color: "from-purple-400 to-pink-500",
     link: "https://drive.google.com/file/d/1C2WCmeY7-u3Lj8hQZDk1P0LdTjFOBUMY/preview",
    
  },
  {
    title: "Additional Certificate",
    issuer: "Professional Certification",
    year: "2025",
    icon: Code2,
    color: "from-orange-400 to-red-500",
    
  },
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[#050816] text-white py-24 px-5 md:px-10"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-blue-400/20 bg-blue-500/10 text-blue-300 text-sm">
            <Sparkles size={15} />
            Achievements & Learning
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>

          <p className="text-gray-400 mt-5">
            Professional certifications and technical achievements.
          </p>

          <div className="w-24 h-1 mx-auto mt-7 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
        </div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {certificates.map((cert, index) => {
            const Icon = cert.icon;

            return (
              <div
                key={cert.title}
                style={{ animationDelay: `${index * 120}ms` }}
                className="group rounded-2xl p-[1px] bg-gradient-to-br from-white/20 to-white/5 hover:from-cyan-400/60 hover:to-purple-500/60 transition-all duration-500 hover:-translate-y-3 animate-[fadeInUp_0.7s_ease-out_both]"
              >
                <div className="relative min-h-[390px] h-full overflow-hidden rounded-2xl bg-[#0c1224] p-7 flex flex-col">

                  <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${cert.color}`} />

                  <div className="flex justify-between items-center">
                    <div className={`w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${cert.color} shadow-lg group-hover:scale-110 transition duration-500`}>
                      <Icon size={27} />
                    </div>

                    <span className="text-xs text-gray-300 border border-white/10 bg-white/5 px-3 py-2 rounded-full">
                      {cert.year}
                    </span>
                  </div>

                  <div className="mt-8 flex-1">
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                      <Award size={14} className="text-cyan-400" />
                      CERTIFICATION
                    </div>

                    <h3 className="text-2xl font-bold group-hover:text-cyan-300 transition">
                      {cert.title}
                    </h3>

                    <p className={`mt-2 text-sm font-medium bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                      {cert.issuer}
                    </p>

                    <p className="text-gray-400 text-sm leading-6 mt-5">
                      Successfully completed certification training
                      and developed practical technical skills.
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedCert(cert)}
                    className={`mt-7 w-full py-3.5 rounded-xl border border-white/10 bg-white/[0.04] text-gray-200 font-semibold text-sm hover:text-white hover:bg-gradient-to-r ${cert.color} hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2`}
                  >
                    View Certificate
                    <ExternalLink size={16} />
                  </button>

                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-8"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-5xl h-[90vh] bg-[#0c1224] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <h3 className="text-white font-bold text-lg">
                  {selectedCert.title}
                </h3>
                <p className="text-gray-400 text-xs">
                  {selectedCert.issuer}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={selectedCert.link.replace("/preview", "/view")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-white transition"
                  title="Open in Google Drive"
                >
                  <ExternalLink size={20} />
                </a>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-red-500 transition"
                  aria-label="Close certificate"
                >
                  <X size={21} />
                </button>
              </div>
            </div>

            {/* PDF Preview */}
            <div className="flex-1 bg-[#151a2b]">
              <iframe
                key={selectedCert.link}
                src={selectedCert.link}
                title={`${selectedCert.title} Certificate`}
                className="w-full h-full border-0"
                allow="autoplay"
              />
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
