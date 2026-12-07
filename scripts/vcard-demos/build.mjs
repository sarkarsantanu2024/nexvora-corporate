// Builds a digital visiting card (v-card) sample for every demo that has a
// Care plan sample, from the same data: scripts/care-demos/data/<slug>.json.
//
//   node scripts/vcard-demos/build.mjs            all of them
//   node scripts/vcard-demos/build.mjs salon gym  just these
//
// Output: public/demo/<slug>/card/index.html, served at /demo/<slug>/card.
// Everything on the card comes in English, Bengali and Hindi. The Bengali and
// Hindi for each business (kind, tagline, services, prices, timings) is in
// scripts/vcard-demos/i18n/<slug>.json; the name and address stay in English.
// Every button goes to Nexvora's own WhatsApp and phone, as on every demo.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DATA = path.join(ROOT, "scripts/care-demos/data");
const I18N = path.join(ROOT, "scripts/vcard-demos/i18n");
const SITE = "https://www.nexvoratechnologies.co.in";
// Made-up number (2026-12-07): real people phoned the demos. The strip
// below keeps Nexvora's real number; /nx/nx-sample.js explains the rest.
const PH = "911234567890";

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const T = {
  en: {
    call: "Call", map: "Map", site: "Website",
    whatH: "What we offer", whatP: "Tap any one to ask on WhatsApp.",
    hoursH: "Timings", addrL: "Address",
    saveH: "Save our number", saveP: "Scan with your phone camera and our number is saved.",
    note: "Sample card. The business, name, address and timings are made up.",
    shareWa: "Send on WhatsApp", shareMore: "Share link", linkCopied: "Link copied. Paste it in any chat.",
    numL: "Send this card to: WhatsApp number", numPh: "10-digit mobile number", send: "Send",
    pick: "Or choose from my WhatsApp chats", bad: "Please write a 10-digit mobile number.", close: "Close",
    ask: "Hello, I saw your card. I want to ask about {s}.",
    shareText: "{n}. See our services, prices and timings here:",
  },
  bn: {
    call: "কল", map: "ম্যাপ", site: "ওয়েবসাইট",
    whatH: "আমাদের কাজ", whatP: "যেকোনোটায় ট্যাপ করে WhatsApp-এ জিজ্ঞেস করুন।",
    hoursH: "সময়", addrL: "ঠিকানা",
    saveH: "নম্বর সেভ করুন", saveP: "ফোনের ক্যামেরা দিয়ে স্ক্যান করুন, আমাদের নম্বর সেভ হয়ে যাবে।",
    note: "এটা স্যাম্পল কার্ড। ব্যবসা, নাম, ঠিকানা আর সময় বানানো।",
    shareWa: "WhatsApp-এ পাঠান", shareMore: "লিংক শেয়ার করুন", linkCopied: "লিংক কপি হয়েছে। যেকোনো চ্যাটে পেস্ট করুন।",
    numL: "কার্ডটা কাকে পাঠাবেন? WhatsApp নম্বর লিখুন", numPh: "১০ সংখ্যার মোবাইল নম্বর", send: "পাঠান",
    pick: "অথবা WhatsApp-এর চ্যাট থেকে বেছে নিন", bad: "১০ সংখ্যার মোবাইল নম্বর লিখুন।", close: "বন্ধ করুন",
    ask: "নমস্কার, আপনার কার্ড দেখলাম। {s} নিয়ে জানতে চাই।",
    shareText: "{n}। আমাদের কাজ, দাম আর সময় এখানে দেখুন:",
  },
  hi: {
    call: "कॉल", map: "मैप", site: "वेबसाइट",
    whatH: "हमारी सेवाएँ", whatP: "किसी पर भी टैप करके WhatsApp पर पूछें।",
    hoursH: "समय", addrL: "पता",
    saveH: "नंबर सेव करें", saveP: "फ़ोन के कैमरे से स्कैन करें, हमारा नंबर सेव हो जाएगा।",
    note: "यह सैंपल कार्ड है। बिज़नेस, नाम, पता और समय बनाए हुए हैं।",
    shareWa: "WhatsApp पर भेजें", shareMore: "लिंक शेयर करें", linkCopied: "लिंक कॉपी हो गया। किसी भी चैट में पेस्ट करें।",
    numL: "कार्ड किसे भेजना है? WhatsApp नंबर लिखें", numPh: "10 अंकों का मोबाइल नंबर", send: "भेजें",
    pick: "या WhatsApp की चैट में से चुनें", bad: "10 अंकों का मोबाइल नंबर लिखें।", close: "बंद करें",
    ask: "नमस्ते, आपका कार्ड देखा। {s} के बारे में पूछना है।",
    shareText: "{n}। हमारी सेवाएँ, दाम और समय यहाँ देखें:",
  },
};

const initials = (name) =>
  name.replace(/[^A-Za-z ]/g, " ").split(/\s+/).filter((w) => w && !/^(and|of|the|&)$/i.test(w))
    .slice(0, 2).map((w) => w[0].toUpperCase()).join("");

const ICON = {
  call: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  wa: '<path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/><path d="M9 9.5c.5 2 2 3.5 4.5 4.5l1-1.2 2 .8"/>',
  map: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${ICON[k]}</svg>`;

function page(d) {
  const th = d.theme;
  const card = `${SITE}/demo/${d.slug}/card`;
  const items = d.services.items.map((i) => ({ t: i.t, p: i.price || "" }));
  const vcf = `BEGIN:VCARD\nVERSION:3.0\nFN:${d.name} (sample)\nTEL;TYPE=CELL:+${PH}\nURL:${card}\nEND:VCARD`;
  const tr = JSON.parse(fs.readFileSync(path.join(I18N, d.slug + ".json"), "utf8"));
  const C = { en: { short: d.short, tag: d.hero.h1, items, hours: d.contact.hours }, bn: tr.bn, hi: tr.hi };
  for (const L of ["bn", "hi"]) {
    if (C[L].items.length !== items.length || C[L].hours.length !== d.contact.hours.length)
      throw new Error(d.slug + ": " + L + " translation does not match the data");
  }
  const biz = { name: d.name, C };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.name)} | Sample digital visiting card</title>
<meta name="description" content="A sample digital visiting card for ${esc(d.name)}, a made-up business, by Nexvora Technologies.">
<meta name="robots" content="noindex">
<meta property="og:title" content="${esc(d.name)}">
<meta property="og:description" content="${esc(d.short)}. Sample digital visiting card by Nexvora Technologies.">
<meta property="og:image" content="${SITE}${esc(d.hero.photo)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="${esc(th.fontsHref)}" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Hind:wght@400;600&family=Hind+Siliguri:wght@400;600&display=swap" rel="stylesheet">
<style>
/* Built by scripts/vcard-demos/build.mjs. Edit the script, not this file. */
:root{--bg:${th.bg};--ink:${th.ink};--mut:${th.muted};--acc:${th.accent};--deep:${th.accentDark};--soft:${th.soft};--line:rgba(0,0,0,.09);
 --head:${th.display};--body:${th.body}}
:root[lang=bn]{--body:"Hind Siliguri",system-ui,sans-serif}
:root[lang=hi]{--body:"Hind",system-ui,sans-serif}
[hidden]{display:none!important}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 var(--body);overflow-x:clip}
h1,h2{font-family:var(--head);line-height:1.15;margin:0}
:root[lang=bn] h2,:root[lang=hi] h2{font-family:var(--body);font-weight:600}
.strip{background:#1d1a16;color:#fff;font-size:13px;text-align:center;padding:8px 14px}
.strip a{color:#fde68a;font-weight:600}
.wrap{max-width:460px;margin:0 auto;padding:16px 14px 40px;position:relative}
.hero{border-radius:22px;overflow:hidden;background:var(--deep);color:#fff;box-shadow:0 18px 40px -18px rgba(0,0,0,.45)}
.cover{height:160px;background:url("${esc(d.hero.photo)}") center/cover;position:relative}
.tools{position:absolute;right:12px;top:12px;display:flex;align-items:center;gap:8px}
.iconbtn{width:36px;height:36px;flex:none;display:grid;place-items:center;border-radius:50%;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.45);color:#fff;cursor:pointer;padding:0}
.iconbtn svg{width:18px;height:18px}
.iconbtn.wa{background:#25D366;border-color:#25D366}
.lang{position:relative}
.lang select{appearance:none;-webkit-appearance:none;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:30px;padding:7px 28px 7px 12px;font:600 14px var(--body)}
.lang select option{color:#111;background:#fff}
.lang::after{content:"";position:absolute;right:11px;top:50%;width:7px;height:7px;border-right:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-70%) rotate(45deg);pointer-events:none}
.sharebox{position:absolute;left:14px;right:14px;top:74px;z-index:5;background:#fff;color:var(--ink);border-radius:16px;padding:14px;box-shadow:0 16px 40px rgba(0,0,0,.3)}
.sharebox label{display:block;font-weight:600;font-size:15px;margin-bottom:8px;padding-right:30px}
.sharebox .row{display:flex;gap:8px}
.sharebox input{flex:1;font:16px var(--body);padding:10px 12px;border:1.5px solid #cfc8bd;border-radius:10px}
.sharebox button.send{background:#25D366;color:#063;border:0;border-radius:10px;padding:0 16px;font:700 15px var(--body);cursor:pointer}
.sharebox .err{color:#b91c1c;font-size:14px;margin:6px 0 0}
.sharebox .pick{display:inline-block;margin-top:10px;font-size:14px;color:var(--deep);font-weight:600}
.sharebox .x{position:absolute;right:8px;top:8px;width:30px;height:30px;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--mut)}
#shareMsg{position:absolute;right:14px;top:74px;z-index:5;max-width:240px;font-size:13px;color:#fff;background:rgba(0,0,0,.75);padding:6px 10px;border-radius:8px}
#shareMsg:empty{display:none}
.body{padding:0 20px 20px}
.logo{width:88px;height:88px;border-radius:22px;background:var(--acc);border:4px solid var(--deep);margin-top:-44px;position:relative;display:grid;place-items:center;font:700 32px/1 var(--head);color:#fff}
.hero h1{font-size:28px;margin-top:10px}
.hero .who{opacity:.85;font-size:15px}
.hero .tag{margin:8px 0 0;font-size:15px}
.acts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px}
.acts a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:62px;border-radius:14px;background:rgba(255,255,255,.13);color:#fff;text-decoration:none;font-size:13px;font-weight:600;text-align:center}
.acts a.main{background:#fff;color:var(--deep)}
.acts svg{width:22px;height:22px}
.box{background:#fff;border-radius:18px;padding:18px 16px;margin-top:14px}
.box h2{font-size:22px}
.box>p{margin:4px 0 0;color:var(--mut);font-size:14px}
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
.tiles a{display:flex;flex-direction:column;justify-content:center;gap:2px;background:var(--soft);border-radius:12px;padding:10px 12px;text-decoration:none;color:var(--ink);font-weight:600;font-size:14px;line-height:1.25;min-height:64px}
.tiles small{color:var(--deep);font-weight:600;font-size:13px}
.tiles small:empty{display:none}
.tiles a:last-child:nth-child(odd){grid-column:1/-1}
.hours{list-style:none;margin:10px 0 0;padding:0}
.hours li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid var(--line);font-size:15px}
.hours li b{text-align:right;font-weight:600}
.hours li>span{min-width:5em}
.hours li:first-child{border-top:0}
.qrwrap{display:flex;gap:14px;align-items:center;margin-top:12px}
#qr{background:#fff;padding:8px;border-radius:12px;border:1px solid var(--line);flex:none}
#qr img,#qr canvas{width:120px!important;height:120px!important;display:block}
.qrwrap p{margin:0;font-size:15px}
.note{text-align:center;color:var(--mut);font-size:13px;margin-top:18px}
a:focus-visible,select:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
</style>
</head>
<body>
<div class="strip">Sample digital visiting card by Nexvora Technologies. <a href="${SITE}/demos">See all samples</a> · <a href="https://wa.me/919804243159?text=${encodeURIComponent("I want a digital visiting card like the " + d.name + " sample")}" target="_blank" rel="noopener">Get one like this</a></div>
<div class="wrap">
  <header class="hero">
    <div class="cover">
      <div class="tools">
        <button id="shareWa" class="iconbtn wa" type="button" aria-haspopup="true" aria-expanded="false">${svg("wa")}</button>
        <button id="shareMore" class="iconbtn" type="button">${svg("share")}</button>
        <label class="lang"><select id="lang" aria-label="Language"><option value="en">English</option><option value="bn">বাংলা</option><option value="hi">हिन्दी</option></select></label>
      </div>
    </div>
    <div class="body">
      <div class="logo" aria-hidden="true">${esc(initials(d.name))}</div>
      <h1>${esc(d.name)}</h1>
      <div class="who" id="who">${esc(d.short)}</div>
      <p class="tag" id="tag">${esc(d.hero.h1)}</p>
      <nav class="acts" aria-label="Contact">
        <a class="main" href="tel:+${PH}">${svg("call")}<span data-t="call"></span></a>
        <a id="waAsk" href="#" target="_blank" rel="noopener">${svg("wa")}WhatsApp</a>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(d.contact.mapQuery)}" target="_blank" rel="noopener">${svg("map")}<span data-t="map"></span></a>
        <a href="/demo/${d.slug}">${svg("site")}<span data-t="site"></span></a>
      </nav>
    </div>
  </header>
  <form class="sharebox" id="sharebox" hidden novalidate>
    <button class="x" type="button" id="shareClose">×</button>
    <label for="num" data-t="numL"></label>
    <div class="row"><input id="num" type="tel" inputmode="numeric" autocomplete="tel" maxlength="16"><button class="send" type="submit" data-t="send"></button></div>
    <p class="err" id="numErr" hidden data-t="bad"></p>
    <a class="pick" id="pick" href="#" target="_blank" rel="noopener" data-t="pick"></a>
  </form>
  <div id="shareMsg" aria-live="polite"></div>

  <section class="box">
    <h2 data-t="whatH"></h2>
    <p data-t="whatP"></p>
    <div class="tiles" id="tiles">
${items.map((i, n) => `      <a data-i="${n}" href="#" target="_blank" rel="noopener"><span>${esc(i.t)}</span><small>${esc(i.p)}</small></a>`).join("\n")}
    </div>
  </section>

  <section class="box">
    <h2 data-t="hoursH"></h2>
    <ul class="hours">
${d.contact.hours.map((h) => `      <li data-h><span>${esc(h.d)}</span><b>${esc(h.t)}</b></li>`).join("\n")}
      <li><span data-t="addrL"></span><b>${esc(d.contact.address)}</b></li>
    </ul>
  </section>

  <section class="box">
    <h2 data-t="saveH"></h2>
    <div class="qrwrap"><div id="qr" role="img" aria-label="QR code to save the contact"></div><p data-t="saveP"></p></div>
  </section>

  <p class="note" data-t="note"></p>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<script>
{
const PH="${PH}",CARD=${JSON.stringify(card)},B=${JSON.stringify(biz)};
const T=${JSON.stringify(T)};
const $=id=>document.getElementById(id);
const fill=(s,o)=>s.replace(/\\{(\\w)\\}/g,(_,k)=>o[k]);
const wa=(to,msg)=>"https://wa.me/"+to+"?text="+encodeURIComponent(msg);
const sel=$("lang");
let t;
function render(L){
 t=T[L];document.documentElement.lang=L;
 document.querySelectorAll("[data-t]").forEach(el=>{el.textContent=t[el.dataset.t]});
 $("waAsk").href=wa(PH,fill(t.ask,{s:B.name}));
 const c=B.C[L];$("who").textContent=c.short;$("tag").textContent=c.tag;
 document.querySelectorAll("#tiles a").forEach(a=>{const it=c.items[a.dataset.i];a.firstChild.textContent=it.t;a.lastChild.textContent=it.p;a.href=wa(PH,fill(t.ask,{s:it.t}))});
 document.querySelectorAll("[data-h]").forEach((li,n)=>{li.firstChild.textContent=c.hours[n].d;li.lastChild.textContent=c.hours[n].t});
 $("shareWa").setAttribute("aria-label",t.shareWa);$("shareWa").title=t.shareWa;
 $("shareMore").setAttribute("aria-label",t.shareMore);$("shareMore").title=t.shareMore;
 $("shareClose").setAttribute("aria-label",t.close);
 $("num").placeholder=t.numPh;
 $("pick").href="https://wa.me/?text="+encodeURIComponent(msg());
 $("shareMsg").textContent="";
}
const msg=()=>fill(t.shareText,{n:B.name})+" "+CARD;
let L=new URLSearchParams(location.search).get("lang");
if(!T[L])L="en";
sel.value=L;render(L);
sel.addEventListener("change",()=>render(sel.value));
const box=$("sharebox");
function openBox(on){box.hidden=!on;$("shareWa").setAttribute("aria-expanded",on);$("numErr").hidden=true;if(on){$("shareMsg").textContent="";$("num").focus()}}
$("shareWa").addEventListener("click",()=>openBox(box.hidden));
$("shareClose").addEventListener("click",()=>openBox(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")openBox(false)});
box.addEventListener("submit",e=>{e.preventDefault();
 let n=$("num").value.replace(/\\D/g,"").replace(/^0+/,"");
 if(n.length===10)n="91"+n;
 if(!/^91[6-9]\\d{9}$/.test(n)){$("numErr").hidden=false;$("num").focus();return}
 $("numErr").hidden=true;window.open(wa(n,msg()),"_blank","noopener");openBox(false)});
$("shareMore").addEventListener("click",()=>{openBox(false);const m=$("shareMsg");
 if(navigator.share){navigator.share({title:B.name,text:fill(t.shareText,{n:B.name}),url:CARD}).catch(()=>{});return}
 if(navigator.clipboard){navigator.clipboard.writeText(CARD).then(()=>{m.textContent=t.linkCopied},()=>{m.textContent=CARD})}else{m.textContent=CARD}});
try{new QRCode($("qr"),{text:${JSON.stringify(vcf)},width:120,height:120,colorDark:"#1d1a16",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M})}catch(e){}
}
</script>
<script src="/nx/nx-sample.js" defer></script>
</body>
</html>
`;
}

const only = process.argv.slice(2);
const files = fs.readdirSync(DATA).filter((f) => f.endsWith(".json"))
  .filter((f) => !only.length || only.includes(f.replace(/\.json$/, "")));
for (const f of files) {
  const d = JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8"));
  const out = path.join(ROOT, "public/demo", d.slug, "card");
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, "index.html"), page(d));
}
console.log(`built ${files.length} cards`);
