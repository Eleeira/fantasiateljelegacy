// BeforeAfterSlider.jsx
import { useRef, useState } from "react";

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt = "",
  ratio = "3 / 2",
  initial = 0.5,        // posizione iniziale (0..1)
  className = ""
}) {
  const containerRef = useRef(null);
  const [pos, setPos] = useState(
    Math.max(0, Math.min(initial, 1))
  ); // 0..1

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos(x / rect.width);
  };

  const onPointerDown = (e) => {
    e.preventDefault();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    if (clientX != null) updateFromClientX(clientX);
  };

  const onPointerMove = (e) => {
    // trascina solo se mouse premuto o durante touch
    const isDown = e.buttons === 1 || e.type === "touchmove";
    if (!isDown) return;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    if (clientX != null) updateFromClientX(clientX);
  };

  // Accessibilità da tastiera (freccia sinistra/destra)
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 0.02));
    if (e.key === "ArrowRight") setPos((p) => Math.min(1, p + 0.02));
  };

  const rightClipPct = `${(1 - pos) * 100}%`;
  const sliderLeftPct = `${pos * 100}%`;

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-3xl mx-auto select-none overflow-hidden ${className}`}
      onMouseDown={onPointerDown}
      onMouseMove={onPointerMove}
      onTouchStart={onPointerDown}
      onTouchMove={onPointerMove}
      role="group"
      aria-label={alt || "Before after slider"}
    >
      <div className="relative w-full cursor-ew-resize" style={{ aspectRatio: ratio }}>
        {/* Immagine sotto (prima) */}
        <img
          src={beforeSrc}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Immagine sopra (dopo), mascherata a destra */}
        <img
          src={afterSrc}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ clipPath: `inset(0 ${rightClipPct} 0 0)` }}
          draggable={false}
        />

        {/* Slider centrale */}
        <button
          type="button"
          onKeyDown={onKeyDown}
          aria-label="Adjust comparison"
          className="absolute top-0 h-full w-1 bg-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 z-10 transition-colors"
          style={{ left: sliderLeftPct, transform: "translateX(-50%)" }}
        />
      </div>
    </div>
  );
}
