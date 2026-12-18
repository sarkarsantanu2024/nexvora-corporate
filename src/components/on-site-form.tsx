"use client";

import { useEffect, useMemo, useState } from "react";
import { CONTACT } from "@/lib/site";
import { indianMobile } from "@/lib/form-input";
import { ONSITE_TIME_MAX, ONSITE_TIME_MIN, ONSITE_WHATSAPP_TEXT, isMapsLink, istDate, timeLabel } from "@/lib/on-site";

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0`} fill="currentColor">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

const fieldCls =
  "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.95rem] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ink focus:ring-2 focus:ring-brand-100";
const labelCls = "block text-sm font-semibold text-slate-800";

type Key = "name" | "phone" | "address" | "landmark" | "mapLink" | "date" | "time";
type Values = Record<Key, string>;
type Errors = Partial<Record<Key, string>>;
type Result = { state: "idle" } | { state: "sending" } | { state: "stored"; ref: string } | { state: "not-stored" } | { state: "failed" };

const EMPTY: Values = { name: "", phone: "", address: "", landmark: "", mapLink: "", date: "", time: "" };
const ORDER: Key[] = ["name", "phone", "address", "landmark", "mapLink", "date", "time"];

/** "Sat, 20 Dec" for a yyyy-mm-dd date. */
function dayLabel(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

/**
 * The on-site visit booking form: name, mobile, full address, landmark, a
 * Google Maps link (optional), and a date and time slot. The dates offered are
 * the next 3 days (a developer reaches the customer within 3 days of booking),
 * worked out in the browser after it loads, so a page built days ago still
 * offers the right ones.
 *
 * Used inside the booking modal (OnSiteBookingModal) and on /on-site-services; `id`
 * keeps the two sets of box ids apart. Posts to /api/onsite. A stored booking
 * gets a reference and the plain message that the slot is confirmed on
 * WhatsApp; when it could not be stored, it offers WhatsApp with the whole
 * booking already written.
 */
export function OnSiteBookingForm({ id = "os", compact = false }: { id?: string; compact?: boolean }) {
  const [v, setV] = useState<Values>(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Result>({ state: "idle" });
  const [range, setRange] = useState({ min: "", max: "" });

  useEffect(() => setRange({ min: istDate(1), max: istDate(3) }), []);

  const set = (k: Key, value: string) => {
    setV((x) => ({ ...x, [k]: value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const message = useMemo(() => {
    const lines = ["Hello Nexvora, I would like to book an on-site visit."];
    if (result.state === "stored") lines.push(`Booking reference: ${result.ref}`);
    if (v.name) lines.push(`Name: ${v.name}`);
    if (v.phone) lines.push(`Mobile: ${v.phone}`);
    if (v.address) lines.push(`Address: ${v.address}`);
    if (v.landmark) lines.push(`Landmark: ${v.landmark}`);
    if (v.mapLink) lines.push(`Google Maps: ${v.mapLink}`);
    if (v.date) lines.push(`Preferred date: ${dayLabel(v.date)}${v.time ? `, ${timeLabel(v.time)}` : ""}`);
    return lines.join("\n");
  }, [v, result]);
  const whatsappHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(
    v.name || v.address || result.state !== "idle" ? message : ONSITE_WHATSAPP_TEXT,
  )}`;

  function validate(): Errors {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please write your name.";
    if (!indianMobile(v.phone)) e.phone = "Please enter a 10-digit mobile number.";
    if (v.address.trim().length < 10) e.address = "Please write the full address: shop or building, street, area, town and PIN.";
    if (v.landmark.trim().length < 3) e.landmark = "Please add a landmark near you.";
    if (v.mapLink.trim() && !isMapsLink(v.mapLink.trim())) e.mapLink = "This does not look like a Google Maps link. You can leave it empty.";
    if (!v.date) e.date = "Please choose a date.";
    else if (range.min && (v.date < range.min || v.date > range.max))
      e.date = `Please choose a date from ${dayLabel(range.min)} to ${dayLabel(range.max)}.`;
    if (!v.time) e.time = "Please choose a time.";
    else if (v.time < ONSITE_TIME_MIN || v.time > ONSITE_TIME_MAX) e.time = "Please choose a time between 10 AM and 6 PM.";
    return e;
  }

  const focusFirst = (k: Key) => document.getElementById(`${id}-${k}`)?.focus();

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) return focusFirst(first);
    setResult({ state: "sending" });
    try {
      const r = await fetch("/api/onsite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(ORDER.map((k) => [k, v[k].trim()])), website: trap }),
      });
      const j = (await r.json().catch(() => null)) as { ok?: boolean; stored?: boolean; ref?: string; error?: string } | null;
      if (j?.ok && j.stored && j.ref) setResult({ state: "stored", ref: j.ref });
      else if (j?.ok) setResult({ state: "not-stored" });
      else if (j?.error && (ORDER as string[]).includes(j.error)) {
        const k = j.error as Key;
        setErrors({ [k]: k === "date" ? "Please choose a date within the next 3 days." : "Please check this." });
        setResult({ state: "idle" });
        focusFirst(k);
      } else setResult({ state: "failed" });
    } catch {
      setResult({ state: "failed" });
    }
  }

  const border = (k: Key) => (errors[k] ? "border-red-500" : "border-slate-300");
  const err = (k: Key) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-sm text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const box = (k: Key, hint?: string) => ({
    id: `${id}-${k}`,
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k, e.target.value),
    "aria-invalid": !!errors[k],
    "aria-describedby": [errors[k] ? `${id}-${k}-err` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
    className: `${fieldCls} ${border(k)}`,
  });

  if (result.state === "stored" || result.state === "not-stored" || result.state === "failed") {
    const stored = result.state === "stored";
    return (
      <div role="status" aria-live="polite">
        {stored ? (
          <>
            <p className="text-lg font-semibold text-slate-900">Thank you, {v.name.trim().split(" ")[0]}. Your booking request is in.</p>
            <p className="mt-2 text-slate-700">
              Booking reference: <strong className="text-slate-900">{result.ref}</strong>
            </p>
            <p className="mt-3 border-l-4 border-amber-400 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
              We will message you on WhatsApp to confirm the date and time. A developer reaches you within 3 days of booking,
              depending on availability.
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-semibold text-slate-900">Sorry, your booking could not be saved.</p>
            <p className="mt-2 text-slate-700">Please send it on WhatsApp instead. The message is already written with your details.</p>
          </>
        )}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:brightness-105"
          >
            <WaIcon />
            {stored ? "Send a photo of the place on WhatsApp" : "Send it on WhatsApp"}
          </a>
          <button
            type="button"
            onClick={() => setResult({ state: "idle" })}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-500"
          >
            {stored ? "Book another visit" : "Back to the form"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-4">
      {/* Only bots fill this in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${id}-name`} className={labelCls}>Your name</label>
          <input type="text" autoComplete="name" {...box("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelCls}>Mobile / WhatsApp number</label>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" {...box("phone")} />
          {err("phone")}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-address`} className={labelCls}>Full address</label>
        <textarea
          rows={compact ? 2 : 3}
          autoComplete="street-address"
          placeholder="Shop / building name, street, area, town, PIN"
          {...box("address")}
          className={`${fieldCls} ${border("address")} indic resize-y`}
        />
        {err("address")}
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${id}-landmark`} className={labelCls}>Landmark</label>
          <input type="text" placeholder="e.g. opposite State Bank, near the bus stand" {...box("landmark")} />
          {err("landmark")}
        </div>
        <div>
          <label htmlFor={`${id}-mapLink`} className={labelCls}>
            Google Maps link <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input type="url" inputMode="url" placeholder="https://maps.app.goo.gl/…" {...box("mapLink", `${id}-mapLink-hint`)} />
          {err("mapLink")}
          <p id={`${id}-mapLink-hint`} className="mt-1 text-xs text-slate-500">In Google Maps, tap your place, then Share, then Copy link.</p>
        </div>
      </div>

      {/* The phone's own calendar and clock. Dates: the next 3 days (set after
          the page loads, so a page built days ago still offers the right
          ones). Times: visiting hours, in half-hour steps. */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${id}-date`} className={labelCls}>Preferred date</label>
          <input type="date" min={range.min} max={range.max} {...box("date", `${id}-when-hint`)} />
          {err("date")}
        </div>
        <div>
          <label htmlFor={`${id}-time`} className={labelCls}>Preferred time</label>
          <input type="time" min={ONSITE_TIME_MIN} max={ONSITE_TIME_MAX} step={1800} {...box("time", `${id}-when-hint`)} />
          {err("time")}
        </div>
        <p id={`${id}-when-hint`} className="col-span-2 -mt-2 text-xs text-slate-500">
          {range.min ? `Choose a date from ${dayLabel(range.min)} to ${dayLabel(range.max)}, between 10 AM and 6 PM. ` : ""}
          A developer reaches you within 3 days of booking, depending on availability.
        </p>
      </div>

      <div className="mt-1 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="submit"
          disabled={result.state === "sending"}
          className="inline-flex flex-1 items-center justify-center rounded-lg bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
        >
          {result.state === "sending" ? "Sending…" : "Book my site visit"}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-white px-5 py-3.5 text-sm font-semibold text-[#128C4A] transition hover:bg-[#25D366]/10"
        >
          <WaIcon className="h-[18px] w-[18px] text-[#25D366]" />
          Book on WhatsApp
        </a>
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        Your visit is confirmed only when we message you on WhatsApp. Up to 2 days on site; anything pending after that is
        completed remotely.
      </p>
    </form>
  );
}
