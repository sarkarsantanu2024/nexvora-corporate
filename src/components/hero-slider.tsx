"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The home page banner, as a slider: each slide is a full banner of its own
 * (heading, short text, buttons and a picture), passed in as children.
 *
 * - Every slide is in the served HTML, stacked in one grid cell, so the
 *   banner is always as tall as its tallest slide and the page under it
 *   never jumps. The first slide holds the page's h1.
 * - It moves by itself, with a soft fade and slide. It stops while the
 *   pointer is over it or a control has focus, and never moves for someone
 *   who asked for reduced motion. Arrows, dots, swipe, arrow keys and a
 *   pause button move it by hand.
 * - Slides that are not showing are hidden from screen readers and cannot be
 *   tabbed into.
 */
export function HeroSlider({ labels, durations, children }: { labels: string[]; durations?: number[]; children: ReactNode }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [still, setStill] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);
  const wait = durations?.[i] ?? 7000;
  const playing = !hover && !stopped && !still;

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(m.matches);
    const on = () => setStill(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), wait);
    return () => clearTimeout(t);
  }, [playing, i, n, wait]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="What Nexvora offers"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const s = touch.current;
        touch.current = null;
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="grid grid-cols-1">
        {slides.map((s, k) => (
          <div
            key={k}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}: ${labels[k] ?? ""}`}
            aria-hidden={k !== i}
            // `inert` keeps links in hidden slides out of the tab order.
            {...(k !== i ? ({ inert: "" } as unknown as { inert: boolean }) : {})}
            className={`col-start-1 row-start-1 min-w-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
              k === i ? "translate-x-0 opacity-100" : `pointer-events-none opacity-0 ${k < i ? "-translate-x-8" : "translate-x-8"}`
            }`}
          >
            {s}
          </div>
        ))}
      </div>

      {/* Controls: what each slide is, how long until the next, and a pause. */}
      <div className="shell relative pb-6 sm:pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:flex-none sm:justify-start">
            {labels.map((l, k) => (
              <button
                key={l}
                type="button"
                onClick={() => go(k)}
                aria-label={`Show ${l}`}
                aria-current={k === i}
                // A dot on a phone, a named tab on a wider screen.
                className={`group relative h-2.5 shrink-0 overflow-hidden rounded-full border text-left text-sm font-semibold transition-all sm:h-11 sm:w-40 sm:px-4 ${
                  k === i ? "w-10 border-brand-300 bg-brand-100 text-brand-800 shadow-sm sm:bg-white" : "w-2.5 border-transparent bg-slate-300 text-slate-500 hover:bg-white hover:text-slate-800 sm:bg-white/60"
                }`}
              >
                <span className="relative z-10 hidden truncate sm:block">{l}</span>
                {/* How long until the next slide. */}
                {k === i ? (
                  <span
                    key={`${i}-${playing}`}
                    aria-hidden="true"
                    className="absolute inset-0 origin-left opacity-60 sm:inset-x-0 sm:top-auto sm:h-1 sm:opacity-100 bg-gradient-to-r from-brand-500 to-violet-500"
                    style={playing ? { animation: `hero-progress ${wait}ms linear forwards` } : { transform: "scaleX(1)", opacity: 0.35 }}
                  />
                ) : null}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          {still ? null : (
            <button type="button" onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Play the slides" : "Pause the slides"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-slate-500 transition hover:bg-white hover:text-slate-800">
              {stopped ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                </svg>
              )}
            </button>
          )}
        </div>
        <p className="sr-only" aria-live={playing ? "off" : "polite"}>
          {labels[i]}
        </p>
      </div>
      <style>{`@keyframes hero-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
}
