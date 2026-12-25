import { NextResponse, type NextRequest } from "next/server";
import { decodeSession } from "@/nx/auth";
import { getStore, storageMode } from "@/nx/store";
import { isTemplate, onePageFor, templatePage } from "@/free/catalog";
import { publishStatusFor } from "@/free/store";

export const dynamic = "force-dynamic";

/* GET /w/<site>: a free-builder customer's website.
   The page is the template's own HTML (a Care plan one-pager) with the customer's site name in
   <meta name="nx-site">, so nx-content.js fills it with their content. The
   "this is a sample" strip is left out.
   While it is being built only the customer (and Nexvora) can open it, and
   it always shows the draft. Once Nexvora marks it live (hosting paid) it is
   public and shows the published content. */
export async function GET(req: NextRequest, { params }: { params: { site: string } }) {
  const site = params.site;
  if (!/^fb-[a-z0-9]{6,24}$/.test(site)) return notFound();
  const store = getStore();
  if (!store) return notFound();
  const entry = (await store.listSites()).find((s) => s.site === site);
  // An older account may still point at a full demo until its studio opens
  // and moves it to the one-page design (see /api/free/me).
  if (!entry || !(isTemplate(entry.template) || onePageFor(entry.template))) return notFound();

  const session = decodeSession(req.cookies.get("nx_session")?.value);
  const mine = storageMode() === "file" || session?.role === "owner" || !!session?.sites.includes(site);
  const live = (await publishStatusFor(site)) === "live";
  if (!mine && !live) return privatePage();

  // Before it is live the owner always sees the latest draft: nx-content.js
  // reads ?nx-preview=1 from the address.
  if (!live && req.nextUrl.searchParams.get("nx-preview") !== "1") {
    const u = new URL(req.url);
    u.searchParams.set("nx-preview", "1");
    return NextResponse.redirect(u);
  }

  // Always the design as it is now. "force-cache" kept the first copy ever
  // fetched (through restarts and deploys), so later design fixes, such as
  // the transparent banner box, never reached customers' websites.
  const res = await fetch(new URL(`${templatePage(entry.template)}index.html`, req.url), { cache: "no-store" });
  if (!res.ok) return notFound();
  const html = (await res.text())
    .replace(/<meta name="nx-site" content="[^"]*">/, `<meta name="nx-site" content="${site}">`)
    .replace(/<script src="\/nx\/nx-sample\.js"[^>]*><\/script>\s*/g, "")
    // The demo's "Sample website by Nexvora" strip: this is the customer's own site.
    .replace(/<div class="nx-strip">[\s\S]*?<span>All samples<\/span><\/a><\/div><\/div>\s*/, "")
    // The Care page's sample bits: the plan strip at the top, its script, and
    // the "this is a sample website" line in the footer.
    .replace(/<div class="plan-strip">[\s\S]*?<\/nav>\s*<\/div><\/div>\s*/, "")
    .replace(/<script>\s*\/\/ Opened from Nexvora's services page[\s\S]*?<\/script>\s*/, "")
    .replace(/<p class="footer__note">[\s\S]*?<\/p>/, "")
    // The panel login on demos is for Nexvora clients; free-builder
    // customers sign in at /free with their mobile and PIN.
    .replace("</head>", "<style>.nx-login{display:none!important}</style></head>");
  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": live ? "index, follow" : "noindex, nofollow",
    },
  });
}

function notFound() {
  return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
}

function privatePage() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Website being built</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 system-ui,sans-serif;background:#f4f6fd;color:#0a1128}main{max-width:420px;padding:32px;text-align:center}a{display:inline-block;margin-top:16px;background:#2f4ac0;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:600}</style></head>
<body><main><h1>This website is still being built</h1><p>Its owner is making it with the free Nexvora website builder. It will open here once it goes live.</p><a href="/free">Make your own website free</a></main></body></html>`;
  return new NextResponse(html, { status: 403, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
