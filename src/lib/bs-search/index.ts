import type { BsLang } from "@/lib/bs-i18n/types";
import part1 from "./part1";
import part2 from "./part2";
import type { BsSearchTerms } from "./types";

// The words people type into Google for each service, shown on its page as
// "People also search for" and sent as alternateName in the page data, so a
// search in English, Bengali, Hindi, Hinglish or Banglish can match.

export const BS_SEARCH: Record<string, BsSearchTerms> = { ...part1, ...part2 };

/** The phrases that suit a page: Latin-script ones on the English page,
    each script plus its romanised form on the Bengali and Hindi pages. */
export function bsSearchTerms(slug: string, lang: BsLang): string[] {
  const t = BS_SEARCH[slug];
  if (!t) return [];
  if (lang === "bn") return [...t.bn, ...t.banglish];
  if (lang === "hi") return [...t.hi, ...t.hinglish];
  return [...t.en, ...t.hinglish, ...t.banglish];
}

/** Every phrase, for the on-page search box. */
export function bsAllTerms(slug: string): string {
  const t = BS_SEARCH[slug];
  return t ? [...t.en, ...t.hinglish, ...t.banglish, ...t.bn, ...t.hi].join(" ") : "";
}
