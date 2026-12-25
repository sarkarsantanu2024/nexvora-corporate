"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/site";
import { LangPicker, postJson, useFreeLang, useMe } from "./client";
import { fmt, type FreeText } from "./i18n";
import { DeviceFrame, DeviceTabs, Glyph, type Device, type GlyphName } from "./preview-modal";
import { cardFor } from "./templates";

/* /free/studio: the customer's editor. The edit panel (the same one Nexvora
   clients use) on the left, the website itself on the right at computer,
   tablet or phone width. Every change saves by itself; the panel tells this
   page when a save lands and the preview reloads in place. Undo and Redo
   step through single changes. On a phone the two halves are tabs. */

type Version = { id: number; template: string; note: string; savedAt: string };

export function Studio() {
  const { lang, t, setLang } = useFreeLang();
  const [me] = useMe();
  const panel = useRef<HTMLIFrameElement>(null);
  const preview = useRef<HTMLIFrameElement>(null);
  const [device, setDevice] = useState<Device>("desktop");
  const [pane, setPane] = useState<"edit" | "preview">("edit");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveWhy, setSaveWhy] = useState("");
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [edits, setEdits] = useState({ canUndo: false, canRedo: false });
  const [sheet, setSheet] = useState<null | "link" | "versions" | "live">(null);
  const [panelKey, setPanelKey] = useState(0);
  const reloadTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const site = me?.project?.site;
  const template = me?.project?.template;

  useEffect(() => {
    if (me === undefined) return;
    if (!me.customer) window.location.replace("/free");
    else if (!template) window.location.replace("/free/designs");
  }, [me, template]);

  useEffect(() => {
    setDevice(window.innerWidth >= 1280 ? "desktop" : "mobile");
    if (me?.project?.updatedAt) setSavedAt(new Date(me.project.updatedAt));
  }, [me]);

  // The panel speaks English or Bengali; Hindi readers get English there.
  useEffect(() => {
    try {
      localStorage.setItem("nx:lang", lang === "bn" ? "bn" : "en");
    } catch {}
    setPanelKey((k) => k + 1);
  }, [lang]);

  const reloadPreview = useCallback(() => {
    if (reloadTimer.current) clearTimeout(reloadTimer.current);
    reloadTimer.current = setTimeout(() => preview.current?.contentWindow?.postMessage({ type: "nx:reload" }, window.location.origin), 150);
  }, []);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !e.data) return;
      // A click on the website on the right opens that part on the left.
      if (e.data.type === "nx:pick" && e.source === preview.current?.contentWindow && typeof e.data.section === "string") {
        panel.current?.contentWindow?.postMessage({ type: "nx:open-section", section: e.data.section }, window.location.origin);
        setPane("edit");
        return;
      }
      if (e.source !== panel.current?.contentWindow) return;
      if (e.data.type === "nx:saved") {
        setSaveState("saved");
        setSavedAt(new Date());
        reloadPreview();
      } else if (e.data.type === "nx:save-error") {
        setSaveState("error");
        setSaveWhy(typeof e.data.message === "string" ? e.data.message : "");
      }
      else if (e.data.type === "nx:edits") {
        setSaveState("saving");
        setEdits({ canUndo: !!e.data.canUndo, canRedo: !!e.data.canRedo });
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [reloadPreview]);

  const step = (dir: "undo" | "redo") => panel.current?.contentWindow?.postMessage({ type: dir === "undo" ? "nx:undo-edit" : "nx:redo-edit" }, window.location.origin);

  const logout = async () => {
    await fetch("/api/free/logout", { method: "POST" });
    window.location.href = "/free";
  };

  if (!me?.customer || !site || !template) return <div className="grid min-h-screen place-items-center bg-slate-50 text-slate-500">{t.studio.loading}</div>;

  const project = me.project!.id;
  const help = `${CONTACT.whatsappHref}?text=${encodeURIComponent(fmt(t.studio.helpText, { project }))}`;
  const timeText = savedAt ? savedAt.toLocaleString(lang === "en" ? "en-IN" : lang === "bn" ? "bn-IN" : "hi-IN", { hour: "numeric", minute: "2-digit", day: "numeric", month: "short" }) : "";
  const previewSrc = `/w/${site}?nx-preview=1&nx-frame=1`;

  return (
    <div className="flex h-[100dvh] flex-col bg-slate-100">
      {/* Toolbar */}
      <header className="flex items-center gap-1.5 bg-ink px-2 py-2 text-white sm:flex-wrap sm:gap-2 sm:px-4">
        <a href="/free" className="hidden font-display text-base font-bold sm:inline" aria-label="Nexvora free builder">
          Nexvora
        </a>
        <div className="min-w-0 flex-1 px-1 sm:px-2">
          <div className="truncate text-sm font-semibold">{me.customer.businessName}</div>
          <div className="truncate text-xs text-white/65" aria-live="polite">
            {saveState === "saving" ? t.studio.saving : saveState === "error" ? saveWhy || t.errors.server : savedAt ? fmt(t.studio.lastSaved, { time: timeText }) : cardFor(template)?.name}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <ToolBtn onClick={() => step("undo")} disabled={!edits.canUndo} label={t.studio.undo} icon="undo" />
          <ToolBtn onClick={() => step("redo")} disabled={!edits.canRedo} label={t.studio.redo} icon="redo" />
        </div>
        <div className="hidden lg:block">
          <DeviceTabs device={device} setDevice={setDevice} t={t} dark />
        </div>
        <a href={previewSrc.replace("&nx-frame=1", "")} target="_blank" rel="noopener" className="hidden min-h-[40px] items-center rounded-full border border-white/25 px-3 text-sm font-semibold hover:bg-white/10 md:inline-flex">
          {t.studio.preview}
        </a>
        <button type="button" onClick={() => setSheet("live")} className="min-h-[40px] shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-600 to-violet-600 px-3 text-sm font-bold sm:px-4">
          {t.studio.goLive}
        </button>
        <details className="relative shrink-0">
          <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-white/25 text-lg hover:bg-white/10" aria-label={t.studio.menu}>
            <Glyph name="more" className="h-5 w-5" />
          </summary>
          <div className="absolute right-0 z-30 mt-2 w-64 rounded-2xl bg-white p-2 text-sm text-ink shadow-2xl">
            <MenuLink href="/free/designs">{t.studio.change}</MenuLink>
            <MenuBtn onClick={() => setSheet("versions")}>{t.studio.versions}</MenuBtn>
            <MenuBtn onClick={() => setSheet("link")}>{t.studio.yourLink}</MenuBtn>
            <MenuLink href={previewSrc.replace("&nx-frame=1", "")} blank>
              {t.studio.preview}
            </MenuLink>
            <MenuLink href={help} blank>
              {t.studio.help}
            </MenuLink>
            <div className="my-2 border-t border-slate-100" />
            <div className="px-2 py-1">
              <LangPicker lang={lang} setLang={setLang} t={t} />
            </div>
          </div>
        </details>
        {/* Always in sight, not only in the menu. */}
        <button
          type="button"
          onClick={logout}
          title={t.studio.logout}
          aria-label={t.studio.logout}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-2.5 text-sm font-semibold hover:bg-white/10 sm:px-3"
        >
          <Glyph name="logout" className="h-[18px] w-[18px]" />
          <span className="hidden sm:inline">{t.studio.logout}</span>
        </button>
      </header>

      {/* Phone: Edit / Preview tabs */}
      <div className="flex gap-1 bg-white p-1 lg:hidden" role="tablist">
        {(["edit", "preview"] as const).map((p) => (
          <button key={p} type="button" role="tab" aria-selected={pane === p} onClick={() => setPane(p)} className={`min-h-[44px] flex-1 rounded-xl text-sm font-bold ${pane === p ? "bg-ink text-white" : "text-slate-600"}`}>
            {p === "edit" ? t.studio.edit : t.gallery.preview}
          </button>
        ))}
      </div>

      <div className="flex min-h-0 flex-1">
        <section className={`${pane === "edit" ? "flex" : "hidden"} w-full flex-col border-r border-slate-200 bg-white lg:flex lg:w-[440px] xl:w-[500px]`}>
          <p className="border-b border-slate-100 bg-brand-50 px-4 py-2 text-xs text-brand-900">{t.studio.hint}</p>
          <iframe key={panelKey} ref={panel} src={`/panel/${site}`} title={t.studio.edit} className="min-h-0 w-full flex-1 border-0" />
        </section>
        <section className={`${pane === "preview" ? "flex" : "hidden"} min-w-0 flex-1 flex-col lg:flex`}>
          <div className="flex justify-center py-2 lg:hidden">
            <DeviceTabs device={device} setDevice={setDevice} t={t} />
          </div>
          <div className="min-h-0 flex-1 p-2 sm:p-4">
            <DeviceFrame frameRef={preview} src={previewSrc} device={device} title={t.gallery.preview} />
          </div>
        </section>
      </div>

      {sheet ? (
        <Sheet closeLabel={t.studio.close} onClose={() => setSheet(null)} title={sheet === "link" ? t.studio.yourLink : sheet === "versions" ? t.studio.versions : t.studio.pricesTitle}>
          {sheet === "link" ? <LinkSheet t={t} /> : sheet === "versions" ? (
            <VersionsSheet
              t={t}
              onRestored={() => {
                setSheet(null);
                setPanelKey((k) => k + 1);
                window.location.reload();
              }}
            />
          ) : (
            <LiveSheet t={t} project={project} />
          )}
        </Sheet>
      ) : null}
    </div>
  );
}

function ToolBtn({ onClick, disabled, label, icon }: { onClick: () => void; disabled: boolean; label: string; icon: GlyphName }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={label} aria-label={label} className="grid h-10 w-9 shrink-0 place-items-center sm:w-10 rounded-full hover:bg-white/10 disabled:opacity-35">
      <Glyph name={icon} className="h-5 w-5" />
    </button>
  );
}
function MenuLink({ href, blank, children }: { href: string; blank?: boolean; children: React.ReactNode }) {
  return (
    <a href={href} target={blank ? "_blank" : undefined} rel={blank ? "noopener noreferrer" : undefined} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-slate-50">
      {children}
    </a>
  );
}
function MenuBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="block w-full rounded-xl px-3 py-2.5 text-left font-semibold hover:bg-slate-50">
      {children}
    </button>
  );
}

function Sheet({ title, onClose, closeLabel, children }: { title: string; onClose: () => void; closeLabel: string; children: React.ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:max-w-lg sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100" aria-label={closeLabel}>
            ×
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

function LinkSheet({ t }: { t: FreeText }) {
  const [link, setLink] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const make = async () => {
    setBusy(true);
    const { data } = await postJson<{ link?: string }>("/api/free/link", {});
    setBusy(false);
    if (data.link) setLink(window.location.origin + data.link);
  };
  return (
    <div className="text-sm text-slate-700">
      <p>{t.studio.yourLinkHelp}</p>
      <p className="mt-2 text-xs text-slate-500">{t.studio.newLinkNote}</p>
      {link ? (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
          <code className="min-w-0 flex-1 truncate px-2 text-xs">{link}</code>
          <button type="button" onClick={() => navigator.clipboard?.writeText(link).then(() => setCopied(true))} className="min-h-[40px] rounded-lg bg-ink px-4 text-sm font-semibold text-white">
            {copied ? t.studio.copied : t.studio.copy}
          </button>
        </div>
      ) : (
        <button type="button" onClick={make} disabled={busy} className="mt-4 min-h-[48px] w-full rounded-full bg-brand-600 font-bold text-white disabled:opacity-60">
          {busy ? "…" : t.studio.yourLink}
        </button>
      )}
    </div>
  );
}

function VersionsSheet({ t, onRestored }: { t: FreeText; onRestored: () => void }) {
  const [list, setList] = useState<Version[] | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => {
    fetch("/api/free/versions", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setList(j.versions ?? []))
      .catch(() => setList([]));
  }, []);
  useEffect(load, [load]);
  const save = async () => {
    setBusy(true);
    await postJson("/api/free/versions", { action: "save" });
    setBusy(false);
    load();
  };
  const restore = async (id: number) => {
    if (!window.confirm(t.studio.restoreConfirm)) return;
    setBusy(true);
    const { data } = await postJson("/api/free/versions", { action: "restore", id });
    setBusy(false);
    if (data.ok) onRestored();
  };
  return (
    <div className="text-sm">
      <p className="text-slate-600">{t.studio.versionsHelp}</p>
      <button type="button" onClick={save} disabled={busy} className="mt-4 min-h-[48px] w-full rounded-full bg-brand-600 font-bold text-white disabled:opacity-60">
        {t.studio.saveCopy}
      </button>
      <ul className="mt-5 divide-y divide-slate-100">
        {list === null ? <li className="py-3 text-slate-500">…</li> : null}
        {list?.length === 0 ? <li className="py-3 text-slate-500">{t.studio.noCopies}</li> : null}
        {list?.map((v) => (
          <li key={v.id} className="flex items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-ink">{new Date(v.savedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</div>
              <div className="truncate text-xs text-slate-500">
                {cardFor(v.template)?.name ?? v.template} · {v.note}
              </div>
            </div>
            <button type="button" onClick={() => restore(v.id)} disabled={busy} className="min-h-[40px] rounded-full border border-slate-300 px-4 font-semibold text-slate-700 hover:bg-slate-50">
              {t.studio.bringBack}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LiveSheet({ t, project }: { t: FreeText; project: string }) {
  const msg = `${CONTACT.whatsappHref}?text=${encodeURIComponent(fmt(t.studio.goLiveText, { project }))}`;
  return (
    <div>
      <ul className="space-y-3">
        {t.page.free.map((x, i) => (
          <li key={i} className={`rounded-2xl p-4 ${i === 0 ? "bg-emerald-50" : "border border-slate-200"}`}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold text-ink">{x.t}</span>
              <span className="whitespace-nowrap font-display font-bold text-brand-700">{x.p}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{x.d}</p>
          </li>
        ))}
      </ul>
      <a href={msg} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-[52px] items-center justify-center rounded-full bg-[#25D366] px-6 font-bold text-white">
        WhatsApp · {t.studio.goLive}
      </a>
      <p className="mt-3 text-center text-xs text-slate-500">{t.page.footNote}</p>
    </div>
  );
}
