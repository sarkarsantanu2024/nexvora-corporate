import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/* POST /api/lead  { name, phone, demo, page, lang, from, website }
   The "this is a sample" notice on every demo asks for a name and WhatsApp
   number (optional). This passes them on to the Google Sheet set up with
   scripts/leads/google-sheet.gs. LEADS_SHEET_URL and LEADS_TOKEN live in
   Vercel only: the repo is public. `website` is a hidden trap field that
   only bots fill in. */

const clip = (v: unknown, n: number) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });
  if (clip(b.website, 50)) return NextResponse.json({ ok: true }); // a bot; pretend it worked

  const name = clip(b.name, 60);
  let digits = String(b.phone ?? "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (name.length < 2) return NextResponse.json({ ok: false, error: "name" }, { status: 400 });
  if (!/^[6-9]\d{9}$/.test(digits) || /^(\d)\1{9}$/.test(digits)) return NextResponse.json({ ok: false, error: "phone" }, { status: 400 });

  const url = process.env.LEADS_SHEET_URL;
  const token = process.env.LEADS_TOKEN;
  if (!url || !token) {
    console.warn("lead not stored: LEADS_SHEET_URL / LEADS_TOKEN not set", name, digits);
    return NextResponse.json({ ok: true, stored: false });
  }
  const row = {
    token,
    name,
    phone: "+91 " + digits.slice(0, 5) + " " + digits.slice(5),
    demo: clip(b.demo, 80),
    page: clip(b.page, 200),
    lang: clip(b.lang, 5),
    from: clip(b.from, 20),
  };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row), redirect: "follow" });
    const j = (await r.json().catch(() => null)) as { ok?: boolean } | null;
    return NextResponse.json({ ok: true, stored: !!j?.ok });
  } catch (err) {
    console.error("lead not stored", err);
    return NextResponse.json({ ok: true, stored: false });
  }
}
