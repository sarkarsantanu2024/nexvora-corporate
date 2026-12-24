import { NextResponse } from "next/server";
import { isFreeLang } from "@/free/i18n";
import { onePageFor } from "@/free/catalog";
import { applyTemplate, currentCustomer } from "@/free/server";
import { touchCustomer } from "@/free/store";
import { getStore } from "@/nx/store";

export const dynamic = "force-dynamic";

/* GET   /api/free/me           -> { customer, project, lastSaved } or { customer: null }
   PATCH /api/free/me { lang }  -> remembers the language on the account */
export async function GET() {
  const me = await currentCustomer();
  if (!me) return NextResponse.json({ customer: null }, { headers: { "Cache-Control": "no-store" } });
  const { customer } = me;
  let { project } = me;
  // Accounts from before the builder moved to the one-page designs: move
  // them to the one-page version of their design (their earlier work is kept
  // as a saved copy, under "Saved copies").
  const onePage = project?.template ? onePageFor(project.template) : null;
  if (project && onePage) {
    await applyTemplate(customer, project, onePage);
    project = { ...project, template: onePage };
  }
  return NextResponse.json(
    {
      customer: { id: customer.id, name: customer.name, businessName: customer.businessName, category: customer.category, lang: customer.lang, phone: customer.phone },
      project: project && { id: project.id, site: project.site, template: project.template, status: project.status, publishStatus: project.publishStatus, updatedAt: project.updatedAt },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function PATCH(req: Request) {
  const me = await currentCustomer();
  if (!me) return NextResponse.json({ ok: false }, { status: 401 });
  const b = (await req.json().catch(() => null)) as { lang?: unknown } | null;
  if (isFreeLang(b?.lang)) await touchCustomer(me.customer.id, { lang: b!.lang as string });
  return NextResponse.json({ ok: true, storage: getStore()?.mode ?? "browser" });
}
