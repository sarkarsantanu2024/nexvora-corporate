import { NextResponse } from "next/server";
import { currentCustomer, overLimit } from "@/free/server";
import { rotateToken } from "@/free/store";

export const dynamic = "force-dynamic";

/* POST /api/free/link -> a new private link. Only its hash is stored, so the
   old link stops working and the new one is shown this once. */
export async function POST() {
  if (overLimit("free-link", 10)) return NextResponse.json({ ok: false, error: "tooMany" }, { status: 429 });
  const me = await currentCustomer();
  if (!me?.project) return NextResponse.json({ ok: false, error: "login" }, { status: 401 });
  const token = await rotateToken(me.project.id);
  return NextResponse.json({ ok: true, link: `/free/open/${token}` });
}
