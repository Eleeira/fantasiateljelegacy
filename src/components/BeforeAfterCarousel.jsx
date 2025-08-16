import { useEffect, useRef, useState } from "react";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function BeforeAfterCarousel({ items = [], className = "" }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  const count = items.length;
  const clamp = (i) => (i + count) % count;

  const next = () => setIndex((i) => clamp(i + 1));
  const prev = () => setIndex((i) => clamp(i - 1));

  // tastiera ← →
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // swipe touch
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchMove = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); touchStartX.current = null; }
  };
  const onTouchEnd = () => { touchStartX.current = null; };

  if (count === 0) return null;
  const cur = items[index];

  return (
    <div className={`w-full ${className}`}>
      <div
        className="relative"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={prev}
          aria-label="Precedente"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 rounded-full p-2 bg-black/40 text-white hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ‹
        </button>

        <div className="relative">
  {items.map((item, i) => (
    <div
      key={item.key}
      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
        i === index ? "opacity-100 relative" : "opacity-0"
      }`}
    >
      <BeforeAfterSlider
        beforeSrc={item.before}
        afterSrc={item.after}
        alt={item.alt || ""}
        initial={0.5}
        ratio={item.ratio || "3 / 2"}
        className="mx-auto"
      />
    </div>
  ))}
</div>


        <button
          type="button"
          onClick={next}
          aria-label="Successivo"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 rounded-full p-2 bg-black/40 text-white hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ›
        </button>
      </div>

      {/* Didascalia */}
      {(cur.title || cur.location) && (
        <div className="mt-4 text-center">
          {cur.title && <div className="text-lg font-medium">{cur.title}</div>}
          {cur.location && <div className="text-sm text-gray-500">{cur.location}</div>}
        </div>
      )}

      {/* Indicatori */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Vai alla slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full ${i === index ? "bg-gray-900" : "bg-gray-300 hover:bg-gray-400"}`}
          />
        ))}
      </div>
    </div>
  );
}
