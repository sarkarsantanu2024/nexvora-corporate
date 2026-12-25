"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { CATEGORY_GROUP, GALLERY_GROUPS, isCategory, type GalleryGroup } from "./catalog";
import { LangPicker, postJson, useFreeLang, useMe } from "./client";
import { fmt } from "./i18n";
import { PreviewModal } from "./preview-modal";
import { RegisterModal } from "./register-modal";
import { TEMPLATE_CARDS, type TemplateCard } from "./templates";

/* /free/designs: pick the website to start from. Anyone can look through
   the gallery and preview the designs. For a customer, the group for their
   kind of business opens first; choosing one fills it with their business
   and opens the studio, and changing later asks first and keeps a copy of
   the old work. A visitor who is not signed in gets the sign-up form when
   they choose one; the pick is kept (PICK_KEY) and used as soon as they come
   back here signed in. */

const PICK_KEY = "nx-free-pick";

export function Gallery() {
  const { lang, t, setLang } = useFreeLang();
  const [me] = useMe();
  const [group, setGroup] = useState<GalleryGroup | "all">("all");
  const [peek, setPeek] = useState<TemplateCard | null>(null);
  const [confirm, setConfirm] = useState<TemplateCard | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [signUp, setSignUp] = useState(false);

  const suggested = me?.customer && isCategory(me.customer.category) ? CATEGORY_GROUP[me.customer.category] : null;
  useEffect(() => {
    if (me === undefined) return;
    // ?group= (from the kind-of-business tiles on /free) wins over the suggestion.
    const asked = new URLSearchParams(window.location.search).get("group");
    if (asked && (GALLERY_GROUPS as readonly string[]).includes(asked)) setGroup(asked as GalleryGroup);
    else if (me.customer && suggested) setGroup(suggested);
  }, [me, suggested]);

  const current = me?.project?.template || "";
  const cards = useMemo(() => {
    const list = group === "all" ? TEMPLATE_CARDS : TEMPLATE_CARDS.filter((c) => c.group === group);
    return [...list].sort((a, b) => Number(b.slug === current) - Number(a.slug === current));
  }, [group, current]);

  const choose = async (c: TemplateCard) => {
    if (!me?.customer) {
      try {
        sessionStorage.setItem(PICK_KEY, c.slug);
      } catch {}
      setSignUp(true);
      return;
    }
    if (c.slug === current) {
      window.location.href = "/free/studio";
      return;
    }
    if (current && !confirm) {
      setConfirm(c);
      return;
    }
    setBusy(c.slug);
    setErr(null);
    const { data } = await postJson("/api/free/template", { template: c.slug });
    if (data.ok) {
      window.location.href = "/free/studio";
      return;
    }
    setBusy(null);
    setConfirm(null);
    if (data.error === "login") window.location.replace("/free");
    else setErr((t.errors as Record<string, string>)[data.error ?? "server"] ?? t.errors.server);
  };

  // Back here signed in, with a design picked before signing up: use it, if
  // the account has none yet.
  useEffect(() => {
    if (!me?.customer || current) return;
    let pick: string | null = null;
    try {
      pick = sessionStorage.getItem(PICK_KEY);
      sessionStorage.removeItem(PICK_KEY);
    } catch {}
    const card = pick ? TEMPLATE_CARDS.find((c) => c.slug === pick) : undefined;
    if (card) void choose(card);
    // Only once the account is known.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  if (me === undefined) return <div className="grid min-h-[60vh] place-items-center text-slate-500">{t.studio.loading}</div>;

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.gallery.title}</h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">{me.customer ? fmt(t.gallery.sub, { name: me.customer.name.split(" ")[0] }) : t.gallery.subGuest}</p>
        </div>
        <LangPicker lang={lang} setLang={setLang} t={t} />
      </div>

      {err ? <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">{err}</p> : null}

      <div className="-mx-5 mt-6 overflow-x-auto px-5">
        <div className="flex w-max gap-2 pb-2">
          {(["all", ...GALLERY_GROUPS] as const).map((g) => {
            const n = g === "all" ? TEMPLATE_CARDS.length : TEMPLATE_CARDS.filter((c) => c.group === g).length;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={group === g}
                className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-sm font-semibold ${
                  group === g ? "border-transparent bg-ink text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-300"
                }`}
              >
                {t.groups[g]}
                <span className={`text-xs ${group === g ? "text-white/70" : "text-slate-400"}`}>{n}</span>
                {g === suggested ? <span className="ml-1 rounded-full bg-emerald-100 px-2 text-[11px] text-emerald-800">★</span> : null}
              </button>
            );
          })}
        </div>
      </div>
      {suggested && group === suggested ? (
        <p className="mt-2 text-sm font-medium text-emerald-700">{fmt(t.gallery.suggested, { category: t.categories[me.customer?.category as keyof typeof t.categories] ?? "" })}</p>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <article key={c.slug} className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${c.slug === current ? "border-brand-500 ring-4 ring-brand-100" : "border-slate-200"}`}>
            <button type="button" onClick={() => setPeek(c)} className="relative block w-full">
              <Image src={c.image} alt={c.alt} width={640} height={420} className="aspect-[3/2] w-full object-cover" />
              {c.slug === current ? <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">{t.gallery.current}</span> : null}
            </button>
            <div className="p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-brand-700">{t.groups[c.group]}</div>
              <h2 className="mt-1 font-semibold text-ink">{c.name}</h2>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setPeek(c)} className="min-h-[44px] flex-1 rounded-full border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {t.gallery.preview}
                </button>
                <button type="button" onClick={() => choose(c)} disabled={!!busy} className="min-h-[44px] flex-[1.4] rounded-full bg-brand-600 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
                  {busy === c.slug ? t.gallery.using : c.slug === current ? t.studio.edit : t.gallery.use}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {peek ? <PreviewModal slug={peek.slug} name={peek.name} t={t} onClose={() => setPeek(null)} onUse={() => (setPeek(null), choose(peek))} busy={busy === peek.slug} /> : null}

      <RegisterModal open={signUp} onClose={() => setSignUp(false)} t={t} lang={lang} setLang={setLang} />

      {confirm ? (
        <div className="fixed inset-0 z-[95] grid place-items-center bg-ink/70 p-4" role="alertdialog" aria-modal="true" aria-labelledby="switch-title">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 id="switch-title" className="font-display text-xl font-bold text-ink">
              {t.gallery.switchTitle}
            </h2>
            <p className="mt-1 font-semibold text-brand-700">{confirm.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{t.gallery.switchBody}</p>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={() => setConfirm(null)} disabled={!!busy} className="min-h-[48px] flex-1 rounded-full border border-slate-300 font-semibold text-slate-700">
                {t.gallery.switchNo}
              </button>
              <button type="button" onClick={() => choose(confirm)} disabled={!!busy} className="min-h-[48px] flex-1 rounded-full bg-brand-600 font-bold text-white disabled:opacity-60">
                {busy ? t.gallery.using : t.gallery.switchYes}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
