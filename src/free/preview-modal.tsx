"use client";

import { useEffect, useState } from "react";
import { templatePage } from "./catalog";
import type { FreeText } from "./i18n";

/* A website shown at computer, tablet or phone width, in a frame.
   Used for the demo previews in the gallery and the studio's live preview. */

export type Device = "desktop" | "tablet" | "mobile";

export type GlyphName = "desktop" | "tablet" | "mobile" | "undo" | "redo" | "more" | "close" | "logout";
const GLYPHS: Record<GlyphName, string> = {
  desktop: "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8 21h8M12 17v4",
  tablet: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  mobile: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  undo: "M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
  redo: "m15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  close: "M18 6 6 18M6 6l12 12",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
};
/** A small line icon (same stroke style as the rest of the site). */
export function Glyph({ name, className = "h-[18px] w-[18px]" }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === "more" ? 3 : 2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={GLYPHS[name]} />
    </svg>
  );
}
export const DEVICE_WIDTH: Record<Device, number> = { desktop: 1280, tablet: 820, mobile: 390 };

export function DeviceTabs({ device, setDevice, t, dark = false }: { device: Device; setDevice: (d: Device) => void; t: FreeText; dark?: boolean }) {
  const items: { d: Device; label: string; icon: string }[] = [
    { d: "desktop", label: t.gallery.desktop, icon: "desktop" },
    { d: "tablet", label: t.gallery.tablet, icon: "tablet" },
    { d: "mobile", label: t.gallery.mobile, icon: "mobile" },
  ];
  return (
    <div role="radiogroup" className={`inline-flex rounded-full p-1 text-sm font-semibold ${dark ? "bg-white/10" : "bg-slate-100"}`}>
      {items.map((x) => (
        <button
          key={x.d}
          type="button"
          role="radio"
          aria-checked={device === x.d}
          onClick={() => setDevice(x.d)}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 transition ${
            device === x.d ? "bg-white text-ink shadow-sm" : dark ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-ink"
          }`}
        >
          <Glyph name={x.icon as GlyphName} />
          <span className="hidden sm:inline">{x.label}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * The frame scaled down to fit its box, so a computer-width page still shows
 * whole on a laptop screen and a phone-width page shows at its real size.
 */
export function DeviceFrame({ src, device, title, frameRef }: { src: string; device: Device; title: string; frameRef?: React.Ref<HTMLIFrameElement> }) {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 0 });
  useEffect(() => {
    if (!box) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width }));
    ro.observe(box);
    return () => ro.disconnect();
  }, [box]);
  const want = DEVICE_WIDTH[device];
  const scale = size.w ? Math.min(1, size.w / want) : 1;
  return (
    <div ref={setBox} className="relative h-full w-full overflow-hidden">
      <div
        className={`absolute left-1/2 top-0 origin-top overflow-hidden bg-white ${device === "desktop" ? "" : "rounded-[28px] border-[10px] border-ink shadow-2xl"}`}
        style={{ width: want, height: `${100 / scale}%`, transform: `translateX(-50%) scale(${scale})` }}
      >
        <iframe ref={frameRef} src={src} title={title} className="h-full w-full border-0" loading="lazy" />
      </div>
    </div>
  );
}

export function PreviewModal({
  slug,
  name,
  t,
  onClose,
  onUse,
  busy,
}: {
  slug: string;
  name: string;
  t: FreeText;
  onClose: () => void;
  onUse?: () => void;
  busy?: boolean;
}) {
  const [device, setDevice] = useState<Device>("mobile");
  useEffect(() => {
    setDevice(window.innerWidth >= 1024 ? "desktop" : "mobile");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-ink/95" role="dialog" aria-modal="true" aria-label={name}>
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 text-white">
        <div className="min-w-0 flex-1 truncate font-display text-lg font-bold">{name}</div>
        <DeviceTabs device={device} setDevice={setDevice} t={t} dark />
        {onUse ? (
          <button type="button" onClick={onUse} disabled={busy} className="min-h-[44px] rounded-full bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-500 disabled:opacity-60">
            {busy ? t.gallery.using : t.gallery.use}
          </button>
        ) : null}
        <button type="button" onClick={onClose} className="min-h-[44px] rounded-full border border-white/30 px-4 text-sm font-semibold hover:bg-white/10" aria-label={t.gallery.closePreview}>
          ✕ <span className="hidden sm:inline">{t.gallery.closePreview}</span>
        </button>
      </div>
      <div className="min-h-0 flex-1 px-2 pb-2 sm:px-4 sm:pb-4">
        <DeviceFrame src={templatePage(slug)} device={device} title={name} />
      </div>
    </div>
  );
}
