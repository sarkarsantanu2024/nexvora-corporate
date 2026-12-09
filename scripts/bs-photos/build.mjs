// Downloads the Pexels photos named in map.mjs (no key needed: the public
// image address), crops each to 1600x1000, and writes:
//   public/bs/p<id>.jpg           one file per photo, shared by pages
//   src/lib/bs-photos.json        page key -> { src, alt, page, by, w, h }
// Already-downloaded photos are kept; pass --force to fetch them again.
//
//   node scripts/bs-photos/build.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { MAP, PHOTOS } from "./map.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "public/bs");
const force = process.argv.includes("--force");
fs.mkdirSync(OUT, { recursive: true });

const manifest = {};
for (const [key, id] of Object.entries(MAP)) {
  if (!PHOTOS[id]) throw new Error(`no alt text for photo ${id} (${key})`);
  const file = path.join(OUT, `p${id}.jpg`);
  if (force || !fs.existsSync(file)) {
    const r = await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`);
    if (!r.ok) throw new Error(`Pexels ${r.status} for ${id}`);
    const buf = Buffer.from(await r.arrayBuffer());
    await sharp(buf).resize(1600, 1000, { fit: "cover", position: "attention" }).jpeg({ quality: 74, mozjpeg: true }).toFile(file);
    console.log("downloaded", id);
  }
  manifest[key] = { src: `/bs/p${id}.jpg`, alt: PHOTOS[id], by: "Pexels", page: `https://www.pexels.com/photo/${id}/`, w: 1600, h: 1000 };
}
fs.writeFileSync(path.join(ROOT, "src/lib/bs-photos.json"), JSON.stringify(manifest, null, 2) + "\n");

// Remove photos no longer used (e.g. the old cat-*.jpg files).
const keep = new Set(Object.values(MAP).map((id) => `p${id}.jpg`));
for (const f of fs.readdirSync(OUT)) if (f.endsWith(".jpg") && !keep.has(f)) fs.unlinkSync(path.join(OUT, f));
console.log(`${Object.keys(manifest).length} pages, ${keep.size} photos`);
