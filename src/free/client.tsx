"use client";

// Shared pieces for the free builder's screens: the chosen language
// (remembered in this browser, and on the account once logged in), the
// language picker, and the signed-in customer.

import { useCallback, useEffect, useState } from "react";
import { FREE_LANGS, FREE_TEXT, LANG_KEY, isFreeLang, type FreeLang } from "./i18n";
import type { FreeText } from "./i18n/en";

export const REGISTERED_KEY = "nx_free_registered";

export function useFreeLang(): { lang: FreeLang; t: FreeText; setLang: (l: FreeLang) => void } {
  const [lang, setLangState] = useState<FreeLang>("en");
  useEffect(() => {
    try {
      // ?lang=bn (old /offer/bn links) wins once, then is remembered.
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      if (isFreeLang(fromUrl)) {
        localStorage.setItem(LANG_KEY, fromUrl);
        setLangState(fromUrl);
        return;
      }
      const saved = localStorage.getItem(LANG_KEY);
      if (isFreeLang(saved)) setLangState(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en-IN" : lang;
  }, [lang]);
  const setLang = useCallback((l: FreeLang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
    // Remembered on the account too; ignored when nobody is logged in.
    fetch("/api/free/me", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang: l }) }).catch(() => {});
  }, []);
  return { lang, t: FREE_TEXT[lang], setLang };
}

export function LangPicker({ lang, setLang, t, dark = false }: { lang: FreeLang; setLang: (l: FreeLang) => void; t: FreeText; dark?: boolean }) {
  return (
    <div role="radiogroup" aria-label={t.lang.label} className={`inline-flex rounded-full p-1 text-sm font-semibold ${dark ? "bg-white/10" : "bg-slate-100"}`}>
      {FREE_LANGS.map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={lang === l}
          onClick={() => setLang(l)}
          className={`min-h-[36px] rounded-full px-3 transition ${
            lang === l ? (dark ? "bg-white text-ink" : "bg-white text-ink shadow-sm") : dark ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-ink"
          }`}
        >
          {t.lang[l]}
        </button>
      ))}
    </div>
  );
}

export type Me = {
  customer: { id: string; name: string; businessName: string; category: string; lang: string; phone: string } | null;
  project?: { id: string; site: string; template: string; status: string; publishStatus: string; updatedAt: string } | null;
};

/** The logged-in free-builder customer; undefined while loading. */
export function useMe(): [Me | undefined, () => Promise<Me>] {
  const [me, setMe] = useState<Me | undefined>(undefined);
  const load = useCallback(async () => {
    const j = (await fetch("/api/free/me", { cache: "no-store" })
      .then((r) => r.json())
      .catch(() => ({ customer: null }))) as Me;
    setMe(j);
    return j;
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return [me, load];
}

export async function postJson<T = Record<string, unknown>>(url: string, body: unknown): Promise<{ status: number; data: T & { ok?: boolean; error?: string } }> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({ ok: false, error: "server" }));
    return { status: r.status, data };
  } catch {
    return { status: 0, data: { ok: false, error: "offline" } as T & { ok?: boolean; error?: string } };
  }
}
