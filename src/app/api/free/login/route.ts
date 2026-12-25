import { NextResponse } from "next/server";
import { indianMobile } from "@/lib/form-input";
import { overLimit, startSession } from "@/free/server";
import { checkPin, projectForCustomer } from "@/free/store";
import { getStore } from "@/nx/store";

export const dynamic = "force-dynamic";

/* POST /api/free/login  { phone, pin }  ->  logged in, or { error: "wrong" | "locked" | "tooMany" } */
export async function POST(req: Request) {
  if (overLimit("free-login", 10)) return NextResponse.json({ ok: false, error: "tooMany" }, { status: 429 });
  // No database on this server (DATABASE_URL unset): say so plainly.
  if (!getStore()) return NextResponse.json({ ok: false, error: "noStore" }, { status: 503 });
  const b = (await req.json().catch(() => null)) as { phone?: unknown; pin?: unknown } | null;
  const phone = indianMobile(b?.phone);
  const pin = String(b?.pin ?? "");
  if (!phone || !/^\d{6}$/.test(pin)) return NextResponse.json({ ok: false, error: "wrong" }, { status: 400 });
  const r = await checkPin(phone, pin);
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.error === "locked" ? 423 : 401 });
  const project = await projectForCustomer(r.customer.id);
  if (!project) return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  startSession(r.customer, project);
  return NextResponse.json({ ok: true, chosen: !!project.template });
}
