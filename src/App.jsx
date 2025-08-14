import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";
import Prices from "./pages/Prices";
import { AnimatePresence } from "framer-motion";
import BackToTop from "./components/BackToTop";
import PageTransition from "./components/PageTransition";

function AppInner() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // blocco tasto destro + popup una sola volta per sessione
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      if (!sessionStorage.getItem("ctxWarnShown")) {
        alert("⚠️ Copyright Protection!");
        sessionStorage.setItem("ctxWarnShown", "1");
      }
    };
    document.addEventListener("contextmenu", handleContextMenu, { capture: true });
    return () => document.removeEventListener("contextmenu", handleContextMenu, { capture: true });
  }, []);

  // dark mode class su <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // 👇 serve per far funzionare exit/enter delle pagine
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#180a07] text-gray-900 dark:text-white transition-colors duration-300">
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode((p) => !p)} />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            {/* 👇 passiamo location e key per animazioni di uscita/entrata */}
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
              <Route
                path="/portfolio"
                element={
                  <PageTransition>
                    <Portfolio />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <About />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <Contact />
                  </PageTransition>
                }
              />
              <Route
                path="/prices"
                element={
                  <PageTransition>
                    <Prices />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppInner />
    </BrowserRouter>
  );
}
