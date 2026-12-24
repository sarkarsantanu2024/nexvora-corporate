"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CONTACT } from "@/lib/site";
import { BUSINESS_CATEGORIES, type BusinessCategory } from "./catalog";
import { LangPicker, REGISTERED_KEY, postJson } from "./client";
import { fmt, type FreeLang, type FreeText } from "./i18n";
import { categoryPhoto } from "./templates";

/* The registration form of the free builder, in three short steps, and the
   login (mobile + PIN) behind a link in the same box. Centred on a laptop,
   the whole screen on a phone. Errors come back from the server as keys and
   are shown in the chosen language. */

type Form = {
  name: string;
  phone: string;
  pin: string;
  businessName: string;
  category: BusinessCategory | "";
  street: string;
  area: string;
  landmark: string;
  pincode: string;
  terms: boolean;
  marketing: boolean;
  website: string; // hidden trap for bots
};
const EMPTY: Form = { name: "", phone: "", pin: "", businessName: "", category: "", street: "", area: "", landmark: "", pincode: "", terms: false, marketing: false, website: "" };
type Errs = Partial<Record<keyof Form, string>>;
// Two short steps, only what is needed to make the website and to log back
// in. The full address, email and the rest are added later on the website.
const STEP_FIELDS: (keyof Form)[][] = [
  ["name", "phone", "pin"],
  ["businessName", "category"],
  ["street", "area", "landmark", "pincode", "terms"],
];
const LAST = STEP_FIELDS.length - 1;
const DRAFT_KEY = "nx_free_form";

const digits = (s: string) => s.replace(/\D/g, "");
function mobileOk(s: string) {
  const d = digits(s).replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d);
}

function check(f: Form, step: number): Errs {
  const e: Errs = {};
  if (step === 0) {
    if (f.name.trim().length < 2) e.name = "name";
    if (!mobileOk(f.phone)) e.phone = "mobile";
    if (!/^\d{6}$/.test(f.pin)) e.pin = "pin";
  }
  if (step === 1) {
    if (f.businessName.trim().length < 2) e.businessName = "business";
    if (!f.category) e.category = "category";
  }
  if (step === 2) {
    if (!f.street.trim()) e.street = "required";
    if (!f.area.trim()) e.area = "required";
    if (!/^[1-9]\d{5}$/.test(f.pincode)) e.pincode = "pincode";
    if (!f.terms) e.terms = "terms";
  }
  return e;
}

export function RegisterModal({
  open,
  onClose,
  t,
  lang,
  setLang,
  startWithLogin = false,
}: {
  open: boolean;
  onClose: () => void;
  t: FreeText;
  lang: FreeLang;
  setLang: (l: FreeLang) => void;
  startWithLogin?: boolean;
}) {
  const [mode, setMode] = useState<"register" | "login">(startWithLogin ? "login" : "register");
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(EMPTY);
  const [errs, setErrs] = useState<Errs>({});
  const [top, setTop] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ link: string; projectId: string } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setMode(startWithLogin ? "login" : "register"), [startWithLogin, open]);

  // What was typed survives a closed modal or a reload (never the PIN).
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) setF((x) => ({ ...x, ...JSON.parse(raw), pin: "" }));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      const { pin: _p, ...rest } = f;
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
    } catch {}
  }, [f]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", onKey);
    setTimeout(() => box.current?.querySelector<HTMLElement>("input,button")?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, busy]);

  useEffect(() => {
    box.current?.scrollTo({ top: 0 });
  }, [step, mode, done]);

  if (!open) return null;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((x) => ({ ...x, [k]: v }));
    if (errs[k]) setErrs((e) => ({ ...e, [k]: undefined }));
  };
  const errText = (k: keyof Form) => (errs[k] ? (t.errors as Record<string, string>)[errs[k]!] ?? t.errors.required : undefined);

  const next = () => {
    const e = check(f, step);
    setErrs(e);
    if (Object.keys(e).length) return;
    setTop(null);
    setStep((s) => s + 1);
  };

  const submit = async () => {
    const e = check(f, LAST);
    setErrs(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setTop(null);
    const { data } = await postJson<{ link?: string; projectId?: string; fields?: Errs }>("/api/free/register", {
      name: f.name,
      phone: f.phone,
      pin: f.pin,
      businessName: f.businessName,
      category: f.category,
      lang,
      marketing: f.marketing,
      terms: f.terms,
      website: f.website,
      address: { street: f.street, area: f.area, landmark: f.landmark, pincode: f.pincode },
    });
    setBusy(false);
    if (data.ok && data.link) {
      try {
        localStorage.setItem(REGISTERED_KEY, "1");
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {}
      setDone({ link: data.link, projectId: data.projectId ?? "" });
      return;
    }
    if (data.error === "fields" && data.fields) {
      setErrs(data.fields);
      const first = STEP_FIELDS.findIndex((keys) => keys.some((k) => data.fields![k]));
      if (first >= 0) setStep(first);
      return;
    }
    if (data.error === "exists") {
      setTop(t.errors.exists);
      setMode("login");
      return;
    }
    setTop((t.errors as Record<string, string>)[data.error ?? "server"] ?? t.errors.server);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-stretch justify-center bg-ink/70 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="free-modal-title" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
      <div ref={box} className="relative flex max-h-full w-full flex-col overflow-y-auto bg-white shadow-2xl sm:max-h-[92vh] sm:max-w-xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-5 py-3 backdrop-blur">
          <LangPicker lang={lang} setLang={setLang} t={t} />
          <button type="button" onClick={onClose} disabled={busy} className="grid h-11 w-11 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100" aria-label={t.modal.close}>
            ×
          </button>
        </div>

        <div className="px-5 pb-6 pt-4 sm:px-8">
          {done ? (
            <Success t={t} link={done.link} />
          ) : mode === "login" ? (
            <LoginPanel t={t} note={top} onRegister={() => (setMode("register"), setTop(null))} />
          ) : (
            <>
              <h2 id="free-modal-title" className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.modal.title}
              </h2>
              <p className="mt-2 text-base text-slate-600">{t.modal.sub}</p>
              <ol className="mt-5 flex gap-2" aria-label="Steps">
                {t.modal.steps.map((s, i) => (
                  <li key={s} className="flex-1">
                    <div className={`h-1.5 rounded-full ${i <= step ? "bg-brand-600" : "bg-slate-200"}`} />
                    <div className={`mt-1.5 text-xs font-semibold ${i === step ? "text-brand-700" : "text-slate-500"}`} aria-current={i === step ? "step" : undefined}>
                      {i + 1}. {s}
                    </div>
                  </li>
                ))}
              </ol>

              {top ? <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">{top}</p> : null}

              <form
                className="mt-5 space-y-4"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step < LAST) next();
                  else submit();
                }}
              >
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" value={f.website} onChange={(e) => set("website", e.target.value)} aria-hidden="true" />
                {step === 0 ? (
                  <>
                    <Field label={t.fields.name} error={errText("name")}>
                      <input className={inputCls(errs.name)} value={f.name} onChange={(e) => set("name", e.target.value)} placeholder={t.fields.namePh} autoComplete="name" maxLength={80} />
                    </Field>
                    <Field label={t.fields.mobile} help={t.fields.mobileHelp} error={errText("phone")}>
                      <div className="flex">
                        <span className="grid place-items-center rounded-l-xl border border-r-0 border-slate-300 bg-slate-50 px-3 text-base font-semibold text-slate-600">+91</span>
                        <input className={`${inputCls(errs.phone)} rounded-l-none`} value={f.phone} onChange={(e) => set("phone", e.target.value.replace(/[^\d\s+]/g, "").slice(0, 14))} placeholder={t.fields.mobilePh} inputMode="numeric" autoComplete="tel-national" />
                      </div>
                    </Field>
                    <Field label={t.fields.pin} help={t.fields.pinHelp} error={errText("pin")}>
                      <input className={`${inputCls(errs.pin)} tracking-[0.4em]`} value={f.pin} onChange={(e) => set("pin", digits(e.target.value).slice(0, 6))} placeholder="123456" inputMode="numeric" autoComplete="new-password" />
                    </Field>
                  </>
                ) : step === 1 ? (
                  <>
                    <Field label={t.fields.business} error={errText("businessName")}>
                      <input className={inputCls(errs.businessName)} value={f.businessName} onChange={(e) => set("businessName", e.target.value)} placeholder={t.fields.businessPh} autoComplete="organization" maxLength={100} />
                    </Field>
                    <fieldset>
                      <legend className="text-base font-semibold text-ink">{t.fields.category}</legend>
                      {errText("category") ? <p className="mt-1 text-sm font-medium text-rose-700">{errText("category")}</p> : null}
                      <div role="radiogroup" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {BUSINESS_CATEGORIES.map((c) => {
                          const on = f.category === c;
                          const photo = categoryPhoto(c);
                          return (
                            <label
                              key={c}
                              className={`group relative block cursor-pointer overflow-hidden rounded-2xl bg-slate-200 transition focus-within:ring-4 focus-within:ring-brand-200 ${
                                on ? "ring-[3px] ring-brand-600 ring-offset-2" : "hover:-translate-y-0.5 hover:shadow-md"
                              }`}
                            >
                              <input type="radio" name="category" value={c} checked={on} onChange={() => set("category", c)} className="sr-only" />
                              <Image src={photo.src} alt="" width={240} height={150} sizes="(min-width: 640px) 170px, 45vw" className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105" style={{ objectPosition: photo.pos }} />
                              <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" aria-hidden="true" />
                              <span className="absolute inset-x-0 bottom-0 px-2.5 pb-2 text-sm font-bold leading-tight text-white drop-shadow">{t.categories[c]}</span>
                              <span
                                className={`absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full border-2 text-xs font-bold transition ${
                                  on ? "border-white bg-brand-600 text-white" : "border-white/90 bg-black/20 text-transparent"
                                }`}
                                aria-hidden="true"
                              >
                                ✓
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </>
                ) : (
                  <>
                    <p className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-900">{t.fields.why}</p>
                    <Field label={t.fields.street} error={errText("street")}>
                      <input className={inputCls(errs.street)} value={f.street} onChange={(e) => set("street", e.target.value)} placeholder={t.fields.streetPh} autoComplete="address-line1" maxLength={120} />
                    </Field>
                    <Field label={t.fields.area} error={errText("area")}>
                      <input className={inputCls(errs.area)} value={f.area} onChange={(e) => set("area", e.target.value)} placeholder={t.fields.areaPh} autoComplete="address-line2" maxLength={120} />
                    </Field>
                    <div className="grid grid-cols-[1.6fr_1fr] gap-3">
                      <Field label={`${t.fields.landmark} (${t.fields.optional})`} error={errText("landmark")}>
                        <input className={inputCls(errs.landmark)} value={f.landmark} onChange={(e) => set("landmark", e.target.value)} placeholder={t.fields.landmarkPh} maxLength={120} />
                      </Field>
                      <Field label={t.fields.pincode} error={errText("pincode")}>
                        <input className={inputCls(errs.pincode)} value={f.pincode} onChange={(e) => set("pincode", digits(e.target.value).slice(0, 6))} placeholder={t.fields.pincodePh} inputMode="numeric" autoComplete="postal-code" />
                      </Field>
                    </div>
                    <label className="flex items-start gap-3 text-sm text-slate-700">
                      <input type="checkbox" checked={f.terms} onChange={(e) => set("terms", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
                      <span>
                        {fmt(t.fields.consentTerms, { terms: "\u0000", privacy: "\u0001" })
                          .split(/(\u0000|\u0001)/)
                          .map((part, i) =>
                            part === "\u0000" ? (
                              <a key={i} href="/terms" target="_blank" rel="noopener" onClick={openWindow} className="font-semibold text-brand-700 underline">
                                {t.fields.terms}
                              </a>
                            ) : part === "\u0001" ? (
                              <a key={i} href="/privacy" target="_blank" rel="noopener" onClick={openWindow} className="font-semibold text-brand-700 underline">
                                {t.fields.privacy}
                              </a>
                            ) : (
                              part
                            ),
                          )}
                      </span>
                    </label>
                    {errText("terms") ? <p className="-mt-2 text-sm font-medium text-rose-700">{errText("terms")}</p> : null}
                    <label className="flex items-start gap-3 text-sm text-slate-700">
                      <input type="checkbox" checked={f.marketing} onChange={(e) => set("marketing", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
                      <span>{t.fields.consentMarketing}</span>
                    </label>
                  </>
                )}

                <div className="flex items-center gap-3 pt-2">
                  {step > 0 ? (
                    <button type="button" onClick={() => setStep((s) => s - 1)} className="min-h-[52px] rounded-full border border-slate-300 px-6 text-base font-semibold text-slate-700 hover:bg-slate-50">
                      {t.modal.back}
                    </button>
                  ) : null}
                  <button type="submit" disabled={busy} className="min-h-[52px] flex-1 rounded-full bg-brand-600 px-6 text-base font-bold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 disabled:opacity-60">
                    {step < LAST ? t.modal.next : busy ? t.modal.submitting : t.modal.submit}
                  </button>
                </div>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600">
                {t.modal.haveAccount}{" "}
                <button type="button" onClick={() => (setMode("login"), setTop(null))} className="font-semibold text-brand-700 underline">
                  {t.modal.login}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function LoginPanel({ t, note, onRegister }: { t: FreeText; note: string | null; onRegister: () => void }) {
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState<string | null>(note);
  const [busy, setBusy] = useState(false);
  useEffect(() => setErr(note), [note]);
  const submit = async () => {
    if (!mobileOk(phone)) return setErr(t.errors.mobile);
    if (!/^\d{6}$/.test(pin)) return setErr(t.errors.pin);
    setBusy(true);
    const { data } = await postJson<{ chosen?: boolean }>("/api/free/login", { phone, pin });
    setBusy(false);
    if (data.ok) {
      try {
        localStorage.setItem(REGISTERED_KEY, "1");
      } catch {}
      window.location.href = data.chosen ? "/free/studio" : "/free/designs";
      return;
    }
    const map: Record<string, string> = { wrong: t.errors.wrongLogin, locked: t.errors.locked, tooMany: t.errors.tooMany, offline: t.errors.offline };
    setErr(map[data.error ?? ""] ?? t.errors.server);
  };
  const forgot = `${CONTACT.whatsappHref}?text=${encodeURIComponent("Hello, I forgot the PIN of my Nexvora free builder website.")}`;
  return (
    <>
      <h2 id="free-modal-title" className="font-display text-2xl font-bold text-ink sm:text-3xl">
        {t.loginBox.title}
      </h2>
      <p className="mt-2 text-base text-slate-600">{t.loginBox.sub}</p>
      {err ? <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">{err}</p> : null}
      <form
        className="mt-5 space-y-4"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Field label={t.fields.mobile}>
          <div className="flex">
            <span className="grid place-items-center rounded-l-xl border border-r-0 border-slate-300 bg-slate-50 px-3 text-base font-semibold text-slate-600">+91</span>
            <input className={`${inputCls()} rounded-l-none`} value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d\s+]/g, "").slice(0, 14))} placeholder={t.fields.mobilePh} inputMode="numeric" autoComplete="tel-national" />
          </div>
        </Field>
        <Field label="PIN">
          <input className={inputCls()} value={pin} onChange={(e) => setPin(digits(e.target.value).slice(0, 6))} placeholder={t.fields.pinPh} inputMode="numeric" type="password" autoComplete="current-password" />
        </Field>
        <button type="submit" disabled={busy} className="min-h-[52px] w-full rounded-full bg-brand-600 px-6 text-base font-bold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 disabled:opacity-60">
          {busy ? "…" : t.loginBox.submit}
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        <a href={forgot} target="_blank" rel="noopener noreferrer" className="underline">
          {t.loginBox.forgot}
        </a>
      </p>
      <p className="mt-6 text-center text-sm text-slate-600">
        {t.loginBox.newHere}{" "}
        <button type="button" onClick={onRegister} className="font-semibold text-brand-700 underline">
          {t.loginBox.start}
        </button>
      </p>
    </>
  );
}

function Success({ t, link }: { t: FreeText; link: string }) {
  const full = typeof window !== "undefined" ? window.location.origin + link : link;
  const [copied, setCopied] = useState(false);
  return (
    <div className="py-4 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl" aria-hidden="true">
        ✓
      </div>
      <h2 id="free-modal-title" className="mt-4 font-display text-2xl font-bold text-ink">
        {t.studio.yourLink}
      </h2>
      <p className="mt-2 text-sm text-slate-600">{t.studio.yourLinkHelp}</p>
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 text-left">
        <code className="min-w-0 flex-1 truncate px-2 text-xs text-slate-700">{full}</code>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(full).then(() => setCopied(true));
          }}
          className="min-h-[40px] shrink-0 rounded-lg bg-ink px-4 text-sm font-semibold text-white"
        >
          {copied ? t.studio.copied : t.studio.copy}
        </button>
      </div>
      <a href="/free/designs" className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-brand-600 px-6 text-base font-bold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700">
        {t.gallery.title} →
      </a>
    </div>
  );
}

/**
 * The terms and privacy pages open in their own window, so the half-filled
 * form stays exactly where it is. If the browser blocks the window, the link
 * still opens in a new tab.
 */
function openWindow(e: React.MouseEvent<HTMLAnchorElement>) {
  const w = Math.min(760, window.screen.availWidth - 40);
  const h = Math.min(900, window.screen.availHeight - 60);
  const win = window.open(e.currentTarget.href, "nx-legal", `popup=yes,width=${w},height=${h},left=${Math.max(0, (window.screen.availWidth - w) / 2)},top=30`);
  if (win) {
    e.preventDefault();
    win.focus();
  }
}

function Field({ label, help, error, children }: { label: string; help?: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-base font-semibold text-ink">{label}</span>
      <span className="mt-1.5 block">{children}</span>
      {error ? <span className="mt-1 block text-sm font-medium text-rose-700">{error}</span> : help ? <span className="mt-1 block text-xs text-slate-500">{help}</span> : null}
    </label>
  );
}

function inputCls(err?: string) {
  return `block min-h-[48px] w-full rounded-xl border bg-white px-3.5 text-base text-ink placeholder:text-slate-400 focus:outline-none focus:ring-4 ${
    err ? "border-rose-400 focus:ring-rose-100" : "border-slate-300 focus:border-brand-500 focus:ring-brand-100"
  }`;
}

