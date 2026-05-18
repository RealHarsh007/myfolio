import { motion } from "framer-motion";
import { useState } from "react";

import {
  House,
  User,
  Code2,
  FolderKanban,
  GraduationCap,
  Mail,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 bg-[#050816]/80 backdrop-blur-md border-b border-[#1b2340]"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 md:px-10 py-4">

        {/* Logo */}
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          <span className="text-blue-500">&lt;/&gt;</span> DevPortfolio
        </h1>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300">

          <li>
            <a
              href="#home"
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <House size={18} />
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <User size={18} />
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <Code2 size={18} />
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <FolderKanban size={18} />
              Projects
            </a>
          </li>

          <li>
            <a
              href="#education"
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <GraduationCap size={18} />
              Education
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <Mail size={18} />
              Contact
            </a>
          </li>

        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:hidden bg-[#0b1020] border-t border-[#1b2340]"
        >
          <ul className="flex flex-col px-6 py-6 gap-6 text-gray-300">

            <li>
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <House size={20} />
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <User size={20} />
                About
              </a>
            </li>

            <li>
              <a
                href="#skills"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <Code2 size={20} />
                Skills
              </a>
            </li>

            <li>
              <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <FolderKanban size={20} />
                Projects
              </a>
            </li>

            <li>
              <a
                href="#education"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <GraduationCap size={20} />
                Education
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <Mail size={20} />
                Contact
              </a>
            </li>

          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}