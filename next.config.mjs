/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // A second build can be pointed at its own output directory:
  //
  //   NEXT_DIST_DIR=.next-verify npx next build
  //   NEXT_DIST_DIR=.next-verify npx next start -p 3190
  //
  // Without this, running `next build` while `npm run dev` is up has both
  // processes writing the same .next folder. The dev server then dies with
  // "Cannot find module './chunks/…'" — the chunks it is holding open were
  // replaced underneath it. Nothing is wrong with the code when that happens,
  // but the error looks alarming and costs half an hour to disbelieve.
  distDir: process.env.NEXT_DIST_DIR || ".next",

  // /examples was folded into /projects on 2026-11-29. Old links and search
  // results land on the new page instead of a 404.
  async redirects() {
    return [
      { source: "/examples", destination: "/projects", permanent: true },
      // The single v-card sample was replaced by one card per demo
      // (/demo/<slug>/card) on 2026-11-29. Links already sent still open a card.
      { source: "/demo/vcard", destination: "/demo/salon/card", permanent: false },
      // Nexvora's own offer page lived at /demo/nexvora for one day
      // (2026-12-07), then at /offer until 2026-12-24. It is now the free
      // website builder at /free. Links and posts already shared land there,
      // in the language they were in. The offer's pictures (/offer/img/...)
      // are still served, because other pages and old posts use them.
      { source: "/demo/nexvora", destination: "/free", statusCode: 301 },
      { source: "/demo/nexvora/:path*", destination: "/free", statusCode: 301 },
      { source: "/offer", destination: "/free", statusCode: 301 },
      { source: "/offer/index.html", destination: "/free", statusCode: 301 },
      { source: "/offer/:lang(bn|hi)", destination: "/free?lang=:lang", statusCode: 301 },
      { source: "/offer/:lang(bn|hi)/index.html", destination: "/free?lang=:lang", statusCode: 301 },
      { source: "/offer/:page(website-for-[a-z-]+)", destination: "/free", statusCode: 301 },
      { source: "/offer/:page(website-for-[a-z-]+)/index.html", destination: "/free", statusCode: 301 },
      { source: "/offer/:lang(bn|hi)/:page(website-for-[a-z-]+)", destination: "/free?lang=:lang", statusCode: 301 },
      { source: "/offer/:lang(bn|hi)/:page(website-for-[a-z-]+)/index.html", destination: "/free?lang=:lang", statusCode: 301 },
    ];
  },

  // The client demos.
  //
  // Each one is a whole standalone website in a single folder under
  // public/demo/ — its own HTML, its own CSS, its own look. Nothing about a
  // demo touches this Next app, which is the point: a demo has to look like
  // the customer's own site, not like a page of mine with their name on it.
  //
  //   public/demo/yoga/index.html      ->  /demo/yoga
  //   public/demo/abacus/index.html    ->  /demo/abacus
  //
  // The folder name is the URL. Adding the next category is creating a folder
  // and dropping index.html into it — no code change, no route to register.
  //
  // This rewrite is what lets the shareable link be /demo/yoga rather than
  // /demo/yoga/index.html. It runs after the filesystem is checked, so a real
  // file — a stylesheet, a photograph inside the demo folder — is always
  // served as itself and never rewritten.
  async rewrites() {
    return [
      // Santanu's own digital visiting card, the link he sends customers.
      { source: "/santanu", destination: "/santanu/index.html" },
      { source: "/demo/:slug", destination: "/demo/:slug/index.html" },
      // The Care plan sample of each demo: a one-page site built by
      // scripts/care-demos/build.mjs into public/demo/<slug>/care/.
      { source: "/demo/:slug/care", destination: "/demo/:slug/care/index.html" },
      // The digital visiting card sample of each demo, built by
      // scripts/vcard-demos/build.mjs into public/demo/<slug>/card/.
      { source: "/demo/:slug/card", destination: "/demo/:slug/card/index.html" },
      // The Pro Store sample is a multi-page shop (/demo/craft-store/shop,
      // /products/<slug>, /checkout, /admin ...) run by one page with a
      // client-side router. Real files in its folder (photos, scripts) are
      // still served as themselves, because rewrites run after the
      // filesystem check.
      { source: "/demo/craft-store/:path*", destination: "/demo/craft-store/index.html" },
      // Same arrangement for the stationery and gifts store.
      { source: "/demo/stationery-store/:path*", destination: "/demo/stationery-store/index.html" },
    ];
  },

  // Demos are for sending to a customer, not for Google. Twelve near-identical
  // template sites under one domain, each naming a business that does not
  // exist, is exactly how a real site loses trust in search — and a Kolkata
  // yoga studio that nobody can visit has no business being in an index.
  //
  // Sent as a header rather than a meta tag because it then covers every demo
  // automatically, including ones added later by somebody who never reads this
  // file, and it cannot be lost when a demo's HTML is regenerated.
  async headers() {
    return [
      {
        // Every demo. Nexvora's own offer page lives at /offer and is
        // meant to be found.
        source: "/demo/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        // The free builder's private screens and customers' websites while
        // they are being built (/w/<site> sets its own header once live).
        source: "/free/:path(designs|studio|open)/:rest*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
