// Screenshots of every one-page sample (/demo/<slug>/care?basic) for the /demo/nexvora grid.
// Needs the dev server: node scripts/nexvora-page/shots.mjs [slug ...]   (all when none; port 3190 or NX_PORT)
// Writes public/demo/nexvora/img/web/<slug>.jpg (first phone screen, sample strip cropped off).
//
// Headless Chrome will not make a window narrower than about 500px, so a page
// "shot at 390" is really laid out at 500 and cropped. Each sample is loaded
// in a real 390px iframe instead, and the shot is cropped to that frame.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PORT = process.env.NX_PORT || "3190";
const ONLY = process.argv.slice(2);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = path.join(ROOT, "public/demo/nexvora/img/web");
const SCALE = 1.5;
const W = 390;
const H = 780;
const FRAME = path.join(ROOT, "public/_nx-shot.html");
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(FRAME, `<!doctype html><html><body style="margin:0;background:#fff"><iframe id="f" width="${W}" height="${H}" style="border:0;display:block"></iframe><script>document.getElementById("f").src=decodeURIComponent(location.search.slice(1))</script></body></html>`);

try {
  const slugs = fs.readdirSync(path.join(ROOT, "public/demo")).filter((s) => fs.existsSync(path.join(ROOT, "public/demo", s, "care/index.html")) && (!ONLY.length || ONLY.includes(s)));
  for (const s of slugs) {
    const tmp = path.join(os.tmpdir(), `nx-shot-${s}.png`);
    const src = encodeURIComponent(`/demo/${s}/care?basic`);
    execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--force-device-scale-factor=${SCALE}`, "--virtual-time-budget=10000", `--window-size=600,${H}`, `--screenshot=${tmp}`, `http://localhost:${PORT}/_nx-shot.html?${src}`], { stdio: "ignore" });
    const wpx = Math.round(W * SCALE);
    const hpx = Math.round(H * SCALE);
    // the sample strip is near-black (#111): crop from the first row below it
    const { data, info } = await sharp(tmp).extract({ left: 2, top: 0, width: 1, height: 200 }).raw().toBuffer({ resolveWithObject: true });
    let top = 0;
    while (top < 200 && data[top * info.channels] < 40) top++;
    await sharp(tmp).extract({ left: 0, top, width: wpx, height: hpx - top }).resize(360).jpeg({ quality: 72, mozjpeg: true }).toFile(path.join(OUT, `${s}.jpg`));
    fs.unlinkSync(tmp);
    console.log("shot", s);
  }
} finally {
  fs.unlinkSync(FRAME);
}
