import { NextResponse } from "next/server";
import { clip, formatMobile, indianMobile, isEmail } from "@/lib/form-input";
import { isCategory } from "@/free/catalog";
import { isFreeLang } from "@/free/i18n";
import { addressLine, overLimit, postToSheet, startSession } from "@/free/server";
import { createCustomerWithProject, findCustomerByPhone, hashToken, newSite, newToken } from "@/free/store";
import { getStore } from "@/nx/store";

export const dynamic = "force-dynamic";

/* POST /api/free/register
   { name, phone, pin, businessName, category, lang, marketing,
     address: { street, area, landmark?, pincode }, terms, website }
   Creates the customer and an empty project, logs them in, and returns the
   private link once (only its hash is kept). Errors come back as a key the
   form looks up in its own language. */
export async function POST(req: Request) {
  if (overLimit("free-register", 8)) return NextResponse.json({ ok: false, error: "tooMany" }, { status: 429 });
  // No database on this server (DATABASE_URL unset): say so plainly.
  if (!getStore()) return NextResponse.json({ ok: false, error: "noStore" }, { status: 503 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false, error: "server" }, { status: 400 });
  if (clip(b.website, 50)) return NextResponse.json({ ok: true, bot: true }); // hidden trap field

  const name = clip(b.name, 80);
  const phone = indianMobile(b.phone);
  const email = clip(b.email, 120).toLowerCase(); // not asked for any more; kept if a client sends it
  const pin = String(b.pin ?? "");
  const businessName = clip(b.businessName, 100);
  const a = (b.address ?? {}) as Record<string, unknown>;
  const address = {
    street: clip(a.street, 120),
    area: clip(a.area, 120),
    landmark: clip(a.landmark, 120),
    pincode: clip(a.pincode, 6),
  };
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "name";
  if (!phone) errors.phone = "mobile";
  if (email && !isEmail(email)) errors.email = "email";
  if (!/^\d{6}$/.test(pin)) errors.pin = "pin";
  if (businessName.length < 2) errors.businessName = "business";
  if (!isCategory(b.category)) errors.category = "category";
  for (const k of ["street", "area"] as const) if (!address[k]) errors[k] = "required";
  if (!/^[1-9]\d{5}$/.test(address.pincode)) errors.pincode = "pincode";
  if (b.terms !== true) errors.terms = "terms";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "fields", fields: errors }, { status: 400 });

  if (await findCustomerByPhone(phone!)) return NextResponse.json({ ok: false, error: "exists" }, { status: 409 });

  const bcrypt = await import("bcryptjs");
  const token = newToken();
  try {
    const { customer, project } = await createCustomerWithProject(
      { name, phone: phone!, email, businessName, address, category: b.category as string, lang: isFreeLang(b.lang) ? b.lang : "en", marketing: b.marketing === true },
      await bcrypt.hash(pin, 10),
      { site: newSite(), template: "", tokenHash: hashToken(token) },
    );
    startSession(customer, project);
    await postToSheet({
      customerId: customer.id,
      projectId: project.id,
      name,
      phone: formatMobile(phone!),
      email,
      business: businessName,
      address: addressLine(customer),
      road: address.street,
      locality: address.area,
      landmark: address.landmark,
      pincode: address.pincode,
      category: customer.category,
      lang: customer.lang,
      marketing: customer.marketing ? "Yes" : "No",
    });
    return NextResponse.json({ ok: true, customerId: customer.id, projectId: project.id, link: `/free/open/${token}` });
  } catch (e) {
    // A second tap racing the first: the number is now taken.
    if (String(e).includes("duplicate") || String(e).includes("unique")) return NextResponse.json({ ok: false, error: "exists" }, { status: 409 });
    console.error("free register failed", e);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
