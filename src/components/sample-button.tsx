"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

/**
 * One small-job sample on the Demos page: a thumbnail card that opens the
 * full sample picture (public/samples/<id>.jpg, made by scripts/job-samples)
 * in a full-screen viewer, so a customer sees the work before paying for it.
 */
export function SampleCard({ id, label, price, live }: { id: string; label: string; price: string; live?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift"
      >
        <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/samples/${id}.jpg`}
            alt={`Sample of ${label}`}
            loading="lazy"
            className="h-full w-full object-contain p-1.5 transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 backdrop-blur">
            Sample
          </span>
        </span>
        <span className="mt-3 flex flex-1 items-start justify-between gap-3 px-1">
          <span className="text-sm font-semibold leading-snug text-slate-800">{label}</span>
          <span className="shrink-0 text-sm font-bold tabular-nums text-brand-700">{price}</span>
        </span>
        <span className="mt-1.5 inline-flex items-center gap-1 px-1 text-xs font-semibold text-brand-700">
          <span aria-hidden="true" className="material-symbols-rounded text-[16px]">
            zoom_in
          </span>
          Open the sample
        </span>
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Sample: ${label}`}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3 text-white">
            <p className="text-sm font-semibold sm:text-base">
              Sample: {label} · {price}
              <span className="ml-2 font-normal text-white/70">(made-up business, to show the work)</span>
            </p>
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener"
                onClick={(e) => e.stopPropagation()}
                className="ml-auto shrink-0 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-brand-50"
              >
                Open the live sample
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-inset ring-white/25 transition hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center overflow-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/samples/${id}.jpg`}
              alt={`Sample of ${label}`}
              className="max-h-full max-w-full rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
