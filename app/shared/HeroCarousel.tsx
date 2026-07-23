"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─── Slide data ─────────────────────────────────────────────────────────────
const SLIDES = [
  {
    id: 1,
    src: "/slide-2.png",
    alt: "Manufacturer of Premium Quality Material Handling Equipment & Systems",
  },
  {
    id: 2,
    src: "/slide-3.png",
    alt: "India's Premier Manufacturer of Clean Room Furniture & Process Machinery Equipment",
  },
 
  {
    id: 3,
    src: "/slide-5.png",
    alt: "India's Premier Manufacturer of Clean Room Furniture & Process Machinery Equipment",
  },
 
] as const;
// const SLIDES = [...SLIDE, ...SLIDE]

const AUTOPLAY_INTERVAL = 5000; // ms

// ─── Component ──────────────────────────────────────────────────────────────
export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = SLIDES.length;

  // ── Navigate ──────────────────────────────────────────────────────────────
  const goTo = useCallback(
    (index: number, dir: "left" | "right" = "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 400); // matches CSS transition duration
    },
    [animating]
  );

  const prev = useCallback(() => {
    goTo((current - 1 + total) % total, "left");
  }, [current, total, goTo]);

  const next = useCallback(() => {
    goTo((current + 1) % total, "right");
  }, [current, total, goTo]);

  // ── Autoplay ──────────────────────────────────────────────────────────────
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      next();
    }, AUTOPLAY_INTERVAL);
  }, [next]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, resetTimer]);

  // ── Keyboard nav ─────────────────────────────────────────────────────────
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [prev, next]);

  return (
    <section
      aria-label="Hero image carousel"
      aria-roledescription="carousel"
      className="relative w-full bg-white overflow-hidden select-none"
      style={{ aspectRatio: "1460 / 720" }} /* matches the banner images' natural ratio */
    >
      {/* ── Slides ─────────────────────────────────────────────────────────── */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${i + 1} of ${total}`}
          aria-hidden={i !== current}
          className={[
            "absolute inset-0 transition-opacity duration-500 ease-in-out",
            i === current ? "opacity-100 z-10" : "opacity-0 z-0",
          ].join(" ")}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-contain object-center aspect[15:8]"
            quality={90}
          />
        </div>
      ))}

      {/* ── Prev arrow ────────────────────────────────────────────────────── */}
      <button
        onClick={() => { prev(); resetTimer(); }}
        aria-label="Previous slide"
        className="
          absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20
          w-9 h-9 sm:w-11 sm:h-11 rounded-full
          bg-white/80 hover:bg-white
          shadow-md hover:shadow-lg
          flex items-center justify-center
          text-gray-700 hover:text-lime-500
          transition-all duration-200
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500
        "
      >
        <ChevronLeft size={20} strokeWidth={2.5} />
      </button>

      {/* ── Next arrow ────────────────────────────────────────────────────── */}
      <button
        onClick={() => { next(); resetTimer(); }}
        aria-label="Next slide"
        className="
          absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20
          w-9 h-9 sm:w-11 sm:h-11 rounded-full
          bg-white/80 hover:bg-white
          shadow-md hover:shadow-lg
          flex items-center justify-center
          text-gray-700 hover:text-lime-500
          transition-all duration-200
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500
        "
      >
        <ChevronRight size={20} strokeWidth={2.5} />
      </button>

      {/* ── Dot indicators ─────────────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Slide indicators"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
      >
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => { goTo(i, i > current ? "right" : "left"); resetTimer(); }}
            className={[
              "rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500",
              i === current
                ? "bg-lime-500 w-7 h-2.5"
                : "bg-lime-200 hover:bg-white w-2.5 h-2.5",
            ].join(" ")}
          />
        ))}
      </div>

      {/* ── Slide counter (top-right) ──────────────────────────────────────── */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="absolute top-4 right-5 z-20 text-xs font-semibold text-white bg-black/30 px-2.5 py-1 rounded-full select-none"
      >
        {current + 1} / {total}
      </div>
    </section>
  );
}
