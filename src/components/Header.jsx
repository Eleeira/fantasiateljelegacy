// src/components/Header.jsx
import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.svg";



import i18n from "i18next";
console.log("lang:", i18n.resolvedLanguage);

export default function Header({ darkMode, toggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-[#0c0301] shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* LOGO (file in /public) */}
        <Link to="/" className="block w-32">
          <img src={logo} alt="Fantasiateljé" className="h-10 w-auto object-contain" />
        </Link>

        {/* HAMBURGER (mobile) */}
        <button
          className="md:hidden text-gray-700 dark:text-gray-200"
          onClick={() => setIsMenuOpen((s) => !s)}
          aria-expanded={isMenuOpen}
          aria-label="Apri/chiudi menu"
        >
          ☰
        </button>

        {/* NAV + TOGGLES (desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <Nav />
          <LanguageToggles />
          <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          <Nav isMobile />
          <div className="flex items-center gap-3">
            <LanguageToggles />
            <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          </div>
        </div>
      )}
    </header>
  );
}

function Nav({ isMobile = false }) {
  const { t } = useTranslation();
  const baseStyle = isMobile ? "block py-2 text-base" : "text-sm";
  const inactive = `text-gray-900 dark:text-gray-300 hover:text-gray-900 hover:font-semibold ${baseStyle}`;
  const active = `text-gray-600 dark:text-gray-100 font-bold underline ${baseStyle}`;

  return (
    <>
      <NavLink to="/" className={({ isActive }) => (isActive ? active : inactive)}>
        {t("nav.home")}
      </NavLink>
      <NavLink to="/portfolio" className={({ isActive }) => (isActive ? active : inactive)}>
        {t("nav.portfolio")}
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? active : inactive)}>
        {t("nav.about")}
      </NavLink>
      <NavLink to="/prices" className={({ isActive }) => (isActive ? active : inactive)}>
        {t("nav.prices")}
      </NavLink>
      <NavLink to="/contact" className={({ isActive }) => (isActive ? active : inactive)}>
        {t("nav.contact")}
      </NavLink>
    </>
  );
}

function LanguageToggles({ className = "" }) {
  const { i18n } = useTranslation();
  const current = i18n.resolvedLanguage || i18n.language || "sv";
  const setLang = (lng) => i18n.changeLanguage(lng);

  // aggiorna <html lang="..."> per accessibilità/SEO
  useEffect(() => {
    document.documentElement.lang = current;
  }, [current]);

  const base =
    "px-3 py-1 text-sm font-medium rounded-md transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500";
  const active = "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900";
  const inactive =
    "bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200";

  const Btn = ({ lng, label }) => (
    <button
      onClick={() => setLang(lng)}
      aria-pressed={current.startsWith(lng)}
      className={`${base} ${current.startsWith(lng) ? active : inactive}`}
    >
      {label}
    </button>
  );

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center gap-1 border border-gray-300 dark:border-gray-600 rounded-xl p-1 ${className}`}
    >
      <Btn lng="sv" label="SV" />
      <Btn lng="it" label="IT" />
      <Btn lng="en" label="EN" />
    </div>
  );
}

function ThemeToggle({ darkMode, toggleDarkMode }) {
  return (
    <button
      onClick={toggleDarkMode}
      className="flex items-center gap-2 px-3 py-1.5 rounded text-gray-800 dark:text-gray-100 hover:scale-105 transition"
      aria-label="Cambia tema"
    >
      {darkMode ? "🌔" : "🌒"}
    </button>
  );
}