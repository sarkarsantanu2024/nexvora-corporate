import { en, type FreeText } from "./en";
import { bn } from "./bn";
import { hi } from "./hi";

export type FreeLang = "en" | "bn" | "hi";
export const FREE_LANGS: FreeLang[] = ["en", "bn", "hi"];
export const FREE_TEXT: Record<FreeLang, FreeText> = { en, bn, hi };
export const isFreeLang = (v: unknown): v is FreeLang => v === "en" || v === "bn" || v === "hi";

/** Cookie and localStorage key that remembers the language across the journey. */
export const LANG_KEY = "nx_free_lang";

/** Fills "{name}" placeholders. */
export function fmt(s: string, vars: Record<string, string>): string {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

export type { FreeText };
