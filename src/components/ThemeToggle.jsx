export default function ToggleTheme({ darkMode, onToggle, className = "" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={darkMode}
      aria-label={darkMode ? "Passa a tema chiaro" : "Passa a tema scuro"}
      className={`relative inline-flex h-8 w-14 items-center rounded-full
                  bg-gray-200 dark:bg-gray-700 transition-colors duration-300
                  focus:outline-none 
                  ${className}`}
    >
      {/* Sole (sinistra) */}
      <span className="absolute left-1 text-yellow-500 text-sm select-none">☀️</span>
      {/* Luna (destra) */}
      <span className="absolute right-1 text-yellow-100/90 select-none">🌙</span>

      {/* Knob */}
      <span
        className={`absolute h-6 w-6 rounded-full bg-white dark:bg-amber-300 shadow
                    transform transition-transform duration-300 ease-out
                    ${darkMode ? "translate-x-7" : "translate-x-1"}`}
      />
    </button>
  );
}