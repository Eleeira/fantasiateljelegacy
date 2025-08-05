import { useRef } from "react";

export default function BeforeAfterSlider({ beforeSrc, afterSrc, alt = "" }) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const sliderRef = useRef(null);

  const handleMove = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));

    // aggiorna la clip dell'immagine sopra
    overlayRef.current.style.clipPath = `inset(0 ${rect.width - x}px 0 0)`;
    sliderRef.current.style.left = `${x}px`;
  };

  const handleMouseMove = (e) => handleMove(e.clientX);
  const handleTouchMove = (e) => handleMove(e.touches[0].clientX);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="relative w-full max-w-3xl mx-auto select-none cursor-ew-resize overflow-hidden"
    >
      {/* Contenitore con aspect ratio */}
      <div className="relative w-full" style={{ aspectRatio: "3 / 2" }}>
        {/* Immagine sotto (prima) */}
        <img
          src={beforeSrc}
          alt={alt}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* Immagine sopra (dopo) con maschera dinamica */}
        <img
          ref={overlayRef}
          src={afterSrc}
          alt={alt}
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{
            clipPath: "inset(0 50% 0 0)", // inizio a metà
          }}
        />

        {/* Slider centrale */}
        <div
          ref={sliderRef}
          className="absolute top-0 h-full w-1 bg-white hover:bg-blue-500 z-10 transition-colors duration-200"
          style={{ left: "50%" }}
        />
      </div>
    </div>
  );
}
