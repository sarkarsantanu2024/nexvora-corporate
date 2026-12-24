"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { BUSINESS_CATEGORIES } from "./catalog";
import { LangPicker, REGISTERED_KEY, useFreeLang, useMe } from "./client";
import { PreviewModal } from "./preview-modal";
import { RegisterModal } from "./register-modal";
import { TEMPLATE_CARDS, categoryPhoto } from "./templates";

/* /free: what the free builder is, under the registration box that opens by
   itself on the first visit. Someone already registered in this browser (or
   logged in) never sees it pop up again; they get a "continue" button. */

const SHOWCASE = ["restaurant", "salon", "clinic", "coaching", "saree", "gym", "photo-studio", "real-estate"];

export function FreeLanding({ badLink = false }: { badLink?: boolean }) {
  const { lang, t, setLang } = useFreeLang();
  const [me] = useMe();
  const [open, setOpen] = useState(false);
  const [loginFirst, setLoginFirst] = useState(false);
  const [peek, setPeek] = useState<{ slug: string; name: string } | null>(null);
  const loggedIn = !!me?.customer;

  useEffect(() => {
    if (me === undefined) return;
    let registered = false;
    try {
      registered = localStorage.getItem(REGISTERED_KEY) === "1";
    } catch {}
    if (!me.customer && !registered && !peek) setOpen(true);
    if (!me.customer && registered && badLink) {
      setLoginFirst(true);
      setOpen(true);
    }
    // Only on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  const start = useCallback(() => {
    if (loggedIn) {
      window.location.href = me?.project?.template ? "/free/studio" : "/free/designs";
      return;
    }
    setLoginFirst(false);
    setOpen(true);
  }, [loggedIn, me]);

  const continueHref = me?.project?.template ? "/free/studio" : "/free/designs";

  return (
    <>
    <div aria-hidden={open || peek ? true : undefined}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-brand-600/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-violet-200">{t.page.kicker}</span>
              <LangPicker lang={lang} setLang={setLang} t={t} dark />
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              {t.page.h1a}
              <br />
              <span className="bg-gradient-to-r from-violet-300 to-brand-200 bg-clip-text text-transparent">{t.page.h1b}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{t.page.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {loggedIn ? (
                <Link href={continueHref} className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 text-base font-bold text-ink shadow-lg hover:bg-brand-50">
                  {me?.customer?.businessName} →
                </Link>
              ) : (
                <button type="button" onClick={start} className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 text-base font-bold text-ink shadow-lg hover:bg-brand-50">
                  {t.page.start} →
                </button>
              )}
              <a href="#designs" className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 text-base font-semibold text-white hover:bg-white/10">
                {t.page.browse}
              </a>
            </div>
            {!loggedIn ? (
              <p className="mt-5 text-sm text-white/70">
                {t.modal.haveAccount}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setLoginFirst(true);
                    setOpen(true);
                  }}
                  className="font-semibold text-white underline"
                >
                  {t.modal.login}
                </button>
              </p>
            ) : null}
          </div>
          <div className="relative mx-auto hidden w-full max-w-md sm:block">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <Image src="/demo/restaurant/images/hero.jpg" alt="" width={900} height={560} className="aspect-[16/10] w-full object-cover" priority />
            </div>
            <div className="absolute -bottom-8 -left-6 w-32 overflow-hidden rounded-[22px] border-[6px] border-ink bg-white shadow-2xl">
              <Image src="/demo/salon/images/hero.jpg" alt="" width={300} height={600} className="aspect-[9/17] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Kinds of business */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{t.fields.category}</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {BUSINESS_CATEGORIES.map((c) => {
            const photo = categoryPhoto(c);
            return (
              <button key={c} type="button" onClick={start} className="group relative overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <Image src={photo.src} alt="" width={320} height={200} sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw" className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105" style={{ objectPosition: photo.pos }} />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 px-3 pb-2.5 text-sm font-bold text-white drop-shadow">{t.categories[c]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Samples */}
      <section id="designs" className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{t.page.galleryTitle}</h2>
          <p className="mt-2 max-w-2xl text-base text-slate-600">{t.page.gallerySub}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE.map((slug) => {
              const c = TEMPLATE_CARDS.find((x) => x.base === slug);
              if (!c) return null;
              return (
                <article key={slug} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <button type="button" onClick={() => setPeek({ slug: c.slug, name: c.name })} className="block w-full text-left">
                    <Image src={c.image} alt={c.alt} width={600} height={400} className="aspect-[3/2] w-full object-cover transition group-hover:scale-[1.02]" />
                  </button>
                  <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wide text-brand-700">{t.groups[c.group]}</div>
                    <h3 className="mt-1 font-semibold text-ink">{c.name}</h3>
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={() => setPeek({ slug: c.slug, name: c.name })} className="min-h-[40px] flex-1 rounded-full border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                        {t.gallery.preview}
                      </button>
                      <button type="button" onClick={start} className="min-h-[40px] flex-1 rounded-full bg-brand-600 text-sm font-semibold text-white hover:bg-brand-700">
                        {t.gallery.use}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{t.page.howTitle}</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.page.how.map((s, i) => (
            <li key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</div>
              <h3 className="mt-4 font-semibold text-ink">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* What is free */}
      <section className="bg-ink py-14 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t.page.freeTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.page.free.map((x, i) => (
              <div key={i} className={`rounded-2xl p-5 ${i === 0 ? "bg-gradient-to-br from-brand-600 to-violet-600" : "border border-white/15 bg-white/5"}`}>
                <div className="text-sm font-semibold text-white/80">{x.t}</div>
                <div className="mt-1 font-display text-2xl font-bold">{x.p}</div>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/70">
            {t.page.footNote}{" "}
            <Link href="/price" className="font-semibold text-white underline">
              {t.page.seePlans}
            </Link>
          </p>
          <div className="mt-8">
            {loggedIn ? (
              <Link href={continueHref} className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 text-base font-bold text-ink hover:bg-brand-50">
                {me?.customer?.businessName} →
              </Link>
            ) : (
              <button type="button" onClick={start} className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 text-base font-bold text-ink hover:bg-brand-50">
                {t.page.start} →
              </button>
            )}
          </div>
        </div>
      </section>
    </div>

      <RegisterModal open={open} onClose={() => setOpen(false)} t={t} lang={lang} setLang={setLang} startWithLogin={loginFirst} />
      {peek ? <PreviewModal slug={peek.slug} name={peek.name} t={t} onClose={() => setPeek(null)} onUse={() => (setPeek(null), start())} /> : null}
    </>
  );
}
