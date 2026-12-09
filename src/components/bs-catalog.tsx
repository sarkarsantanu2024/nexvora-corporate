"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronRight, Search, X } from "lucide-react";
import type { BsText } from "@/lib/bs-i18n/types";

/** One service row, ready to show (built on the server from business-solutions.ts). */
export type CatalogService = { name: string; slug: string; price: string; priced: boolean; keys: string };
export type CatalogCategory = {
  id: string;
  icon: string;
  title: string;
  short: string;
  description: string;
  note?: string;
  photo?: { src: string; alt: string };
  services: CatalogService[];
};

/**
 * The /business-solutions service list: a search box and popular jobs on top,
 * then one tab per category. Every category's list is in the page HTML (only
 * the chosen one is shown), so search engines see all 101 service links.
 */
export function BsCatalog({
  categories,
  popular,
  base,
  text: t,
}: {
  categories: CatalogCategory[];
  popular: { label: string; slug: string }[];
  /** "/business-solutions", or "/bn/business-solutions" for Bengali. */
  base: string;
  text: BsText["list"];
}) {
  const [active, setActive] = useState(categories[0].id);
  const [q, setQ] = useState("");

  const query = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!query) return [];
    const words = query.split(/\s+/);
    return categories.flatMap((c) =>
      c.services
        .filter((s) => words.every((w) => s.keys.includes(w)))
        .map((s) => ({ ...s, category: c.short })),
    );
  }, [categories, query]);

  return (
    <div className="mt-10">
      {/* Search */}
      <label htmlFor="bs-search" className="sr-only">
        {t.searchLabel}
      </label>
      <div className="relative max-w-2xl">
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          id="bs-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.searchPlaceholder}
          autoComplete="off"
          className="h-14 w-full rounded-full border border-slate-300 bg-white pl-12 pr-12 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
        />
        {q ? (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label={t.clear}
            className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Popular jobs */}
      <div className="-mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        <span className="mr-1 shrink-0 text-sm text-slate-500">{t.popular}</span>
        {popular.map((p) => (
          <Link
            key={p.slug}
            href={`${base}/${p.slug}`}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
          >
            {p.label}
          </Link>
        ))}
      </div>

      {query ? (
        <div className="mt-8" aria-live="polite">
          <p className="text-sm text-slate-500">
            {results.length === 0
              ? t.nothing
              : (results.length === 1 ? t.foundOne : t.foundMany).replace("{n}", String(results.length))}
          </p>
          {results.length ? (
            <ul
              className={`mt-3 grid gap-x-10 rounded-2xl border border-slate-200 bg-white px-5 sm:px-6 ${
                results.length > 2 ? "sm:grid-cols-2" : "max-w-xl"
              }`}
            >
              {results.map((s) => (
                <ServiceRow key={s.slug} s={s} sub={s.category} base={base} />
              ))}
            </ul>
          ) : (
            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-semibold text-slate-900">{t.nothingTitle}</p>
              <p className="mt-1 text-sm text-slate-600">{t.nothingBody}</p>
              <a
                href="#request-custom"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {t.nothingCta}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      ) : null}

      <div hidden={!!query}>
        {/* Category tabs: one scrolling row on phones, wrapping on wider screens. */}
        <div
          role="tablist"
          aria-label={t.tabsLabel}
          className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {categories.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`bs-tab-${c.id}`}
                aria-selected={on}
                aria-controls={`bs-panel-${c.id}`}
                onClick={() => setActive(c.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  on ? "bg-ink text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                <span aria-hidden="true" className="material-symbols-rounded text-[18px]">
                  {c.icon}
                </span>
                {c.short}
              </button>
            );
          })}
        </div>

        {categories.map((c) => (
          <section
            key={c.id}
            id={`bs-panel-${c.id}`}
            role="tabpanel"
            aria-labelledby={`bs-tab-${c.id}`}
            hidden={c.id !== active}
            className="mt-6 gap-8 [&:not([hidden])]:grid rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-12"
          >
            <div>
              {c.photo ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                  <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <h3 className="mt-6 text-2xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{c.description}</p>
              {c.note ? <p className="mt-3 text-sm leading-relaxed text-slate-500">{c.note}</p> : null}
              <a
                href={`#request-${c.id}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {t.request}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <div>
              <p className="flex justify-between border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span>{t.count.replace("{n}", String(c.services.length))}</span>
                <span>{t.startsAt}</span>
              </p>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {c.services.map((s) => (
                  <ServiceRow key={s.slug} s={s} base={base} />
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function ServiceRow({ s, sub, base }: { s: CatalogService; sub?: string; base: string }) {
  return (
    <li className="border-b border-slate-100 last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
      <Link
        href={`${base}/${s.slug}`}
        className="group flex min-h-[52px] items-center gap-3 py-2.5 text-slate-800 transition hover:text-brand-700"
      >
        <span className="min-w-0 flex-1 leading-snug">
          {s.name}
          {sub ? <span className="block text-xs text-slate-400">{sub}</span> : null}
        </span>
        <span className={`shrink-0 tabular-nums ${s.priced ? "font-semibold text-slate-900" : "text-sm text-slate-500"}`}>{s.price}</span>
        <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
      </Link>
    </li>
  );
}
