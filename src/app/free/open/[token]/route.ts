import { NextResponse, type NextRequest } from "next/server";
import { overLimit, startSession } from "@/free/server";
import { getCustomer, projectByToken } from "@/free/store";

export const dynamic = "force-dynamic";

/* GET /free/open/<token>: the customer's private link. Logs them in on this
   device and takes them to their website. A wrong link goes to /free. */
export async function GET(req: NextRequest, { params }: { params: { token: string } }) {
  const home = new URL("/free", req.url);
  if (overLimit("free-open", 20) || !/^[A-Za-z0-9_-]{20,64}$/.test(params.token)) return NextResponse.redirect(home);
  const project = await projectByToken(params.token);
  const customer = project && (await getCustomer(project.customerId));
  if (!project || !customer) return NextResponse.redirect(new URL("/free?link=bad", req.url));
  startSession(customer, project);
  const res = NextResponse.redirect(new URL(project.template ? "/free/studio" : "/free/designs", req.url));
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}
