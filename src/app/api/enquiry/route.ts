import { NextResponse } from "next/server";
import { BS_BUDGETS, BS_CATEGORIES, BS_CONTACT_BY, BS_CUSTOM, bsCategoryTitle } from "@/lib/business-solutions";
import { clip, clipText, formatMobile, indianMobile, isEmail } from "@/lib/form-input";

export const dynamic = "force-dynamic";

/* POST /api/enquiry
   { name, phone, email, category, service, details, budget, needBy, contactBy, website }

   The service request form on /business-solutions. It goes to the same Google
   Sheet as the demo leads (scripts/leads/google-sheet.gs, LEADS_SHEET_URL and
   LEADS_TOKEN in Vercel), marked kind "enquiry" so the updated script puts it
   on its own "Enquiries" tab with a Status column for quoting.

   An older copy of the script that has not been updated yet ignores `kind` and
   writes the basics to the leads tab: demo/page/lang/from below are filled for
   exactly that case, so nothing is lost while he redeploys.

   The answer always says honestly whether it was stored. When it was not,
   the page tells the visitor and offers WhatsApp with the message written. */

const BAD = (error: string) => NextResponse.json({ ok: false, error }, { status: 400 });

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });
  if (clip(b.website, 50)) return NextResponse.json({ ok: true, stored: true, ref: "BS-0" }); // a bot

  const name = clip(b.name, 60);
  const digits = indianMobile(b.phone);
  const email = clip(b.email, 120);
  const category = clip(b.category, 20);
  const service = clip(b.service, 120);
  const details = clipText(b.details, 3000);
  const budget = clip(b.budget, 40);
  const needBy = clip(b.needBy, 10);
  const contactBy = clip(b.contactBy, 20);

  if (name.length < 2) return BAD("name");
  if (!digits) return BAD("phone");
  if (email && !isEmail(email)) return BAD("email");
  if (category !== BS_CUSTOM.id && !BS_CATEGORIES.some((c) => c.id === category)) return BAD("category");
  if (details.length < 10) return BAD("details");
  if (budget && !BS_BUDGETS.includes(budget)) return BAD("budget");
  if (needBy && !/^\d{4}-\d{2}-\d{2}$/.test(needBy)) return BAD("needBy");
  if (!(BS_CONTACT_BY as readonly string[]).includes(contactBy)) return BAD("contactBy");
  if (contactBy === "Email" && !email) return BAD("email");

  // Short and readable on a phone call: "BS-" and six characters.
  const ref = "BS-" + Date.now().toString(36).slice(-6).toUpperCase();
  const phone = formatMobile(digits);
  const categoryTitle = bsCategoryTitle(category);

  const url = process.env.LEADS_SHEET_URL;
  const token = process.env.LEADS_TOKEN;
  if (!url || !token) {
    console.warn("enquiry not stored: LEADS_SHEET_URL / LEADS_TOKEN not set", ref, name, digits, categoryTitle);
    return NextResponse.json({ ok: true, stored: false, why: "settings missing" });
  }

  const row = {
    token,
    kind: "enquiry",
    ref,
    name,
    phone,
    email,
    category: categoryTitle,
    service,
    details,
    budget,
    needBy,
    contactBy,
    // For a copy of the script that does not know about enquiries yet.
    demo: `Enquiry ${ref}: ${service || categoryTitle}`,
    page: details.slice(0, 500),
    lang: contactBy,
    from: "business-solutions",
  };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row), redirect: "follow" });
    const text = await r.text();
    let j: { ok?: boolean } | null = null;
    try { j = JSON.parse(text); } catch {}
    if (j?.ok) return NextResponse.json({ ok: true, stored: true, ref });
    const why = j ? "sheet refused (secret word differs)" : `sheet answered ${r.status}, not JSON`;
    console.error("enquiry not stored:", why, ref);
    return NextResponse.json({ ok: true, stored: false, why });
  } catch (err) {
    console.error("enquiry not stored", ref, err);
    return NextResponse.json({ ok: true, stored: false, why: "could not reach the sheet URL" });
  }
}
