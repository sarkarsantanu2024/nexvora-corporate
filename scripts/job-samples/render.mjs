// Renders the small-job samples shown on the price page.
//
//   node scripts/job-samples/render.mjs              -> every sample
//   node scripts/job-samples/render.mjs poster logo  -> just these
//
// Each sample is a self-contained HTML design in scripts/job-samples/src/<id>.html,
// where <id> is the item id in src/lib/pricing.ts (PRICE_GROUPS). The page
// states its own canvas size in <meta name="sample-size" content="1600x1000">.
// Headless Chrome photographs it and sharp turns it into
// public/samples/<id>.jpg, which the "See a sample" button on the price page opens.
//
// Every sample is for an invented business and carries a small "Sample"
// label, so a customer is never shown a real client's work as ours or an
// invented one as real.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "../..");
const SRC = path.join(ROOT, "scripts/job-samples/src");
const OUT = path.join(ROOT, "public/samples");
const CHROME =
  process.env.CHROME_PATH ||
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) =>
    fs.existsSync(p),
  );
if (!CHROME) throw new Error("Chrome not found; set CHROME_PATH");

fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".html"));
let n = 0;
for (const f of files) {
  const id = f.replace(/\.html$/, "");
  if (only.length && !only.includes(id)) continue;
  const html = fs.readFileSync(path.join(SRC, f), "utf8");
  const m = /<meta\s+name="sample-size"\s+content="(\d+)x(\d+)"/.exec(html);
  if (!m) throw new Error(`${id}: missing <meta name="sample-size" content="WxH">`);
  if (!/sample/i.test(html.replace(/<meta[^>]*>/g, ""))) throw new Error(`${id}: no "Sample" label on the design`);
  for (const bad of ["google rating", "google review", "lorem"]) {
    if (html.toLowerCase().includes(bad)) throw new Error(`${id}: contains "${bad}"`);
  }
  const [w, h] = [Number(m[1]), Number(m[2])];
  const tmp = path.join(os.tmpdir(), `job-sample-${id}.png`);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--allow-file-access-from-files",
      "--virtual-time-budget=6000",
      `--window-size=${w},${h}`,
      `--screenshot=${tmp}`,
      "file:///" + path.join(SRC, f).replace(/\\/g, "/"),
    ],
    { stdio: "ignore" },
  );
  await sharp(tmp).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(OUT, `${id}.jpg`));
  fs.rmSync(tmp, { force: true });
  n++;
  console.log(`rendered ${id} (${w}x${h})`);
}
console.log(`Rendered ${n} sample${n === 1 ? "" : "s"}.`);
