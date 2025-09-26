// src/components/Navbar.jsx
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';   // 👈 add this
import CodeIcon from '@mui/icons-material/Code';
import { FaSun, FaMoon } from 'react-icons/fa';

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <header
      className={`w-full sticky top-0 z-30 border-b backdrop-blur transition-all duration-500 ${
        darkMode
          ? "bg-gray-900/95 border-gray-700"
          : "bg-white/80 border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <CodeIcon fontSize="large" />
          <span
            className={`font-bold text-lg transition-colors duration-500 ${
              darkMode ? "text-cyan-400" : "text-gray-800"
            }`}
          >
            DevEditor
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="flex gap-8 text-sm items-center">
          {/* Feature uses HashLink for smooth scroll */}
          <HashLink
            smooth
            to="/#features"
            className={`relative font-medium tracking-wide transition-all duration-300 
              ${darkMode ? "text-gray-200 hover:text-cyan-300" : "text-slate-600 hover:text-sky-600"} 
              after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] 
              after:bg-current after:transition-all after:duration-500 hover:after:w-full`}
          >
            Feature
          </HashLink>

          {/* Keep the rest as NavLinks */}
          {[
            { name: "Detection", path: "/detection" },
            { name: "Mitigation", path: "/mitigation" },
            { name: "Editor", path: "/editor" },
          ].map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative font-medium tracking-wide transition-all duration-300 
                 ${isActive ? "text-sky-600" : darkMode ? "text-gray-200 hover:text-cyan-300" : "text-slate-600 hover:text-sky-600"} 
                 after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] 
                 after:bg-current after:transition-all after:duration-500 hover:after:w-full ${
                   isActive ? "after:w-full" : ""
                 }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Dark Mode Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`ml-4 relative w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-all duration-700 ${
              darkMode
                ? "bg-gray-700 shadow-[0_0_10px_rgba(0,255,255,0.4)]"
                : "bg-gray-300 shadow-inner"
            }`}
          >
            <div
              className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full flex items-center justify-center text-white transition-transform duration-700 ${
                darkMode
                  ? "translate-x-7 bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
                  : "translate-x-0 bg-blue-700 shadow-[0_0_10px_rgba(56,189,248,0.6)]"
              }`}
            >
              {darkMode ? <FaSun size={14} /> : <FaMoon size={14} />}
            </div>
          </button>
        </nav>
      </div>
    </header>
  );
}
