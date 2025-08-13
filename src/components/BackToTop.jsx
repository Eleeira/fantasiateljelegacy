import { useState, useEffect } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed right-5 bottom-[7.50rem] z-50 transition-all duration-300
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"}`}
    >
      <button
        onClick={scrollToTop}
        className="p-2 rounded-full 
                   bg-black/40 dark:bg-white/30 text-white dark:text-black
                   hover:bg-black/60 dark:hover:bg-white/50
                   transition-all duration-300"
        aria-label="Torna su"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
        >
          <path
            fillRule="evenodd"
            d="M12 4.5a.75.75 0 0 1 .53.22l6.75 6.75a.75.75 0 1 1-1.06 1.06L12 6.31 5.78 12.53a.75.75 0 0 1-1.06-1.06l6.75-6.75A.75.75 0 0 1 12 4.5z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}

