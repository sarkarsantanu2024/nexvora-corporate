"use client";

import { useMemo, useState } from "react";
import { BUSINESS_CATEGORIES } from "./catalog";
import { en } from "./i18n/en";
import type { AdminRow } from "./store";
import { cardFor, TEMPLATE_CARDS } from "./templates";

/* The free builder customers, newest first, with filters and the one
   button that matters most: WhatsApp them. Status changes save at once. */

const STATUS = ["started", "editing", "ready", "contacted", "paid", "closed"];
const PUBLISH = ["not published", "live"];
const SUB = ["none", "hosting 499"];
const EXPORT = ["not bought", "paid", "delivered"];

export function FreeAdmin({ initial }: { initial: AdminRow[] }) {
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("");
  const [cat, setCat] = useState("");
  const [tpl, setTpl] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (lang && r.lang !== lang) return false;
      if (cat && r.category !== cat) return false;
      if (tpl && (r.project?.template || "-") !== tpl) return false;
      const day = r.createdAt.slice(0, 10);
      if (from && day < from) return false;
      if (to && day > to) return false;
      if (!s) return true;
      const a = r.address;
      return [r.name, r.phone, r.businessName, r.email, r.id, r.project?.id, a.street, a.area, a.landmark, a.pincode].some((x) => (x ?? "").toLowerCase().includes(s));
    });
  }, [rows, q, lang, cat, tpl, from, to]);

  const update = async (r: AdminRow, patch: Record<string, unknown>) => {
    const res = await fetch("/api/free/admin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ customerId: r.id, ...patch }) });
    if (!res.ok) return alert("Not saved");
    setRows((list) =>
      list.map((x) =>
        x.id !== r.id
          ? x
          : {
              ...x,
              verified: typeof patch.verified === "boolean" ? patch.verified : x.verified,
              project: x.project ? { ...x.project, ...(patch.status ? { status: String(patch.status) } : {}), ...(patch.publishStatus ? { publishStatus: String(patch.publishStatus) } : {}), ...(patch.subscription ? { subscription: String(patch.subscription) } : {}), ...(patch.exportStatus ? { exportStatus: String(patch.exportStatus) } : {}) } : null,
            },
      ),
    );
  };

  const csv = () => {
    const head = ["Customer ID", "Project ID", "Registered", "Name", "Mobile", "Verified", "Email", "Business", "Category", "Road", "Locality", "Landmark", "PIN", "Language", "Template", "Status", "Publish", "Subscription", "Export", "Marketing"];
    const lines = shown.map((r) => {
      const a = r.address;
      return [r.id, r.project?.id, r.createdAt, r.name, r.phone, r.verified ? "yes" : "no", r.email, r.businessName, r.category, a.street, a.area, a.landmark, a.pincode, r.lang, r.project?.template, r.project?.status, r.project?.publishStatus, r.project?.subscription, r.project?.exportStatus, r.marketing ? "yes" : "no"];
    });
    const text = [head, ...lines].map((l) => l.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
    a.download = `free-builder-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const sel = "min-h-[40px] rounded-lg border border-slate-300 bg-white px-2 text-sm";
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <a href="/admin" className="text-sm text-brand-700 underline">
            ← Admin
          </a>
          <h1 className="mt-1 text-2xl font-bold">Free builder customers</h1>
          <p className="text-sm text-slate-600">
            {shown.length} of {rows.length}. Mobile numbers are not verified by SMS: tick Verified after you have spoken to them.
          </p>
        </div>
        <button type="button" onClick={csv} className="min-h-[40px] rounded-full bg-ink px-4 text-sm font-semibold text-white">
          Download CSV
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, mobile, business, locality, PIN, ID" className={`${sel} w-72`} />
        <select value={lang} onChange={(e) => setLang(e.target.value)} className={sel} aria-label="Language">
          <option value="">All languages</option>
          <option value="en">English</option>
          <option value="bn">Bengali</option>
          <option value="hi">Hindi</option>
        </select>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className={sel} aria-label="Category">
          <option value="">All categories</option>
          {BUSINESS_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {en.categories[c]}
            </option>
          ))}
        </select>
        <select value={tpl} onChange={(e) => setTpl(e.target.value)} className={sel} aria-label="Template">
          <option value="">All templates</option>
          <option value="-">(none chosen)</option>
          {TEMPLATE_CARDS.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1 text-sm">
          From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={sel} />
        </label>
        <label className="flex items-center gap-1 text-sm">
          To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className={sel} />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1200px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-2">Registered</th>
              <th className="px-3 py-2">Customer</th>
              <th className="px-3 py-2">Business</th>
              <th className="px-3 py-2">Location</th>
              <th className="px-3 py-2">Website</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Contact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {shown.map((r) => {
              const wa = `https://wa.me/91${r.phone}?text=${encodeURIComponent(`Hello ${r.name}, this is Nexvora. You started a free website for ${r.businessName}. Can I help you finish it?`)}`;
              return (
                <tr key={r.id} className="align-top">
                  <td className="px-3 py-3 text-xs text-slate-500">
                    {new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                    <div className="mt-1 font-mono">{r.id}</div>
                    <div className="font-mono">{r.project?.id}</div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="font-semibold">{r.name}</div>
                    <div>
                      +91 {r.phone.slice(0, 5)} {r.phone.slice(5)}
                    </div>
                    {r.email ? <div className="text-xs text-slate-500">{r.email}</div> : null}
                    <label className="mt-1 flex items-center gap-1 text-xs">
                      <input type="checkbox" checked={r.verified} onChange={(e) => update(r, { verified: e.target.checked })} /> Verified
                    </label>
                    <div className="text-xs text-slate-500">
                      {r.lang.toUpperCase()} · marketing {r.marketing ? "yes" : "no"}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="font-semibold">{r.businessName}</div>
                    <div className="text-xs text-slate-500">{en.categories[r.category as keyof typeof en.categories] ?? r.category}</div>
                  </td>
                  <td className="px-3 py-3 text-xs">
                    {r.address.street}
                    <div>{r.address.area}</div>
                    {r.address.landmark ? <div className="text-slate-500">Near {r.address.landmark}</div> : null}
                    <div>{r.address.pincode}</div>
                  </td>
                  <td className="px-3 py-3 text-xs">
                    {r.project?.template ? (
                      <>
                        <div className="font-semibold">{cardFor(r.project.template)?.name ?? r.project.template}</div>
                        <a href={`/w/${r.project.site}`} target="_blank" rel="noopener" className="text-brand-700 underline">
                          Open website
                        </a>{" "}
                        ·{" "}
                        <a href={`/panel/${r.project.site}`} target="_blank" rel="noopener" className="text-brand-700 underline">
                          Panel
                        </a>
                      </>
                    ) : (
                      <span className="text-slate-400">No design chosen</span>
                    )}
                    <div className="mt-1 text-slate-500">Last saved: {r.lastSaved ? new Date(r.lastSaved).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }) : "—"}</div>
                  </td>
                  <td className="space-y-1 px-3 py-3">
                    {r.project ? (
                      <>
                        <Pick value={r.project.status} options={STATUS} onChange={(v) => update(r, { status: v })} label="Status" />
                        <Pick value={r.project.publishStatus} options={PUBLISH} onChange={(v) => update(r, { publishStatus: v })} label="Publish" />
                        <Pick value={r.project.subscription} options={SUB} onChange={(v) => update(r, { subscription: v })} label="Hosting" />
                        <Pick value={r.project.exportStatus} options={EXPORT} onChange={(v) => update(r, { exportStatus: v })} label="Export" />
                      </>
                    ) : null}
                  </td>
                  <td className="px-3 py-3">
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[36px] items-center rounded-full bg-[#25D366] px-3 text-xs font-bold text-white">
                      WhatsApp
                    </a>
                    <a href={`tel:+91${r.phone}`} className="ml-2 text-xs text-brand-700 underline">
                      Call
                    </a>
                  </td>
                </tr>
              );
            })}
            {shown.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-10 text-center text-slate-500">
                  Nobody yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Pick({ value, options, onChange, label }: { value: string; options: string[]; onChange: (v: string) => void; label: string }) {
  return (
    <label className="flex items-center gap-1 text-xs">
      <span className="w-14 text-slate-500">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="min-h-[30px] rounded border border-slate-300 bg-white px-1 text-xs">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
