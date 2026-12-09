// Language helpers for /business-solutions in English, Bengali and Hindi.
//   English: /business-solutions, /business-solutions/<slug>
//   Bengali: /bn/business-solutions, /bn/business-solutions/<slug>
//   Hindi:   /hi/business-solutions, /hi/business-solutions/<slug>
// Prices and slugs are the same in every language; only the words change.

import { CONTACT, SITE_URL } from "@/lib/site";
import type { BsDetail, BsService } from "@/lib/business-solutions";
import { BS_DETAILS } from "@/lib/bs-details";
import { BS_DETAILS_BN } from "@/lib/bs-details/bn";
import { BS_DETAILS_HI } from "@/lib/bs-details/hi";
import EN from "./en";
import BN from "./bn";
import HI from "./hi";
import type { BsLang, BsText } from "./types";

export type { BsLang, BsText } from "./types";

export const BS_LANGS: BsLang[] = ["en", "bn", "hi"];
export const BS_TEXT: Record<BsLang, BsText> = { en: EN, bn: BN, hi: HI };
export const BS_HTML_LANG: Record<BsLang, string> = { en: "en-IN", bn: "bn-IN", hi: "hi-IN" };
const DETAILS: Record<BsLang, Record<string, BsDetail>> = { en: BS_DETAILS, bn: BS_DETAILS_BN, hi: BS_DETAILS_HI };

export const isBsLang = (x: string): x is BsLang => (BS_LANGS as string[]).includes(x);

/** "/business-solutions" or "/bn/business-solutions", plus "/<slug>" when given. */
export function bsPath(lang: BsLang, slug?: string): string {
  const base = lang === "en" ? "/business-solutions" : `/${lang}/business-solutions`;
  return slug ? `${base}/${slug}` : base;
}
export const bsUrl = (lang: BsLang, slug?: string) => `${SITE_URL}${bsPath(lang, slug)}`;

/** hreflang links for a page in all three languages. */
export function bsAlternates(slug?: string) {
  return {
    "en-IN": bsUrl("en", slug),
    "bn-IN": bsUrl("bn", slug),
    "hi-IN": bsUrl("hi", slug),
    "x-default": bsUrl("en", slug),
  };
}

/** Fill {placeholders}. */
export function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const unitText = (s: BsService, t: BsText) =>
  s.unit ? (t.price.units as Record<string, string>)[s.unit] ?? s.unit : "";

/** "From ₹999", "₹999 থেকে শুরু", "₹999 से शुरू" (with the unit words). */
export function bsPriceIn(s: BsService, lang: BsLang): string {
  const t = BS_TEXT[lang];
  if (s.price === null) return t.price.onRequest;
  const u = unitText(s, t);
  return fill(t.price.from, { p: u ? `${rupees(s.price)} ${u}` : rupees(s.price) });
}

/** "₹999" or "₹299/month" for the tight list rows. */
export function bsPriceShortIn(s: BsService, lang: BsLang): string {
  const t = BS_TEXT[lang];
  if (s.price === null) return t.price.ask;
  return s.unit === "a month" ? `${rupees(s.price)}${t.price.perMonth}` : rupees(s.price);
}

/** The big price in the price box: amount, and the unit words beside it. */
export function bsPriceParts(s: BsService, lang: BsLang): { amount: string; unit: string } {
  if (s.price === null) return { amount: BS_TEXT[lang].price.onRequest, unit: "" };
  return { amount: rupees(s.price), unit: unitText(s, BS_TEXT[lang]) };
}

export const bsName = (s: BsService, lang: BsLang) => BS_TEXT[lang].names[s.slug] ?? s.name;

/** A service page's words; falls back to English if a translation is missing. */
export function bsDetailIn(slug: string, lang: BsLang): BsDetail | undefined {
  return DETAILS[lang][slug] ?? BS_DETAILS[slug];
}

function priceForMessage(s: BsService, lang: BsLang) {
  return s.price === null ? "" : bsPriceIn(s, lang);
}

/** WhatsApp to Nexvora about one service, in the page's language. */
export function bsAskHrefIn(s: BsService, lang: BsLang): string {
  const text = fill(BS_TEXT[lang].detail.askText, { name: bsName(s, lang), price: priceForMessage(s, lang), url: bsUrl(lang, s.slug) })
    .replace(" ()", "");
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp share to anyone, in the page's language. */
export function bsShareHrefIn(s: BsService, lang: BsLang): string {
  const text = fill(BS_TEXT[lang].detail.shareText, { name: bsName(s, lang), price: priceForMessage(s, lang), url: bsUrl(lang, s.slug) })
    .replace(", ,", ",");
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
