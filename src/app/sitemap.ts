import type { MetadataRoute } from "next";
import { LEGAL_LINKS, LEGAL_UPDATED_AT } from "@/lib/legal";
import { NAV_LINKS, SITE_URL, SUB_LINKS } from "@/lib/site";
import NEXVORA_PAGES from "@/nx/nexvora-pages.json";
import { BS_ALL_SERVICES } from "@/lib/business-solutions";
import { BS_LANGS, bsPath } from "@/lib/bs-i18n";

const SITE = SITE_URL;

// Driven off NAV_LINKS so a new route cannot be added to the menu and then
// quietly left out of the sitemap. The product subdomains carry their own.
const UPDATED = new Date("2026-08-20");

// Priority says what a crawler should spend its budget on. Price and What I
// can do are the two pages people actually search for, so they sit above the
// rest; contact and FAQ are useful but nobody arrives on the site looking for
// them first.
const PRIORITY: Record<string, number> = {
  "/what-i-can-do": 0.9,
  "/price": 0.9,
  "/business-solutions": 0.8,
  "/projects": 0.8,
  "/demos": 0.8,
  "/how-it-works": 0.8,
  "/about": 0.7,
  "/faq": 0.7,
  "/contact": 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...NAV_LINKS.map((l) => ({
      url: `${SITE}${l.href}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: PRIORITY[l.href] ?? 0.6,
    })),
    // Pages listed under a menu item (On-Site Services).
    ...SUB_LINKS.map((l) => ({
      url: `${SITE}${l.href}`,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Business Solutions in Bengali and Hindi (the English page is in NAV_LINKS).
    ...(["bn", "hi"] as const).map((lang) => ({
      url: `${SITE}${bsPath(lang)}`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // One page per Business Solutions service, in all three languages.
    ...BS_LANGS.flatMap((lang) =>
      BS_ALL_SERVICES.map(({ service }) => ({
        url: `${SITE}${bsPath(lang, service.slug)}`,
        lastModified: new Date(lang === "en" ? "2026-12-08" : "2026-12-09"),
        changeFrequency: "monthly" as const,
        priority: lang === "en" ? 0.7 : 0.6,
      })),
    ),
    // Nexvora's own services page, in three languages (public/offer,
    // built by scripts/nexvora-page/build.mjs). The only indexed demo.
    // Plus one landing page per business type and language; the list is
    // written by that builder.
    ...NEXVORA_PAGES.map((p) => ({
      url: `${SITE}${p}`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly" as const,
      priority: /website-for-/.test(p) ? 0.8 : 0.9,
    })),
    // The legal pages. Listed so they are indexed and can be produced when
    // somebody asks whether the business has them, but priced at the bottom
    // of the crawl budget — nobody searches their way to a refund policy.
    ...LEGAL_LINKS.map((l) => ({
      url: `${SITE}${l.href}`,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
