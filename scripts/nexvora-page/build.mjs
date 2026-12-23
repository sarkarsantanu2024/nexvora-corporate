// Nexvora's own services page. First built 2026-12-07, redesigned the same
// day at Santanu's request: less text, premium look, full-width header,
// wider container, and ONE price only.
//
//   node scripts/nexvora-page/build.mjs
//
// Writes three static pages, one per language, so Google indexes each:
//   public/offer/index.html     English    /offer
//   public/offer/bn/index.html  Bengali    /offer/bn
//   public/offer/hi/index.html  Hindi      /offer/hi
//
// His rules for this page (2026-12-07):
// - The only price shown is the basic website: one page, five sections,
//   ₹3,000 one time + ₹399 a month. No other price anywhere on it. This is
//   deliberately NOT the Care plan price on /price.
// - Other services are cards with 2 or 3 samples each and "ask the price".
// - Bigger work (premium / e-commerce website, custom software, phone app)
//   is "talk to the developer" with his number.
// Unlike every other demo it IS indexed (next.config.mjs leaves it out of the
// noindex header) and it carries the real phone number.
// Website samples link to /demo/<slug>/care?basic, which swaps the Care
// strip for this page's price (see scripts/care-demos/build.mjs).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import os from "node:os";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "public/offer");
const SITE = "https://www.nexvoratechnologies.co.in";
const BASE = "/offer";
const PHONE = "+91 98042 43159";
const TEL = "tel:+919804243159";
const WA_NUM = "919804243159";
const EMAIL = "sarkarsantanu69@gmail.com";
const UDYAM = "UDYAM-WB-10-0214167";
const GA = "G-06RYPVJNB3";
const PRICE = 3000;
const MONTHLY = 399;
const LANGS = ["en", "bn", "hi"];
const IMG = `${BASE}/img`;

// Every one-page sample (/demo/<slug>/care?basic) is shown, found by looking
// for public/demo/*/care/index.html, which scripts/care-demos/build.mjs makes
// for every demo in src/nx/demos. A new demo therefore appears here (card,
// landing page, sitemap) on the next run of:  npm run nx:samples
// The table gives each one its group and kind of business in en / bn / hi; a
// demo missing from it still appears, with English words and a warning.
// Names are read from each sample's <title>. Screens are taken by
// scripts/nexvora-page/shots.mjs whenever one is missing or older than its
// sample (needs the dev server on port 3190, or NX_PORT).
const SAMPLE_META = [
  ["salon", "health", "Beauty parlour", "বিউটি পার্লার", "ब्यूटी पार्लर"],
  ["clinic", "health", "Doctor's clinic", "ডাক্তারের চেম্বার", "डॉक्टर क्लिनिक"],
  ["restaurant", "food", "Restaurant", "রেস্টুরেন্ট", "रेस्टोरेंट"],
  ["coaching", "edu", "Coaching centre", "কোচিং সেন্টার", "कोचिंग सेंटर"],
  ["jewellery", "shop", "Gold jeweller", "সোনার দোকান", "ज्वेलर्स"],
  ["advocate", "pro", "Advocate", "আইনজীবী", "वकील"],
  ["dental", "health", "Dentist", "দাঁতের ডাক্তার", "डेंटिस्ट"],
  ["saree", "shop", "Saree shop", "শাড়ির দোকান", "साड़ी की दुकान"],
  ["play-school", "edu", "Play school", "প্লে স্কুল", "प्ले स्कूल"],
  ["caterer", "food", "Caterer", "ক্যাটারার", "कैटरर"],
  ["gym", "health", "Gym", "জিম", "जिम"],
  ["mobile-shop", "shop", "Mobile shop", "মোবাইলের দোকান", "मोबाइल शॉप"],
  ["tax-consultant", "pro", "Tax consultant", "ট্যাক্স কনসালট্যান্ট", "टैक्स कंसल्टेंट"],
  ["dance", "edu", "Dance school", "নাচের স্কুল", "डांस स्कूल"],
  ["banquet-hall", "food", "Banquet hall", "ব্যাঙ্কোয়েট হল", "बैंक्वेट हॉल"],
  ["pharmacy", "health", "Medicine shop", "ওষুধের দোকান", "दवा दुकान"],
  ["furniture", "shop", "Furniture", "ফার্নিচার", "फर्नीचर"],
  ["real-estate", "pro", "Property dealer", "প্রপার্টি ডিলার", "प्रॉपर्टी डीलर"],
  ["abacus", "edu", "Abacus classes", "অ্যাবাকাস ক্লাস", "अबेकस क्लास"],
  ["photo-studio", "food", "Photo studio", "ফটো স্টুডিও", "फोटो स्टूडियो"],
  ["yoga", "health", "Yoga studio", "যোগ স্টুডিও", "योग स्टूडियो"],
  ["optical", "shop", "Optical shop", "চশমার দোকান", "चश्मे की दुकान"],
  ["travel-agent", "pro", "Travel agent", "ট্রাভেল এজেন্ট", "ट्रैवल एजेंट"],
  ["computer-center", "edu", "Computer centre", "কম্পিউটার সেন্টার", "कंप्यूटर सेंटर"],
  ["event-decorator", "food", "Decorator", "ডেকোরেটার", "डेकोरेटर"],
  ["fashion-jewellery", "shop", "Fashion jewellery", "ফ্যাশন জুয়েলারি", "फैशन ज्वेलरी"],
  ["music-school", "edu", "Music school", "গানের স্কুল", "म्यूज़िक स्कूल"],
  ["toy-shop", "shop", "Toy shop", "খেলনার দোকান", "खिलौने की दुकान"],
  ["drawing", "edu", "Drawing school", "আঁকার স্কুল", "ड्रॉइंग स्कूल"],
  ["idol-maker", "shop", "Idol maker", "প্রতিমা শিল্পী", "मूर्तिकार"],
  ["spoken-english", "edu", "Spoken English", "স্পোকেন ইংলিশ", "स्पोकन इंग्लिश"],
  ["activity-center", "edu", "Kids activity centre", "বাচ্চাদের অ্যাক্টিভিটি সেন্টার", "बच्चों का एक्टिविटी सेंटर"],
];
const careHtml = (slug) => path.join(ROOT, "public/demo", slug, "care/index.html");
const webShot = (slug) => path.join(ROOT, "public/offer/img/web", `${slug}.jpg`);
const careSlugs = fs.readdirSync(path.join(ROOT, "public/demo")).filter((s) => fs.existsSync(careHtml(s)));
for (const s of careSlugs) {
  if (SAMPLE_META.some((m) => m[0] === s)) continue;
  // a demo added after this table was written: English words from its title
  const sub = (fs.readFileSync(careHtml(s), "utf8").match(/<title>[^<|]+\|([^<]+)/) || [, s])[1].replace(/&amp;/g, "&").trim();
  const kind = sub.split(/ in | at |,/)[0].trim();
  console.warn(`! ${s}: not in SAMPLE_META, shown as "${kind}" under Services. Add its group and bn/hi words to scripts/nexvora-page/build.mjs.`);
  SAMPLE_META.push([s, "pro", kind, kind, kind]);
}
const stale = careSlugs.filter((s) => !fs.existsSync(webShot(s)) || fs.statSync(webShot(s)).mtimeMs < fs.statSync(careHtml(s)).mtimeMs);
if (stale.length) {
  console.log(`taking ${stale.length} sample screen(s): ${stale.join(", ")}`);
  try {
    execFileSync(process.execPath, [path.join(ROOT, "scripts/nexvora-page/shots.mjs"), ...stale], { stdio: "inherit" });
  } catch {
    throw new Error("Could not take the sample screens. Start the dev server first (port 3190, or set NX_PORT), then run this again.");
  }
}
const SAMPLES = SAMPLE_META.filter(([slug]) => careSlugs.includes(slug)).map(([slug, g, en, bn, hi]) => {
  const name = fs.readFileSync(careHtml(slug), "utf8").match(/<title>([^<|]+)/)[1].trim().replace(/&amp;/g, "&");
  return { slug, g, name, type: { en, bn, hi } };
});
const GROUPS = ["all", "shop", "health", "edu", "food", "pro"];
// card tint per sample: its brand colour (the most saturated pixel of the
// logo badge, top left of its screen), mixed 86% toward white
for (const s of SAMPLES) {
  const { data, info } = await sharp(path.join(ROOT, "public/offer/img/web", `${s.slug}.jpg`)).extract({ left: 0, top: 0, width: 60, height: 60 }).raw().toBuffer({ resolveWithObject: true });
  let best = [99, 102, 241], top = -1;
  for (let i = 0; i < data.length; i += info.channels) {
    const px = [data[i], data[i + 1], data[i + 2]];
    const sat = Math.max(...px) - Math.min(...px);
    if (sat > top && Math.max(...px) > 40) { top = sat; best = px; }
  }
  const mix = (v, k) => Math.round(v + (255 - v) * k);
  s.tint = `rgb(${best.map((v) => mix(v, 0.86)).join(",")})`;
}

// One landing page per business type and language, so a search such as
// "website for beauty parlour" lands on a page that opens with that sample:
//   /offer/website-for-<url>, /offer/bn/..., /offer/hi/...
// en: [after "your", for the title, what the site shows]
// bn / hi: [possessive used before "website", what the site shows]
const TYPES = {
  salon: { url: "beauty-parlour", en: ["beauty parlour", "Beauty Parlour", "Your rate list, bridal make-up photos, timings and a WhatsApp button to book a chair."], bn: ["বিউটি পার্লারের", "রেট লিস্ট, ব্রাইডাল মেকআপের ছবি, খোলার সময় আর চেয়ার বুক করার WhatsApp বোতাম।"], hi: ["ब्यूटी पार्लर की", "रेट लिस्ट, ब्राइडल मेकअप की फ़ोटो, खुलने का समय और चेयर बुक करने का WhatsApp बटन।"] },
  clinic: { url: "doctor-clinic", en: ["clinic", "Doctors and Clinics", "Your degrees, chamber hours, fees and the way to your chamber on Google Maps."], bn: ["ডাক্তারের চেম্বারের", "আপনার ডিগ্রি, চেম্বারের সময়, ফি আর Google ম্যাপে চেম্বারের রাস্তা।"], hi: ["डॉक्टर क्लिनिक की", "आपकी डिग्री, क्लिनिक का समय, फ़ीस और Google मैप पर क्लिनिक का रास्ता।"] },
  restaurant: { url: "restaurant", en: ["restaurant", "Restaurant", "Your menu with prices, food photos, opening hours and a WhatsApp button for orders."], bn: ["রেস্টুরেন্টের", "দাম সহ মেনু, খাবারের ছবি, খোলার সময় আর অর্ডারের WhatsApp বোতাম।"], hi: ["रेस्टोरेंट की", "दाम के साथ मेनू, खाने की फ़ोटो, खुलने का समय और ऑर्डर का WhatsApp बटन।"] },
  coaching: { url: "coaching-centre", en: ["coaching centre", "Coaching Centre", "Classes and subjects, batch timings, fees and results, with a WhatsApp button for admission."], bn: ["কোচিং সেন্টারের", "কোন ক্লাস, কোন বিষয়, ব্যাচের সময়, ফি আর রেজাল্ট, ভর্তির জন্য WhatsApp বোতাম।"], hi: ["कोचिंग सेंटर की", "कौन सी क्लास, कौन से विषय, बैच का समय, फ़ीस और रिज़ल्ट, एडमिशन के लिए WhatsApp बटन।"] },
  jewellery: { url: "jewellery-shop", en: ["jewellery shop", "Jewellery Shop", "Your designs, hallmark details, making charges and the way to your shop."], bn: ["সোনার দোকানের", "গয়নার ডিজাইন, হলমার্কের কথা, মজুরি আর দোকানে আসার রাস্তা।"], hi: ["ज्वेलरी शॉप की", "गहनों के डिज़ाइन, हॉलमार्क की जानकारी, मेकिंग चार्ज और दुकान का रास्ता।"] },
  advocate: { url: "advocate", en: ["law chamber", "Advocates", "Your practice areas, court, chamber hours and a WhatsApp button to book a meeting."], bn: ["আইনজীবীর", "কোন কোন মামলা দেখেন, কোন কোর্ট, চেম্বারের সময় আর দেখা করার জন্য WhatsApp বোতাম।"], hi: ["वकील की", "किन मामलों में काम करते हैं, कौन सी कोर्ट, चैंबर का समय और मिलने के लिए WhatsApp बटन।"] },
  dental: { url: "dental-clinic", en: ["dental clinic", "Dental Clinic", "Treatments and rates, clinic hours, photos and the way to your clinic."], bn: ["ডেন্টাল ক্লিনিকের", "কী কী চিকিৎসা আর খরচ, ক্লিনিকের সময়, ছবি আর ক্লিনিকে আসার রাস্তা।"], hi: ["डेंटल क्लिनिक की", "कौन से इलाज और ख़र्च, क्लिनिक का समय, फ़ोटो और क्लिनिक का रास्ता।"] },
  saree: { url: "saree-shop", en: ["saree shop", "Saree Shop", "Your sarees with photos and price range, new arrivals and a WhatsApp button to ask."], bn: ["শাড়ির দোকানের", "শাড়ির ছবি আর দামের আন্দাজ, নতুন কালেকশন আর জিজ্ঞেস করার WhatsApp বোতাম।"], hi: ["साड़ी की दुकान की", "साड़ियों की फ़ोटो और दाम, नया कलेक्शन और पूछने के लिए WhatsApp बटन।"] },
  "play-school": { url: "play-school", en: ["play school", "Play School", "Classes from playgroup to KG, fees, school photos and admission on WhatsApp."], bn: ["প্লে স্কুলের", "প্লেগ্রুপ থেকে কেজি, ফি, স্কুলের ছবি আর WhatsApp-এ ভর্তির খোঁজ।"], hi: ["प्ले स्कूल की", "प्लेग्रुप से केजी तक, फ़ीस, स्कूल की फ़ोटो और WhatsApp पर एडमिशन।"] },
  caterer: { url: "caterer", en: ["catering business", "Caterers", "Your menus and per-plate packages, event photos and a WhatsApp button for bookings."], bn: ["ক্যাটারারের", "মেনু আর প্লেট প্রতি প্যাকেজ, অনুষ্ঠানের ছবি আর বুকিংয়ের WhatsApp বোতাম।"], hi: ["कैटरर की", "मेनू और प्रति प्लेट पैकेज, इवेंट की फ़ोटो और बुकिंग का WhatsApp बटन।"] },
  gym: { url: "gym", en: ["gym", "Gym", "Batch timings, monthly fees, trainer details and a free trial booking on WhatsApp."], bn: ["জিমের", "ব্যাচের সময়, মাসের ফি, ট্রেনারের কথা আর WhatsApp-এ ফ্রি ট্রায়াল বুকিং।"], hi: ["जिम की", "बैच का समय, महीने की फ़ीस, ट्रेनर की जानकारी और WhatsApp पर फ़्री ट्रायल।"] },
  "mobile-shop": { url: "mobile-shop", en: ["mobile shop", "Mobile Shop", "Phones you sell, repair and exchange offers, shop hours and the way to your shop."], bn: ["মোবাইলের দোকানের", "কোন কোন ফোন, রিপেয়ার আর এক্সচেঞ্জ, দোকানের সময় আর রাস্তা।"], hi: ["मोबाइल शॉप की", "कौन से फ़ोन, रिपेयर और एक्सचेंज, दुकान का समय और रास्ता।"] },
  "tax-consultant": { url: "tax-consultant", en: ["tax practice", "Tax Consultants", "Your services from GST to income tax returns, fees and a WhatsApp button for documents."], bn: ["ট্যাক্স কনসালট্যান্টের", "জিএসটি থেকে ইনকাম ট্যাক্স রিটার্ন, ফি আর কাগজ পাঠানোর WhatsApp বোতাম।"], hi: ["टैक्स कंसल्टेंट की", "जीएसटी से इनकम टैक्स रिटर्न तक, फ़ीस और कागज़ भेजने का WhatsApp बटन।"] },
  dance: { url: "dance-school", en: ["dance school", "Dance School", "Dance styles, batches by age, fees, show photos and admission on WhatsApp."], bn: ["নাচের স্কুলের", "কোন নাচ শেখান, বয়স অনুযায়ী ব্যাচ, ফি, অনুষ্ঠানের ছবি আর WhatsApp-এ ভর্তি।"], hi: ["डांस स्कूल की", "कौन से डांस, उम्र के हिसाब से बैच, फ़ीस, शो की फ़ोटो और WhatsApp पर एडमिशन।"] },
  "banquet-hall": { url: "banquet-hall", en: ["banquet hall", "Banquet Hall", "Hall sizes and guest count, hall photos, rent and a WhatsApp button to check dates."], bn: ["ব্যাঙ্কোয়েট হলের", "হলের মাপ আর কতজন বসবে, ছবি, ভাড়া আর তারিখ জানার WhatsApp বোতাম।"], hi: ["बैंक्वेट हॉल की", "हॉल का साइज़ और कितने मेहमान, फ़ोटो, किराया और तारीख़ पूछने का WhatsApp बटन।"] },
  pharmacy: { url: "medical-shop", en: ["medicine shop", "Medicine Shop", "Shop hours, home delivery area and a WhatsApp button to send a prescription photo."], bn: ["ওষুধের দোকানের", "দোকানের সময়, কোথায় হোম ডেলিভারি আর প্রেসক্রিপশনের ছবি পাঠানোর WhatsApp বোতাম।"], hi: ["दवा दुकान की", "दुकान का समय, होम डिलीवरी का इलाक़ा और पर्चे की फ़ोटो भेजने का WhatsApp बटन।"] },
  furniture: { url: "furniture-shop", en: ["furniture shop", "Furniture Shop", "Your furniture with photos, wood types, made-to-order details and the way to your shop."], bn: ["ফার্নিচারের দোকানের", "ফার্নিচারের ছবি, কোন কাঠ, অর্ডারে বানানোর কথা আর দোকানের রাস্তা।"], hi: ["फर्नीचर शॉप की", "फर्नीचर की फ़ोटो, कौन सी लकड़ी, ऑर्डर पर बनवाने की जानकारी और दुकान का रास्ता।"] },
  "real-estate": { url: "real-estate", en: ["property business", "Property Dealers", "Flats for sale and rent with photos, areas you cover and a WhatsApp button for site visits."], bn: ["প্রপার্টি ডিলারের", "বিক্রি আর ভাড়ার ফ্ল্যাটের ছবি, কোন কোন এলাকা আর ফ্ল্যাট দেখার WhatsApp বোতাম।"], hi: ["प्रॉपर्टी डीलर की", "बिक्री और किराये के फ़्लैट की फ़ोटो, कौन से इलाक़े और देखने के लिए WhatsApp बटन।"] },
  abacus: { url: "abacus-classes", en: ["abacus classes", "Abacus Classes", "Levels and ages, class days, fees and a free demo class booking on WhatsApp."], bn: ["অ্যাবাকাস ক্লাসের", "কোন লেভেল, কত বয়স, ক্লাসের দিন, ফি আর WhatsApp-এ ফ্রি ডেমো ক্লাস।"], hi: ["अबेकस क्लास की", "कौन सा लेवल, किस उम्र, क्लास के दिन, फ़ीस और WhatsApp पर फ़्री डेमो क्लास।"] },
  "photo-studio": { url: "photo-studio", en: ["photo studio", "Photo Studio", "Your best photos, wedding and passport photo rates and a WhatsApp button for bookings."], bn: ["ফটো স্টুডিওর", "সেরা ছবি, বিয়ে আর পাসপোর্ট ছবির রেট আর বুকিংয়ের WhatsApp বোতাম।"], hi: ["फोटो स्टूडियो की", "सबसे अच्छी फ़ोटो, शादी और पासपोर्ट फ़ोटो के रेट और बुकिंग का WhatsApp बटन।"] },
  yoga: { url: "yoga-studio", en: ["yoga studio", "Yoga Studio", "Class timings, online and studio batches, fees and a first class booking on WhatsApp."], bn: ["যোগ স্টুডিওর", "ক্লাসের সময়, অনলাইন আর স্টুডিওর ব্যাচ, ফি আর WhatsApp-এ প্রথম ক্লাস।"], hi: ["योग स्टूडियो की", "क्लास का समय, ऑनलाइन और स्टूडियो बैच, फ़ीस और WhatsApp पर पहली क्लास।"] },
  optical: { url: "optical-shop", en: ["optical shop", "Optical Shop", "Eye test timings, frames with photos, when the glasses are ready and the way to your shop."], bn: ["চশমার দোকানের", "চোখ পরীক্ষার সময়, ফ্রেমের ছবি, চশমা কবে পাবেন আর দোকানের রাস্তা।"], hi: ["चश्मे की दुकान की", "आँख जाँच का समय, फ़्रेम की फ़ोटो, चश्मा कब मिलेगा और दुकान का रास्ता।"] },
  "travel-agent": { url: "travel-agent", en: ["travel agency", "Travel Agents", "Tour packages with photos and dates, what is included and a WhatsApp button to book."], bn: ["ট্রাভেল এজেন্টের", "ট্যুর প্যাকেজের ছবি আর তারিখ, কী কী থাকছে আর বুক করার WhatsApp বোতাম।"], hi: ["ट्रैवल एजेंट की", "टूर पैकेज की फ़ोटो और तारीख़, क्या शामिल है और बुक करने का WhatsApp बटन।"] },
  "computer-center": { url: "computer-centre", en: ["computer centre", "Computer Centre", "Courses from basic computing to Tally, course length, fees and admission on WhatsApp."], bn: ["কম্পিউটার সেন্টারের", "বেসিক কম্পিউটার থেকে Tally, কত দিনের কোর্স, ফি আর WhatsApp-এ ভর্তি।"], hi: ["कंप्यूटर सेंटर की", "बेसिक कंप्यूटर से Tally तक, कोर्स की अवधि, फ़ीस और WhatsApp पर एडमिशन।"] },
  "event-decorator": { url: "decorator", en: ["decoration business", "Decorators", "Wedding and pujo decoration photos, tent and lights, and a WhatsApp button for dates."], bn: ["ডেকোরেটারের", "বিয়ে আর পুজোর সাজের ছবি, প্যান্ডেল আর আলো, তারিখ জানার WhatsApp বোতাম।"], hi: ["डेकोरेटर की", "शादी और पूजा की सजावट की फ़ोटो, टेंट और लाइट, तारीख़ पूछने का WhatsApp बटन।"] },
  "fashion-jewellery": { url: "fashion-jewellery", en: ["fashion jewellery shop", "Fashion Jewellery Shop", "Jhumkas, churis and sets with photos and prices, and a WhatsApp button to order."], bn: ["ফ্যাশন জুয়েলারির দোকানের", "ঝুমকো, চুড়ি আর সেটের ছবি আর দাম, অর্ডারের WhatsApp বোতাম।"], hi: ["फैशन ज्वेलरी शॉप की", "झुमके, चूड़ियाँ और सेट की फ़ोटो और दाम, ऑर्डर का WhatsApp बटन।"] },
  "music-school": { url: "music-school", en: ["music school", "Music School", "Vocal and instrument classes, batch days, fees and a first class booking on WhatsApp."], bn: ["গানের স্কুলের", "গান আর বাজনার ক্লাস, ব্যাচের দিন, ফি আর WhatsApp-এ প্রথম ক্লাস।"], hi: ["म्यूज़िक स्कूल की", "गायन और वाद्य की क्लास, बैच के दिन, फ़ीस और WhatsApp पर पहली क्लास।"] },
  "toy-shop": { url: "toy-shop", en: ["toy shop", "Toy Shop", "Toys by age with photos and prices, gift ideas and the way to your shop."], bn: ["খেলনার দোকানের", "বয়স অনুযায়ী খেলনার ছবি আর দাম, উপহারের আইডিয়া আর দোকানের রাস্তা।"], hi: ["खिलौने की दुकान की", "उम्र के हिसाब से खिलौनों की फ़ोटो और दाम, गिफ़्ट आइडिया और दुकान का रास्ता।"] },
  drawing: { url: "drawing-school", en: ["drawing school", "Drawing School", "Classes by age, students' work, fees and admission on WhatsApp."], bn: ["আঁকার স্কুলের", "বয়স অনুযায়ী ক্লাস, ছাত্রছাত্রীদের আঁকা, ফি আর WhatsApp-এ ভর্তি।"], hi: ["ड्रॉइंग स्कूल की", "उम्र के हिसाब से क्लास, बच्चों की ड्रॉइंग, फ़ीस और WhatsApp पर एडमिशन।"] },
  "idol-maker": { url: "idol-maker", en: ["idol workshop", "Idol Makers", "Durga, Saraswati and other idols with photos, sizes and a WhatsApp button for orders."], bn: ["প্রতিমা শিল্পীর", "দুর্গা, সরস্বতী আর অন্য প্রতিমার ছবি, মাপ আর অর্ডারের WhatsApp বোতাম।"], hi: ["मूर्तिकार की", "दुर्गा, सरस्वती और दूसरी मूर्तियों की फ़ोटो, साइज़ और ऑर्डर का WhatsApp बटन।"] },
  "spoken-english": { url: "spoken-english", en: ["spoken English centre", "Spoken English Classes", "Course length, batch timings, fees and a free trial class on WhatsApp."], bn: ["স্পোকেন ইংলিশ সেন্টারের", "কোর্স কত দিনের, ব্যাচের সময়, ফি আর WhatsApp-এ ফ্রি ট্রায়াল ক্লাস।"], hi: ["स्पोकन इंग्लिश सेंटर की", "कोर्स कितने दिन का, बैच का समय, फ़ीस और WhatsApp पर फ़्री ट्रायल क्लास।"] },
  "activity-center": { url: "kids-activity-centre", en: ["kids activity centre", "Kids Activity Centre", "All your classes for children, timings, fees and admission on WhatsApp."], bn: ["বাচ্চাদের অ্যাক্টিভিটি সেন্টারের", "বাচ্চাদের সব ক্লাস, সময়, ফি আর WhatsApp-এ ভর্তি।"], hi: ["किड्स एक्टिविटी सेंटर की", "बच्चों की सभी क्लास, समय, फ़ीस और WhatsApp पर एडमिशन।"] },
};
// a demo without its own copy above still gets a landing page, in plain words
for (const s of SAMPLES) {
  if (TYPES[s.slug]) continue;
  const t = s.type.en;
  TYPES[s.slug] = {
    url: s.slug,
    en: [t.toLowerCase(), t, "Your services, photos, timings and a WhatsApp button for enquiries."],
    bn: [`${t}-এর`, "আপনার পরিষেবা, ছবি, খোলার সময় আর খোঁজ নেওয়ার WhatsApp বোতাম।"],
    hi: [`${t} की`, "आपकी सर्विस, फ़ोटो, समय और पूछताछ के लिए WhatsApp बटन।"],
  };
}
const typeHref = (l, slug) => `${href(l)}/website-for-${TYPES[slug].url}`;
const TYPE_COPY = {
  en: { all: "Websites for every kind of business", see: "See the sample:", h1: (t) => `A website for your ${t[0]} at `, title: (t) => `Website for ${t[1]} at ₹3,000 | Nexvora Technologies`, desc: (t) => `A one-page website for your ${t[0]} at ₹3,000, then ₹399 a month. ${t[2]} Any town or village in India, all done on WhatsApp.` },
  bn: { all: "সব রকম ব্যবসার ওয়েবসাইট", see: "নমুনা দেখুন:", h1: (t) => `${t[0]} ওয়েবসাইট মাত্র `, title: (t) => `${t[0]} ওয়েবসাইট মাত্র ₹3,000 | Nexvora Technologies`, desc: (t) => `${t[0]} এক পাতার ওয়েবসাইট ₹3,000, তারপর মাসে ₹399। ${t[1]} ভারতের যে কোনো শহর বা গ্রাম, সব কাজ WhatsApp-এ।` },
  hi: { all: "हर तरह के बिज़नेस की वेबसाइट", see: "नमूना देखें:", h1: (t) => `${t[0]} वेबसाइट सिर्फ़ `, title: (t) => `${t[0]} वेबसाइट सिर्फ़ ₹3,000 | Nexvora Technologies`, desc: (t) => `${t[0]} एक पेज की वेबसाइट ₹3,000, फिर हर महीने ₹399। ${t[1]} भारत का कोई भी शहर या गाँव, सारा काम WhatsApp पर।` },
};

// Copy added in the 2026-12-07 redesign (all samples grid, hero slider, menu).
const X = {
  en: {
    allH: "Pick a design you like. We make yours with your name, photos and prices.",
    allP: "Every sample is one page with call and WhatsApp buttons. Tap one to open it.",
    groups: { all: "All", shop: "Shops", health: "Health and beauty", edu: "Classes and schools", food: "Food and events", pro: "Services" },
    menu: "Menu",
    servP: "Tap a design to see it full size. If you want it printed too, we tell you the cost on WhatsApp.",
    design: "one time",
    ribbon: "Winter offer",
    close: "Close",
    prev: "Previous",
    next: "Next",
  },
  bn: {
    allH: "পছন্দের ডিজাইন বেছে নিন। আপনার নাম, ছবি আর দাম দিয়ে আপনারটা বানিয়ে দেব।",
    allP: "প্রতিটা নমুনা এক পাতার, কল আর WhatsApp বোতাম সহ। খুলতে ট্যাপ করুন।",
    groups: { all: "সব", shop: "দোকান", health: "স্বাস্থ্য ও সৌন্দর্য", edu: "ক্লাস ও স্কুল", food: "খাবার ও অনুষ্ঠান", pro: "পরিষেবা" },
    menu: "মেনু",
    servP: "ডিজাইনে ট্যাপ করে বড় করে দেখুন। ছাপাতেও চাইলে খরচ WhatsApp-এ জানিয়ে দেব।",
    design: "একবার",
    ribbon: "শীতের অফার",
    close: "বন্ধ করুন",
    prev: "আগের",
    next: "পরের",
  },
  hi: {
    allH: "पसंद का डिज़ाइन चुनिए। आपके नाम, फ़ोटो और दाम से आपकी वेबसाइट बना देंगे।",
    allP: "हर नमूना एक पेज का है, कॉल और WhatsApp बटन के साथ। खोलने के लिए टैप करें।",
    groups: { all: "सभी", shop: "दुकानें", health: "सेहत और ब्यूटी", edu: "क्लास और स्कूल", food: "खाना और इवेंट", pro: "सर्विस" },
    menu: "मेनू",
    servP: "डिज़ाइन पर टैप करके बड़ा देखें। छपाई भी चाहिए तो ख़र्च WhatsApp पर बता देंगे।",
    design: "एक बार",
    ribbon: "सर्दी का ऑफ़र",
    close: "बंद करें",
    prev: "पिछला",
    next: "अगला",
  },
};

const C = {
  en: {
    htmlLang: "en-IN",
    langFull: "English",
    pdf: "See samples (PDF)",
    meK: "Who you talk to",
    meH: "You deal with one person",
    meP: "I am Santanu Sarkar, the developer of Nexvora Technologies. I build every website myself, and you talk to me from the first message to the last.",
    langName: "EN",
    title: "Website for Your Business at ₹3,000, Anywhere in India | Nexvora Technologies",
    desc: "A one-page website for your shop or business at ₹3,000, then ₹399 a month. Design, Facebook page, Google listing and visiting cards too. Any town or village in India, all done on WhatsApp.",
    nav: ["Website", "Services", "Big projects", "Contact"],
    talk: "WhatsApp",
    kicker: "Anywhere in India · Based in Kolkata",
    h1a: "A website for your business at ",
    h1b: "",
    lead: "One page, five sections, call and WhatsApp buttons. Village or city, everything is done on WhatsApp.",
    waBtn: "WhatsApp your requirement",
    callBtn: "Call",
    trust: ["One price, no hidden bills", "Domain in your name", "Bengali, Hindi or English"],
    webK: "Basic website",
    webH: "Everything a small business needs, on one page",
    once: "one time",
    perMonth: "a month",
    monthNote: "keeps it online: hosting, backups and small changes. The domain is paid by you.",
    sectionsLbl: "5 sections",
    sections: ["Home", "About", "Services", "Gallery", "Contact"],
    incl: ["Call and WhatsApp buttons", "Google Map to your shop", "Opens fast on any phone", "Domain in your own name, paid by you"],
    samplesLbl: "Open a sample",
    open: "Open",
    servK: "More services",
    servH: "Design, social media and more",
    servP: "Tap a picture to see the sample. Ask the price on WhatsApp.",
    ask: "Ask the price",
    view: "samples",
    services: [
      ["Facebook posts, reels and ads", "Posts and reels made for you. Ads run for likes, enquiries (leads) or to make your shop known. Ad money is paid by you, directly to Facebook.", ["ad-sample", "posts-sample", "posts-5"]],
      ["Design and printing", "Visiting card, poster, banner, menu card, wedding card, logo.", ["visiting-card", "poster", "flex"]],
      ["Facebook, Instagram and Google", "Pages set up in your name, your shop on Google Maps, posts.", ["fb-page", "insta-profile", "gbp"]],
      ["Digital visiting card", "One link with call, WhatsApp, your services and a QR code.", ["vcard", "card-salon", "card-jewellery"]],
      ["Business documents", "Bill and quotation formats, presentations, company profile PDF.", ["billing", "deck", "profile-pdf"]],
    ],
    bigK: "Big projects",
    bigH: "Need something bigger? Talk to the developer.",
    bigP: "Priced after one conversation about what you need.",
    big: [
      ["Premium and online store websites", "More pages, your own edit panel, online orders and payment.", "store"],
      ["Custom software", "Billing, stock, fees, customers and reports, made for how you work.", "tool"],
      ["Phone app and PWA", "Your business as an app your customers keep on their phone.", "pwa"],
    ],
    talkDev: "Talk to the developer",
    stepsH: "How it works",
    steps: [["Send your requirement", "On WhatsApp. Typing or a voice message, both are fine."], ["Agree one price", "Told before any work starts. Nothing added later."], ["Check and go live", "You see it on your phone and say yes. Then it goes live."]],
    faqH: "Questions",
    faq: [
      ["I live in a village. Can you still make it?", "Yes. Send details and photos on WhatsApp. You never need to come to Kolkata, wherever in India you are."],
      ["I do not know computers.", "You do not need to. Tell me in your own words, a voice message is fine. I send it to you to check."],
      ["What is the ₹399 a month for?", "It keeps your website online: hosting, backups and small changes to text, photos, prices and timings. The domain is bought in your name and paid by you."],
      ["Can my website be in Bengali or Hindi?", "Yes. Bengali, Hindi or English. Tell me which when you send your requirement."],
    ],
    ctaH: "Tell me about your business",
    ctaP: "WhatsApp or call. I reply with the price.",
    where: "Kolkata, West Bengal",
    footSite: "Main website",
    waText: "Hello, I saw the Nexvora page. I need: ",
    close: "Close",
  },
  bn: {
    htmlLang: "bn-IN",
    langFull: "বাংলা",
    pdf: "নমুনা দেখুন (PDF)",
    meK: "কার সঙ্গে কথা বলবেন",
    meH: "কথা বলবেন একজনের সঙ্গেই",
    meP: "আমি শান্তনু সরকার, Nexvora Technologies-এর ডেভেলপার। প্রতিটা ওয়েবসাইট আমি নিজে বানাই। প্রথম মেসেজ থেকে শেষ পর্যন্ত আপনি আমার সঙ্গেই কথা বলবেন।",
    langName: "বাংলা",
    title: "আপনার ব্যবসার ওয়েবসাইট মাত্র ₹3,000, সারা ভারতে | Nexvora Technologies",
    desc: "দোকান বা ব্যবসার জন্য এক পাতার ওয়েবসাইট ₹3,000, তারপর মাসে ₹399। ডিজাইন, ফেসবুক পেজ, Google ম্যাপে দোকান আর ভিজিটিং কার্ডও। ভারতের যে কোনো শহর বা গ্রাম, সব কাজ WhatsApp-এ।",
    nav: ["ওয়েবসাইট", "অন্য কাজ", "বড় কাজ", "যোগাযোগ"],
    talk: "WhatsApp",
    kicker: "সারা ভারতে · অফিস কলকাতায়",
    h1a: "আপনার ব্যবসার ওয়েবসাইট মাত্র ",
    h1b: "",
    lead: "এক পাতা, পাঁচটা অংশ, কল আর WhatsApp বোতাম। গ্রাম হোক বা শহর, সব কাজ হয় WhatsApp-এ।",
    waBtn: "WhatsApp-এ কাজ লিখুন",
    callBtn: "ফোন করুন",
    trust: ["এক দাম, লুকোনো খরচ নেই", "ডোমেন আপনার নামে", "বাংলা, হিন্দি বা ইংরেজি"],
    webK: "বেসিক ওয়েবসাইট",
    webH: "ছোট ব্যবসার যা দরকার, সব এক পাতায়",
    once: "একবার",
    perMonth: "প্রতি মাসে",
    monthNote: "ওয়েবসাইট চালু রাখে: হোস্টিং, ব্যাকআপ আর ছোটখাটো বদল। ডোমেনের খরচ আপনার।",
    sectionsLbl: "৫টা অংশ",
    sections: ["হোম", "আমাদের কথা", "পরিষেবা", "ছবি", "যোগাযোগ"],
    incl: ["কল আর WhatsApp বোতাম", "দোকানে আসার Google ম্যাপ", "যে কোনো ফোনে তাড়াতাড়ি খোলে", "ডোমেন আপনার নিজের নামে, খরচ আপনার"],
    samplesLbl: "নমুনা খুলে দেখুন",
    open: "খুলুন",
    servK: "আরও কাজ",
    servH: "ডিজাইন, সোশ্যাল মিডিয়া আর আরও",
    servP: "ছবিতে ছুঁয়ে নমুনা দেখুন। দাম জানতে WhatsApp করুন।",
    ask: "দাম জানুন",
    view: "নমুনা",
    services: [
      ["ফেসবুক পোস্ট, রিল আর বিজ্ঞাপন", "পোস্ট আর রিল বানিয়ে দেওয়া। লাইক, এনকোয়ারি (লিড) বা দোকান চেনানোর জন্য বিজ্ঞাপন চালানো। বিজ্ঞাপনের টাকা আপনি সরাসরি Facebook-কে দেবেন।", ["ad-sample", "posts-sample", "posts-5"]],
      ["ডিজাইন আর ছাপা", "ভিজিটিং কার্ড, পোস্টার, ব্যানার, মেনু কার্ড, বিয়ের কার্ড, লোগো।", ["visiting-card", "poster", "flex"]],
      ["ফেসবুক, ইনস্টাগ্রাম আর Google", "আপনার নামে পেজ খোলা, Google ম্যাপে দোকান, পোস্ট।", ["fb-page", "insta-profile", "gbp"]],
      ["ডিজিটাল ভিজিটিং কার্ড", "একটা লিংকে কল, WhatsApp, আপনার কাজের তালিকা আর QR কোড।", ["vcard", "card-salon", "card-jewellery"]],
      ["ব্যবসার কাগজপত্র", "বিল আর কোটেশনের ফরম্যাট, প্রেজেন্টেশন, কোম্পানি প্রোফাইল PDF।", ["billing", "deck", "profile-pdf"]],
    ],
    bigK: "বড় কাজ",
    bigH: "আরও বড় কিছু চান? ডেভেলপারের সঙ্গে কথা বলুন।",
    bigP: "কী দরকার একবার কথা বলে দাম ঠিক হয়।",
    big: [
      ["প্রিমিয়াম আর অনলাইন দোকানের ওয়েবসাইট", "বেশি পাতা, নিজের এডিট প্যানেল, অনলাইন অর্ডার আর পেমেন্ট।", "store"],
      ["কাস্টম সফটওয়্যার", "বিল, স্টক, ফি, খদ্দের আর রিপোর্ট, আপনার কাজের মতো করে।", "tool"],
      ["ফোন অ্যাপ আর PWA", "আপনার ব্যবসা অ্যাপ হয়ে খদ্দেরের ফোনে।", "pwa"],
    ],
    talkDev: "ডেভেলপারের সঙ্গে কথা বলুন",
    stepsH: "কাজ কীভাবে হয়",
    steps: [["কাজ লিখে পাঠান", "WhatsApp-এ। লিখে বা ভয়েস মেসেজে, দুটোই চলবে।"], ["এক দাম ঠিক করুন", "কাজ শুরুর আগেই বলা হয়। পরে কিছু যোগ হয় না।"], ["দেখে নিন, চালু করুন", "ফোনেই দেখে হ্যাঁ বলবেন। তারপর চালু হবে।"]],
    faqH: "প্রশ্ন",
    faq: [
      ["আমি গ্রামে থাকি। আমার জন্যও হবে?", "হ্যাঁ। WhatsApp-এ তথ্য আর ছবি পাঠান। কলকাতায় আসতে হবে না।"],
      ["আমি কম্পিউটার জানি না।", "জানার দরকার নেই। নিজের ভাষায় বলুন, ভয়েস মেসেজেও চলবে। আমি বানিয়ে দেখতে পাঠাব।"],
      ["মাসে ₹399 কীসের জন্য?", "ওয়েবসাইট চালু রাখার জন্য: হোস্টিং, ব্যাকআপ আর লেখা, ছবি, দাম, সময়ের ছোটখাটো বদল। ডোমেন আপনার নামে কেনা হয়, খরচ আপনার।"],
      ["ওয়েবসাইট বাংলায় হবে?", "হ্যাঁ। বাংলা, হিন্দি বা ইংরেজি। কাজ পাঠানোর সময় বলে দিন।"],
    ],
    ctaH: "আপনার ব্যবসার কথা বলুন",
    ctaP: "WhatsApp করুন বা ফোন করুন। আমি দাম বলে দেব।",
    where: "কলকাতা, পশ্চিমবঙ্গ",
    footSite: "মূল ওয়েবসাইট",
    waText: "নমস্কার, Nexvora-র পাতা দেখলাম। আমার দরকার: ",
    close: "বন্ধ করুন",
  },
  hi: {
    htmlLang: "hi-IN",
    langFull: "हिन्दी",
    pdf: "नमूने देखें (PDF)",
    meK: "किससे बात होगी",
    meH: "बात सिर्फ़ एक इंसान से",
    meP: "मैं शांतनु सरकार हूँ, Nexvora Technologies का डेवलपर। हर वेबसाइट मैं ख़ुद बनाता हूँ। पहले मैसेज से आख़िर तक आप मुझसे ही बात करेंगे।",
    langName: "हिन्दी",
    title: "आपके बिज़नेस की वेबसाइट सिर्फ़ ₹3,000, पूरे भारत में | Nexvora Technologies",
    desc: "दुकान या बिज़नेस के लिए एक पेज की वेबसाइट ₹3,000, फिर हर महीने ₹399। डिज़ाइन, फ़ेसबुक पेज, Google मैप पर दुकान और विज़िटिंग कार्ड भी। भारत के किसी भी शहर या गाँव से, सारा काम WhatsApp पर।",
    nav: ["वेबसाइट", "दूसरे काम", "बड़े काम", "संपर्क"],
    talk: "WhatsApp",
    kicker: "पूरे भारत में · ऑफ़िस कोलकाता में",
    h1a: "आपके बिज़नेस की वेबसाइट सिर्फ़ ",
    h1b: "",
    lead: "एक पेज, पाँच हिस्से, कॉल और WhatsApp बटन। गाँव हो या शहर, सारा काम WhatsApp पर होता है।",
    waBtn: "WhatsApp पर काम लिखें",
    callBtn: "कॉल करें",
    trust: ["एक दाम, कोई छुपा ख़र्च नहीं", "डोमेन आपके नाम पर", "हिंदी, बंगाली या अंग्रेज़ी"],
    webK: "बेसिक वेबसाइट",
    webH: "छोटे बिज़नेस को जो चाहिए, सब एक पेज पर",
    once: "एक बार",
    perMonth: "हर महीने",
    monthNote: "वेबसाइट चालू रखता है: होस्टिंग, बैकअप और छोटे बदलाव। डोमेन का ख़र्च आपका।",
    sectionsLbl: "5 हिस्से",
    sections: ["होम", "हमारे बारे में", "सेवाएँ", "गैलरी", "संपर्क"],
    incl: ["कॉल और WhatsApp बटन", "दुकान तक Google मैप", "किसी भी फ़ोन पर जल्दी खुलता है", "डोमेन आपके अपने नाम पर, ख़र्च आपका"],
    samplesLbl: "नमूना खोलकर देखें",
    open: "खोलें",
    servK: "और काम",
    servH: "डिज़ाइन, सोशल मीडिया और भी",
    servP: "फ़ोटो पर टैप करके नमूना देखें। दाम के लिए WhatsApp करें।",
    ask: "दाम पूछें",
    view: "नमूने",
    services: [
      ["फ़ेसबुक पोस्ट, रील और विज्ञापन", "पोस्ट और रील बनाकर देना। लाइक, पूछताछ (लीड) या दुकान की पहचान के लिए विज्ञापन चलाना। विज्ञापन का पैसा आप सीधे Facebook को देंगे।", ["ad-sample", "posts-sample", "posts-5"]],
      ["डिज़ाइन और छपाई", "विज़िटिंग कार्ड, पोस्टर, बैनर, मेन्यू कार्ड, शादी का कार्ड, लोगो।", ["visiting-card", "poster", "flex"]],
      ["फ़ेसबुक, इंस्टाग्राम और Google", "आपके नाम पर पेज, Google मैप पर दुकान, पोस्ट।", ["fb-page", "insta-profile", "gbp"]],
      ["डिजिटल विज़िटिंग कार्ड", "एक लिंक में कॉल, WhatsApp, आपकी सेवाएँ और QR कोड।", ["vcard", "card-salon", "card-jewellery"]],
      ["बिज़नेस के कागज़", "बिल और कोटेशन फ़ॉर्मैट, प्रेज़ेंटेशन, कंपनी प्रोफ़ाइल PDF।", ["billing", "deck", "profile-pdf"]],
    ],
    bigK: "बड़े काम",
    bigH: "कुछ बड़ा चाहिए? डेवलपर से बात करें।",
    bigP: "क्या चाहिए, एक बार बात करके दाम तय होता है।",
    big: [
      ["प्रीमियम और ऑनलाइन दुकान वाली वेबसाइट", "ज़्यादा पेज, अपना एडिट पैनल, ऑनलाइन ऑर्डर और पेमेंट।", "store"],
      ["कस्टम सॉफ़्टवेयर", "बिल, स्टॉक, फ़ीस, ग्राहक और रिपोर्ट, आपके काम के हिसाब से।", "tool"],
      ["फ़ोन ऐप और PWA", "आपका बिज़नेस ऐप बनकर ग्राहक के फ़ोन में।", "pwa"],
    ],
    talkDev: "डेवलपर से बात करें",
    stepsH: "काम कैसे होता है",
    steps: [["काम लिखकर भेजें", "WhatsApp पर। लिखकर या वॉइस मैसेज, दोनों चलेगा।"], ["एक दाम तय करें", "काम शुरू होने से पहले बताया जाता है। बाद में कुछ नहीं जुड़ता।"], ["देखें और चालू करें", "फ़ोन पर ही देखकर हाँ कहें। फिर चालू होगा।"]],
    faqH: "सवाल",
    faq: [
      ["मैं गाँव में रहता हूँ। मेरे लिए भी बनेगा?", "हाँ। WhatsApp पर जानकारी और फ़ोटो भेजें। कोलकाता आने की ज़रूरत नहीं।"],
      ["मुझे कंप्यूटर नहीं आता।", "ज़रूरत नहीं। अपनी भाषा में बताइए, वॉइस मैसेज भी चलेगा। मैं बनाकर देखने भेजूँगा।"],
      ["हर महीने ₹399 किसलिए?", "वेबसाइट चालू रखने के लिए: होस्टिंग, बैकअप और लिखावट, फ़ोटो, दाम, समय के छोटे बदलाव। डोमेन आपके नाम पर ख़रीदा जाता है, ख़र्च आपका।"],
      ["क्या वेबसाइट हिंदी में बन सकती है?", "हाँ। हिंदी, बंगाली या अंग्रेज़ी। काम भेजते समय बता दें।"],
    ],
    ctaH: "अपने बिज़नेस के बारे में बताइए",
    ctaP: "WhatsApp करें या कॉल करें। मैं दाम बता दूँगा।",
    where: "कोलकाता, पश्चिम बंगाल",
    footSite: "मुख्य वेबसाइट",
    waText: "नमस्ते, Nexvora का पेज देखा। मुझे चाहिए: ",
    close: "बंद करें",
  },
};

// Pictures for the sample cards: job samples live in /samples, the
// screenshots made for this page in /offer/img.
const PIC = (id) => (/^(card-|store$|ad-sample$|posts-sample$)/.test(id) ? `${IMG}/${id}.jpg` : `/samples/${id}.jpg`);
const LIVE = { store: "/demo/craft-store?nx", "card-salon": "/demo/salon/card", "card-jewellery": "/demo/jewellery/card" };

// One sample PDF per "More services" card, in the same order as the cards.
// Each opens in a new tab and holds at least 3 different designs, one per
// A4 page. Built with headless Chrome from the pictures below.
const S = (id) => `public/samples/${id}.jpg`;
const N = (id) => `public/offer/img/${id}.jpg`;
// Prices come from the main site's price list, so the two never disagree.
const PRICES = Object.fromEntries([...fs.readFileSync(path.join(ROOT, "src/lib/pricing.ts"), "utf8").matchAll(/\{ id: "([^"]+)", label: "[^"]*", price: (\d+) \}/g)].map((m) => [m[1], Number(m[2])]));
// Every design sample: one card in the "More services" gallery and one page
// in its service's PDF. Each says exactly what it is and who it was made for.
// [picture, service (index into services), what it is in en/bn/hi, made for,
//  price id in src/lib/pricing.ts (null = ask the price), phone-shaped?, live link]
const DESIGN_ROWS = [
  [N("ad-sample"), 0, ["Facebook ad", "ফেসবুক বিজ্ঞাপন", "फ़ेसबुक विज्ञापन"], "Iron Para Gym", null, true],
  [N("posts-sample"), 0, ["Facebook and Instagram posts", "ফেসবুক আর ইনস্টাগ্রাম পোস্ট", "फ़ेसबुक और इंस्टाग्राम पोस्ट"], "Mitra Sweets", "posts-5", true],
  [S("posts-5"), 0, ["Five post designs", "পাঁচটা পোস্ট ডিজাইন", "पाँच पोस्ट डिज़ाइन"], "Thakumar Rannaghar, Hatibagan", "posts-5"],
  [N("post-01-website"), 0, ["Offer post", "অফারের পোস্ট", "ऑफ़र पोस्ट"], "Nexvora Technologies", "posts-5"],
  [N("post-04-design-social"), 0, ["Services post", "পরিষেবার পোস্ট", "सर्विस पोस्ट"], "Nexvora Technologies", "posts-5"],
  [N("post-06-posts-reels-ads"), 0, ["Question post", "প্রশ্নের পোস্ট", "सवाल वाली पोस्ट"], "Nexvora Technologies", "posts-5"],
  [S("visiting-card"), 1, ["Visiting card", "ভিজিটিং কার্ড", "विज़िटिंग कार्ड"], "Ruposhi Saree Ghar", "visiting-card"],
  [S("poster"), 1, ["Poster", "পোস্টার", "पोस्टर"], "Annapurna Mishti Bhandar", "poster"],
  [S("flex"), 1, ["Flex banner", "ফ্লেক্স ব্যানার", "फ्लेक्स बैनर"], "Shree Durga Mobile Point", "flex"],
  [S("menu"), 1, ["Menu card", "মেনু কার্ড", "मेनू कार्ड"], "Kosha Kitchen", "menu"],
  [S("event-card"), 1, ["Wedding card", "বিয়ের কার্ড", "शादी का कार्ड"], "Rupsa and Arnab", "event-card"],
  [S("logo"), 1, ["Logo", "লোগো", "लोगो"], "Pebbles Play School", "logo"],
  [S("stationery"), 1, ["Letterhead, bill and envelope", "লেটারহেড, বিল আর খাম", "लेटरहेड, बिल और लिफ़ाफ़ा"], "Shyam Traders", "stationery"],
  [S("brochure"), 1, ["Brochure", "ব্রোশিওর", "ब्रोशर"], "Pathshala Academy", "brochure"],
  [S("sunpack"), 1, ["Shop sign board", "দোকানের সাইনবোর্ড", "दुकान का साइनबोर्ड"], "Maa Tara Hardware & Paints", "sunpack"],
  [S("fb-page"), 2, ["Facebook business page", "ফেসবুক বিজনেস পেজ", "फ़ेसबुक बिज़नेस पेज"], "Tant Ghar Sarees", "fb-page"],
  [S("insta-profile"), 2, ["Instagram business profile", "ইনস্টাগ্রাম বিজনেস প্রোফাইল", "इंस्टाग्राम बिज़नेस प्रोफ़ाइल"], "Mitali Bake House", "insta-profile"],
  [S("gbp"), 2, ["Google Business Profile", "Google বিজনেস প্রোফাইল", "Google बिज़नेस प्रोफ़ाइल"], "Smile Care Dental Clinic", "gbp"],
  [S("yt-channel"), 2, ["YouTube channel", "ইউটিউব চ্যানেল", "यूट्यूब चैनल"], "Sur Sangam Music School", "yt-channel"],
  [S("wa-business"), 2, ["WhatsApp Business catalogue", "WhatsApp বিজনেস ক্যাটালগ", "WhatsApp बिज़नेस कैटलॉग"], "Annapurna Mishtanna Bhandar", "wa-business"],
  [S("vcard"), 3, ["Digital visiting card", "ডিজিটাল ভিজিটিং কার্ড", "डिजिटल विज़िटिंग कार्ड"], "Aalta Beauty Parlour and Kutum Bari", "vcard"],
  [N("card-salon"), 3, ["Digital visiting card", "ডিজিটাল ভিজিটিং কার্ড", "डिजिटल विज़िटिंग कार्ड"], "Aalta Beauty Parlour", "vcard", true, "/demo/salon/card?nx"],
  [N("card-jewellery"), 3, ["Digital visiting card", "ডিজিটাল ভিজিটিং কার্ড", "डिजिटल विज़िटिंग कार्ड"], "Swarnalata Jewellers", "vcard", true, "/demo/jewellery/card?nx"],
  [N("card-clinic"), 3, ["Digital visiting card", "ডিজিটাল ভিজিটিং কার্ড", "डिजिटल विज़िटिंग कार्ड"], "Mukherjee Clinic", "vcard", true, "/demo/clinic/card?nx"],
  [N("card-restaurant"), 3, ["Digital visiting card", "ডিজিটাল ভিজিটিং কার্ড", "डिजिटल विज़िटिंग कार्ड"], "Kutum Bari Bhojonaloy", "vcard", true, "/demo/restaurant/card?nx"],
  [S("billing"), 4, ["Quotation and tax invoice", "কোটেশন আর ট্যাক্স ইনভয়েস", "कोटेशन और टैक्स इनवॉइस"], "Sengupta Electricals", "billing"],
  [S("formats"), 4, ["Certificate and fee receipt", "সার্টিফিকেট আর ফি-র রসিদ", "सर्टिफ़िकेट और फ़ीस रसीद"], "Nupur Nritya Kala Kendra", "formats"],
  [S("deck"), 4, ["Company presentation", "কোম্পানির প্রেজেন্টেশন", "कंपनी प्रेज़ेंटेशन"], "Ruposhi Caterers", "deck"],
  [S("excel"), 4, ["Fee register in Excel", "এক্সেলে ফি-র খাতা", "एक्सेल में फ़ीस रजिस्टर"], "Pathshala Tuition Centre", "excel"],
  [S("profile-pdf"), 4, ["Company profile PDF", "কোম্পানি প্রোফাইল PDF", "कंपनी प्रोफ़ाइल PDF"], "Pathik Tours & Travels", "profile-pdf"],
];
const SERVICE_PDF = ["facebook-posts-reels-ads", "design-and-printing", "facebook-instagram-google", "digital-visiting-card", "business-documents"];
const PDFS = SERVICE_PDF.map((slug, i) => ({ slug, title: C.en.services[i][0], url: `${BASE}/samples/${slug}.pdf`, files: [] }));
const DESIGNS = DESIGN_ROWS.map(([file, svc, [en, bn, hi], client, priceId, phone = false, live = null]) => {
  if (priceId && !(priceId in PRICES)) throw new Error(`price "${priceId}" is not in src/lib/pricing.ts`);
  if (!fs.existsSync(path.join(ROOT, file))) throw new Error("Missing sample picture " + file);
  const d = { file, src: file.replace(/^public/, ""), svc, kind: { en, bn, hi }, client, price: priceId ? PRICES[priceId] : null, phone };
  PDFS[svc].files.push(d);
  d.page = PDFS[svc].files.length;
  d.href = live || `${PDFS[svc].url}#page=${d.page}`;
  return d;
});
// card tint per design: its most saturated colour, mixed toward white
for (const d of DESIGNS) {
  const { data, info } = await sharp(path.join(ROOT, d.file)).resize(48, 48, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
  let best = [99, 102, 241], top = -1;
  for (let i = 0; i < data.length; i += info.channels) {
    const px = [data[i], data[i + 1], data[i + 2]];
    const sat = Math.max(...px) - Math.min(...px);
    if (sat > top && Math.max(...px) > 40) { top = sat; best = px; }
  }
  d.tint = `rgb(${best.map((v) => Math.round(v + (255 - v) * 0.86)).join(",")})`;
  const m = await sharp(path.join(ROOT, d.file)).metadata();
  d.wide = m.width / m.height > 1.25; // shown whole, not cropped
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rs = (n) => `₹${n.toLocaleString("en-IN")}`;
const wa = (text) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`;
const href = (l) => (l === "en" ? BASE : `${BASE}/${l}`);
const ICON = {
  wa: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.2 1.3-1.9 1.4-.5.1-1.1.2-3.2-.7-2.7-1.1-4.4-3.9-4.5-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 2 .9 2.1c.1.2.1.3 0 .5s-.2.4-.3.5l-.4.5c-.1.1-.3.3-.1.6s.6 1.1 1.4 1.8c1 .9 1.8 1.1 2.1 1.3.3.1.4.1.6-.1s.7-.8.9-1.1c.2-.3.4-.2.6-.1s1.6.8 1.8.9c.3.1.4.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`,
  call: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 3h3l1.5 4.1-2 1.4a12.4 12.4 0 0 0 6.4 6.4l1.4-2 4.1 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  caret: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  prev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`,
  next: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>`,
  up: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,
};

function schema(lang, c, url) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#business`,
      name: "Nexvora Technologies",
      url,
      image: `${SITE}/og-cover.png`,
      logo: `${SITE}/logo-mark.png`,
      telephone: "+919804243159",
      email: EMAIL,
      address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressRegion: "West Bengal", addressCountry: "IN" },
      areaServed: { "@type": "Country", name: "India" },
      knowsLanguage: ["en", "bn", "hi"],
      founder: { "@type": "Person", name: "Santanu Sarkar" },
      makesOffer: {
        "@type": "Offer",
        name: c.webK,
        description: c.lead,
        price: PRICE,
        priceCurrency: "INR",
        priceSpecification: [
          { "@type": "UnitPriceSpecification", price: PRICE, priceCurrency: "INR" },
          { "@type": "UnitPriceSpecification", price: MONTHLY, priceCurrency: "INR", unitText: "MONTH" },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: c.htmlLang,
      mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
}

const CSS = `
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:80px;-webkit-text-size-adjust:100%}
body{margin:0;font-family:"Plus Jakarta Sans","Noto Sans Bengali","Noto Sans Devanagari",system-ui,sans-serif;color:#0b1233;background:#fff;line-height:1.55;font-size:16px;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
:root{--pad:clamp(16px,4vw,56px);--max:1680px;--wpad:clamp(18px,7vw,120px);--blue:#3b5bfd;--violet:#7c4dff;--navy:#070b24;--ink:#0b1233;--muted:#5d6588;--line:#e6e9f5;--green:#22c55e;--bg:#f5f7ff;--grad:linear-gradient(120deg,#4f7bff,#8b5cf6 60%,#c084fc)}
.wrap{max-width:calc(var(--max) + 2 * var(--wpad));margin:0 auto;padding:0 var(--wpad)}
h1,h2,h3{margin:0;font-weight:800;letter-spacing:-.025em;line-height:1.1}
:lang(bn) h1,:lang(bn) h2,:lang(bn) h3,:lang(hi) h1,:lang(hi) h2,:lang(hi) h3{letter-spacing:0;line-height:1.3;font-weight:700}
h2{font-size:clamp(1.8rem,3.8vw,3rem)}
.k{display:inline-flex;align-items:center;gap:8px;font-size:.8rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--blue)}
:lang(bn) .k,:lang(hi) .k{letter-spacing:.02em;font-size:.92rem}
.k::before{content:"";width:22px;height:2px;background:currentColor;border-radius:2px}
.grad{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 26px;border-radius:999px;font-weight:700;font-size:1rem;border:0;cursor:pointer;transition:transform .15s,box-shadow .15s;text-align:center;line-height:1.25}
.hd .btn,.cta .btn{white-space:nowrap}
@media(max-width:400px){.cta .btn{white-space:normal}}
.btn:hover{transform:translateY(-2px)}
.btn svg{width:21px;height:21px;flex:none}
.btn--wa{background:var(--green);color:#fff;box-shadow:0 12px 30px rgba(34,197,94,.35)}
.btn--glass{background:rgba(255,255,255,.08);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.btn--dark{background:var(--ink);color:#fff}
.btn--soft{background:var(--bg);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.sec{padding:clamp(64px,9vw,120px) 0}
.head{max-width:760px;margin-bottom:clamp(28px,4vw,48px)}
.head h2{margin-top:14px}
.head p{margin:14px 0 0;color:var(--muted);font-size:1.08rem}

/* header: full width, both sides padded */
.hd{position:fixed;top:0;left:0;right:0;z-index:50;transition:background .25s,box-shadow .25s}
.hd.solid{background:rgba(7,11,36,.92);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.hd__in{display:flex;align-items:center;gap:20px;height:76px;padding:0 var(--pad)}
.hd__logo img{height:32px;width:auto}
.hd__sp{flex:1}
.hd nav{display:none;gap:30px;font-weight:600;color:rgba(255,255,255,.8);font-size:.95rem}
.hd nav a{position:relative}
.hd nav a::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:2px;border-radius:2px;background:var(--grad);transform:scaleX(0);transition:transform .25s}
.hd nav a:hover{color:#fff}.hd nav a:hover::after{transform:none}
.lang{position:relative}
.lang summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;height:42px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);color:#fff;font-weight:700;font-size:.9rem}
.lang summary::-webkit-details-marker{display:none}
.lang summary svg{width:18px;height:18px}
.lang summary svg:last-child{width:14px;height:14px;transition:transform .2s}
.lang[open] summary svg:last-child{transform:rotate(180deg)}
.lang__menu{position:absolute;right:0;top:calc(100% + 8px);min-width:170px;background:#fff;border-radius:16px;padding:6px;box-shadow:0 20px 50px rgba(0,0,0,.3);display:grid;animation:pop .18s ease-out}
@keyframes pop{from{opacity:0;transform:translateY(-6px)}}
.lang__menu a{padding:10px 14px;border-radius:10px;color:var(--ink);font-weight:600}
.lang__menu a:hover{background:var(--bg)}
.lang__menu a[aria-current]{background:var(--bg);color:var(--blue)}
.hd .btn{min-height:42px;padding:0 18px;font-size:.92rem;box-shadow:none}
.burger{width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);display:grid;place-content:center;gap:5px;cursor:pointer;flex:none}
.burger span{display:block;width:18px;height:2px;border-radius:2px;background:#fff;transition:transform .3s,opacity .3s}
.burger[aria-expanded="true"] span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.burger[aria-expanded="true"] span:nth-child(2){opacity:0}
.burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.hd__act{display:flex;align-items:center;gap:10px}
.hd__tel{display:none;align-items:center;gap:10px;height:42px;padding:0 16px 0 5px;border-radius:999px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);color:#fff;font-weight:700;font-size:.9rem;white-space:nowrap;transition:background .2s}
.hd__tel svg{width:32px;height:32px;padding:8px;border-radius:50%;background:var(--blue,#2563eb);color:#fff}
.hd__tel:hover,.lang summary:hover{background:rgba(255,255,255,.16)}
@media(min-width:900px){.hd__tel{display:flex}}
@media(min-width:1100px){.hd nav{display:flex;margin-right:6px}.burger{display:none}.hd__act{padding-left:22px;border-left:1px solid rgba(255,255,255,.16)}}
@media(min-width:1100px) and (max-width:1279px){.hd nav{gap:20px}.hd__in{gap:14px}}
@media(max-width:600px){.hd__in{gap:10px}.hd__act{gap:8px}.hd .btn span{display:none}.hd .btn{width:42px;padding:0}.hd__logo img{height:26px}.hd .lang{display:none}}

/* mobile drawer */
.dr{position:fixed;inset:0;z-index:70;visibility:hidden;transition:visibility 0s .45s}
.dr.open{visibility:visible;transition:none}
.dr__bg{position:absolute;inset:0;background:rgba(4,7,24,.6);backdrop-filter:blur(4px);opacity:0;transition:opacity .4s}
.dr.open .dr__bg{opacity:1}
.dr__p{position:absolute;top:0;right:0;bottom:0;width:min(88vw,380px);background:linear-gradient(165deg,#111845,#070b24 60%);color:#fff;padding:18px 22px 26px;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);box-shadow:-30px 0 60px rgba(0,0,0,.4);overflow-y:auto}
.dr__p::before{content:"";position:absolute;right:-120px;top:-120px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,.45),transparent 70%);pointer-events:none}
.dr.open .dr__p{transform:none}
.dr__top{display:flex;align-items:center;justify-content:space-between;height:52px;position:relative}
.dr__top img{height:26px;width:auto}
.dr__x{width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font-size:1.6rem;line-height:1;cursor:pointer}
.dr__links{display:grid;margin-top:26px;position:relative}
.dr__links a{display:flex;align-items:center;gap:16px;padding:16px 4px;font-size:1.45rem;font-weight:800;letter-spacing:-.01em;border-bottom:1px solid rgba(255,255,255,.08);opacity:0;transform:translateX(30px);transition:opacity .4s,transform .4s;transition-delay:0s}
.dr__links a small{font-size:.78rem;font-weight:700;color:#a5b8ff;width:24px}
.dr__links a svg{width:20px;height:20px;margin-left:auto;color:rgba(255,255,255,.4)}
.dr.open .dr__links a{opacity:1;transform:none;transition-delay:calc(var(--i) * 70ms + 150ms)}
.dr__lang{display:flex;gap:8px;margin-top:26px;flex-wrap:wrap;opacity:0;transition:opacity .4s}
.dr.open .dr__lang{opacity:1;transition-delay:.45s}
.dr__lang a{padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.08);font-weight:700;font-size:.92rem}
.dr__lang a[aria-current]{background:#fff;color:var(--ink)}
.dr__cta{margin-top:auto;padding-top:28px;display:grid;gap:10px;opacity:0;transform:translateY(16px);transition:opacity .4s,transform .4s}
.dr.open .dr__cta{opacity:1;transform:none;transition-delay:.5s}
.dr__cta .btn{width:100%}

/* hero */
.hero{position:relative;background:var(--navy);color:#fff;overflow:hidden;padding:150px 0 110px}
.hero::before{content:"";position:absolute;inset:0;background:radial-gradient(700px 420px at 12% 10%,rgba(79,123,255,.35),transparent 70%),radial-gradient(600px 500px at 90% 40%,rgba(139,92,246,.35),transparent 70%),radial-gradient(500px 300px at 50% 110%,rgba(34,197,94,.12),transparent 70%)}
.hero::after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse at 30% 30%,#000 30%,transparent 75%)}
.hero .wrap{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr);gap:56px;align-items:center}
.hero .wrap>*{min-width:0}
@media(min-width:1000px){.hero .wrap{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}}
@media(max-width:600px){.hero .cta .btn{min-height:48px;padding:0 20px;font-size:.95rem}.hero .cta .btn svg{width:20px;height:20px}}
.hero .k{color:#a5b8ff}
.hero h1{font-size:clamp(2.5rem,6.4vw,5rem);margin-top:20px}
.hero h1 .price{display:inline-block;white-space:nowrap}
.hero p.lead{font-size:clamp(1.05rem,1.6vw,1.25rem);color:rgba(255,255,255,.75);margin:22px 0 0;max-width:580px}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.see{display:inline-flex;align-items:center;gap:10px;margin-top:22px;color:#c7d2fe;font-weight:600;border-bottom:1px dashed rgba(199,210,254,.5);padding-bottom:4px}.see b{color:#fff}.see svg{width:18px;height:18px;flex:none}
.types .k{margin-bottom:18px}
.tl{display:flex;flex-wrap:wrap;gap:8px}
.tl a{padding:8px 14px;border-radius:999px;background:var(--bg);box-shadow:inset 0 0 0 1px var(--line);font-weight:600;font-size:.9rem;transition:background .2s,color .2s}
.tl a:hover{background:#e0e7ff}
.tl a[aria-current]{background:var(--ink);color:#fff}
.trust{display:flex;flex-wrap:wrap;gap:10px 22px;margin:34px 0 0;padding:0;list-style:none;color:rgba(255,255,255,.78);font-size:.93rem;font-weight:600}
.trust li{display:flex;align-items:center;gap:8px}
.trust svg{width:18px;height:18px;color:var(--green)}

/* hero slider: what Nexvora makes, one slide per service */
.hs{max-width:620px;width:100%;margin:0 auto}
.hs__stage{position:relative;height:560px;touch-action:pan-y}
.hs__s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .6s,visibility 0s .6s}
.hs__s.on{opacity:1;visibility:visible;transition:opacity .6s}
.hs__f{position:absolute}
.hs__f img{display:block;width:100%}
.ph{width:250px;aspect-ratio:9/18.5;border-radius:38px;padding:9px;background:linear-gradient(160deg,#2a2f4f,#0d1030);box-shadow:0 40px 80px rgba(0,0,0,.5),inset 0 0 0 1.5px rgba(255,255,255,.12)}
.ph img{height:100%;object-fit:cover;object-position:top;border-radius:30px}
.sh{width:250px;padding:8px;border-radius:20px;background:#fff;box-shadow:0 40px 80px rgba(0,0,0,.5)}
.sh img{border-radius:13px}
.hs__f.p1{left:50%;top:0;z-index:3;transform:translateX(-50%)}
.ph.p1{width:270px}
.sh.p1{width:300px;top:40px}
.hs__f.p2{left:0;top:80px;z-index:2;transform:rotate(-8deg)}
.hs__f.p3{right:0;top:80px;z-index:2;transform:rotate(8deg)}
.sh.p2,.sh.p3{top:150px}
.hs__s.on .p1{animation:hsC .8s cubic-bezier(.2,.8,.2,1) both}
.hs__s.on .p2{animation:hsL .9s .08s cubic-bezier(.2,.8,.2,1) both}
.hs__s.on .p3{animation:hsR .9s .08s cubic-bezier(.2,.8,.2,1) both}
@keyframes hsC{from{opacity:0;transform:translate(-50%,40px) scale(.94)}}
@keyframes hsL{from{opacity:0;transform:translateX(60px) rotate(0)}}
@keyframes hsR{from{opacity:0;transform:translateX(-60px) rotate(0)}}
.badge{position:absolute;z-index:4;left:50%;bottom:-6px;transform:translateX(-50%);background:#fff;color:var(--ink);border-radius:18px;padding:12px 18px;box-shadow:0 20px 40px rgba(0,0,0,.35);display:flex;align-items:center;gap:12px;white-space:nowrap}
.hs__s.on .badge{animation:hsB .7s .35s cubic-bezier(.2,.8,.2,1) both}
@keyframes hsB{from{opacity:0;transform:translate(-50%,20px)}}
.badge b{font-size:1.5rem;font-weight:800}
.badge small{display:block;color:var(--muted);font-size:.8rem;line-height:1.3}
.hs__bar{display:flex;align-items:center;gap:12px;margin-top:30px}
.hs__cap{flex:1;min-width:0;display:flex;align-items:center;gap:10px;font-weight:700;color:#fff}
.hs__cap span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hs__cap svg{width:18px;height:18px;flex:none;color:#a5b8ff}
.hs__dots{display:flex;gap:6px}
.hs__dots button{width:8px;height:8px;border-radius:999px;border:0;padding:0;background:rgba(255,255,255,.3);cursor:pointer;transition:width .3s,background .3s}
.hs__dots button[aria-current]{width:26px;background:var(--grad)}
.hs__arw{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}
.hs__arw svg{width:18px;height:18px}
.hs__arw:hover{background:rgba(255,255,255,.2)}
@media(max-width:600px){.hs__stage{height:440px}.ph{width:180px;border-radius:30px;padding:7px}.ph img{border-radius:24px}.ph.p1{width:205px}.sh{width:180px}.sh.p1{width:230px;top:30px}.sh.p2,.sh.p3{top:130px}.hs__f.p2{left:-14px}.hs__f.p3{right:-14px}.hs__arw{display:none}}

/* website offer: price bar, then every sample */
.offer{position:relative;overflow:hidden;border-radius:32px;background:linear-gradient(135deg,#0d1440,#070b24 55%,#1a0f45);color:#fff;padding:clamp(28px,4vw,56px);display:grid;gap:34px;align-items:center;box-shadow:0 40px 80px rgba(11,18,51,.25)}
.offer::before{content:"";position:absolute;inset:0;background:radial-gradient(520px 300px at 0% 0%,rgba(79,123,255,.35),transparent 70%),radial-gradient(520px 320px at 100% 100%,rgba(139,92,246,.35),transparent 70%);pointer-events:none}
.offer>*{position:relative}
@media(min-width:1100px){.offer{grid-template-columns:1.15fr 1.1fr minmax(260px,.6fr);gap:48px}}
.offer .k{color:#a5b8ff}
.offer h2{font-size:clamp(1.5rem,2.4vw,2.1rem);margin-top:12px}
.pr{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin-top:20px}
.pr b{font-size:clamp(3.2rem,6vw,4.6rem);font-weight:800;letter-spacing:-.04em;line-height:1}
.pr span{color:rgba(255,255,255,.7);font-weight:600}
.mo{display:inline-flex;align-items:center;gap:8px;margin-top:14px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.mo b{font-size:1.15rem;font-weight:800}
.mo span{color:rgba(255,255,255,.75)}
.mo__n{margin:12px 0 0;color:rgba(255,255,255,.6);font-size:.92rem;max-width:440px}
.offer h4{margin:0 0 12px;font-size:.8rem;text-transform:uppercase;letter-spacing:.12em;color:#a5b8ff}
:lang(bn) .offer h4,:lang(hi) .offer h4{letter-spacing:.02em;font-size:.9rem}
.secs{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0;counter-reset:s}
.secs li{counter-increment:s;display:flex;align-items:center;gap:8px;border-radius:999px;padding:6px 14px 6px 6px;font-weight:700;font-size:.92rem;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.secs li::before{content:counter(s);width:24px;height:24px;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font-size:.75rem;font-weight:800}
.ticks{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:12px 20px}
@media(min-width:600px){.ticks{grid-template-columns:1fr 1fr}}
.ticks li{display:flex;gap:10px;font-weight:600;color:rgba(255,255,255,.88)}
.ticks svg{width:20px;height:20px;flex:none;color:var(--green)}
.offer__c{display:grid;gap:12px}
.offer__c .btn{width:100%}
.offer__c p{margin:4px 0 0;text-align:center;color:rgba(255,255,255,.6);font-size:.88rem}
.allh{text-align:center;max-width:820px;margin:clamp(64px,8vw,100px) auto 26px}
.allh h2{margin-top:14px;font-size:clamp(1.6rem,3.2vw,2.6rem)}
.allh p{margin:14px 0 0;color:var(--muted);font-size:1.05rem}
.fil{position:sticky;top:76px;z-index:20;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:26px;padding:12px 0;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);box-shadow:0 0 0 100vmax rgba(255,255,255,.94);clip-path:inset(0 -100vmax)}
@media(max-width:759px){.fil{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;padding:10px 0}.fil::-webkit-scrollbar{display:none}.fil button{flex:none}}
.fil button{font:inherit;font-weight:700;font-size:.92rem;border:0;cursor:pointer;padding:10px 18px;border-radius:999px;background:var(--bg);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);transition:background .2s,color .2s,box-shadow .2s}
.fil button small{font-size:.75rem;opacity:.6;margin-left:6px}
.fil button:hover{box-shadow:inset 0 0 0 1px #c7d2fe}
.fil button[aria-pressed="true"]{background:var(--ink);color:#fff;box-shadow:0 10px 24px rgba(11,18,51,.2)}
.wgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
@media(min-width:760px){.wgrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}}
@media(min-width:1100px){.wgrid{grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}}
.wc{position:relative;display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px var(--line);transition:transform .3s,box-shadow .3s}
.wc[hidden]{display:none}
/* winter offer ribbon across the top left corner of every card */
.wc__rb{position:absolute;z-index:4;top:22px;left:-48px;width:190px;padding:7px 0;transform:rotate(-45deg);background:linear-gradient(90deg,#0284c7,#2563eb);color:#fff;text-align:center;font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;box-shadow:0 4px 12px rgba(2,32,90,.3);pointer-events:none}
.wc__rb::before,.wc__rb::after{content:"";position:absolute;left:0;right:0;height:1px;background:rgba(255,255,255,.35)}.wc__rb::before{top:3px}.wc__rb::after{bottom:3px}
@media(max-width:759px){.wc__rb{top:16px;left:-50px;width:170px;padding:5px 0;font-size:.6rem}}
.wc:hover{transform:translateY(-6px);box-shadow:0 0 0 1px transparent,0 26px 50px rgba(11,18,51,.12)}
.wc.hit{box-shadow:0 0 0 2px var(--blue),0 22px 46px rgba(59,91,253,.2)}
.wc__stage{position:relative;display:block;aspect-ratio:5/4;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#fff 0%,transparent 60%),var(--t,#eef1ff)}
.wc__ph{position:absolute;left:50%;top:13%;width:60%;aspect-ratio:360/690;transform:translateX(-50%);border-radius:22px;padding:5px;background:#0d1030;box-shadow:0 24px 40px rgba(11,18,51,.22);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.wc__ph img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:17px;transition:object-position 3s ease}
.wc:hover .wc__ph{transform:translate(-50%,-8%)}
.wc:hover .wc__ph img{object-position:bottom}
.wc__t{display:flex;align-items:center;gap:12px;padding:16px 18px 18px;min-width:0}
.wc__t>span:first-child{flex:1;min-width:0}
.wc__t b{display:block;font-size:1rem;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wc__t small{display:block;color:var(--muted);font-size:.86rem;margin-top:2px}
.wc__go{flex:none;width:36px;height:36px;border-radius:50%;background:var(--bg);color:var(--ink);display:grid;place-items:center;transition:background .25s,color .25s,transform .25s}
.wc__go svg{width:16px;height:16px}
.wc:hover .wc__go{background:var(--ink);color:#fff;transform:rotate(45deg)}
@media(max-width:759px){.wc{border-radius:18px}.wc__ph{width:62%;border-radius:16px;padding:4px}.wc__ph img{border-radius:12px}.wc__t{padding:12px 12px 14px;gap:8px}.wc__t b{font-size:.9rem}.wc__t small{font-size:.78rem}.wc__go{display:none}}
.wc__sh{position:absolute;left:9%;right:9%;top:12%;bottom:-8%;border-radius:14px;padding:6px;background:#fff;box-shadow:0 24px 40px rgba(11,18,51,.18);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.wc__sh img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:9px}
.wc:hover .wc__sh{transform:translateY(-5%)}
.wc__sh--w{left:7%;right:7%;top:50%;bottom:auto;transform:translateY(-50%)}
.wc__sh--w img{height:auto}
.wc:hover .wc__sh--w{transform:translateY(-56%)}
.wc__p{display:block;margin-top:8px;font-size:.86rem;color:var(--muted);font-weight:600}
.wc__p b{display:inline;font-size:1rem;color:var(--ink);font-weight:800}
.gal__cta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;margin-top:34px}
.gal__cta a:not(.btn){display:inline-flex;align-items:center;gap:6px;color:var(--blue);font-weight:700;font-size:.92rem}
.gal__cta a svg{width:18px;height:18px}
.gal__cta .btn{margin-left:auto;min-height:48px}
@media(max-width:759px){.gal__cta .btn{margin-left:0;width:100%}.wc__p{font-size:.78rem}.wc__p b{font-size:.9rem}.wc__sh{left:7%;right:7%;padding:4px;border-radius:10px}.wc__sh img{border-radius:7px}}
.wc.in{animation:wcIn .45s both}
@keyframes wcIn{from{opacity:0;transform:translateY(14px)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}

/* services */
.sgrid{display:grid;gap:22px}
@media(min-width:760px){.sgrid{grid-template-columns:repeat(2,1fr)}.sgrid .svc:first-child{grid-column:span 2}}
@media(min-width:1100px){.sgrid{grid-template-columns:repeat(3,1fr)}.sgrid .svc:first-child{grid-column:span 2}.sgrid .svc:first-child .thumbs{height:300px;grid-template-columns:1fr 1fr 1.6fr;grid-template-rows:1fr}.sgrid .svc:first-child .thumbs a:first-child{grid-row:auto}.sgrid .svc:first-child .thumbs img{object-fit:contain;object-position:center}}
.svc{border:1px solid var(--line);border-radius:24px;padding:14px;background:#fff;display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}
.svc:hover{box-shadow:0 24px 50px rgba(11,18,51,.1);transform:translateY(-3px)}
.thumbs{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:8px;height:220px}
.thumbs a{display:block;border-radius:14px;overflow:hidden;background:var(--bg)}
.thumbs a:first-child{grid-row:1/3}
.thumbs img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .3s}
.thumbs a:hover img{transform:scale(1.05)}
.svc__b{padding:18px 8px 6px;display:flex;flex-direction:column;flex:1}
.svc h3{font-size:1.2rem;letter-spacing:-.01em}
.svc p{margin:8px 0 18px;color:var(--muted);font-size:.95rem}
.svc .row{margin-top:auto;display:flex;gap:8px;align-items:center;justify-content:space-between}
.svc .row .btn{min-height:44px;padding:0 16px;font-size:.9rem;box-shadow:none}
.svc .cnt{display:inline-flex;align-items:center;gap:6px;font-size:.9rem;color:var(--blue);font-weight:700}.svc .cnt svg{width:18px;height:18px}

/* big projects */
.dark{background:var(--navy);color:#fff;position:relative;overflow:hidden}
.dark::before{content:"";position:absolute;inset:0;background:radial-gradient(600px 400px at 85% 0%,rgba(139,92,246,.3),transparent 70%),radial-gradient(600px 400px at 0% 100%,rgba(79,123,255,.25),transparent 70%)}
.dark .wrap{position:relative}
.dark .k{color:#a5b8ff}
.dark .head p{color:rgba(255,255,255,.7)}
.bgrid{display:grid;gap:22px}
@media(min-width:900px){.bgrid{grid-template-columns:repeat(3,1fr)}}
.big{border-radius:24px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);overflow:hidden;display:flex;flex-direction:column}
.big__img{height:200px;overflow:hidden;background:rgba(255,255,255,.04);cursor:zoom-in;border:0;padding:0;display:block;width:100%}
.big__img img{width:100%;height:100%;object-fit:cover;object-position:top}
.big__b{padding:22px;display:flex;flex-direction:column;flex:1}
.big h3{font-size:1.25rem}
.big p{margin:8px 0 20px;color:rgba(255,255,255,.7)}
.big .btn{margin-top:auto;width:100%}
.big .num{margin-top:12px;text-align:center;font-weight:700;color:#fff;font-size:1.05rem}
.big .num small{display:block;font-size:.8rem;color:rgba(255,255,255,.55);font-weight:500}
.big .live{display:inline-flex;align-items:center;gap:6px;color:#a5b8ff;font-weight:700;font-size:.9rem;margin:-8px 0 18px}
.big .live svg{width:15px;height:15px}

/* me */
.me__in{display:grid;gap:32px;align-items:center;max-width:1100px}
@media(min-width:800px){.me__in{grid-template-columns:220px 1fr;gap:56px}}
.me__in img{width:200px;height:200px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 8px #fff,0 0 0 10px #c7d2fe,0 24px 50px rgba(59,91,253,.25)}
.me__in h2{margin-top:12px}
.me__in p:not(.k){color:var(--muted);font-size:1.1rem;margin:14px 0 0;max-width:640px}
.me__links{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.me__links .btn{min-height:48px}
.me__msme{display:inline-block;margin-top:18px;color:var(--muted);font-weight:600;font-size:.85rem}
/* steps + faq */
.two{display:grid;gap:48px}
@media(min-width:1000px){.two{grid-template-columns:1fr 1fr;gap:80px}}
.steps{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:14px;counter-reset:n}
.steps li{display:flex;gap:18px;align-items:flex-start;padding:20px;border-radius:20px;background:var(--bg)}
.steps li::before{counter-increment:n;content:counter(n);flex:none;width:44px;height:44px;border-radius:14px;background:var(--grad);color:#fff;display:grid;place-items:center;font-weight:800;font-size:1.1rem}
.steps h3{font-size:1.08rem;letter-spacing:0}
.steps p{margin:4px 0 0;color:var(--muted)}
.faq{margin-top:28px;display:grid;gap:10px}
.faq details{border:1px solid var(--line);border-radius:18px;padding:0 20px}
.faq summary{cursor:pointer;list-style:none;padding:18px 0;font-weight:700;display:flex;justify-content:space-between;gap:12px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:1.5rem;line-height:1;color:var(--blue)}
.faq details[open] summary::after{content:"\\2212"}
.faq p{margin:0 0 18px;color:var(--muted)}

/* closing band */
.band{padding:0 0 clamp(64px,9vw,110px)}
.band__in{border-radius:32px;background:var(--grad);color:#fff;padding:clamp(32px,5vw,64px);display:grid;gap:28px;align-items:center;position:relative;overflow:hidden}
.band__in::after{content:"";position:absolute;right:-80px;top:-80px;width:320px;height:320px;border-radius:50%;background:rgba(255,255,255,.12)}
@media(min-width:900px){.band__in{grid-template-columns:1fr auto}}
.band h2{font-size:clamp(1.8rem,3.6vw,2.8rem)}
.band p{margin:10px 0 0;opacity:.9;font-size:1.1rem}
.band .phone{font-size:clamp(1.6rem,3vw,2.2rem);font-weight:800;display:block;margin-top:14px;position:relative;z-index:1}
.band .cta{margin-top:0;position:relative;z-index:1}
.band .btn--glass{background:rgba(255,255,255,.18)}
.ft{border-top:1px solid var(--line);padding:26px 0 100px;font-size:.9rem;color:var(--muted)}
.ft .wrap{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between}
.ft a{color:var(--ink);font-weight:600}
@media(min-width:900px){.ft{padding-bottom:26px}}

/* mobile bar, lightbox, to top */
/* floating call and WhatsApp: round icons, one above the other */
.mbar{position:fixed;right:16px;bottom:16px;z-index:60;display:flex;flex-direction:column;gap:12px;margin-bottom:env(safe-area-inset-bottom);opacity:0;transform:translateY(20px);pointer-events:none;transition:opacity .3s,transform .3s}
.mbar.on{opacity:1;transform:none;pointer-events:auto}
.fb{position:relative;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;color:#fff;box-shadow:0 10px 24px rgba(7,11,36,.3);transition:transform .15s}
.fb:hover{transform:scale(1.07)}
.fb svg{width:28px;height:28px}
.fb--wa{background:#1fae54}.fb--call{background:#2f4ac0}
.fb--wa::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(31,174,84,.55);animation:fbp 2.4s infinite}
@media(min-width:900px){.mbar{right:24px;bottom:94px;gap:14px}.fb{width:62px;height:62px}.fb svg{width:30px;height:30px}}
@keyframes fbp{70%{box-shadow:0 0 0 14px rgba(31,174,84,0)}100%{box-shadow:0 0 0 0 rgba(31,174,84,0)}}
@media(prefers-reduced-motion:reduce){.fb--wa::after{animation:none}}
.up{position:fixed;left:16px;bottom:16px;z-index:55;width:46px;height:46px;border-radius:50%;border:0;background:var(--ink);color:#fff;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .2s;cursor:pointer}
.up.on{opacity:.9;pointer-events:auto}.up svg{width:20px;height:20px}
@media(min-width:900px){.up{left:auto;right:32px;bottom:24px}}
`;

// focus: a sample slug for a business-type landing page, or null for the main page
function page(lang, focus = null) {
  const tc = TYPE_COPY[lang];
  const ty = focus && TYPES[focus][lang];
  const fs0 = focus && SAMPLES.find((s) => s.slug === focus);
  const c = focus ? { ...C[lang], title: tc.title(ty), desc: tc.desc(ty), h1a: tc.h1(ty), h1b: "", lead: `${ty[ty.length - 1]} ${C[lang].lead}` } : C[lang];
  const pageHref = (l) => (focus ? typeHref(l, focus) : href(l));
  const url = SITE + pageHref(lang);
  const waMain = wa(focus ? `${c.waText}${c.webK} (${fs0.type[lang]})` : c.waText);
  const ids = ["website", "services", "projects", "contact"];
  const fonts = `family=Plus+Jakarta+Sans:wght@400;500;600;700;800${lang === "bn" ? "&family=Noto+Sans+Bengali:wght@400;500;600;700" : lang === "hi" ? "&family=Noto+Sans+Devanagari:wght@400;500;600;700" : ""}`;
  const x = X[lang];
  const langLinks = LANGS.map((l) => `<a href="${pageHref(l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ""}>${C[l].langFull}</a>`).join("");
  // samples in grid order: on a type page its own sample first, then its group
  const related = focus ? SAMPLES.filter((s) => s.g === fs0.g && s.slug !== focus) : [];
  const order = focus ? [fs0, ...related, ...SAMPLES.filter((s) => s.g !== fs0.g)] : SAMPLES;
  const pick = [...related, ...SAMPLES.filter((s) => s.slug !== focus && !related.includes(s))];
  const heroWeb = focus ? [`${IMG}/web/${focus}.jpg`, `${IMG}/web/${pick[0].slug}.jpg`, `${IMG}/web/${pick[1].slug}.jpg`] : [`${IMG}/salon.jpg`, `${IMG}/clinic.jpg`, `${IMG}/coaching.jpg`];
  // hero slider: one slide per thing Nexvora makes; items are [image, phone|sheet]
  const slides = [
    { cap: focus ? `${tc.see} ${fs0.name}` : `${c.webK} · ${rs(PRICE)}`, to: focus ? `/demo/${focus}/care?basic` : "#website", badge: true, items: heroWeb.map((src) => [src, "ph"]) },
    { cap: c.services[0][0], to: "#services", items: [[`${IMG}/ad-sample.jpg`, "ph"], [`${IMG}/posts-sample.jpg`, "ph"], ["/samples/posts-5.jpg", "sh"]] },
    { cap: c.services[1][0], to: "#services", items: [["/samples/poster.jpg", "sh"], ["/samples/visiting-card.jpg", "sh"], ["/samples/menu.jpg", "sh"]] },
    { cap: c.services[3][0], to: "#services", items: [[`${IMG}/card-salon.jpg`, "ph"], [`${IMG}/card-jewellery.jpg`, "ph"], [`${IMG}/card-clinic.jpg`, "ph"]] },
    { cap: c.big[0][0], to: "#projects", items: [[`${IMG}/store.jpg`, "ph"], ["/samples/tool.jpg", "sh"], ["/samples/pwa.jpg", "sh"]] },
  ];
  const counts = Object.fromEntries(GROUPS.map((g) => [g, g === "all" ? SAMPLES.length : SAMPLES.filter((s) => s.g === g).length]));
  const thumb = (id, alt, pdf) => `<a href="${pdf}" target="_blank" rel="noopener" aria-label="${esc(alt)}"><img src="${PIC(id)}" alt="${esc(alt)}" loading="lazy"></a>`;
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${C[l].htmlLang}" href="${SITE}${pageHref(l)}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${pageHref("en")}">`;

  return `<!DOCTYPE html>
<html lang="${c.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}">
<link rel="canonical" href="${url}">
${alternates}
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nexvora Technologies">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-cover.png">
<meta property="og:locale" content="${c.htmlLang.replace("-", "_")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="IN-WB">
<meta name="geo.placename" content="Kolkata">
<meta name="theme-color" content="#070b24">
<link rel="icon" href="/logo-mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${fonts}&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(schema(lang, c, url)).replace(/</g, "\\u003c")}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${GA}");</script>
<style>${CSS}</style>
</head>
<body>
<header class="hd" id="hd"><div class="hd__in">
  <a class="hd__logo" href="${href(lang)}" aria-label="Nexvora Technologies"><img src="/logo-wordmark-white.png" alt="Nexvora Technologies" width="159" height="32"></a>
  <span class="hd__sp"></span>
  <nav aria-label="Sections">${c.nav.map((n, i) => `<a href="#${ids[i]}">${esc(n)}</a>`).join("")}</nav>
  <div class="hd__act">
  <details class="lang"><summary aria-label="Language">${ICON.globe}<span>${C[lang].langFull}</span>${ICON.caret}</summary><div class="lang__menu">${langLinks}</div></details>
  <a class="hd__tel" href="${TEL}" aria-label="${esc(c.callBtn)} ${PHONE}">${ICON.call}${PHONE}</a>
  <a class="btn btn--wa" href="${waMain}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}<span>${esc(c.talk)}</span></a>
  </div>
  <button class="burger" type="button" aria-label="${esc(x.menu)}" aria-expanded="false" aria-controls="dr"><span></span><span></span><span></span></button>
</div></header>

<div class="dr" id="dr" aria-hidden="true">
  <div class="dr__bg" data-close></div>
  <nav class="dr__p" aria-label="${esc(x.menu)}">
    <div class="dr__top"><img src="/logo-wordmark-white.png" alt="Nexvora Technologies" width="129" height="26"><button class="dr__x" type="button" data-close aria-label="${esc(x.close)}">&times;</button></div>
    <div class="dr__links">${c.nav.map((n, i) => `<a href="#${ids[i]}" style="--i:${i}"><small>0${i + 1}</small>${esc(n)}${ICON.arrow}</a>`).join("")}</div>
    <div class="dr__lang">${langLinks}</div>
    <div class="dr__cta"><a class="btn btn--wa" href="${waMain}" target="_blank" rel="noopener">${ICON.wa}${esc(c.waBtn)}</a><a class="btn btn--glass" href="${TEL}">${ICON.call}${PHONE}</a></div>
  </nav>
</div>

<main>
<section class="hero"><div class="wrap">
  <div>
    <p class="k">${esc(c.kicker)}</p>
    <h1>${esc(c.h1a)}<span class="price grad">${rs(PRICE)}</span>${esc(c.h1b)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <div class="cta"><a class="btn btn--wa" href="${waMain}" target="_blank" rel="noopener">${ICON.wa}${esc(c.waBtn)}</a><a class="btn btn--glass" href="${TEL}">${ICON.call}${PHONE}</a></div>
    ${focus ? `<a class="see" href="/demo/${focus}/care?basic" target="_blank" rel="noopener">${ICON.arrow}<span>${esc(tc.see)} <b>${esc(fs0.name)}</b></span></a>` : ""}
    <ul class="trust">${c.trust.map((t) => `<li>${ICON.check}${esc(t)}</li>`).join("")}</ul>
  </div>
  <div class="hs" aria-roledescription="carousel">
    <div class="hs__stage">${slides.map((s, i) => `
      <div class="hs__s${i ? "" : " on"}" data-cap="${esc(s.cap)}" data-to="${s.to}" aria-hidden="${i ? "true" : "false"}">${[1, 2, 0].map((j) => `<div class="hs__f ${s.items[j][1]} p${j + 1}"><img src="${s.items[j][0]}" alt=""${i ? ' loading="lazy"' : ""}></div>`).join("")}${s.badge ? `<div class="badge"><b>${rs(PRICE)}</b><small>${esc(c.once)}<br>+ ${rs(MONTHLY)} ${esc(c.perMonth)}</small></div>` : ""}</div>`).join("")}
    </div>
    <div class="hs__bar">
      <a class="hs__cap" href="${slides[0].to}"${focus ? ' target="_blank" rel="noopener"' : ""}>${ICON.arrow}<span>${esc(slides[0].cap)}</span></a>
      <div class="hs__dots">${slides.map((s, i) => `<button type="button" aria-label="${i + 1}"${i ? "" : ' aria-current="true"'}></button>`).join("")}</div>
      <button class="hs__arw" type="button" data-d="-1" aria-label="${esc(x.prev)}">${ICON.prev}</button><button class="hs__arw" type="button" data-d="1" aria-label="${esc(x.next)}">${ICON.next}</button>
    </div>
  </div>
</div></section>

<section class="sec" id="website"><div class="wrap">
  <div class="offer">
    <div>
      <p class="k">${esc(c.webK)}</p>
      <h2>${esc(c.webH)}</h2>
      <div class="pr"><b class="grad">${rs(PRICE)}</b><span>${esc(c.once)}</span></div>
      <div class="mo"><b>+ ${rs(MONTHLY)}</b><span>${esc(c.perMonth)}</span></div>
      <p class="mo__n">${esc(c.monthNote)}</p>
    </div>
    <div>
      <h4>${esc(c.sectionsLbl)}</h4>
      <ol class="secs">${c.sections.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      <ul class="ticks">${c.incl.map((t) => `<li>${ICON.check}<span>${esc(t)}</span></li>`).join("")}</ul>
    </div>
    <div class="offer__c">
      <a class="btn btn--wa" href="${wa(c.waText + c.webK + " " + rs(PRICE))}" target="_blank" rel="noopener">${ICON.wa}${esc(c.waBtn)}</a>
      <a class="btn btn--glass" href="${TEL}">${ICON.call}${PHONE}</a>
    </div>
  </div>

  <div class="allh"><p class="k">${esc(c.samplesLbl)} · ${SAMPLES.length}</p><h2>${esc(x.allH)}</h2><p>${esc(x.allP)}</p></div>
  <div class="gal">
  <div class="fil">${GROUPS.map((g, i) => `<button type="button" data-g="${g}" aria-pressed="${i ? "false" : "true"}">${esc(x.groups[g])}<small>${counts[g]}</small></button>`).join("")}</div>
  <div class="wgrid">${order.map((s) => `
    <a class="wc${s.slug === focus ? " hit" : ""}" href="/demo/${s.slug}/care?basic" target="_blank" rel="noopener" data-g="${s.g}" style="--t:${s.tint}"><span class="wc__rb">❄ ${esc(x.ribbon)}</span><span class="wc__stage"><span class="wc__ph"><img src="${IMG}/web/${s.slug}.jpg" alt="${esc(s.name)}, ${esc(s.type[lang])}" loading="lazy" width="360" height="760"></span></span><span class="wc__t"><span><b>${esc(s.name)}</b><small>${esc(s.type[lang])}</small><span class="wc__p"><b>${rs(PRICE)}</b> + ${rs(MONTHLY)} ${esc(c.perMonth)}</span></span><span class="wc__go">${ICON.arrow}</span></span></a>`).join("")}
  </div>
  </div>
</div></section>

<section class="sec" id="services" style="padding-top:0"><div class="wrap">
  <div class="head"><p class="k">${esc(c.servK)} · ${DESIGNS.length}</p><h2>${esc(c.servH)}</h2><p>${esc(x.servP)}</p></div>
  <div class="gal">
  <div class="fil"><button type="button" data-g="all" aria-pressed="true">${esc(x.groups.all)}<small>${DESIGNS.length}</small></button>${c.services.map(([t], i) => `<button type="button" data-g="s${i}" aria-pressed="false">${esc(t)}<small>${PDFS[i].files.length}</small></button>`).join("")}</div>
  <div class="wgrid">${DESIGNS.map((d) => `
    <a class="wc" href="${d.href}" target="_blank" rel="noopener" data-g="s${d.svc}" style="--t:${d.tint}"><span class="wc__rb">❄ ${esc(x.ribbon)}</span><span class="wc__stage">${d.phone ? `<span class="wc__ph"><img src="${d.src}" alt="${esc(d.kind[lang])}, ${esc(d.client)}" loading="lazy"></span>` : `<span class="wc__sh${d.wide ? " wc__sh--w" : ""}"><img src="${d.src}" alt="${esc(d.kind[lang])}, ${esc(d.client)}" loading="lazy"></span>`}</span><span class="wc__t"><span><b>${esc(d.kind[lang])}</b><small>${esc(d.client)}</small><span class="wc__p">${d.price ? `<b>${rs(d.price)}</b> ${esc(x.design)}` : esc(c.ask)}</span></span><span class="wc__go">${ICON.arrow}</span></span></a>`).join("")}
  </div>
  </div>
  <div class="gal__cta">${c.services.map(([t], i) => `<a href="${PDFS[i].url}" target="_blank" rel="noopener">${ICON.doc}${esc(t)} (PDF)</a>`).join("")}<a class="btn btn--dark" href="${wa(c.waText + c.servH)}" target="_blank" rel="noopener">${ICON.wa}${esc(c.ask)}</a></div>
</div></section>

<section class="sec dark" id="projects"><div class="wrap">
  <div class="head"><p class="k">${esc(c.bigK)}</p><h2>${esc(c.bigH)}</h2><p>${esc(c.bigP)}</p></div>
  <div class="bgrid">${c.big.map(([t, p, id]) => `<article class="big">
    <a class="big__img" href="${LIVE[id] || PIC(id)}" target="_blank" rel="noopener" aria-label="${esc(t)}"><img src="${PIC(id)}" alt="${esc(t)}" loading="lazy"></a>
    <div class="big__b"><h3>${esc(t)}</h3><p>${esc(p)}</p>
    ${LIVE[id] ? `<a class="live" href="${LIVE[id]}" target="_blank" rel="noopener">${esc(c.open)}${ICON.arrow}</a>` : ""}
    <a class="btn btn--wa" href="${wa(c.waText + t)}" target="_blank" rel="noopener">${ICON.wa}${esc(c.talkDev)}</a>
    <a class="num" href="${TEL}">${PHONE}</a></div>
  </article>`).join("")}</div>
</div></section>

<section class="sec me"><div class="wrap me__in">
  <img src="/santanu-sarkar.jpg" alt="Santanu Sarkar" width="200" height="200" loading="lazy">
  <div><p class="k">${esc(c.meK)}</p><h2>${esc(c.meH)}</h2><p>${esc(c.meP)}</p>
  <small class="me__msme">MSME ${UDYAM}</small></div>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap two">
  <div><p class="k">${esc(c.stepsH)}</p><ol class="steps">${c.steps.map(([h, p]) => `<li><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join("")}</ol></div>
  <div><p class="k">${esc(c.faqH)}</p><div class="faq">${c.faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div>
</div></section>


<section class="band" id="contact"><div class="wrap"><div class="band__in">
  <div><h2>${esc(c.ctaH)}</h2><p>${esc(c.ctaP)}</p><a class="phone" href="${TEL}">${PHONE}</a></div>
  <div class="cta"><a class="btn btn--wa" href="${waMain}" target="_blank" rel="noopener">${ICON.wa}${esc(c.waBtn)}</a><a class="btn btn--glass" href="${TEL}">${ICON.call}${esc(c.callBtn)}</a></div>
</div></div></section>
</main>

<footer class="ft"><div class="wrap">
  <span>© ${new Date().getFullYear()} Nexvora Technologies · ${esc(c.where)} · ${UDYAM}</span>
  <span><a href="mailto:${EMAIL}">${EMAIL}</a></span>
</div></footer>

<div class="mbar"><a class="fb fb--wa" href="${waMain}" target="_blank" rel="noopener" aria-label="WhatsApp ${PHONE}">${ICON.wa}</a><a class="fb fb--call" href="${TEL}" aria-label="${esc(c.callBtn)} ${PHONE}">${ICON.call}</a></div>
<button class="up" type="button" aria-label="Back to top">${ICON.up}</button>
<script>
(function(){
var hd=document.getElementById("hd"),u=document.querySelector(".up");
var fb=document.querySelector(".mbar");
function s(){hd.classList.toggle("solid",scrollY>30);u.classList.toggle("on",scrollY>800);fb.classList.toggle("on",scrollY>innerHeight*.6)}addEventListener("scroll",s,{passive:true});s();
u.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})});
var lg=document.querySelector(".lang");document.addEventListener("click",function(e){if(lg.open&&!lg.contains(e.target))lg.open=false});
var dr=document.getElementById("dr"),bu=document.querySelector(".burger");
function menu(o){dr.classList.toggle("open",o);dr.setAttribute("aria-hidden",o?"false":"true");bu.setAttribute("aria-expanded",o?"true":"false");document.documentElement.style.overflow=o?"hidden":""}
bu.addEventListener("click",function(){menu(!dr.classList.contains("open"))});
dr.addEventListener("click",function(e){if(e.target.closest("[data-close]")||e.target.closest(".dr__links a,.dr__cta a"))menu(false)});
addEventListener("keydown",function(e){if(e.key==="Escape")menu(false)});
var hs=document.querySelector(".hs");if(hs){var sl=hs.querySelectorAll(".hs__s"),dt=hs.querySelectorAll(".hs__dots button"),cap=hs.querySelector(".hs__cap"),k=0,t;
function go(n){sl[k].classList.remove("on");sl[k].setAttribute("aria-hidden","true");dt[k].removeAttribute("aria-current");k=(n+sl.length)%sl.length;sl[k].classList.add("on");sl[k].setAttribute("aria-hidden","false");dt[k].setAttribute("aria-current","true");cap.lastChild.textContent=sl[k].getAttribute("data-cap");var to=sl[k].getAttribute("data-to");cap.setAttribute("href",to);if(to.charAt(0)==="#")cap.removeAttribute("target");else cap.setAttribute("target","_blank")}
function play(){clearInterval(t);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)t=setInterval(function(){go(k+1)},4500)}
dt.forEach(function(b,i){b.addEventListener("click",function(){go(i);play()})});
hs.querySelectorAll(".hs__arw").forEach(function(b){b.addEventListener("click",function(){go(k+ +b.getAttribute("data-d"));play()})});
hs.addEventListener("mouseenter",function(){clearInterval(t)});hs.addEventListener("mouseleave",play);
var x0=null;hs.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});hs.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(k+(dx<0?1:-1));play()}x0=null});
document.addEventListener("visibilitychange",function(){document.hidden?clearInterval(t):play()});play()}
document.querySelectorAll(".gal").forEach(function(gal){var fb=gal.querySelectorAll(".fil button"),wc=gal.querySelectorAll(".wc"),fl=gal.querySelector(".fil");
fb.forEach(function(b){b.addEventListener("click",function(){var g=b.getAttribute("data-g");fb.forEach(function(o){o.setAttribute("aria-pressed",o===b?"true":"false")});wc.forEach(function(c){var on=g==="all"||c.getAttribute("data-g")===g;c.hidden=!on;c.classList.remove("in");if(on){void c.offsetWidth;c.classList.add("in")}});
if(b.scrollIntoView&&fl.scrollWidth>fl.clientWidth)b.scrollIntoView({block:"nearest",inline:"center"});
var top=gal.getBoundingClientRect().top+scrollY-80;if(scrollY>top+5)scrollTo({top:top,behavior:"smooth"})})})});
var fq=(location.search.match(/[?&]for=([a-z-]+)/)||[])[1];if(fq){var gb=document.querySelector('.fil button[data-g="'+fq+'"]');if(gb)gb.click();else{var one=document.querySelector('.wc[href^="/demo/'+fq+'/"]');if(one){var g0=one.getAttribute("data-g");one.parentNode.insertBefore(one,one.parentNode.firstChild);document.querySelector('.fil button[data-g="'+g0+'"]').click();one.classList.add("hit")}}}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||typeof gtag!=="function")return;var h=a.getAttribute("href");if(/wa\\.me/.test(h))gtag("event","whatsapp_click",{page:"nexvora-${lang}"});else if(/^tel:/.test(h))gtag("event","call_click",{page:"nexvora-${lang}"})});
})();
</script>
</body>
</html>
`;
}

for (const lang of LANGS) {
  const html = page(lang);
  if (/[\u2014\u2013]/.test(html.replace(/<style>[\s\S]*?<\/style>/, ""))) throw new Error(`Dash found in ${lang} page copy; use a comma or full stop.`);
  const dir = lang === "en" ? OUT : path.join(OUT, lang);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`built ${href(lang)}`);
  for (const s of SAMPLES) {
    const th = page(lang, s.slug);
    if (/[—–]/.test(th.replace(/<style>[\s\S]*?<\/style>/, ""))) throw new Error(`Dash found in ${lang} ${s.slug} page copy`);
    const td = path.join(OUT, typeHref(lang, s.slug).slice(BASE.length + 1));
    fs.mkdirSync(td, { recursive: true });
    fs.writeFileSync(path.join(td, "index.html"), th);
  }
  console.log(`built ${SAMPLES.length} business-type pages in ${lang}`);
}
// every indexed URL, for src/app/sitemap.ts
fs.writeFileSync(path.join(ROOT, "src/nx/nexvora-pages.json"), JSON.stringify(LANGS.flatMap((l) => [href(l), ...SAMPLES.map((s) => typeHref(l, s.slug))]), null, 1) + "\n");

// ---- sample PDFs ------------------------------------------------------------
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const fileUrl = (p) => "file:///" + path.join(ROOT, p).replace(/\\/g, "/");
fs.mkdirSync(path.join(OUT, "samples"), { recursive: true });
for (const p of PDFS) {
  if (p.files.length < 3) throw new Error(p.slug + " needs at least 3 designs");
  const pages = p.files.map((d, i) => `<section class="pg">
  <header><img src="${fileUrl("public/logo-wordmark.png")}" alt=""><span>Sample designs</span></header>
  <h1>${esc(d.kind.en)}</h1><p class="for">Made for <b>${esc(d.client)}</b></p>
  <p class="n">${d.price ? `${rs(d.price)} one time` : "Ask the price on WhatsApp"} · Sample ${i + 1} of ${p.files.length}</p>
  <div class="im"><img src="${fileUrl(d.file)}" alt=""></div>
  <footer><b>WhatsApp or call ${PHONE}</b><span>nexvoratechnologies.co.in/offer</span></footer>
</section>`).join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0}body{font-family:"Plus Jakarta Sans",sans-serif;color:#0b1233}
.pg{width:210mm;height:297mm;padding:14mm 14mm 12mm;display:flex;flex-direction:column;page-break-after:always;background:linear-gradient(180deg,#f5f7ff,#fff 40%)}
header{display:flex;justify-content:space-between;align-items:center;padding-bottom:6mm;border-bottom:1px solid #e6e9f5}
header img{height:9mm}header span{font-size:10pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#3b5bfd}
h1{font-size:24pt;font-weight:800;letter-spacing:-.02em;margin-top:8mm}.for{font-size:13pt;color:#0b1233;margin-top:2mm}.n{color:#5d6588;font-size:11pt;margin-top:2mm}
.im{flex:1;display:flex;align-items:flex-start;justify-content:center;margin:8mm 0;min-height:0}
.im img{max-width:100%;max-height:100%;object-fit:contain;border-radius:4mm;box-shadow:0 8mm 20mm rgba(11,18,51,.15)}
footer{display:flex;justify-content:space-between;align-items:center;padding:5mm 7mm;border-radius:5mm;background:#070b24;color:#fff;font-size:11pt}
footer span{color:#a5b8ff}
</style></head><body>${pages}</body></html>`;
  const tmp = path.join(os.tmpdir(), `nx-${p.slug}.html`);
  fs.writeFileSync(tmp, html);
  const out = path.join(OUT, "samples", `${p.slug}.pdf`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--virtual-time-budget=8000", "--no-pdf-header-footer", `--print-to-pdf=${out}`, "file:///" + tmp.replace(/\\/g, "/")], { stdio: "ignore" });
  if (!process.env.NX_KEEP_PDF_HTML) fs.rmSync(tmp, { force: true }); // set it to look at a PDF page in a browser
  console.log(`built ${p.url} (${p.files.length} designs, ${Math.round(fs.statSync(out).size / 1024)} KB)`);
}
