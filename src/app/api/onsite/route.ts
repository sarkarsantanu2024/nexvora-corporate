import { NextResponse } from "next/server";
import { clip, clipText, formatMobile, indianMobile } from "@/lib/form-input";
import { ONSITE_TIME_MAX, ONSITE_TIME_MIN, isMapsLink, istDate, timeLabel } from "@/lib/on-site";

export const dynamic = "force-dynamic";

/* POST /api/onsite
   { name, phone, address, landmark, mapLink, date, time, website }

   The on-site visit booking form: the modal behind every "Book a site
   visit" button, and the form on /on-site-services. It goes to the same Google Sheet as the Business
   Solutions requests, as kind "enquiry", so it lands on the "Service
   requests" tab and in the email without any change to
   scripts/leads/google-sheet.gs. The address, landmark, map link and time
   have no column there, so they are written into the details; the date goes
   in "Needed by". The category reads "On-site visit booking" for filtering.

   The answer says honestly whether it was stored. A stored booking is still
   confirmed by a person on WhatsApp, and the form says so. */

const BAD = (error: string) => NextResponse.json({ ok: false, error }, { status: 400 });

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });
  if (clip(b.website, 50)) return NextResponse.json({ ok: true, stored: true, ref: "OS-0" }); // a bot

  const name = clip(b.name, 60);
  const digits = indianMobile(b.phone);
  const address = clipText(b.address, 400);
  const landmark = clip(b.landmark, 120);
  const mapLink = clip(b.mapLink, 400);
  const date = clip(b.date, 10);
  const rawTime = clip(b.time, 5);

  if (name.length < 2) return BAD("name");
  if (!digits) return BAD("phone");
  if (address.length < 10) return BAD("address");
  if (landmark.length < 3) return BAD("landmark");
  if (mapLink && !isMapsLink(mapLink)) return BAD("mapLink");
  // The form offers tomorrow to 3 days ahead (India time). A day of slack on
  // each side, so a form left open overnight is not refused.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < istDate(0) || date > istDate(4)) return BAD("date");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(rawTime) || rawTime < ONSITE_TIME_MIN || rawTime > ONSITE_TIME_MAX) return BAD("time");
  const time = timeLabel(rawTime);

  const ref = "OS-" + Date.now().toString(36).slice(-6).toUpperCase();
  const phone = formatMobile(digits);
  const details = [
    `Preferred visit: ${date}, ${time}`,
    `Address: ${address}`,
    `Landmark: ${landmark}`,
    `Google Maps: ${mapLink || "-"}`,
  ].join("\n");

  const url = process.env.LEADS_SHEET_URL;
  const token = process.env.LEADS_TOKEN;
  if (!url || !token) {
    console.warn("on-site booking not stored: LEADS_SHEET_URL / LEADS_TOKEN not set", ref, name, digits, date);
    return NextResponse.json({ ok: true, stored: false, why: "settings missing" });
  }

  const row = {
    token,
    kind: "enquiry",
    ref,
    name,
    phone,
    email: "",
    category: "On-site visit booking",
    service: `Site visit ${date}, ${time}`,
    details,
    budget: "",
    needBy: date,
    contactBy: "WhatsApp",
    // For a copy of the script that does not know about enquiries yet.
    demo: `On-site booking ${ref}: ${date}, ${time}`,
    page: details.slice(0, 500),
    lang: "WhatsApp",
    from: "on-site-services",
  };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row), redirect: "follow" });
    const text = await r.text();
    let j: { ok?: boolean } | null = null;
    try { j = JSON.parse(text); } catch {}
    if (j?.ok) return NextResponse.json({ ok: true, stored: true, ref });
    const why = j ? "sheet refused (secret word differs)" : `sheet answered ${r.status}, not JSON`;
    console.error("on-site booking not stored:", why, ref);
    return NextResponse.json({ ok: true, stored: false, why });
  } catch (err) {
    console.error("on-site booking not stored", ref, err);
    return NextResponse.json({ ok: true, stored: false, why: "could not reach the sheet URL" });
  }
}
