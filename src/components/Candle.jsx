import { useEffect, useState } from "react";

export default function Candle() {
  const [isDark, setIsDark] = useState(false);

  // Controlla se la dark mode è attiva
  useEffect(() => {
    const checkDark = () =>
      setIsDark(document.documentElement.classList.contains("dark"));

    checkDark(); // check iniziale
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col items-center w-12 relative">
  {/* Fiamma (solo in dark mode) */}
  {isDark && (
    <div className="relative w-4 h-6 -top-7 z-20">
  {/* Aura glow */}
  <div className="absolute inset-0 w-8 h-8 rounded-full bg-yellow-300/20 blur-xl animate-flicker z-0" />

  {/* Fiamma vera */}
  <div
    className="absolute left-0 top-5 w-4 h-6 
      bg-gradient-to-t from-orange-600 via-yellow-300 to-yellow-100 
      [clip-path:polygon(50%_0%,_60%_15%,_70%_30%,_100%_100%,_0%_100%,_30%_30%,_40%_15%)]
      animate-flicker 
      blur-[1px] drop-shadow-[0_0_6px_rgba(255,200,0,0.6)] 
      saturate-200 brightness-110 z-10"
  />
</div>


  )}

  {/* Corpo della candela */}
  <div className="w-6 h-20 rounded-lg shadow-inner relative z-10
    bg-gradient-to-b from-gray-200 to-gray-400 dark:from-[#fefae0] dark:to-[#c2b280]">

    {/* Cera colante */}
    <div className="absolute top-0 left-1 w-3 h-5 bg-white/60 dark:bg-[#f5deb3]/60 rounded-b-full blur-sm opacity-80" />
    <div className="absolute top-2 right-1 w-2 h-3 bg-white/40 dark:bg-[#f5deb3]/40 rounded-b-full blur-sm opacity-70" />
  </div>

  {/* Glow alla base (solo se accesa) */}
  {isDark && (
    <div className="absolute bottom-0 w-16 h-6 bg-yellow-400/20 rounded-full blur-md z-0" />
  )}
</div>

  );
}
