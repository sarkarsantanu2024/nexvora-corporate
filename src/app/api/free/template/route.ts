import { NextResponse } from "next/server";
import { isTemplate } from "@/free/catalog";
import { applyTemplate, currentCustomer, overLimit } from "@/free/server";

export const dynamic = "force-dynamic";

/* POST /api/free/template { template }
   The first choice fills the new website with the customer's business.
   A later choice keeps a copy of the current work first (switching back
   brings it back); the business details always come along. */
export async function POST(req: Request) {
  if (overLimit("free-template", 20)) return NextResponse.json({ ok: false, error: "tooMany" }, { status: 429 });
  const me = await currentCustomer();
  if (!me?.project) return NextResponse.json({ ok: false, error: "login" }, { status: 401 });
  const b = (await req.json().catch(() => null)) as { template?: unknown } | null;
  if (!isTemplate(b?.template)) return NextResponse.json({ ok: false, error: "template" }, { status: 400 });
  try {
    await applyTemplate(me.customer, me.project, b!.template as string);
    return NextResponse.json({ ok: true, site: me.project.site });
  } catch (e) {
    console.error("free template failed", e);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
