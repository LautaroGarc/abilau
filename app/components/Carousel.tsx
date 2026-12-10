"use client";

import { Children, useEffect, useRef, useState } from "react";

export default function Carousel({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);

  const scrollToIndex = (i: number) => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setActive(Math.round(el.scrollLeft / el.clientWidth));
      });
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-black">
      <div
        ref={containerRef}
        className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]"
      >
        {slides.map((slide, i) => (
          <div key={i} className="h-full w-full shrink-0 snap-center snap-always">
            {slide}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center gap-2 sm:bottom-8">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir al slide ${i + 1}`}
            onClick={() => scrollToIndex(i)}
            className={`pointer-events-auto h-2 rounded-full transition-all ${
              active === i ? "w-6 bg-white" : "w-2 bg-white/30"
            }`}
          />
        ))}
      </div>

      <button
        onClick={() => scrollToIndex(Math.max(0, active - 1))}
        disabled={active === 0}
        aria-label="Anterior"
        className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/20 p-2 text-white/70 transition hover:border-white/50 hover:text-white disabled:opacity-0 sm:flex"
      >
        <ChevronIcon className="rotate-180" />
      </button>
      <button
        onClick={() => scrollToIndex(Math.min(slides.length - 1, active + 1))}
        disabled={active === slides.length - 1}
        aria-label="Siguiente"
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/20 p-2 text-white/70 transition hover:border-white/50 hover:text-white disabled:opacity-0 sm:flex"
      >
        <ChevronIcon />
      </button>
    </div>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className={`h-5 w-5 ${className}`}
    >
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
