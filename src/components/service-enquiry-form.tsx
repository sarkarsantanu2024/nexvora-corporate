"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CONTACT } from "@/lib/site";
import { BS_CATEGORIES, BS_CUSTOM, bsCategoryTitle } from "@/lib/business-solutions";
import { indianMobile } from "@/lib/form-input";
import type { BsText } from "@/lib/bs-i18n/types";

/** The words of the form in the page language, and the category and service
    names to show. What is sent to the sheet stays in English. */
export type EnquiryFormText = {
  t: BsText["form"];
  categories: { id: string; title: string }[];
  names: Record<string, string>;
};

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

const field =
  "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200";
const label = "block text-sm font-semibold tracking-tight text-slate-800";

type Errors = Partial<Record<"name" | "phone" | "category" | "details", string>>;

type Result =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "stored"; ref: string }
  | { state: "not-stored" }
  | { state: "failed" };

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0`} fill="currentColor">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

/**
 * The service request form, as a pop-up (native <dialog>: Esc closes it,
 * focus stays inside). Mounted on /business-solutions and every service page.
 * On phones it is a bottom sheet.
 *
 * Four boxes only, all needed: name, mobile, category, what you need. He
 * asked for it short (2026-12-08); everything else is asked on WhatsApp.
 * A service picked from a link is sent along and shown as a line, not a box.
 *
 * Opened by any link to #request, #request-<category> or
 * #request-<category>--<service slug>.
 *
 * It posts to /api/enquiry. "We have your request" is shown only when the
 * sheet really saved it; otherwise it says so and offers WhatsApp with the
 * message already written. Files are never uploaded from here.
 */
export function ServiceEnquiryForm({ text }: { text: EnquiryFormText }) {
  const { t } = text;
  const shown = (id: string) => text.categories.find((c) => c.id === id)?.title ?? bsCategoryTitle(id);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [service, setService] = useState("");
  const [serviceShown, setServiceShown] = useState("");
  const [details, setDetails] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Result>({ state: "idle" });
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const pick = () => {
      const m = /^#request(?:-([a-z]+)(?:--([a-z0-9-]+))?)?$/.exec(window.location.hash);
      if (!m) return;
      const [, cat, slug] = m;
      if (cat && (cat === BS_CUSTOM.id || BS_CATEGORIES.some((c) => c.id === cat))) {
        setCategory(cat);
        const s = BS_CATEGORIES.find((c) => c.id === cat)?.services.find((x) => x.slug === slug);
        setService(s?.name ?? "");
        setServiceShown(s ? text.names[s.slug] ?? s.name : "");
      }
      // Drop the hash, so the same link opens the form again next time.
      history.replaceState(null, "", window.location.pathname + window.location.search);
      const d = dialogRef.current;
      if (d && !d.open) d.showModal();
      window.setTimeout(() => nameRef.current?.focus(), 50);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // No page scroll behind the open form.
  const close = () => dialogRef.current?.close();
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const lock = () => (document.documentElement.style.overflow = d.open ? "hidden" : "");
    const obs = new MutationObserver(lock);
    obs.observe(d, { attributes: true, attributeFilter: ["open"] });
    return () => obs.disconnect();
  }, []);

  // The request as a WhatsApp message: for the "talk first" link, when the
  // sheet could not take it, and for sending files after it was saved.
  const message = useMemo(() => {
    const lines = [t.waHello];
    if (result.state === "stored") lines.push(`${t.waRef} ${result.ref}`);
    if (name) lines.push(`${t.waName} ${name}`);
    if (category) lines.push(`${t.waCategory} ${shown(category)}`);
    if (serviceShown) lines.push(`${t.waService} ${serviceShown}`);
    if (details) lines.push("", details);
    if (result.state === "stored") lines.push("", t.waFiles);
    return lines.join("\n");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, name, category, serviceShown, details, t]);
  const whatsappHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;

  function validate(): Errors {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = t.errName;
    if (!indianMobile(phone)) e.phone = t.errPhone;
    if (!category) e.category = t.errCategory;
    if (details.trim().length < 10) e.details = t.errDetails;
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`bs-${first}`)?.focus();
      return;
    }
    setResult({ state: "sending" });
    try {
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          category,
          service,
          details: details.trim(),
          contactBy: "WhatsApp",
          website: trap,
        }),
      });
      const j = (await r.json().catch(() => null)) as { ok?: boolean; stored?: boolean; ref?: string; error?: string } | null;
      if (j?.ok && j.stored && j.ref) setResult({ state: "stored", ref: j.ref });
      else if (j?.ok) setResult({ state: "not-stored" });
      else if (j?.error && ["name", "phone", "category", "details"].includes(j.error)) {
        setErrors({ [j.error]: t.errCheck });
        setResult({ state: "idle" });
      } else setResult({ state: "failed" });
    } catch {
      setResult({ state: "failed" });
    }
  }

  const border = (k: keyof Errors) => (errors[k] ? "border-red-400" : "border-slate-300");
  const errorText = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`bs-${k}-err`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const describedBy = (k: keyof Errors) => (errors[k] ? `bs-${k}-err` : undefined);

  const done = result.state === "stored" || result.state === "not-stored" || result.state === "failed";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bs-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // a tap on the dark backdrop
      }}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border-0 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-ink/60 sm:m-auto sm:max-h-[90dvh] sm:w-[min(32rem,calc(100%-2rem))] sm:rounded-3xl"
    >
      <div className="px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="bs-dialog-title" className="text-xl font-bold tracking-tight">
              {t.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t.sub}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={t.close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-400 hover:text-slate-900"
          >
            <span aria-hidden="true" className="material-symbols-rounded text-[22px]">close</span>
          </button>
        </div>

        {done ? (
          <div role="status" aria-live="polite" className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            {result.state === "stored" ? (
              <>
                <h3 className="text-lg font-semibold tracking-tight">{t.thanks.replace("{name}", name.trim().split(" ")[0])}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {t.refBefore} <strong className="text-slate-900">{result.ref}</strong>. {t.refAfter}
                </p>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold tracking-tight">{t.sorry}</h3>
                <p className="mt-2 text-sm text-slate-600">{t.sorryBody}</p>
              </>
            )}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-105"
              >
                <WhatsAppIcon />
                {result.state === "stored" ? t.sendFiles : t.sendIt}
              </a>
              <button
                type="button"
                onClick={() => setResult({ state: "idle" })}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
              >
                {result.state === "stored" ? t.askElse : t.back}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* The quickest way, first. */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-sm font-semibold text-[#128C4A] transition hover:bg-[#25D366]/15"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              {t.waFirst}
            </a>

            <form noValidate onSubmit={onSubmit} className="relative mt-4 grid gap-4">
              {/* Only bots fill this in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="bs-name" className={label}>{t.name}</label>
                  <input
                    id="bs-name"
                    ref={nameRef}
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={describedBy("name")}
                    className={`${field} ${border("name")}`}
                  />
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor="bs-phone" className={label}>{t.phone}</label>
                  <input
                    id="bs-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder={t.phonePh}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={describedBy("phone")}
                    className={`${field} ${border("phone")}`}
                  />
                  {errorText("phone")}
                </div>
              </div>

              <div>
                <label htmlFor="bs-category" className={label}>{t.service}</label>
                <select
                  id="bs-category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setService("");
                    setServiceShown("");
                  }}
                  aria-invalid={!!errors.category}
                  aria-describedby={describedBy("category")}
                  className={`${field} ${border("category")}`}
                >
                  <option value="">{t.choose}</option>
                  {text.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                  <option value={BS_CUSTOM.id}>{t.somethingElse}</option>
                </select>
                {errorText("category")}
                {service ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
                    {t.for} <span className="font-semibold text-slate-900">{serviceShown}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setService("");
                        setServiceShown("");
                      }}
                      aria-label={t.remove.replace("{name}", serviceShown)}
                      className="grid h-6 w-6 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <span aria-hidden="true" className="material-symbols-rounded text-[16px]">close</span>
                    </button>
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="bs-details" className={label}>{t.need}</label>
                <textarea
                  id="bs-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.needPh}
                  aria-invalid={!!errors.details}
                  aria-describedby={describedBy("details")}
                  className={`${field} ${border("details")} indic resize-y`}
                />
                {errorText("details")}
              </div>

              <button
                type="submit"
                disabled={result.state === "sending"}
                className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
              >
                {result.state === "sending" ? t.sending : t.send}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
