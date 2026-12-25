"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { DEMOS } from "@/lib/demos";
import { TEMPLATES } from "@/free/catalog";

/* The home page's way into the free website builder (/free): real sample
   websites turning over on a laptop and a phone, with one button to start.
   Moves by itself every few seconds; stops while hovered or focused, and
   never moves for someone who asked for reduced motion. Arrows, dots and a
   swipe move it by hand. */

const SLIDES = [
  { slug: "restaurant", label: "Restaurant" },
  { slug: "salon", label: "Salon" },
  { slug: "clinic", label: "Clinic" },
  { slug: "coaching", label: "Coaching" },
  { slug: "saree", label: "Saree shop" },
  { slug: "gym", label: "Gym" },
  { slug: "photo-studio", label: "Photo studio" },
  { slug: "real-estate", label: "Real estate" },
].map((s) => {
  const d = DEMOS.find((x) => x.slug === s.slug);
  return { ...s, name: d?.name ?? s.label, hero: d?.image ?? `/demo/${s.slug}/images/hero.jpg`, phone: `/offer/img/web/${s.slug}.jpg` };
});
const INTERVAL = 4500;

export function FreeBuilderPromo() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const n = SLIDES.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => clearInterval(t);
  }, [paused, n]);

  const s = SLIDES[i];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink via-[#141d4a] to-[#2a1d6b] py-16 text-white sm:py-20" aria-labelledby="free-promo-title">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <span className="inline-flex rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-bold text-emerald-300">New · Free</span>
          <h2 id="free-promo-title" className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Make your business website yourself. Free.
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">
            Pick a ready website for your kind of business, put in your own name, photos, prices and phone number, and see it on a phone and a computer. Making and previewing costs nothing.
          </p>
          <ul className="mt-6 space-y-2 text-base text-white/85">
            {[`${TEMPLATES.length} ready one-page websites: shops, food, clinics, classes and more`, "English, বাংলা and हिन्दी", "Online with Nexvora hosting for ₹499 a month, only when you are ready"].map((x) => (
              <li key={x} className="flex gap-2.5">
                <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-emerald-300" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/free" className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 text-base font-bold text-ink shadow-lg hover:bg-brand-50">
              Build your website free →
            </Link>
            <Link href="/demos" className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 text-base font-semibold hover:bg-white/10">
              See all samples
            </Link>
          </div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => {
            touch.current = e.touches[0].clientX;
            setPaused(true);
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (start === null) return;
            const dx = e.changedTouches[0].clientX - start;
            if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Sample websites"
        >
          {/* Laptop */}
          <div className="relative mx-auto w-[92%]">
            <div className="rounded-t-2xl border-[10px] border-b-0 border-[#1c2233] bg-[#1c2233] shadow-2xl">
              <div className="flex items-center gap-1.5 pb-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="ml-3 truncate rounded bg-white/10 px-2 py-0.5 text-[10px] text-white/60">{s.name.toLowerCase().replace(/[^a-z]+/g, "")}.in</span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-slate-800">
                {SLIDES.map((x, k) => (
                  <Image key={x.slug} src={x.hero} alt={k === i ? `Sample ${x.label.toLowerCase()} website` : ""} fill sizes="(min-width: 1024px) 560px, 90vw" className={`object-cover transition-all duration-700 ${k === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} priority={k === 0} />
                ))}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <div className="font-display text-lg font-bold drop-shadow sm:text-xl">{s.name}</div>
                </div>
              </div>
            </div>
            <div className="mx-[-6%] h-3.5 rounded-b-xl bg-gradient-to-b from-[#c9ced8] to-[#9aa1b0] shadow-xl" />
          </div>
          {/* Phone */}
          <div className="absolute -bottom-6 right-0 w-[26%] min-w-[96px] max-w-[150px] rounded-[22px] border-[6px] border-[#1c2233] bg-[#1c2233] shadow-2xl sm:right-[-2%]">
            <div className="relative aspect-[9/17] overflow-hidden rounded-[15px] bg-white">
              {SLIDES.map((x, k) => (
                <Image key={x.slug} src={x.phone} alt="" fill sizes="150px" className={`object-cover object-top transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} />
              ))}
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(i - 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:bg-white/10" aria-label="Previous sample">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div className="flex gap-1.5">
              {SLIDES.map((x, k) => (
                <button key={x.slug} type="button" onClick={() => go(k)} aria-label={`Show ${x.label}`} aria-current={k === i} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/60"}`} />
              ))}
            </div>
            <button type="button" onClick={() => go(i + 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:bg-white/10" aria-label="Next sample">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {s.label}: {s.name}
          </p>
        </div>
      </div>
    </section>
  );
}
