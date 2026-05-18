import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#050816] text-white flex items-center relative overflow-hidden pt-24"
    >

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-blue-500/10 blur-[80px] rounded-full"></div>

      <div className="absolute bottom-0 left-0 w-[220px] md:w-[400px] h-[220px] md:h-[400px] bg-purple-500/10 blur-[80px] rounded-full"></div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:45px_45px]"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-14 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#101828] border border-purple-500/20 px-4 py-2 rounded-full text-purple-400 text-sm mb-6">

            <div className="w-2 h-2 rounded-full bg-purple-400"></div>

            Frontend Developer
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1]">

            Hi, I’m
            <br />

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
              Harshit Gupta
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-100 mt-5 leading-tight max-w-xl mx-auto md:mx-0">

            Crafting modern and responsive web experiences
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-sm sm:text-base leading-7 mt-5 max-w-lg mx-auto md:mx-0">

            I help businesses and individuals build beautiful,
            high-performance websites and applications.
          </p>

          {/* Social Icons */}
          <div className="flex items-center justify-center md:justify-start gap-4 mt-10">

            {/* GitHub */}
            <a
              href="https://github.com/RealHarsh007"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-2xl border border-cyan-500/10 bg-[#101828] flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 transition duration-300 hover:-translate-y-2"
            >
              <FaGithub size={18} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-2xl border border-cyan-500/10 bg-[#101828] flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 transition duration-300 hover:-translate-y-2"
            >
              <FaLinkedin size={18} />
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-2xl border border-cyan-500/10 bg-[#101828] flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 transition duration-300 hover:-translate-y-2"
            >
              <FaInstagram size={18} />
            </a>

            {/* Twitter */}
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-2xl border border-cyan-500/10 bg-[#101828] flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 transition duration-300 hover:-translate-y-2"
            >
              <FaTwitter size={18} />
            </a>

          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center items-center mt-10 md:mt-0"
        >

          <div className="relative w-full max-w-[320px] md:max-w-[420px] h-[320px] md:h-[420px] flex items-center justify-center">

            {/* Glow */}
            <div className="absolute w-[240px] md:w-[350px] h-[240px] md:h-[350px] bg-blue-500/20 rounded-full blur-[100px]"></div>

            {/* Main Box */}
            <div className="w-[200px] md:w-[280px] h-[200px] md:h-[280px] rounded-[30px] border border-cyan-500/30 bg-[#0f172a]/90 backdrop-blur-xl shadow-2xl flex items-center justify-center relative overflow-hidden">

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10"></div>

              {/* Main Text */}
              <div className="relative z-10 text-center">

                <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                  &lt;/&gt;
                </h2>

                <p className="text-gray-300 text-sm md:text-xl mt-4">
                  Frontend Developer
                </p>

              </div>
            </div>

            {/* React Card */}
            <div className="absolute top-5 right-2 md:-right-6 w-[90px] md:w-[140px] h-[50px] md:h-[70px] bg-[#111827]/95 border border-cyan-500/20 rounded-[18px] backdrop-blur-xl shadow-2xl flex items-center justify-center gap-2">

              <div className="text-cyan-400 text-xl md:text-3xl">
                ⚛
              </div>

              <p className="text-white text-xs md:text-lg font-medium">
                React
              </p>
            </div>

            {/* Tailwind Card */}
            <div className="absolute bottom-14 left-5 md:-left-16 w-[90px] md:w-[140px] h-[80px] md:h-[120px] bg-[#111827]/95 border border-cyan-500/20 rounded-[20px] backdrop-blur-xl shadow-2xl flex flex-col items-center justify-center">

              <div className="text-cyan-400 text-3xl md:text-5xl mb-1">
                ~
              </div>

              <p className="text-white text-xs md:text-lg font-medium text-center">
                Tailwind
              </p>
            </div>

            {/* Code Card */}
            <div className="absolute bottom-4 right-3 md:right-0 scale-90 md:scale-100 bg-[#111827]/95 border border-purple-500/20 px-4 py-4 rounded-[22px] backdrop-blur-xl shadow-2xl">

              <div className="space-y-2">

                <div className="w-20 h-2 rounded bg-cyan-400"></div>

                <div className="w-16 h-2 rounded bg-purple-400"></div>

                <div className="w-24 h-2 rounded bg-pink-400"></div>

                <div className="w-14 h-2 rounded bg-yellow-400"></div>

              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}