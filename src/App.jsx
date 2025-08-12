import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";
import {useState, useEffect} from "react";
import Prices from "./pages/Prices";
import { AnimatePresence } from "framer-motion";



function App() {
  const [darkMode, setDarkMode] = useState(() => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark") return true;
  if (stored === "light") return false;

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  console.log("Preferenza di sistema:", prefersDark); // 👈

  return prefersDark;
});


  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    /*alert("⚠️ Le immagini di questo sito sono protette da copyright.");*/
    document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);



  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
  <BrowserRouter>


    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#180a07] text-gray-900 dark:text-white transition-colors duration-300">
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(prev => !prev)} />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/prices" element={<Prices />} />
          </Routes>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>

    
  </BrowserRouter>
);

}

export default App;