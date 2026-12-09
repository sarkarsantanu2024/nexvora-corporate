// Tells Bing (and the other IndexNow search engines) about every page in the
// live sitemap. Runs from .github/workflows/indexnow.yml after each production
// deploy; can also be run by hand: node scripts/indexnow.mjs
const SITE = "https://www.nexvoratechnologies.co.in";
const KEY = "2624a890651b8fa969b1cc038ef07449"; // also served at /2624a890651b8fa969b1cc038ef07449.txt

const xml = await (await fetch(SITE + "/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) throw new Error("No pages found in the sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: SITE + "/" + KEY + ".txt", urlList: urls }),
});
console.log("IndexNow:", res.status, res.statusText, "for", urls.length, "pages");
if (res.status >= 400) process.exit(1);
