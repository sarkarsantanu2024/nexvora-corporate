// Builds the Care plan samples: one simple static one-page website per demo.
//
//   node scripts/care-demos/build.mjs            -> every data file
//   node scripts/care-demos/build.mjs saree gym  -> just these
//
// Reads scripts/care-demos/data/<slug>.json and writes a plain static page to
// public/demo/<slug>/care/index.html, served at /demo/<slug>/care. Once
// written, a page needs nothing from this script.
//
// The Care plan is a one-page website with four sections (Home, About,
// Services, Contact), a WhatsApp button, a call button and a Google Map. No
// contact form, no login, no edit panel. These samples show exactly that, so
// a customer can put one side by side with the Grow sample at /demo/<slug>.
//
// Santanu's rule (2026-11-28): every Care sample has its own page structure,
// not one page recoloured. So each section has several shapes:
//   header 3 · banner slider 4 · about 4 · services 5 · contact 3
// and every slug gets its own combination (LAYOUT below), never shared with
// another slug. A data file may pin one with "layout": {"h":0,"s":2,...}.
//
// The banner is a slider of 3 photos from the demo's own images folder: the
// hero photo plus the next two photos the Grow demo shows (in page order,
// with its own alt text), unless the data file lists "hero.slides".
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "../..");
const DATA = path.join(ROOT, "scripts/care-demos/data");
const WA = "https://wa.me/911234567890";
const TEL = "tel:+911234567890";
const PHONE = "+91 12345 67890";
const CARE = { website: "₹6,999", monthly: "₹399" };
// One header for every page (Santanu, 2026-11-29: logo left, menu, call and
// WhatsApp icons right), so only the other sections vary.
const SHAPES = { h: 1, s: 4, a: 4, v: 5, c: 3 };

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ICON = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3M12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.7-.2-.4a9.9 9.9 0 1 1 8.3 4.7m8.4-18.3A11.8 11.8 0 0 0 1.7 17.8L0 24l6.4-1.7a11.9 11.9 0 0 0 5.7 1.4C18.6 23.8 24 18.5 24 11.9c0-3.2-1.2-6.2-3.6-8.4"/></svg>',
  call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
};

// ---------------------------------------------------------------- layouts

function hash(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h;
}
const keyOf = (l) => `${l.h}${l.s}${l.a}${l.v}${l.c}`;

/**
 * One combination per slug, never shared. Slugs are taken in name order and
 * each starts from its own hash, stepping on until it finds a combination no
 * earlier slug has, and that differs from the previous slug in the banner,
 * about and services shapes, so neighbours on the /demos page look unlike.
 */
function assignLayouts(all) {
  const used = new Set();
  const out = {};
  let prev = null;
  const total = SHAPES.h * SHAPES.s * SHAPES.a * SHAPES.v * SHAPES.c;
  for (const d of [...all].sort((a, b) => a.slug.localeCompare(b.slug))) {
    if (d.layout) {
      out[d.slug] = d.layout;
      used.add(keyOf(d.layout));
      prev = d.layout;
      continue;
    }
    let n = hash(d.slug) % total;
    for (let tries = 0; tries < total; tries++, n = (n + 37) % total) {
      let r = n;
      const l = {};
      for (const k of ["h", "s", "a", "v", "c"]) {
        l[k] = r % SHAPES[k];
        r = Math.floor(r / SHAPES[k]);
      }
      if (used.has(keyOf(l))) continue;
      if (prev && (l.s === prev.s || l.a === prev.a || l.v === prev.v)) continue;
      out[d.slug] = l;
      used.add(keyOf(l));
      prev = l;
      break;
    }
  }
  return out;
}

// ---------------------------------------------------------------- slides

/** Every photo the Grow demo shows, in page order, with its own alt text. */
function demoImages(d) {
  const html = fs.readFileSync(path.join(ROOT, "public/demo", d.slug, "index.html"), "utf8");
  const seen = new Set();
  const out = [];
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = /\bsrc="([^"]+)"/.exec(tag)?.[1];
    if (!src || !src.startsWith(`/demo/${d.slug}/images/`) || seen.has(src)) continue;
    if (!/\.(jpe?g|webp|png)$/i.test(src)) continue;
    if (!fs.existsSync(path.join(ROOT, "public", src))) continue;
    seen.add(src);
    const alt = (/\balt="([^"]*)"/.exec(tag)?.[1] || d.name).replace(/&amp;/g, "&");
    out.push({ photo: src, alt });
  }
  return out;
}

function slidesFor(d) {
  if (d.hero.slides?.length) return d.hero.slides.slice(0, 3);
  const more = demoImages(d).filter((i) => i.photo !== d.hero.photo && i.photo !== d.about.photo).slice(0, 2);
  return [{ photo: d.hero.photo, alt: d.hero.alt }, ...more];
}

const STOP = new Set("a an and the of for to in on with by at from your our we you is are be it its this that or as per day days".split(" "));
const words = (t) =>
  new Set(
    String(t)
      .toLowerCase()
      .replace(/[^a-z0-9 ]+/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w))
      .map((w) => w.replace(/s$/, "")),
  );

/**
 * A photo for each service: the demo photo whose alt text and file name
 * share the most words with the service, each photo used once. Photos
 * already in the banner or About are used only when the demo runs out.
 * A service may name its own with "photo" and "alt".
 */
function serviceImages(d, slides) {
  const used = new Set([...slides.map((s) => s.photo), d.about.photo]);
  const all = demoImages(d);
  const pool = all.filter((i) => !used.has(i.photo));
  const spare = all.filter((i) => used.has(i.photo));
  const taken = new Set();
  return d.services.items.map((it) => {
    if (it.photo) {
      taken.add(it.photo);
      return { photo: it.photo, alt: it.alt || it.t };
    }
    const want = words(it.t + " " + it.d);
    let best = null;
    let score = -1;
    for (const im of pool) {
      if (taken.has(im.photo)) continue;
      const have = words(im.alt + " " + path.basename(im.photo).replace(/[-_.]/g, " "));
      let n = 0;
      for (const w of want) if (have.has(w)) n++;
      if (n > score) {
        score = n;
        best = im;
      }
    }
    if (!best) best = [...spare, ...all].find((im) => !taken.has(im.photo)) || all[0];
    taken.add(best.photo);
    return best;
  });
}

// ---------------------------------------------------------------- fonts

/** Display fonts that only come in one weight must not be faked bold. */
function displayWeight(t) {
  const fam = /family=([^&:]+)(?::([^&]+))?/.exec(t.fontsHref);
  if (!fam || !fam[2]) return 400;
  const ws = (fam[2].match(/\d{3}/g) || []).map(Number).filter((w) => w <= 700);
  if (!ws.length) return 400;
  return ws.includes(600) ? 600 : Math.max(...ws);
}

// ---------------------------------------------------------------- sections

/** Two letters from the business name, for the round logo mark. */
function initials(name) {
  const w = name.replace(/[^A-Za-z ]/g, " ").split(/\s+/).filter(Boolean);
  return ((w[0]?.[0] || "") + (w[1]?.[0] || "")).toUpperCase();
}

function header(d, wa) {
  return `<header class="header"><div class="wrap">
  <a class="brand" href="#home"><span class="mark" aria-hidden="true">${esc(initials(d.name))}</span><span class="brand__t"><b>${esc(d.name)}</b><small>${esc(d.short)}</small></span></a>
  <nav class="nav" aria-label="Main"><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
  <div class="hicons"><a class="hi hi--call" href="${TEL}" aria-label="Call">${ICON.call}</a><a class="hi hi--wa" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a></div>
</div></header>`;
}

function slider(slides, cls) {
  const imgs = slides
    .map(
      (s, i) =>
        `<figure class="slide${i === 0 ? " on" : ""}"><img src="${esc(s.photo)}" alt="${esc(s.alt)}" width="1400" height="1000"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}></figure>`,
    )
    .join("");
  const dots = slides.map((_, i) => `<button type="button" class="dot${i === 0 ? " on" : ""}" aria-label="Photo ${i + 1}"></button>`).join("");
  return `<div class="slider ${cls}" data-slider>${imgs}<button type="button" class="arrow prev" aria-label="Previous photo">${ICON.prev}</button><button type="button" class="arrow next" aria-label="Next photo">${ICON.next}</button><div class="dots">${dots}</div></div>`;
}

function hero(d, s, slides, wa) {
  const text = `
      ${d.hero.eyebrow ? `<p class="eyebrow">${esc(d.hero.eyebrow)}</p>` : ""}
      <h1>${esc(d.hero.h1)}</h1>
      <p class="hero__p">${esc(d.hero.p)}</p>
      <div class="actions">
        <a class="btn btn--main" href="${wa}" target="_blank" rel="noopener">${ICON.wa}<span>WhatsApp us</span></a>
        <a class="btn btn--line" href="${TEL}">${ICON.call}<span>Call now</span></a>
      </div>`;
  // Every banner is a full-width slider; the four shapes differ in where
  // the words sit on it.
  if (s === 3) return `<section class="hero full s3" id="home">${slider(slides, "fill")}<div class="wrap"><div class="hero__card">${text}</div></div></section>`;
  return `<section class="hero full s${s}" id="home">${slider(slides, "fill")}<div class="wrap"><div class="hero__text">${text}</div></div></section>`;
}

function about(d, a) {
  const img = `<img src="${esc(d.about.photo)}" alt="${esc(d.about.alt)}" width="900" height="900" loading="lazy">`;
  const head = `<p class="kicker">About us</p><h2 class="h2">${esc(d.about.h2)}</h2>`;
  const paras = d.about.p.map((p) => `<p>${esc(p)}</p>`).join("");
  const facts = d.about.facts || [];
  const boxes = facts.length ? `<ul class="facts">${facts.map((f) => `<li><b>${esc(f.b)}</b><span>${esc(f.span)}</span></li>`).join("")}</ul>` : "";
  const ticks = facts.length ? `<ul class="ticks">${facts.map((f) => `<li>${ICON.check}<span><b>${esc(f.b)}</b> ${esc(f.span)}</span></li>`).join("")}</ul>` : "";
  const strip = facts.length ? `<ul class="numstrip">${facts.map((f) => `<li><b>${esc(f.b)}</b><span>${esc(f.span)}</span></li>`).join("")}</ul>` : "";
  if (a === 1)
    return `<section class="section about a1" id="about"><div class="wrap"><div class="a1__grid"><div class="text">${head}<div class="lead">${paras}</div></div><div class="pic">${img}</div></div>${strip}</div></section>`;
  if (a === 2)
    return `<section class="section about a2" id="about"><div class="wrap"><div class="a2__text">${head}<div class="lead">${paras}</div></div>${strip}<div class="a2__pic">${img}</div></div></section>`;
  if (a === 3)
    return `<section class="section about a3" id="about"><div class="wrap"><div class="a3__pic">${img}</div><div class="text">${head}<div class="lead">${paras}</div>${ticks}</div></div></section>`;
  return `<section class="section about a0" id="about"><div class="wrap"><div class="pic">${img}</div><div class="text">${head}<div class="lead">${paras}</div>${boxes}</div></div></section>`;
}

function services(d, v, imgs) {
  const head = `<p class="kicker">Services</p><h2 class="h2">${esc(d.services.h2)}</h2>${d.services.lead ? `<p class="lead">${esc(d.services.lead)}</p>` : ""}`;
  const it = d.services.items;
  const price = (s) => (s.price ? `<p class="price">${esc(s.price)}</p>` : "");
  const img = (i) => `<img src="${esc(imgs[i].photo)}" alt="${esc(imgs[i].alt)}" width="800" height="600" loading="lazy">`;
  let body;
  if (v === 1)
    body = `<ol class="v1">${it.map((s, i) => `<li><div class="v1__pic">${img(i)}<span class="n">${String(i + 1).padStart(2, "0")}</span></div><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${price(s)}</div></li>`).join("")}</ol>`;
  else if (v === 2)
    body = `<ul class="v2">${it.map((s, i) => `<li>${img(i)}<div class="v2__t"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div><b>${s.price ? esc(s.price) : "Ask us"}</b></li>`).join("")}</ul>`;
  else if (v === 3)
    body = `<ul class="v3">${it.map((s, i) => `<li><div class="v3__pic">${img(i)}</div><div class="v3__t"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${price(s)}</div></li>`).join("")}</ul>`;
  else if (v === 4)
    body = `<ul class="v4">${it.map((s, i) => `<li><div class="v4__pic">${img(i)}<span class="n">${i + 1}</span></div><div class="v4__t"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${price(s)}</div></li>`).join("")}</ul>`;
  else
    body = `<ul class="v0">${it.map((s, i) => `<li><div class="v0__pic">${img(i)}</div><div class="v0__t"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${price(s)}</div></li>`).join("")}</ul>`;
  return `<section class="section services sv${v}" id="services"><div class="wrap">${head}${body}</div></section>`;
}

function contact(d, c, wa) {
  const map = `https://www.google.com/maps?q=${encodeURIComponent(d.contact.mapQuery)}&output=embed`;
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d.contact.mapQuery)}`;
  const frame = `<iframe class="map" src="${map}" title="Map to ${esc(d.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const hours = `<ul class="hours">${d.contact.hours.map((h) => `<li><span>${esc(h.d)}</span><b>${esc(h.t)}</b></li>`).join("")}</ul>`;
  const head = `<p class="kicker">Contact</p><h2 class="h2">${esc(d.contact.h2)}</h2>`;
  const buttons = `<div class="actions">
      <a class="btn btn--main" href="${wa}" target="_blank" rel="noopener">${ICON.wa}<span>WhatsApp us</span></a>
      <a class="btn btn--line" href="${TEL}">${ICON.call}<span>Call now</span></a>
      <a class="btn btn--line" href="${dir}" target="_blank" rel="noopener">${ICON.pin}<span>Get directions</span></a>
    </div>`;
  if (c === 1)
    return `<section class="contact c1" id="contact">${frame}<div class="wrap"><div class="c1__card">${head}<ul class="info"><li>${ICON.pin}<div><b>Address</b><span>${esc(d.contact.address)}</span></div></li><li>${ICON.clock}<div style="flex:1"><b>Opening hours</b>${hours}</div></li><li>${ICON.call}<div><b>Phone and WhatsApp</b><span>${PHONE}</span></div></li></ul>${buttons}</div></div></section>`;
  if (c === 2)
    return `<section class="section contact c2" id="contact"><div class="wrap"><div class="c2__head">${head}</div><ul class="c2__boxes"><li>${ICON.pin}<b>Address</b><span>${esc(d.contact.address)}</span></li><li>${ICON.clock}<b>Opening hours</b>${hours}</li><li>${ICON.call}<b>Phone and WhatsApp</b><span>${PHONE}</span></li></ul>${buttons}${frame}</div></section>`;
  return `<section class="section contact c0" id="contact"><div class="wrap"><div>${head}<ul class="info"><li>${ICON.pin}<div><b>Address</b><span>${esc(d.contact.address)}</span></div></li><li>${ICON.clock}<div style="flex:1"><b>Opening hours</b>${hours}</div></li><li>${ICON.call}<div><b>Phone and WhatsApp</b><span>${PHONE}</span></div></li></ul>${buttons}</div>${frame}</div></section>`;
}

// ---------------------------------------------------------------- page

function page(d, L) {
  const t = d.theme;
  const wa = `${WA}?text=${encodeURIComponent(`Hello, I saw the ${d.name} Care plan sample website and want one like it for my business.`)}`;
  const slides = slidesFor(d);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.seo.title)}</title>
<meta name="description" content="${esc(d.seo.description)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="${esc(t.bg)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${esc(t.fontsHref)}" rel="stylesheet">
<style>
:root{
  --accent:${t.accent};--accent-dark:${t.accentDark};--soft:${t.soft};--bg:${t.bg};--ink:${t.ink};--muted:${t.muted};
  --line:rgba(0,0,0,.1);--display:${t.display};--body:${t.body};--dw:${displayWeight(t)};
  --wrap:1560px;--gutter:clamp(1.25rem,4vw,4rem);--sy:clamp(3.5rem,8vw,6rem);
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:110px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:1.02rem;line-height:1.7;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block;height:auto}
a{color:inherit}
h1,h2,h3{margin:0;font-family:var(--display);font-weight:var(--dw);line-height:1.12;letter-spacing:-.005em}
p,figure{margin:0}
ul,ol{margin:0;padding:0;list-style:none}
button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.wrap{max-width:var(--wrap);margin-inline:auto;padding-inline:var(--gutter)}
.section{padding-block:var(--sy)}
.kicker{font-size:.78rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}
.h2{margin-top:.6rem;font-size:clamp(1.9rem,4vw,2.8rem)}
.lead{margin-top:1rem;color:var(--muted);max-width:72ch}
.lead p+p{margin-top:1rem}

/* plan strip */
.plan-strip{background:#111;color:#eee;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:.8rem}
.plan-strip .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.4rem 1rem;padding-block:.55rem}
.plan-strip b{color:#fff}
.plan-strip .tag{display:inline-block;background:#16a34a;color:#fff;font-weight:700;border-radius:999px;padding:.15rem .6rem;margin-right:.5rem;font-size:.72rem;letter-spacing:.04em}
.plan-strip nav{display:flex;gap:.9rem;flex-wrap:wrap}
.plan-strip a{color:#fff;text-decoration:underline;text-underline-offset:3px}

/* header */
.header{position:sticky;top:0;z-index:50;background:var(--bg);border-bottom:1px solid var(--line);box-shadow:0 6px 18px -14px rgba(0,0,0,.35)}
.header .wrap,.plan-strip .wrap{max-width:none;padding-inline:clamp(1.25rem,4vw,4rem)}
.header .wrap{display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:72px}
.brand{display:flex;align-items:center;gap:.7rem;text-decoration:none;line-height:1.1;min-width:0}
.mark{display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:50%;background:var(--accent);color:#fff;font-family:var(--display);font-weight:var(--dw);font-size:1.15rem;letter-spacing:.02em}
.brand__t{min-width:0}
.brand b{display:block;font-family:var(--display);font-weight:var(--dw);font-size:1.35rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.brand small{display:block;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nav{display:flex;gap:1.8rem}
.nav a{text-decoration:none;font-weight:500;font-size:.97rem;padding:.4rem 0;border-bottom:2px solid transparent}
.nav a:hover{border-color:var(--accent)}
.hicons{display:flex;gap:.55rem;flex:none}
.hi{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:#fff;text-decoration:none}
.hi svg{width:21px;height:21px}
.hi--call{background:var(--accent)}
.hi--wa{background:#25D366}
@media (max-width:820px){
  .header .wrap{flex-wrap:wrap;min-height:0;padding-block:.6rem 0;gap:.6rem}
  .brand{flex:1}
  .mark{width:40px;height:40px;font-size:1rem}
  .brand b{font-size:1.12rem}
  .hi{width:40px;height:40px}
  .nav{order:3;width:100%;justify-content:space-between;gap:.5rem;border-top:1px solid var(--line)}
  .nav a{font-size:.92rem;padding:.6rem 0}
  .plan-strip{font-size:.74rem}.plan-strip .made,.plan-strip .cmp{display:none}
}

/* buttons */
.actions{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.8rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:50px;padding:.75rem 1.5rem;border-radius:12px;font-weight:600;text-decoration:none;border:2px solid var(--accent);transition:.2s}
.btn svg{width:19px;height:19px;flex:none}
.btn--main{background:var(--accent);color:#fff}
.btn--main:hover{background:var(--accent-dark);border-color:var(--accent-dark)}
.btn--line{color:var(--accent);background:transparent}
.btn--line:hover{background:var(--soft)}

/* slider */
.slider{position:relative;overflow:hidden}
.slide{position:absolute;inset:0;opacity:0;transition:opacity .9s ease}
.slide.on{opacity:1}
.slide img{width:100%;height:100%;object-fit:cover;object-position:center 35%}
.arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.88);color:#111;box-shadow:0 6px 16px -6px rgba(0,0,0,.4)}
.arrow svg{width:22px;height:22px}
.arrow.prev{left:14px}.arrow.next{right:14px}
.dots{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:3;display:flex;gap:8px}
.dot{width:10px;height:10px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.55)}
.dot.on{background:#fff;width:26px;border-radius:6px}

/* hero */
.eyebrow{display:inline-block;background:var(--soft);color:var(--accent-dark);font-weight:600;font-size:.82rem;border-radius:999px;padding:.35rem .9rem;margin-bottom:1.1rem}
.hero h1{font-size:clamp(2.4rem,5.6vw,4.6rem)}
.hero__p{margin-top:1.1rem;font-size:1.15rem;color:var(--muted);max-width:64ch}
.full{position:relative;min-height:min(86vh,720px);display:flex;color:#fff;overflow:hidden}
.full .slider{position:absolute;inset:0}
.full .slider::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none}
.full .wrap{position:relative;z-index:4;width:100%;pointer-events:none}
.full .hero__text,.full .hero__card{pointer-events:auto}
.full h1{color:#fff}
.full .hero__p{color:rgba(255,255,255,.9)}
.full .btn--line{color:#fff;border-color:rgba(255,255,255,.8)}
.full .btn--line:hover{background:rgba(255,255,255,.12)}
.s0{align-items:flex-end}
.s0 .slider::after{background:linear-gradient(180deg,rgba(0,0,0,.05) 25%,rgba(0,0,0,.8))}
.s0 .wrap{padding-block:4rem 4.5rem}
.s0 .hero__text{max-width:960px}
.s1{align-items:center;text-align:center}
.s1 .slider::after{background:rgba(0,0,0,.55)}
.s1 .hero__text{max-width:1040px;margin-inline:auto}
.s1 .hero__p{margin-inline:auto}
.s1 .actions{justify-content:center}
.s1 .eyebrow,.s2 .eyebrow{background:rgba(255,255,255,.16);color:#fff}
.s2{align-items:center}
.s2 .slider::after{background:linear-gradient(90deg,rgba(0,0,0,.82) 0%,rgba(0,0,0,.55) 45%,rgba(0,0,0,.05) 80%)}
.s2 .hero__text{max-width:820px;border-left:4px solid var(--accent);padding-left:clamp(1rem,3vw,2rem)}
.s3{align-items:center}
.s3 .slider::after{background:linear-gradient(270deg,rgba(0,0,0,.8) 0%,rgba(0,0,0,.55) 45%,rgba(0,0,0,.08) 85%)}
.s3 .wrap{display:flex;justify-content:flex-end}
.hero__card{max-width:680px;background:transparent;color:#fff;padding-block:clamp(1.6rem,4vw,2.6rem);margin-block:3rem}
.full .hero__card h1{color:#fff;font-size:clamp(2.1rem,4.4vw,3.6rem);text-shadow:0 2px 18px rgba(0,0,0,.35)}
.full .hero__card .hero__p{color:rgba(255,255,255,.92)}
.s3 .eyebrow{background:rgba(255,255,255,.16);color:#fff}
.full .hero__card .btn--line{color:#fff;border-color:rgba(255,255,255,.8)}
.s3 .arrow{top:auto;bottom:16px;transform:none}.s3 .arrow.prev{left:24px}.s3 .arrow.next{left:76px;right:auto}.s3 .dots{left:auto;right:24px;transform:none}
@media (max-width:860px){
  .full{min-height:78vh}
  .s0 .wrap,.s1 .wrap,.s2 .wrap{padding-block:5rem 4rem}
  .s1 .hero__text{text-align:left}.s1 .actions{justify-content:flex-start}
  .s2 .slider::after{background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.8))}
  .s0 .arrow,.s1 .arrow,.s2 .arrow{top:24px;transform:none;width:38px;height:38px}
  .s3{flex-direction:column;align-items:stretch;min-height:0}
  .s3 .slider{position:relative;height:64vw;min-height:280px}
  .s3 .wrap{justify-content:center}
  .s3 .hero__card{margin-top:0;margin-bottom:1.5rem;max-width:none;color:var(--ink)}
  .full.s3 .hero__card h1{color:var(--ink);text-shadow:none}.full.s3 .hero__card .hero__p{color:var(--muted)}
  .s3 .eyebrow{background:var(--soft);color:var(--accent-dark)}.full.s3 .hero__card .btn--line{color:var(--accent);border-color:var(--accent)}
  .s3 .slider::after{background:none}
  .s3 .arrow{top:40%;bottom:auto;transform:translateY(-50%)}.s3 .arrow.prev{left:14px}.s3 .arrow.next{left:auto;right:14px}.s3 .dots{left:50%;right:auto;bottom:3.6rem;transform:translateX(-50%)}
  .hero h1{font-size:clamp(2rem,8.5vw,2.6rem)}
}

/* about */
.about img{width:100%;object-fit:cover;border-radius:22px}
.a0 .wrap{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(2rem,5vw,4.5rem);align-items:center}
.a0 img{aspect-ratio:1/1}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:.8rem;margin-top:1.8rem}
.facts li{background:var(--soft);border-radius:14px;padding:1rem}
.facts b{display:block;font-family:var(--display);font-weight:var(--dw);font-size:1.6rem;color:var(--accent-dark);line-height:1.1}
.facts span{display:block;font-size:.85rem;color:var(--muted);margin-top:.25rem}
.a1__grid{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(2rem,5vw,4.5rem);align-items:center}
.a1 img{aspect-ratio:4/3.2}
.numstrip{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-top:clamp(2rem,5vw,3rem);border-top:2px solid var(--ink);border-bottom:1px solid var(--line)}
.numstrip li{padding:1.3rem 1rem 1.3rem 0}
.numstrip li+li{border-left:1px solid var(--line);padding-left:1.4rem}
.numstrip b{display:block;font-family:var(--display);font-weight:var(--dw);font-size:clamp(2rem,4vw,2.8rem);color:var(--accent);line-height:1}
.numstrip span{display:block;color:var(--muted);font-size:.9rem;margin-top:.4rem}
.a2{text-align:center}
.a2__text{max-width:1040px;margin-inline:auto}
.a2 .lead{margin-inline:auto}
.a2 .numstrip{text-align:center;border-top-color:var(--accent)}
.a2 .numstrip li{padding-inline:1rem}
.a2__pic{margin-top:clamp(2rem,5vw,3rem)}
.a2__pic img{aspect-ratio:21/8}
.a3 .wrap{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(2.5rem,6vw,5rem);align-items:center}
.a3__pic{position:relative;padding:0 1.4rem 1.4rem 0}
.a3__pic::before{content:"";position:absolute;inset:1.4rem 0 0 1.4rem;background:var(--accent);border-radius:22px}
.a3__pic img{position:relative;aspect-ratio:4/4.6}
.ticks{margin-top:1.6rem;display:grid;gap:.7rem}
.ticks li{display:flex;gap:.7rem;align-items:flex-start}
.ticks svg{width:22px;height:22px;flex:none;color:#fff;background:var(--accent);border-radius:50%;padding:4px;margin-top:.15rem}
@media (max-width:860px){.a0 .wrap,.a1__grid,.a3 .wrap{grid-template-columns:1fr}.a0 img,.a1 img{aspect-ratio:4/3}.a2__pic img{aspect-ratio:4/3}.a3__pic img{aspect-ratio:4/3}.numstrip li+li{border-left:0;padding-left:0}.a2 .numstrip li{padding-inline:0}}

/* services */
.services h3{font-size:1.25rem}
.services .price{margin-top:.5rem;color:var(--accent-dark);font-weight:700}
.services li p:not(.price){margin-top:.4rem;color:var(--muted);font-size:.96rem}
.services img{width:100%;height:100%;object-fit:cover}
.sv0{background:var(--soft)}
.v0{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1rem;margin-top:2.4rem}
.v0 li{background:var(--bg);border-radius:18px;overflow:hidden;border:1px solid var(--line);display:flex;flex-direction:column}
.v0__pic{aspect-ratio:4/3}
.v0__t{padding:1.2rem 1.3rem 1.4rem}
.v1{display:grid;grid-template-columns:1fr 1fr;column-gap:3rem;margin-top:2.2rem}
.v1 li{display:flex;gap:1.2rem;padding-block:1.4rem;border-top:1px solid var(--line);align-items:flex-start}
.v1__pic{position:relative;flex:none;width:132px;aspect-ratio:1/1;border-radius:16px;overflow:hidden}
.v1 .n{position:absolute;left:8px;top:8px;background:var(--accent);color:#fff;font-weight:700;font-size:.8rem;border-radius:8px;padding:.15rem .45rem}
.sv2{background:var(--soft)}
.v2{margin-top:2.2rem;background:var(--bg);border-radius:20px;padding:.5rem clamp(1rem,3vw,2rem);box-shadow:0 20px 40px -30px rgba(0,0,0,.4)}
.v2 li{display:flex;align-items:center;gap:1.2rem;padding-block:1.1rem;border-bottom:1px dashed var(--line)}
.v2 li:last-child{border-bottom:0}
.v2 img{flex:none;width:78px;height:78px;border-radius:50%}
.v2__t{flex:1;min-width:0}
.v2 b{flex:none;color:var(--accent-dark);font-size:1.02rem;text-align:right;max-width:34%}
.v3{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-top:2.2rem}
.v3 li{display:flex;background:var(--soft);border-radius:18px;overflow:hidden;border-left:5px solid var(--accent)}
.v3__pic{flex:none;width:40%;min-height:170px}
.v3__t{padding:1.2rem 1.3rem}
.sv4{background:var(--ink);color:#fff}
.sv4 .kicker{color:var(--soft)}
.sv4 .lead,.sv4 li p:not(.price){color:rgba(255,255,255,.75)}
.sv4 .price{color:var(--soft)}
.v4{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1rem;margin-top:2.4rem}
.v4 li{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-radius:18px;overflow:hidden}
.v4__pic{position:relative;aspect-ratio:16/10;overflow:visible}
.v4 .n{position:absolute;left:12px;bottom:-18px;display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:var(--accent);color:#fff;font-weight:700}
.v4__t{padding:1.8rem 1.4rem 1.5rem}
@media (max-width:960px){.v0,.v4{grid-template-columns:repeat(2,1fr)}.v3{grid-template-columns:1fr}}
@media (max-width:640px){
  .v0,.v1,.v4{grid-template-columns:1fr}
  .v1__pic{width:96px}
  .v2 li{flex-wrap:wrap}.v2 img{width:60px;height:60px}.v2 b{max-width:none;text-align:left;width:100%;padding-left:calc(60px + 1.2rem)}
  .v3 li{flex-direction:column}.v3__pic{width:100%;aspect-ratio:16/10;min-height:0}
}

/* contact */
.info{margin-top:1.6rem;display:grid;gap:1.1rem}
.info>li{display:flex;gap:.9rem}
.info svg{width:22px;height:22px;flex:none;color:var(--accent);margin-top:.2rem}
.info b{display:block}
.info span{color:var(--muted)}
.hours{display:grid;gap:.25rem;margin-top:.3rem;width:100%}
.hours li{display:flex;justify-content:space-between;gap:1rem;border-bottom:1px dashed var(--line);padding-block:.25rem;font-size:.95rem}
.hours li span{color:var(--muted)}
.map{display:block;width:100%;border:0;background:var(--soft)}
.c0 .wrap{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(2rem,5vw,4rem);align-items:stretch}
.c0 .map{min-height:400px;height:100%;border-radius:22px}
.c1{display:grid}
.c1>.map,.c1>.wrap{grid-area:1/1}
.c1 .map{height:100%;min-height:560px}
.c1 .wrap{position:relative;width:100%;display:flex;align-items:center;padding-block:var(--sy);pointer-events:none}
.c1__card{pointer-events:auto;max-width:600px;background:var(--bg);border-radius:22px;padding:clamp(1.5rem,3vw,2.3rem);box-shadow:0 30px 60px -25px rgba(0,0,0,.45)}
.c2__head{text-align:center}
.c2__boxes{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:2rem}
.c2__boxes>li{background:var(--soft);border-radius:18px;padding:1.4rem;display:flex;flex-direction:column;gap:.35rem}
.c2__boxes svg{width:28px;height:28px;color:var(--accent);margin-bottom:.4rem}
.c2__boxes span{color:var(--muted)}
.c2 .actions{justify-content:center}
.c2 .map{height:380px;border-radius:22px;margin-top:2rem}
@media (max-width:860px){
  .c0 .wrap,.c2__boxes{grid-template-columns:1fr}.c0 .map{min-height:300px}
  .c1{display:block}.c1 .map{height:300px;min-height:0}.c1 .wrap{display:block;padding-block:0 var(--sy)}.c1__card{margin-top:-2rem;position:relative;max-width:none}
}

/* footer */
.footer{background:var(--ink);color:rgba(255,255,255,.78);padding-block:2.6rem;font-size:.92rem}
.footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem 2rem}
.footer b{color:#fff;font-family:var(--display);font-weight:var(--dw);font-size:1.25rem}
.footer a{color:#fff}
.footer__note{width:100%;border-top:1px solid rgba(255,255,255,.15);padding-top:1.2rem;font-size:.84rem}

/* floating buttons */
.float{position:fixed;right:16px;bottom:16px;z-index:60;display:flex;flex-direction:column;gap:10px}
.float a,.float button{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;color:#fff;box-shadow:0 10px 24px -8px rgba(0,0,0,.45);border:0}
.float svg{width:26px;height:26px}
.float .f-wa{background:#25D366}
.float .f-call{background:var(--accent)}
.float .f-up{background:#222;width:44px;height:44px;justify-self:center;opacity:0;pointer-events:none;transition:.25s}
.float .f-up.on{opacity:1;pointer-events:auto}
.float .f-up svg{width:20px;height:20px}
@media (prefers-reduced-motion:reduce){.slide{transition:none}html{scroll-behavior:auto}}
</style>
</head>
<body>

<div class="plan-strip"><div class="wrap">
  <p><span class="tag">CARE PLAN SAMPLE</span>One-page website: <b>${CARE.website}</b> + <b>${CARE.monthly}/month</b><span class="made">. Made by <a href="https://www.nexvoratechnologies.co.in/">Nexvora Technologies</a></span></p>
  <nav aria-label="Sample links"><a href="/demo/${d.slug}">See the Grow plan version</a><a class="cmp" href="/price#plans">Compare plans</a><a href="/demos">All samples</a></nav>
</div></div>
<script>
// Opened from Nexvora's services page (/offer) with ?basic: show that
// page's basic website price instead of the Care plan price, and link back.
if(location.search.indexOf("basic")>-1){var ps=document.querySelector(".plan-strip p"),pn=document.querySelector(".plan-strip nav");ps.innerHTML='<span class="tag">SAMPLE WEBSITE</span>One-page website: <b>₹3,000</b> + <b>₹399/month</b>';pn.innerHTML=window.top!==window.self?"":'<a href="/offer">Back to Nexvora</a>';document.addEventListener("DOMContentLoaded",function(){var fn=document.querySelector(".footer__note");if(fn)fn.innerHTML='This is a sample website made by <a href="/offer">Nexvora Technologies</a>. The business, address and prices are examples.'})}
</script>

${header(d, wa)}

<main id="main">
${hero(d, L.s, slides, wa)}
${about(d, L.a)}
${services(d, L.v, serviceImages(d, slides))}
${contact(d, L.c, wa)}
</main>

<footer class="footer"><div class="wrap">
  <div><b>${esc(d.name)}</b><p>${esc(d.contact.address)}</p></div>
  <p>Call or WhatsApp: <a href="${TEL}">${PHONE}</a></p>
  <p class="footer__note">This is a sample website made by <a href="https://www.nexvoratechnologies.co.in/">Nexvora Technologies</a> to show the Care plan. The business, address and prices are examples. <a href="/demo/${d.slug}">See the Grow plan version</a>.</p>
</div></footer>

<div class="float">
  <button class="f-up" type="button" aria-label="Back to top">${ICON.up}</button>
</div>
<script>
(function(){
  var u=document.querySelector(".f-up");
  addEventListener("scroll",function(){u.classList.toggle("on",scrollY>700)},{passive:true});
  u.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})});
  document.querySelectorAll("[data-slider]").forEach(function(s){
    var sl=s.querySelectorAll(".slide"),dt=s.querySelectorAll(".dot"),i=0,t;
    function go(n){sl[i].classList.remove("on");dt[i].classList.remove("on");i=(n+sl.length)%sl.length;sl[i].classList.add("on");dt[i].classList.add("on")}
    function play(){clearInterval(t);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)t=setInterval(function(){go(i+1)},5000)}
    s.querySelector(".prev").onclick=function(){go(i-1);play()};
    s.querySelector(".next").onclick=function(){go(i+1);play()};
    dt.forEach(function(d,n){d.onclick=function(){go(n);play()}});
    s.addEventListener("mouseenter",function(){clearInterval(t)});
    s.addEventListener("mouseleave",play);
    play();
  });
})();
</script>
<script src="/nx/nx-sample.js" defer></script>
</body>
</html>
<!-- layout h${L.h} s${L.s} a${L.a} v${L.v} c${L.c} -->
`;
}

function check(d, slug) {
  const need = ["name", "short", "theme", "hero", "about", "services", "contact", "seo"];
  for (const k of need) if (!d[k]) throw new Error(`${slug}: missing ${k}`);
  if (d.slug !== slug) throw new Error(`${slug}: slug field is ${d.slug}`);
  for (const img of [d.hero.photo, d.about.photo, ...(d.hero.slides || []).map((s) => s.photo)]) {
    if (!img.startsWith(`/demo/${slug}/`)) throw new Error(`${slug}: photo outside its folder: ${img}`);
    if (!fs.existsSync(path.join(ROOT, "public", img))) throw new Error(`${slug}: missing photo ${img}`);
  }
  const text = JSON.stringify(d).toLowerCase();
  for (const bad of ["google rating", "google review", "lorem", "_here"]) {
    if (text.includes(bad)) throw new Error(`${slug}: contains "${bad}"`);
  }
}

const only = process.argv.slice(2);
const all = fs
  .readdirSync(DATA)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8")));
const layouts = assignLayouts(all);
let n = 0;
for (const d of all) {
  if (only.length && !only.includes(d.slug)) continue;
  check(d, d.slug);
  const slides = slidesFor(d);
  if (slides.length < 3) throw new Error(`${d.slug}: only ${slides.length} photos for the slider`);
  const out = path.join(ROOT, "public/demo", d.slug, "care");
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, "index.html"), page(d, layouts[d.slug]));
  n++;
}
console.log(`Built ${n} Care sample${n === 1 ? "" : "s"}.`);
