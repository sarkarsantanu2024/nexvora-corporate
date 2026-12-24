// Free website builder: customers and their website projects.
//
// Neon when DATABASE_URL is set (tables made on first use, like src/nx/store),
// otherwise a JSON file in .nx-data/ for local development. The website
// content itself is not here: each project is an ordinary nx client site
// (nx_sites + nx_content), so the existing panel, history and publishing all
// work on it unchanged.

import { createHash, randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { neonSql, storageMode } from "@/nx/store";
import type { SiteContent } from "@/nx/types";

/** Road, locality, landmark and PIN code: all a local customer needs to find the shop. */
export type Address = { street: string; area: string; landmark: string; pincode: string };

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessName: string;
  address: Address;
  category: string;
  lang: string;
  marketing: boolean;
  verified: boolean;
  createdAt: string;
  lastActiveAt: string;
};

export type Project = {
  id: string;
  customerId: string;
  site: string;
  template: string;
  status: string;
  publishStatus: string;
  subscription: string;
  exportStatus: string;
  createdAt: string;
  updatedAt: string;
};

type CustomerRow = Customer & { pinHash: string; failed: number; lockedUntil: string | null };
type ProjectRow = Project & { tokenHash: string };

// ------------------------------------------------------------------ ids
const ALPHA = "abcdefghjkmnpqrstuvwxyz23456789";
function rand(n: number) {
  const b = randomBytes(n);
  let s = "";
  for (let i = 0; i < n; i++) s += ALPHA[b[i] % ALPHA.length];
  return s;
}
export const newCustomerId = () => "NXC-" + rand(8).toUpperCase();
export const newProjectId = () => "NXP-" + rand(8).toUpperCase();
/** The nx site slug. Random, so a site name tells nobody anything. */
export const newSite = () => "fb-" + rand(12);
/** The private link secret. Only its hash is stored. */
export const newToken = () => randomBytes(24).toString("base64url");
export const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

// ------------------------------------------------------------------ neon
let ready: Promise<Awaited<ReturnType<typeof neonSql>>> | null = null;
async function db() {
  if (!ready) {
    ready = (async () => {
      const q = await neonSql();
      await q`CREATE TABLE IF NOT EXISTS fb_customers (
        id text PRIMARY KEY,
        name text NOT NULL,
        phone text UNIQUE NOT NULL,
        email text NOT NULL DEFAULT '',
        business_name text NOT NULL,
        address jsonb NOT NULL,
        category text NOT NULL,
        lang text NOT NULL DEFAULT 'en',
        marketing boolean NOT NULL DEFAULT false,
        verified boolean NOT NULL DEFAULT false,
        pin_hash text NOT NULL,
        failed int NOT NULL DEFAULT 0,
        locked_until timestamptz,
        created_at timestamptz NOT NULL DEFAULT now(),
        last_active_at timestamptz NOT NULL DEFAULT now()
      )`;
      await q`CREATE TABLE IF NOT EXISTS fb_projects (
        id text PRIMARY KEY,
        customer_id text NOT NULL REFERENCES fb_customers(id) ON DELETE CASCADE,
        site text UNIQUE NOT NULL,
        template text NOT NULL,
        token_hash text UNIQUE NOT NULL,
        status text NOT NULL DEFAULT 'started',
        publish_status text NOT NULL DEFAULT 'not published',
        subscription text NOT NULL DEFAULT 'none',
        export_status text NOT NULL DEFAULT 'not bought',
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      )`;
      await q`CREATE INDEX IF NOT EXISTS fb_projects_customer ON fb_projects (customer_id)`;
      await q`CREATE TABLE IF NOT EXISTS fb_versions (
        id bigserial PRIMARY KEY,
        site text NOT NULL,
        template text NOT NULL,
        note text NOT NULL DEFAULT '',
        content jsonb NOT NULL,
        saved_at timestamptz NOT NULL DEFAULT now()
      )`;
      await q`CREATE INDEX IF NOT EXISTS fb_versions_site ON fb_versions (site, saved_at DESC)`;
      return q;
    })().catch((e) => {
      ready = null;
      throw e;
    });
  }
  return ready;
}

type DbCustomer = {
  id: string; name: string; phone: string; email: string; business_name: string; address: Address; category: string; lang: string;
  marketing: boolean; verified: boolean; pin_hash: string; failed: number; locked_until: string | null; created_at: string; last_active_at: string;
};
type DbProject = {
  id: string; customer_id: string; site: string; template: string; token_hash: string; status: string; publish_status: string;
  subscription: string; export_status: string; created_at: string; updated_at: string;
};
const fromDbC = (r: DbCustomer): CustomerRow => ({
  id: r.id, name: r.name, phone: r.phone, email: r.email, businessName: r.business_name, address: r.address, category: r.category, lang: r.lang,
  marketing: !!r.marketing, verified: !!r.verified, createdAt: String(r.created_at), lastActiveAt: String(r.last_active_at),
  pinHash: r.pin_hash, failed: r.failed, lockedUntil: r.locked_until ? String(r.locked_until) : null,
});
const fromDbP = (r: DbProject): ProjectRow => ({
  id: r.id, customerId: r.customer_id, site: r.site, template: r.template, tokenHash: r.token_hash, status: r.status,
  publishStatus: r.publish_status, subscription: r.subscription, exportStatus: r.export_status,
  createdAt: String(r.created_at), updatedAt: String(r.updated_at),
});

// ------------------------------------------------------------------ file
const FILE = path.join(process.cwd(), ".nx-data", "_free.json");
type FileDb = { customers: CustomerRow[]; projects: ProjectRow[]; versions?: (Version & { site: string; content: SiteContent })[] };
async function readDb(): Promise<FileDb> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as FileDb;
  } catch {
    return { customers: [], projects: [] };
  }
}
async function writeDb(d: FileDb) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(d, null, 2));
}
const useNeon = () => storageMode() === "neon";
const now = () => new Date().toISOString();

// ------------------------------------------------------------------ api
const publicC = ({ pinHash: _p, failed: _f, lockedUntil: _l, ...c }: CustomerRow): Customer => c;
const publicP = ({ tokenHash: _t, ...p }: ProjectRow): Project => p;

export async function findCustomerByPhone(phone: string): Promise<CustomerRow | null> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT * FROM fb_customers WHERE phone = ${phone}`) as unknown as DbCustomer[];
    return rows[0] ? fromDbC(rows[0]) : null;
  }
  return (await readDb()).customers.find((c) => c.phone === phone) ?? null;
}

export async function getCustomer(id: string): Promise<Customer | null> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT * FROM fb_customers WHERE id = ${id}`) as unknown as DbCustomer[];
    return rows[0] ? publicC(fromDbC(rows[0])) : null;
  }
  const c = (await readDb()).customers.find((x) => x.id === id);
  return c ? publicC(c) : null;
}

/** Creates the customer and the first project together. */
export async function createCustomerWithProject(
  c: Omit<Customer, "id" | "createdAt" | "lastActiveAt" | "verified">,
  pinHash: string,
  p: { site: string; template: string; tokenHash: string },
): Promise<{ customer: Customer; project: Project }> {
  const customer: CustomerRow = { ...c, id: newCustomerId(), verified: false, createdAt: now(), lastActiveAt: now(), pinHash, failed: 0, lockedUntil: null };
  const project: ProjectRow = {
    id: newProjectId(), customerId: customer.id, site: p.site, template: p.template, tokenHash: p.tokenHash, status: "started",
    publishStatus: "not published", subscription: "none", exportStatus: "not bought", createdAt: now(), updatedAt: now(),
  };
  if (useNeon()) {
    const q = await db();
    await q`INSERT INTO fb_customers (id, name, phone, email, business_name, address, category, lang, marketing, pin_hash)
      VALUES (${customer.id}, ${customer.name}, ${customer.phone}, ${customer.email}, ${customer.businessName}, ${JSON.stringify(customer.address)}::jsonb,
              ${customer.category}, ${customer.lang}, ${customer.marketing}, ${pinHash})`;
    await q`INSERT INTO fb_projects (id, customer_id, site, template, token_hash) VALUES (${project.id}, ${customer.id}, ${project.site}, ${project.template}, ${project.tokenHash})`;
  } else {
    const d = await readDb();
    d.customers.push(customer);
    d.projects.push(project);
    await writeDb(d);
  }
  return { customer: publicC(customer), project: publicP(project) };
}

export async function projectForCustomer(customerId: string): Promise<Project | null> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT * FROM fb_projects WHERE customer_id = ${customerId} ORDER BY created_at DESC LIMIT 1`) as unknown as DbProject[];
    return rows[0] ? publicP(fromDbP(rows[0])) : null;
  }
  const list = (await readDb()).projects.filter((p) => p.customerId === customerId);
  return list.length ? publicP(list[list.length - 1]) : null;
}

export async function publishStatusFor(site: string): Promise<string | null> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT publish_status FROM fb_projects WHERE site = ${site}`) as unknown as { publish_status: string }[];
    return rows[0]?.publish_status ?? null;
  }
  return (await readDb()).projects.find((p) => p.site === site)?.publishStatus ?? null;
}

export async function projectByToken(token: string): Promise<Project | null> {
  const h = hashToken(token);
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT * FROM fb_projects WHERE token_hash = ${h}`) as unknown as DbProject[];
    return rows[0] ? publicP(fromDbP(rows[0])) : null;
  }
  const p = (await readDb()).projects.find((x) => x.tokenHash === h);
  return p ? publicP(p) : null;
}

/** A new private link (the old one stops working). */
export async function rotateToken(projectId: string): Promise<string> {
  const token = newToken();
  const h = hashToken(token);
  if (useNeon()) {
    const q = await db();
    await q`UPDATE fb_projects SET token_hash = ${h}, updated_at = now() WHERE id = ${projectId}`;
  } else {
    const d = await readDb();
    const p = d.projects.find((x) => x.id === projectId);
    if (p) p.tokenHash = h;
    await writeDb(d);
  }
  return token;
}

export async function setProjectTemplate(projectId: string, template: string, status = "editing") {
  if (useNeon()) {
    const q = await db();
    await q`UPDATE fb_projects SET template = ${template}, status = ${status}, updated_at = now() WHERE id = ${projectId}`;
  } else {
    const d = await readDb();
    const p = d.projects.find((x) => x.id === projectId);
    if (p) Object.assign(p, { template, status, updatedAt: now() });
    await writeDb(d);
  }
}

export async function touchCustomer(customerId: string, patch: { lang?: string } = {}) {
  if (useNeon()) {
    const q = await db();
    if (patch.lang) await q`UPDATE fb_customers SET last_active_at = now(), lang = ${patch.lang} WHERE id = ${customerId}`;
    else await q`UPDATE fb_customers SET last_active_at = now() WHERE id = ${customerId}`;
  } else {
    const d = await readDb();
    const c = d.customers.find((x) => x.id === customerId);
    if (c) Object.assign(c, { lastActiveAt: now() }, patch.lang ? { lang: patch.lang } : {});
    await writeDb(d);
  }
}

let dummyHash: Promise<string> | undefined;

/** Mobile + PIN. Five wrong tries lock the account for 15 minutes. */
export async function checkPin(phone: string, pin: string): Promise<{ ok: true; customer: Customer } | { ok: false; error: "wrong" | "locked" }> {
  const bcrypt = await import("bcryptjs");
  const c = await findCustomerByPhone(phone);
  if (!c) {
    // Same work either way, so the answer time does not say which numbers exist.
    dummyHash ??= bcrypt.hash("not-a-pin", 10);
    await bcrypt.compare(pin, await dummyHash);
    return { ok: false, error: "wrong" };
  }
  if (c.lockedUntil && new Date(c.lockedUntil) > new Date()) return { ok: false, error: "locked" };
  const good = await bcrypt.compare(pin, c.pinHash);
  const failed = good ? 0 : c.failed + 1;
  const lock = !good && failed >= 5 ? new Date(Date.now() + 15 * 60_000).toISOString() : null;
  if (useNeon()) {
    const q = await db();
    if (good) await q`UPDATE fb_customers SET failed = 0, locked_until = NULL, last_active_at = now() WHERE id = ${c.id}`;
    else if (lock) await q`UPDATE fb_customers SET failed = 0, locked_until = ${lock} WHERE id = ${c.id}`;
    else await q`UPDATE fb_customers SET failed = ${failed} WHERE id = ${c.id}`;
  } else {
    const d = await readDb();
    const row = d.customers.find((x) => x.id === c.id)!;
    if (good) Object.assign(row, { failed: 0, lockedUntil: null, lastActiveAt: now() });
    else Object.assign(row, lock ? { failed: 0, lockedUntil: lock } : { failed });
    await writeDb(d);
  }
  if (good) return { ok: true, customer: publicC(c) };
  return { ok: false, error: lock ? "locked" : "wrong" };
}

export async function setPin(customerId: string, pin: string) {
  const bcrypt = await import("bcryptjs");
  const h = await bcrypt.hash(pin, 10);
  if (useNeon()) {
    const q = await db();
    await q`UPDATE fb_customers SET pin_hash = ${h}, failed = 0, locked_until = NULL WHERE id = ${customerId}`;
  } else {
    const d = await readDb();
    const c = d.customers.find((x) => x.id === customerId);
    if (c) Object.assign(c, { pinHash: h, failed: 0, lockedUntil: null });
    await writeDb(d);
  }
}

// ------------------------------------------------------------------ versions
// A saved copy of a customer's draft: made before a template switch (so
// switching back brings their work back) and when they press "Save a copy".
// Kept apart from nx_history, which belongs to Publish / Undo publish.
export type Version = { id: number; template: string; note: string; savedAt: string };
const VERSION_LIMIT = 40;

export async function saveVersion(site: string, template: string, content: SiteContent, note: string) {
  if (useNeon()) {
    const q = await db();
    await q`INSERT INTO fb_versions (site, template, note, content) VALUES (${site}, ${template}, ${note}, ${JSON.stringify(content)}::jsonb)`;
    await q`DELETE FROM fb_versions WHERE site = ${site} AND id NOT IN (SELECT id FROM fb_versions WHERE site = ${site} ORDER BY saved_at DESC LIMIT ${VERSION_LIMIT})`;
    return;
  }
  const d = await readDb();
  d.versions = [{ id: Date.now(), site, template, note, content, savedAt: now() }, ...(d.versions ?? [])];
  const mine = d.versions.filter((v) => v.site === site).slice(VERSION_LIMIT).map((v) => v.id);
  d.versions = d.versions.filter((v) => !mine.includes(v.id));
  await writeDb(d);
}

export async function listVersions(site: string): Promise<Version[]> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT id, template, note, saved_at FROM fb_versions WHERE site = ${site} ORDER BY saved_at DESC`) as unknown as { id: number; template: string; note: string; saved_at: string }[];
    return rows.map((r) => ({ id: Number(r.id), template: r.template, note: r.note, savedAt: String(r.saved_at) }));
  }
  return ((await readDb()).versions ?? []).filter((v) => v.site === site).map(({ id, template, note, savedAt }) => ({ id, template, note, savedAt }));
}

export async function getVersion(site: string, id: number): Promise<(Version & { content: SiteContent }) | null> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`SELECT id, template, note, saved_at, content FROM fb_versions WHERE site = ${site} AND id = ${id}`) as unknown as { id: number; template: string; note: string; saved_at: string; content: SiteContent }[];
    const r = rows[0];
    return r ? { id: Number(r.id), template: r.template, note: r.note, savedAt: String(r.saved_at), content: r.content } : null;
  }
  const v = ((await readDb()).versions ?? []).find((x) => x.site === site && x.id === id);
  return v ? { id: v.id, template: v.template, note: v.note, savedAt: v.savedAt, content: v.content } : null;
}

/** The newest copy made for one template, for switching back to it. */
export async function latestVersionFor(site: string, template: string): Promise<SiteContent | null> {
  const list = (await listVersions(site)).filter((v) => v.template === template);
  if (!list.length) return null;
  return (await getVersion(site, list[0].id))?.content ?? null;
}

// ------------------------------------------------------------------ admin
export type AdminRow = Customer & { project: Project | null; lastSaved: string | null };

export async function listForAdmin(): Promise<AdminRow[]> {
  if (useNeon()) {
    const q = await db();
    const rows = (await q`
      SELECT c.*, p.id AS p_id, p.site AS p_site, p.template AS p_template, p.status AS p_status, p.publish_status AS p_publish,
             p.subscription AS p_sub, p.export_status AS p_export, p.created_at AS p_created, p.updated_at AS p_updated,
             (SELECT updated_at FROM nx_content n WHERE n.site = p.site AND n.state = 'draft') AS last_saved
      FROM fb_customers c LEFT JOIN fb_projects p ON p.customer_id = c.id
      ORDER BY c.created_at DESC LIMIT 2000`) as unknown as (DbCustomer & Record<string, string | null>)[];
    return rows.map((r) => ({
      ...publicC(fromDbC(r)),
      project: r.p_id
        ? { id: r.p_id, customerId: r.id, site: r.p_site!, template: r.p_template!, status: r.p_status!, publishStatus: r.p_publish!,
            subscription: r.p_sub!, exportStatus: r.p_export!, createdAt: String(r.p_created), updatedAt: String(r.p_updated) }
        : null,
      lastSaved: r.last_saved ? String(r.last_saved) : null,
    }));
  }
  const d = await readDb();
  return d.customers
    .slice()
    .reverse()
    .map((c) => {
      const p = d.projects.find((x) => x.customerId === c.id);
      return { ...publicC(c), project: p ? publicP(p) : null, lastSaved: null };
    });
}

export async function adminUpdate(customerId: string, patch: { verified?: boolean; status?: string; publishStatus?: string; subscription?: string; exportStatus?: string }) {
  const p = await projectForCustomer(customerId);
  if (useNeon()) {
    const q = await db();
    if (patch.verified !== undefined) await q`UPDATE fb_customers SET verified = ${patch.verified} WHERE id = ${customerId}`;
    if (p) {
      if (patch.status) await q`UPDATE fb_projects SET status = ${patch.status} WHERE id = ${p.id}`;
      if (patch.publishStatus) await q`UPDATE fb_projects SET publish_status = ${patch.publishStatus} WHERE id = ${p.id}`;
      if (patch.subscription) await q`UPDATE fb_projects SET subscription = ${patch.subscription} WHERE id = ${p.id}`;
      if (patch.exportStatus) await q`UPDATE fb_projects SET export_status = ${patch.exportStatus} WHERE id = ${p.id}`;
    }
  } else {
    const d = await readDb();
    const c = d.customers.find((x) => x.id === customerId);
    if (c && patch.verified !== undefined) c.verified = patch.verified;
    const pr = p && d.projects.find((x) => x.id === p.id);
    if (pr) {
      if (patch.status) pr.status = patch.status;
      if (patch.publishStatus) pr.publishStatus = patch.publishStatus;
      if (patch.subscription) pr.subscription = patch.subscription;
      if (patch.exportStatus) pr.exportStatus = patch.exportStatus;
    }
    await writeDb(d);
  }
}
