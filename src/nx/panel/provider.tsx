"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { t, type Lang } from "../i18n";
import { readDemoAdmin, readDemoSession } from "./demo-session";
import { getSchema, siteUrl, withDefaults } from "../schemas";
import type { ClientSite, FieldValue, ItemValue, SiteContent, SiteSchema, StorageMode } from "../types";
import { HIDDEN_KEY } from "../types";

/** The registered client sites, so a real client's site resolves like a demo. */
export async function fetchClientSites(): Promise<ClientSite[]> {
  try {
    const j = (await fetch("/api/nx/sites", { cache: "no-store" }).then((r) => r.json())) as { sites?: ClientSite[] };
    return j.sites ?? [];
  } catch {
    return [];
  }
}
export function useClientSites(): ClientSite[] | null {
  const [sites, setSites] = useState<ClientSite[] | null>(null);
  useEffect(() => {
    let on = true;
    fetchClientSites().then((s) => {
      if (on) setSites(s);
    });
    return () => {
      on = false;
    };
  }, []);
  return sites;
}

export type Session = { id: string; name: string; role: "owner" | "client"; sites: string[]; mustChangePassword?: boolean };
export type SaveState = "idle" | "saving" | "saved" | "error";

type Ctx = {
  site: string;
  schema: SiteSchema;
  lang: Lang;
  setLang: (l: Lang) => void;
  storage: StorageMode;
  session: Session | null;
  /** True for Nexvora (the owner account, or admin / 123 on the samples). */
  admin: boolean;
  /** The draft with defaults filled in. What the panel edits. */
  content: SiteContent;
  /** The published content with defaults filled in. */
  published: SiteContent;
  dirty: boolean;
  saveState: SaveState;
  /** The reason to show when saveState is "error". */
  saveMessage: string;
  setField: (sectionId: string, key: string, value: FieldValue) => void;
  setList: (sectionId: string, key: string, items: ItemValue[]) => void;
  /** Hides a section on the live site (no content yet), or brings it back. */
  setHidden: (sectionId: string, hidden: boolean) => void;
  publish: () => Promise<"ok" | "nothing" | "error">;
  undo: () => Promise<"ok" | "nothing" | "error">;
  reset: () => Promise<void>;
  siteHref: string;
  previewHref: string;
};

const SiteContext = createContext<Ctx | null>(null);

export function useSite(): Ctx {
  const c = useContext(SiteContext);
  if (!c) throw new Error("useSite outside SiteProvider");
  return c;
}

export function useLangOnly(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("nx:lang");
      if (saved === "bn" || saved === "en") setLangState(saved);
    } catch {}
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("nx:lang", l);
    } catch {}
  };
  return [lang, setLang];
}

const local = {
  read(key: string): SiteContent | null {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as SiteContent) : null;
    } catch {
      return null;
    }
  },
  write(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  readHistory(site: string): SiteContent[] {
    try {
      const raw = localStorage.getItem(`nx:history:${site}`);
      return raw ? (JSON.parse(raw) as SiteContent[]) : [];
    } catch {
      return [];
    }
  },
};

/** Messages to the free builder's studio when the panel runs inside it. */
function tellParent(msg: Record<string, unknown>) {
  try {
    if (typeof window !== "undefined" && window.parent !== window) window.parent.postMessage(msg, window.location.origin);
  } catch {}
}

export function SiteProvider({ site, children, fallback }: { site: string; children: ReactNode; fallback: (state: { loading: boolean; storage: StorageMode; session: Session | null; schema: SiteSchema | null; needsDemoLogin?: boolean }) => ReactNode }) {
  const clients = useClientSites();
  const schema = useMemo(() => (clients ? getSchema(site, clients) : null), [site, clients]);
  const router = useRouter();
  const [lang, setLang] = useLangOnly();
  const [storage, setStorage] = useState<StorageMode>("browser");
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [publishedRaw, setPublishedRaw] = useState<SiteContent | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  // Why the last save was refused, when the server said.
  const [saveProblem, setSaveProblem] = useState<{ key: "saveSignedOut" | "saveEditOff" | "saveTooBig" | "saveRejected" | "saveServer"; detail?: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<SiteContent | null>(null);
  // Edit history for Undo / Redo of single changes (not of publishing).
  const past = useRef<SiteContent[]>([]);
  const future = useRef<SiteContent[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const s = await fetch("/api/nx/session", { cache: "no-store" }).then((r) => r.json()).catch(() => ({ storage: "browser", session: null }));
      if (cancelled) return;
      setStorage(s.storage);
      setSession(s.session);
      if (s.storage === "browser") {
        setDraft(local.read(`nx:draft:${site}`));
        setPublishedRaw(local.read(`nx:published:${site}`));
      } else if (s.session) {
        const [d, p] = await Promise.all([
          fetch(`/api/nx/content/${site}?state=draft`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : { content: null })),
          fetch(`/api/nx/content/${site}?state=published`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : { content: null })),
        ]);
        if (cancelled) return;
        setDraft(d.content ?? null);
        setPublishedRaw(p.content ?? null);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [site]);

  const persist = useCallback(
    (next: SiteContent) => {
      pending.current = next;
      setSaveState("saving");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(async () => {
        const toSave = pending.current;
        if (!toSave) return;
        try {
          if (storage === "browser") {
            local.write(`nx:draft:${site}`, toSave);
          } else {
            const body = JSON.stringify({ content: toSave });
            const r = await fetch(`/api/nx/content/${site}`, { method: "PUT", headers: { "content-type": "application/json" }, body });
            if (!r.ok) {
              // Say why, not just that it failed: the server names the reason.
              const why = (await r.json().catch(() => null)) as { error?: string } | null;
              console.error("[nx] save refused", r.status, why?.error ?? "", `${Math.round(body.length / 1024)} KB`);
              const problem =
                r.status === 401 ? ({ key: "saveSignedOut" } as const)
                : r.status === 403 ? ({ key: "saveEditOff" } as const)
                : r.status === 413 ? ({ key: "saveTooBig" } as const)
                : r.status === 400 ? ({ key: "saveRejected", detail: why?.error } as const)
                : ({ key: "saveServer" } as const);
              setSaveProblem(problem);
              setSaveState("error");
              tellParent({ type: "nx:save-error", message: `${t(lang, problem.key)}${"detail" in problem && problem.detail ? " " + problem.detail : ""}` });
              return;
            }
          }
          setSaveProblem(null);
          setSaveState("saved");
          tellParent({ type: "nx:saved" });
        } catch (e) {
          console.error("[nx] save failed", e);
          setSaveProblem(null);
          setSaveState("error");
          tellParent({ type: "nx:save-error", message: t(lang, "saveError") });
        }
      }, 700);
    },
    [site, storage, lang],
  );

  const content = useMemo(() => (schema ? withDefaults(schema, draft) : {}), [schema, draft]);
  const published = useMemo(() => (schema ? withDefaults(schema, publishedRaw) : {}), [schema, publishedRaw]);
  const dirty = useMemo(() => JSON.stringify(content) !== JSON.stringify(published), [content, published]);

  const update = useCallback(
    (fn: (c: SiteContent) => SiteContent) => {
      if (!schema) return;
      const base = withDefaults(schema, draft);
      const next = fn(base);
      past.current = [...past.current.slice(-49), base];
      future.current = [];
      tellParent({ type: "nx:edits", canUndo: true, canRedo: false });
      setDraft(next);
      persist(next);
    },
    [schema, draft, persist],
  );

  const stepEdit = useCallback(
    (dir: "undo" | "redo") => {
      if (!schema) return;
      const from = dir === "undo" ? past : future;
      const to = dir === "undo" ? future : past;
      const target = from.current[from.current.length - 1];
      if (!target) return;
      from.current = from.current.slice(0, -1);
      to.current = [...to.current, withDefaults(schema, draft)];
      tellParent({ type: "nx:edits", canUndo: past.current.length > 0, canRedo: future.current.length > 0 });
      setDraft(target);
      persist(target);
    },
    [schema, draft, persist],
  );

  // The free builder's studio holds the panel in a frame and drives Undo /
  // Redo from its own toolbar.
  useEffect(() => {
    if (typeof window === "undefined" || window.parent === window) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !e.data) return;
      if (e.data.type === "nx:undo-edit") stepEdit("undo");
      if (e.data.type === "nx:redo-edit") stepEdit("redo");
      // A click on the preview: open that part of the website.
      if (e.data.type === "nx:open-section" && typeof e.data.section === "string" && schema?.sections.some((s) => s.id === e.data.section)) {
        const to = `/panel/${schema.site}/${e.data.section}`;
        if (window.location.pathname !== to) router.push(to);
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [stepEdit, schema, router]);

  const setField = useCallback(
    (sectionId: string, key: string, value: FieldValue) => update((c) => ({ ...c, [sectionId]: { ...c[sectionId], [key]: value } })),
    [update],
  );
  const setList = useCallback(
    (sectionId: string, key: string, items: ItemValue[]) => update((c) => ({ ...c, [sectionId]: { ...c[sectionId], [key]: { items } } })),
    [update],
  );
  const setHidden = useCallback(
    (sectionId: string, hidden: boolean) =>
      update((c) => {
        const sec = { ...c[sectionId] };
        if (hidden) sec[HIDDEN_KEY] = "1";
        else delete sec[HIDDEN_KEY];
        return { ...c, [sectionId]: sec };
      }),
    [update],
  );

  const publish = useCallback(async (): Promise<"ok" | "nothing" | "error"> => {
    if (!schema) return "error";
    if (!dirty) return "nothing";
    // Flush any pending autosave first.
    if (timer.current) clearTimeout(timer.current);
    const current = withDefaults(schema, draft);
    try {
      if (storage === "browser") {
        const prev = local.read(`nx:published:${site}`) ?? {};
        const hist = local.readHistory(site);
        local.write(`nx:history:${site}`, [prev, ...hist].slice(0, 30));
        local.write(`nx:draft:${site}`, current);
        local.write(`nx:published:${site}`, current);
      } else {
        const r1 = await fetch(`/api/nx/content/${site}`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ content: current }) });
        if (!r1.ok) throw new Error();
        const r2 = await fetch(`/api/nx/content/${site}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "publish" }) });
        if (!r2.ok) throw new Error();
      }
      setPublishedRaw(current);
      setSaveState("saved");
      return "ok";
    } catch {
      return "error";
    }
  }, [schema, dirty, draft, site, storage]);

  const undo = useCallback(async (): Promise<"ok" | "nothing" | "error"> => {
    try {
      if (storage === "browser") {
        const hist = local.readHistory(site);
        const prev = hist.shift();
        if (!prev) return "nothing";
        local.write(`nx:history:${site}`, hist);
        local.write(`nx:published:${site}`, prev);
        local.write(`nx:draft:${site}`, prev);
        setPublishedRaw(prev);
        setDraft(prev);
        return "ok";
      }
      const r = await fetch(`/api/nx/content/${site}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "undo" }) });
      const j = await r.json();
      if (!j.ok) return "nothing";
      setPublishedRaw(j.content);
      setDraft(j.content);
      return "ok";
    } catch {
      return "error";
    }
  }, [site, storage]);

  const reset = useCallback(async () => {
    if (storage === "browser") {
      for (const k of ["draft", "published", "history"]) localStorage.removeItem(`nx:${k}:${site}`);
    } else {
      await fetch(`/api/nx/content/${site}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "reset" }) });
    }
    setDraft(null);
    setPublishedRaw(null);
  }, [site, storage]);

  // Without a database, the demo login (demo / 123 or a sign-up) is the key.
  // The super admin (admin / 123) opens every site.
  const demoAdmin = storage !== "neon" && !loading && readDemoAdmin();
  const demoSession = storage !== "neon" && !loading ? readDemoSession(site) ?? (demoAdmin ? { site, name: "Nexvora admin", username: "admin", at: Date.now() } : null) : null;
  // A free-builder site (fb-...) in local file mode needs no demo login.
  const allowed = storage === "neon" ? !!session && (session.role === "owner" || session.sites.includes(site)) : !!demoSession || (storage === "file" && site.startsWith("fb-"));
  const admin = storage === "neon" ? session?.role === "owner" : demoAdmin;
  // Until the client-site list arrives the schema is unknown, so keep the
  // "loading" state rather than saying "Unknown website" too early.
  const stillLoading = loading || clients === null;
  if (!schema || stillLoading || !allowed || (session?.mustChangePassword && storage === "neon")) {
    return <>{fallback({ loading: stillLoading, storage, session, schema: clients === null ? ({} as SiteSchema) : schema, needsDemoLogin: !stillLoading && storage !== "neon" && !demoSession })}</>;
  }

  const href = siteUrl(schema);
  const value: Ctx = {
    site,
    schema,
    lang,
    setLang,
    storage,
    session,
    admin,
    content,
    published,
    dirty,
    saveState,
    saveMessage: saveProblem ? `${t(lang, saveProblem.key)}${saveProblem.detail ? " " + saveProblem.detail : ""}` : t(lang, "saveError"),
    setField,
    setList,
    setHidden,
    publish,
    undo,
    reset,
    siteHref: href,
    previewHref: `${href}?nx-preview=1`,
  };
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
