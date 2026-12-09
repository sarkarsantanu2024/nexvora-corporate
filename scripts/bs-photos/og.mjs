// Share images (1200x630) for /business-solutions and every service page:
// the service photo, darkened on the left, with the name and starting price.
// Reads the live data in src/lib, so run it again after a price or name change.
//
//   node scripts/bs-photos/og.mjs        (after build.mjs)
//
// Output: public/og/bs/<slug>.jpg and public/og/bs/business-solutions.jpg

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import createJiti from "jiti";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const jiti = createJiti(fileURLToPath(import.meta.url), { alias: { "@/lib": path.join(ROOT, "src/lib") } });
const bs = jiti(path.join(ROOT, "src/lib/business-solutions.ts"));
const OUT = path.join(ROOT, "public/og/bs");
fs.mkdirSync(OUT, { recursive: true });

const W = 1200, H = 630;
const FONT = "Segoe UI, Nirmala UI, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Greedy word wrap by character count (good enough for one font size). */
function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const w of text.split(" ")) {
    if (line && (line + " " + w).length > max) { lines.push(line); line = w; }
    else line = line ? line + " " + w : w;
  }
  if (line) lines.push(line);
  return lines;
}

const logo = await sharp(path.join(ROOT, "public/logo-wordmark-white.png")).resize({ height: 44 }).toBuffer();

async function card({ photo, kicker, title, price, file }) {
  const size = title.length > 34 ? 60 : 68;
  const lines = wrap(title, size === 60 ? 20 : 18).slice(0, 3);
  // Laid out from the bottom up, so a long name never reaches the logo.
  const pillTop = H - 172;
  const last = pillTop - 38;
  const top = last - (lines.length - 1) * size * 1.12;
  const titleSvg = lines
    .map((l, i) => `<text x="64" y="${top + i * size * 1.12}" font-size="${size}" font-weight="700" fill="#fff">${esc(l)}</text>`)
    .join("");
  const priceW = 36 + price.length * 17.5;
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">
    <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0b1020" stop-opacity="0.94"/>
      <stop offset="0.55" stop-color="#0b1020" stop-opacity="0.78"/>
      <stop offset="1" stop-color="#0b1020" stop-opacity="0.15"/>
    </linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <text x="64" y="${top - size - 6}" font-size="26" font-weight="600" fill="#a9bcff" letter-spacing="1">${esc(kicker)}</text>
    ${titleSvg}
    <rect x="64" y="${pillTop}" width="${priceW}" height="58" rx="29" fill="#fff"/>
    <text x="${64 + 18}" y="${pillTop + 39}" font-size="30" font-weight="700" fill="#0b1020">${esc(price)}</text>
    <text x="64" y="${H - 48}" font-size="24" fill="#cfd6e6">nexvoratechnologies.co.in</text>
  </svg>`;
  await sharp(path.join(ROOT, "public", photo))
    .resize(W, H, { fit: "cover" })
    .composite([{ input: Buffer.from(svg) }, { input: logo, left: 64, top: 52 }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(OUT, file));
}

let n = 0;
for (const { service, category } of bs.BS_ALL_SERVICES) {
  const photo = bs.bsPhoto(service.slug) ?? bs.bsPhoto(`cat-${category.id}`);
  if (!photo) continue;
  await card({ photo: photo.src, kicker: category.title.toUpperCase(), title: service.name, price: service.price === null ? "Ask for a free quote" : bs.bsPriceText(service), file: `${service.slug}.jpg` });
  n++;
}
const min = Math.min(...bs.BS_ALL_SERVICES.flatMap((x) => (x.service.price === null ? [] : [x.service.price])));
await card({
  photo: bs.bsPhoto("cat-growth").src,
  kicker: "NEXVORA BUSINESS SOLUTIONS",
  title: "Websites, design, marketing, documents and IT help",
  price: `${bs.BS_ALL_SERVICES.length} services, prices from ₹${min.toLocaleString("en-IN")}`,
  file: "business-solutions.jpg",
});
console.log(`${n + 1} share images in public/og/bs`);
