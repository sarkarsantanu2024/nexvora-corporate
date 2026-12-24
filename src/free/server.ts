// Server-only helpers for the free website builder.

import { cookies, headers } from "next/headers";
import { decodeSession, setSessionCookie } from "@/nx/auth";
import { DEMO_SCHEMAS } from "@/nx/demos";
import { getStore } from "@/nx/store";
import type { SiteContent, SiteSchema, ItemValue } from "@/nx/types";
import { isListValue } from "@/nx/types";
import { clientSchema, validateContent } from "@/nx/schemas";
import { getCustomer, latestVersionFor, projectForCustomer, saveVersion, setProjectTemplate, type Customer, type Project } from "./store";

const FB_PREFIX = "fb:";

/** The signed nx session cookie, read directly so it also works in file mode. */
export async function currentCustomer(): Promise<{ customer: Customer; project: Project | null } | null> {
  const s = decodeSession(cookies().get("nx_session")?.value);
  if (!s || !s.id.startsWith(FB_PREFIX)) return null;
  const customer = await getCustomer(s.id.slice(FB_PREFIX.length));
  if (!customer) return null;
  return { customer, project: await projectForCustomer(customer.id) };
}

/** Logs the customer in: the same cookie the edit panel reads, limited to their one site. */
export function startSession(customer: Customer, project: Project) {
  setSessionCookie({ id: FB_PREFIX + customer.id, name: customer.name, role: "client", sites: [project.site], mustChangePassword: false });
}

// ------------------------------------------------------------ rate limit
// Per server instance and per minute. Good enough against a script hammering
// one form; the PIN lockout in the database is the real protection.
const hits = new Map<string, number[]>();
export function overLimit(form: string, max: number, windowMs = 60_000): boolean {
  const h = headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  const key = form + ":" + ip;
  const t = Date.now();
  const list = (hits.get(key) || []).filter((x) => t - x < windowMs);
  list.push(t);
  hits.set(key, list);
  if (hits.size > 5000) hits.forEach((v, k) => !v.some((x) => t - x < windowMs) && hits.delete(k));
  return list.length > max;
}

// ------------------------------------------------------------ prefill
const replaceAll = (s: string, from: string, to: string) => (from && s.includes(from) ? s.split(from).join(to) : s);

export function addressLine(c: Customer): string {
  const a = c.address;
  return [a.street, a.landmark ? `near ${a.landmark.replace(/^near\s+/i, "")}` : "", a.area, a.pincode].filter(Boolean).join(", ");
}

/**
 * The template's own content with the customer's business in it: the demo's
 * invented business name becomes theirs everywhere it appears, and the phone,
 * WhatsApp and map point at them. Everything else stays as the demo wrote it,
 * so the design is untouched and the customer edits from a full page.
 */
/** "Kahi Khai Restaurant" -> "KK"; one word -> its first two letters. */
export function initials(name: string): string {
  // Words that hold a letter or digit (Latin, Bengali or Devanagari).
  const word = new RegExp("[A-Za-z0-9\u0980-\u09FF\u0900-\u097F]");
  const words = name.trim().split(/\s+/).filter((w) => word.test(w));
  const first = (w: string) => Array.from(w).find((ch) => word.test(ch)) ?? "";
  const s = words.length > 1 ? first(words[0]) + first(words[1]) : Array.from(words[0] ?? "").slice(0, 2).join("");
  return s.toUpperCase() || "•";
}

export function prefill(schema: SiteSchema, c: Customer): SiteContent {
  const demoName = DEMO_SCHEMAS[schema.site]?.name ?? schema.name;
  const out: SiteContent = {};
  // The one-page designs print the sample's address (also the footer line)
  // and phone number as text: those become the customer's too.
  const demoDefaults = DEMO_SCHEMAS[schema.site]?.defaults ?? {};
  const demoAddress = schema.site.endsWith("-care") ? String((demoDefaults.footer as Record<string, unknown> | undefined)?.p ?? "") : "";
  const demoPhone = String((demoDefaults.contact as Record<string, unknown> | undefined)?.phone ?? "").replace(/\D/g, "").slice(-10);
  const show = (d: string) => `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  const pairs: [string, string][] = [
    [demoName, c.businessName],
    [demoAddress, addressLine(c)],
    ...(demoPhone.length === 10 ? ([[show(demoPhone), show(c.phone)]] as [string, string][]) : []),
  ];
  const swap = (v: unknown): unknown => {
    if (typeof v === "string") return pairs.reduce((s, [from, to]) => (from.length > 6 ? replaceAll(s, from, to) : s), v);
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const o = v as Record<string, unknown>;
      if ("text" in o || "alt" in o) return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, k === "src" || k === "href" ? x : swap(x)]));
    }
    return v;
  };
  for (const sec of schema.sections) {
    const def = (schema.defaults[sec.id] ?? {}) as Record<string, unknown>;
    const o: Record<string, unknown> = {};
    for (const f of sec.fields) {
      if (!(f.key in def)) continue;
      const next = swap(def[f.key]);
      if (JSON.stringify(next) !== JSON.stringify(def[f.key])) o[f.key] = next;
    }
    for (const l of sec.lists) {
      const lv = def[l.key];
      if (!isListValue(lv)) continue;
      const items = lv.items.map((it) => Object.fromEntries(Object.entries(it).map(([k, x]) => [k, swap(x)])) as ItemValue);
      if (JSON.stringify(items) !== JSON.stringify(lv.items)) o[l.key] = { items };
    }
    if (Object.keys(o).length) out[sec.id] = { ...(out[sec.id] ?? {}), ...o } as SiteContent[string];
  }
  // The round badge in the top bar shows the business's initials.
  const header = schema.sections.find((s) => s.id === "header");
  if (header?.fields.some((f) => f.key === "mark")) out.header = { ...(out.header ?? {}), mark: initials(c.businessName) } as SiteContent[string];
  const contact = schema.sections.find((s) => s.id === "contact" && s.fields.some((f) => f.type === "phone"));
  if (contact) {
    const has = (k: string) => contact.fields.some((f) => f.key === k);
    const sec: Record<string, unknown> = { ...(out.contact ?? {}) };
    if (has("phone")) sec.phone = c.phone;
    if (has("whatsapp")) sec.whatsapp = c.phone;
    if (has("whatsappText")) sec.whatsappText = `Hello ${c.businessName}, I saw your website.`;
    // The map looks the business up by name and locality; the landmark is for people, not maps.
    if (has("maps")) sec.maps = "https://www.google.com/maps?q=" + encodeURIComponent([c.businessName, c.address.street, c.address.area, c.address.pincode].filter(Boolean).join(", "));
    out.contact = sec as SiteContent[string];
  }
  const checked = validateContent(schema, out);
  return checked.ok ? checked.content : {};
}

// ------------------------------------------------------------ template
/**
 * Points the customer's nx site at a template and fills its draft: the
 * customer's earlier work on that template if there is any, otherwise the
 * template prefilled with their business.
 */
export async function applyTemplate(customer: Customer, project: Project, template: string) {
  const store = getStore();
  if (!store) throw new Error("No storage configured");
  const schema = clientSchema({ site: project.site, name: customer.businessName, template, url: `/w/${project.site}`, phone: customer.phone, createdAt: project.createdAt });
  if (!schema) throw new Error(`Unknown template ${template}`);
  if (project.template && project.template !== template) {
    const current = await store.get(project.site, "draft");
    if (current) await saveVersion(project.site, project.template, current, "Before switching design");
  }
  await store.upsertSite({ site: project.site, name: customer.businessName, template, url: `/w/${project.site}`, phone: customer.phone, createdAt: project.createdAt });
  await store.setAccess(project.site, { edit: true, dashboard: false }, "free-builder");
  const earlier = await latestVersionFor(project.site, template);
  const content = earlier ?? prefill({ ...DEMO_SCHEMAS[template] }, customer);
  const checked = validateContent(schema, content);
  await store.saveDraft(project.site, checked.ok ? checked.content : {}, customer.name);
  await setProjectTemplate(project.id, template);
}

// ------------------------------------------------------------ sheet
/** One row in the "Free builder" tab of the leads sheet. Never blocks the customer. */
export async function postToSheet(row: Record<string, unknown>) {
  const url = process.env.LEADS_SHEET_URL;
  const token = process.env.LEADS_TOKEN;
  if (!url || !token) return;
  try {
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, kind: "free", ...row }), redirect: "follow" });
  } catch (e) {
    console.error("free builder: sheet not reached", e);
  }
}
