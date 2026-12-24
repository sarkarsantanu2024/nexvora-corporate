import { NextResponse } from "next/server";
import { getSession } from "@/nx/auth";
import { adminUpdate, listForAdmin, projectForCustomer } from "@/free/store";
import { getStore } from "@/nx/store";

export const dynamic = "force-dynamic";

const owner = () => getSession()?.role === "owner";

/* Nexvora only. GET -> every free-builder customer with their project.
   POST { customerId, verified?, status?, publishStatus?, subscription?, exportStatus? } */
export async function GET() {
  if (!owner()) return NextResponse.json({ error: "Owner only" }, { status: 403 });
  return NextResponse.json({ rows: await listForAdmin() }, { headers: { "Cache-Control": "no-store" } });
}

const STATUS = ["started", "editing", "ready", "contacted", "paid", "closed"];
const PUBLISH = ["not published", "live"];
const SUB = ["none", "hosting 499"];
const EXPORT = ["not bought", "paid", "delivered"];

export async function POST(req: Request) {
  if (!owner()) return NextResponse.json({ error: "Owner only" }, { status: 403 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || typeof b.customerId !== "string") return NextResponse.json({ error: "customerId" }, { status: 400 });
  const pick = (v: unknown, list: string[]) => (typeof v === "string" && list.includes(v) ? v : undefined);
  await adminUpdate(b.customerId, {
    verified: typeof b.verified === "boolean" ? b.verified : undefined,
    status: pick(b.status, STATUS),
    publishStatus: pick(b.publishStatus, PUBLISH),
    subscription: pick(b.subscription, SUB),
    exportStatus: pick(b.exportStatus, EXPORT),
  });
  // Going live publishes the customer's latest draft, so the public page
  // shows their website and not the bare template.
  if (b.publishStatus === "live") {
    const p = await projectForCustomer(b.customerId);
    if (p?.template) await getStore()?.publish(p.site, "Nexvora");
  }
  return NextResponse.json({ ok: true });
}
