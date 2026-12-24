import { NextResponse } from "next/server";
import { DEMO_SCHEMAS } from "@/nx/demos";
import { validateContent } from "@/nx/schemas";
import { getStore } from "@/nx/store";
import { currentCustomer } from "@/free/server";
import { getVersion, listVersions, saveVersion, setProjectTemplate } from "@/free/store";

export const dynamic = "force-dynamic";

/* GET  /api/free/versions                          -> saved copies, newest first
   POST /api/free/versions { action: "save" }       -> saves a copy of the current draft
   POST /api/free/versions { action: "restore", id } -> copies the current draft first, then brings the saved one back */
export async function GET() {
  const me = await currentCustomer();
  if (!me?.project) return NextResponse.json({ versions: [] }, { status: 401 });
  return NextResponse.json({ versions: await listVersions(me.project.site) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const me = await currentCustomer();
  const store = getStore();
  if (!me?.project || !me.project.template || !store) return NextResponse.json({ ok: false, error: "login" }, { status: 401 });
  const { project, customer } = me;
  const b = (await req.json().catch(() => null)) as { action?: string; id?: unknown } | null;
  const current = (await store.get(project.site, "draft")) ?? {};
  if (b?.action === "save") {
    await saveVersion(project.site, project.template, current, "Saved by you");
    return NextResponse.json({ ok: true });
  }
  if (b?.action === "restore" && typeof b.id === "number") {
    const v = await getVersion(project.site, b.id);
    if (!v || !DEMO_SCHEMAS[v.template]) return NextResponse.json({ ok: false, error: "missing" }, { status: 404 });
    await saveVersion(project.site, project.template, current, "Before going back to an older copy");
    const schema = { ...DEMO_SCHEMAS[v.template], site: project.site };
    const checked = validateContent(schema, v.content);
    if (v.template !== project.template) {
      await store.upsertSite({ site: project.site, name: customer.businessName, template: v.template, url: `/w/${project.site}`, phone: customer.phone, createdAt: project.createdAt });
      await setProjectTemplate(project.id, v.template);
    }
    await store.saveDraft(project.site, checked.ok ? checked.content : {}, customer.name);
    return NextResponse.json({ ok: true, template: v.template });
  }
  return NextResponse.json({ ok: false, error: "action" }, { status: 400 });
}
