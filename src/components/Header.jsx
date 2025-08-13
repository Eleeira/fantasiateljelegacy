import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.svg";
import fan from "../assets/fan.svg"
import ToggleTheme from "./ThemeToggle";



export default function Header({ darkMode, toggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="bg-white dark:bg-[#0c0301] shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* LOGO (file in /public) */}
        <Link to="/" className="block w-32">
          <img src={logo} alt="Fantasiateljé" className="h-10 w-auto object-contain dark:hidden" />
          <img src={fan} alt="Fantasiateljé" className="h-10 w-auto object-contain hidden dark:block" />
        </Link>

        {/* LINGUE (solo mobile) + HAMBURGER */}
        <div className="flex items-center gap-2 md:hidden">
        <LanguageToggles />
        <ToggleTheme darkMode={darkMode} onToggle={toggleDarkMode} />  {/* 👈 show only on mobile thanks to container md:hidden */}
        <button
        className="text-gray-700 dark:text-gray-200"
        onClick={() => setIsMenuOpen(s => !s)}
        aria-expanded={isMenuOpen}
        aria-label="Apri/chiudi menu"
        >
      ☰
    </button>
  </div>

        {/* NAV + TOGGLES (desktop) */}
        <div className="hidden md:flex items-center space-x-8">
          <Nav />
          <LanguageToggles />
          <ToggleTheme darkMode={darkMode} onToggle={toggleDarkMode} />

        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          <Nav isMobile />
          <div className="flex items-center gap-3">
        

          </div>
        </div>
      )}
    </header>
  );
}

function Nav({ isMobile = false }) {
  const { t } = useTranslation();
  const baseStyle = isMobile ? "block py-2 text-base" : "text-sm";
  const inactive = `text-gray-900 dark:text-gray-100 hover:text-gray-900 hover:font-bold hover:uppercase ${baseStyle}`;
  const active = `text-gray-600 dark:text-gray-100 font-bold underline uppercase ${baseStyle}`;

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
      className={`inline-flex items-center gap-1 rounded-xl p-1 ${className}`}
    >
      <Btn lng="sv" label="SV" />
      <Btn lng="it" label="IT" />
      <Btn lng="en" label="EN" />
    </div>
  );
}