import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header({ darkMode, toggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-[#180a07] shadow-md dark:shadow-md dark:shadow-[0_2px_4px_rgba(255,255,255,0.1)] sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* LOGO */}
        <Link to="/" className="block w-32">
  <img
    src="public\9.svg" // oppure "@/assets/logo.png" se lo importi
    alt="Fantasiateljé"
    className="h-10 w-auto object-contain"
  />
</Link>

        {/* HAMBURGER (mobile) */}
        <button
          className="md:hidden text-gray-700 dark:text-gray-200"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        {/* NAV + TOGGLE (desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <Nav />
          <Toggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          <Nav isMobile />
          <Toggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </div>
      )}
    </header>
  );
}

function Nav({ isMobile = false }) {
  const baseStyle = isMobile
    ? "block py-2 text-base"
    : "text-sm";

  const inactive = `text-gray-900 dark:text-gray-300 hover:text-gray-900 hover:font-semibold ${baseStyle}`;
  const active = `text-gray-600 dark:text-gray-100 font-bold text-decoration-line: underline ${baseStyle}`;

  return (
    <>
      <NavLink to="/" className={({ isActive }) => isActive ? active : inactive}>HEM</NavLink>
      <NavLink to="/portfolio" className={({ isActive }) => isActive ? active : inactive}>PORTFOLIO</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? active : inactive}>OM MIG</NavLink>
      <NavLink to="/prices" className={({ isActive }) => isActive ? active : inactive}>PRISER</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? active : inactive}>KONTAKTA</NavLink>
    </>
  );
}

function Toggle({ darkMode, toggleDarkMode }) {
  return (
    <button
      onClick={toggleDarkMode}
      className="flex items-center gap-2 px-3 py-1.5 rounded text-gray-800 dark:text-gray-100 hover:scale-105 transition"
    >
      {darkMode ? "🌔" : "🌒"}
    </button>
  );
}
