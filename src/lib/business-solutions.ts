// Nexvora Business Solutions: the single source for /business-solutions.
// The cards, the enquiry form's two dropdowns and the page's structured data
// all read from BS_CATEGORIES, so a service added here appears everywhere at
// once and the form can never offer something the page does not list.
//
// Copy rules (see the content pack): plain words, no em dashes, no promises of
// results we cannot stand behind.

import { PACKAGES, itemById } from "@/lib/pricing";
import { CONTACT, SITE_URL } from "@/lib/site";
import PHOTOS from "./bs-photos.json";

/** A price that also appears on /price is read from pricing.ts, never typed
    twice; a typo in the id fails the build. */
function item(id: string): number {
  const i = itemById(id);
  if (!i) throw new Error(`business-solutions: no price item "${id}"`);
  return i.price;
}
function pkg(id: string) {
  const p = PACKAGES.find((x) => x.id === id);
  if (!p) throw new Error(`business-solutions: no package "${id}"`);
  return p;
}
const plan = (id: string) => pkg(id).price;
const monthly = (id: string) => pkg(id).monthly;

export type BsService = {
  name: string;
  /** Unique across all categories: the page is /business-solutions/<slug>. */
  slug: string;
  /** Starting price in rupees, shown as "From ₹X". A service that is also on
      /price MUST read its price from pricing.ts (item(), plan(), monthly()),
      so the two pages always agree. Services not on /price have their own
      low starting price typed here. null shows "Ask for price". */
  price: number | null;
  /** Words after the price: "a month", "per design". */
  unit?: string;
};

export type BsCategory = {
  /** Short id used in the URL hash (#request-web) and sent with an enquiry. */
  id: string;
  no: string;
  /** Material Symbols ligature. */
  icon: string;
  title: string;
  description: string;
  services: BsService[];
  /** Shown under the list, for the one category that needs a caveat. */
  note?: string;
};

export const BS_CATEGORIES: BsCategory[] = [
  {
    id: "web",
    no: "01",
    icon: "language",
    title: "Website and digital development",
    description: "Build a professional online presence or improve your existing website.",
    services: [
      { name: "Business website development", slug: "business-website-development", price: plan("care"), unit: "+ ₹299 a month" },
      { name: "Website redesign", slug: "website-redesign", price: plan("care"), unit: "+ ₹299 a month" },
      { name: "Landing page development", slug: "landing-page-development", price: plan("care"), unit: "+ ₹299 a month" },
      { name: "Portfolio websites", slug: "portfolio-website", price: plan("care"), unit: "+ ₹299 a month" },
      { name: "E-commerce websites", slug: "ecommerce-website", price: 14999 },
      { name: "Web application development", slug: "web-application-development", price: 19999 },
      { name: "Responsive website development", slug: "responsive-website", price: plan("care"), unit: "+ ₹299 a month" },
      { name: "PWA development", slug: "pwa-development", price: item("pwa") },
      { name: "Website speed optimisation", slug: "website-speed-optimisation", price: item("site-repair") },
      { name: "Website SEO improvements", slug: "website-seo", price: 1999 },
      { name: "Domain and hosting assistance", slug: "domain-and-hosting", price: 499 },
      { name: "Website maintenance", slug: "website-maintenance", price: monthly("care"), unit: "a month" },
      { name: "Website content updates", slug: "website-content-updates", price: 199, unit: "per update" },
    ],
  },
  {
    id: "growth",
    no: "02",
    icon: "trending_up",
    title: "Business growth and marketing",
    description: "Improve your online visibility and reach more people who may buy from you.",
    services: [
      { name: "Business growth strategy", slug: "business-growth-strategy", price: 1999 },
      { name: "Digital marketing planning", slug: "digital-marketing-plan", price: 1499 },
      { name: "Competitor analysis", slug: "competitor-analysis", price: 999 },
      { name: "Local business marketing", slug: "local-business-marketing", price: 1499 },
      { name: "Social media marketing", slug: "social-media-marketing", price: 1999, unit: "a month" },
      { name: "Facebook and Instagram page setup", slug: "facebook-instagram-setup", price: item("insta-profile") },
      { name: "Social media content planning", slug: "social-media-content-plan", price: 799, unit: "a month" },
      { name: "Google Business Profile assistance", slug: "google-business-profile", price: item("gbp") },
      { name: "SEO audit", slug: "seo-audit", price: 999 },
      { name: "Local SEO", slug: "local-seo", price: 1499 },
      { name: "Lead generation strategy", slug: "lead-generation-strategy", price: 1499 },
      { name: "Promotional campaign planning", slug: "promotional-campaign", price: 999 },
      { name: "Online advertising setup and assistance", slug: "online-ads-setup", price: 999 },
    ],
  },
  {
    id: "design",
    no: "03",
    icon: "palette",
    title: "Graphic design and branding",
    description: "Give your business a professional look that stays the same everywhere.",
    services: [
      { name: "Logo design", slug: "logo-design", price: item("logo") },
      { name: "Business card design", slug: "business-card-design", price: item("visiting-card") },
      { name: "Letterhead design", slug: "letterhead-design", price: item("stationery") },
      { name: "Brochure design", slug: "brochure-design", price: item("brochure") },
      { name: "Company profile design", slug: "company-profile-design", price: item("profile-pdf") },
      { name: "Product catalogue design", slug: "product-catalogue-design", price: item("brochure") },
      { name: "Posters and banners", slug: "posters-and-banners", price: item("poster") },
      { name: "Social media creatives", slug: "social-media-creatives", price: item("posts-5"), unit: "for 5 designs" },
      { name: "Festival and promotional designs", slug: "festival-designs", price: item("poster") },
      { name: "Menu card design", slug: "menu-card-design", price: item("menu") },
      { name: "Presentation design", slug: "presentation-design", price: item("deck") },
      { name: "Branding materials", slug: "branding-kit", price: 2499 },
    ],
  },
  {
    id: "ai",
    no: "04",
    icon: "smart_toy",
    title: "AI and business automation",
    description: "Use AI and automation to cut down repeated work and save time every day.",
    services: [
      { name: "AI-powered business solutions", slug: "ai-business-solutions", price: 4999 },
      { name: "AI chatbot development", slug: "ai-chatbot", price: 3999 },
      { name: "WhatsApp automation", slug: "whatsapp-automation", price: 2999 },
      { name: "Automated customer follow-ups", slug: "automated-follow-ups", price: 1999 },
      { name: "Lead management automation", slug: "lead-management-automation", price: 2999 },
      { name: "Business workflow automation", slug: "workflow-automation", price: 2999 },
      { name: "Email automation", slug: "email-automation", price: 1499 },
      { name: "Document processing automation", slug: "document-processing-automation", price: 3999 },
      { name: "Custom AI assistants", slug: "custom-ai-assistant", price: 4999 },
      { name: "AI integration with existing applications", slug: "ai-integration", price: 4999 },
      { name: "Automated reporting", slug: "automated-reporting", price: 1999 },
    ],
  },
  {
    id: "docs",
    no: "05",
    icon: "description",
    title: "Documents and business support",
    description: "Get professional documents, reports and business materials prepared.",
    services: [
      { name: "Business proposals", slug: "business-proposal", price: 499 },
      { name: "Business plans", slug: "business-plan", price: 1999 },
      { name: "Company profiles", slug: "company-profile", price: item("profile-pdf") },
      { name: "Project reports", slug: "project-report", price: 1499 },
      { name: "Professional PDF creation", slug: "pdf-creation", price: 199 },
      { name: "PowerPoint presentations", slug: "powerpoint-presentation", price: item("deck") },
      { name: "Excel reports and dashboards", slug: "excel-reports-dashboards", price: item("excel") },
      { name: "Data organisation", slug: "data-organisation", price: 499 },
      { name: "Data entry and formatting", slug: "data-entry", price: 299 },
      { name: "Professional letters and emails", slug: "letters-and-emails", price: item("formats") },
      { name: "Quotations and invoice formats", slug: "quotation-invoice-formats", price: item("billing") },
      { name: "Document conversion and formatting", slug: "document-conversion", price: 149 },
      { name: "Business documentation support", slug: "business-documentation", price: 999 },
    ],
  },
  {
    id: "edu",
    no: "06",
    icon: "school",
    title: "Education and creative projects",
    description: "Study material and project help, made for your class, subject or course.",
    services: [
      { name: "School project preparation", slug: "school-project", price: 299 },
      { name: "College project preparation", slug: "college-project", price: 799 },
      { name: "AI-assisted project creation", slug: "ai-assisted-project", price: 499 },
      { name: "Project reports in PDF format", slug: "project-report-pdf", price: 399 },
      { name: "Subject-wise notes", slug: "subject-notes", price: 199 },
      { name: "Chapter-wise notes", slug: "chapter-notes", price: 99, unit: "per chapter" },
      { name: "Question and answer preparation", slug: "question-answer-preparation", price: 149, unit: "per chapter" },
      { name: "Worksheets", slug: "worksheets", price: 99 },
      { name: "Practice papers", slug: "practice-papers", price: 149 },
      { name: "Study materials", slug: "study-materials", price: 299 },
      { name: "Educational presentations", slug: "educational-presentation", price: item("deck") },
      { name: "Training materials", slug: "training-materials", price: 799 },
      { name: "Custom learning resources", slug: "custom-learning-resources", price: 399 },
    ],
    note: "This is learning support. Students should read and understand their work and be able to explain it. We do not promise marks or exam results.",
  },
  {
    id: "tech",
    no: "07",
    icon: "build",
    title: "Technical support and IT solutions",
    description: "Fix technical problems, improve existing applications and get IT help.",
    services: [
      { name: "Website bug fixing", slug: "website-bug-fixing", price: item("site-repair") },
      { name: "HTML, CSS and JavaScript issue resolution", slug: "html-css-javascript-fix", price: item("site-repair") },
      { name: "React and Next.js development support", slug: "react-nextjs-support", price: 999 },
      { name: "Vue.js and Angular development support", slug: "vue-angular-support", price: 999 },
      { name: "API integration", slug: "api-integration", price: 1999 },
      { name: "Database assistance", slug: "database-assistance", price: 999 },
      { name: "Frontend development", slug: "frontend-development", price: 2499 },
      { name: "Web application troubleshooting", slug: "web-app-troubleshooting", price: 1499 },
      { name: "Application performance optimisation", slug: "app-performance-optimisation", price: 1499 },
      { name: "PWA troubleshooting", slug: "pwa-troubleshooting", price: 999 },
      { name: "Website migration", slug: "website-migration", price: 1499 },
      { name: "Technical audits", slug: "technical-audit", price: 999 },
      { name: "Software maintenance", slug: "software-maintenance", price: 499, unit: "a month" },
      { name: "Custom technical solutions", slug: "custom-technical-solutions", price: 999 },
    ],
  },
  {
    id: "store",
    no: "08",
    icon: "storefront",
    title: "E-commerce and business setup",
    description: "Take your business online and organise your daily work.",
    services: [
      { name: "Online store development", slug: "online-store-development", price: 14999 },
      { name: "Product catalogue setup", slug: "product-catalogue-setup", price: 799 },
      { name: "Product descriptions", slug: "product-descriptions", price: 299, unit: "for 10 products" },
      { name: "Online ordering systems", slug: "online-ordering-system", price: 3999 },
      { name: "QR menu systems", slug: "qr-menu-system", price: item("qr-menu") },
      { name: "Digital business catalogues", slug: "digital-business-catalogue", price: item("wa-business") },
      { name: "Online payment integration", slug: "online-payment-integration", price: 1499 },
      { name: "Inventory management solutions", slug: "inventory-management", price: 4999 },
      { name: "Order management systems", slug: "order-management", price: 4999 },
      { name: "Customer management systems", slug: "customer-management", price: 3999 },
      { name: "Business process improvement", slug: "business-process-improvement", price: 1499 },
      { name: "Digital business setup assistance", slug: "digital-business-setup", price: 1499 },
    ],
  },
];

/** The form's catch-all, for the "Don't see what you need?" section. */
export const BS_CUSTOM = { id: "custom", title: "Something else (custom requirement)" };

export const BS_STEPS: { icon: string; title: string; body: string }[] = [
  { icon: "touch_app", title: "Choose a service", body: "Pick a service, or just describe your problem in your own words." },
  { icon: "upload_file", title: "Share your requirement", body: "Send the details, and any photos, reference files or documents you have." },
  { icon: "request_quote", title: "Get a price", body: "You get a clear quotation and a delivery date before anything starts." },
  { icon: "handshake", title: "Confirm your order", body: "Say yes to the quotation. For bigger work, pay the agreed advance." },
  { icon: "construction", title: "Work begins", body: "We start the work, using suitable AI tools and our own skill and checking." },
  { icon: "rate_review", title: "Review the work", body: "Check the preview or draft and tell us what to change." },
  { icon: "task_alt", title: "Final delivery", body: "You receive the approved final files, website or solution." },
];

export const BS_PAYMENT: { icon: string; title: string; body: string }[] = [
  { icon: "sell", title: "Small fixed-price jobs", body: "Nothing to pay before. You pay when the work is done and you are happy with it." },
  { icon: "account_balance_wallet", title: "Custom projects", body: "Normally 50% in advance before we start. The rest as written in your quotation." },
  { icon: "schedule", title: "When work starts", body: "Small jobs start as soon as you say yes. Bigger work starts once the advance reaches us." },
  { icon: "event", title: "Delivery date", body: "You are told the delivery time before we start, not after." },
  { icon: "receipt_long", title: "Other companies' costs", body: "Domain, hosting, printing, ad money or paid apps are shown separately. You see them before you pay." },
  { icon: "edit_note", title: "Changes and deliverables", body: "The quotation says exactly what you get and how many rounds of changes are included." },
];

export const BS_AI_POINTS: { icon: string; title: string; body: string }[] = [
  { icon: "fact_check", title: "Checked before delivery", body: "AI output is never sent to you as it is. A person reads and checks the work first." },
  { icon: "bug_report", title: "Tested where it matters", body: "Websites, apps and automations are tried and tested before handover." },
  { icon: "assignment", title: "Your requirement comes first", body: "Names, numbers, facts and spelling are checked against what you gave us." },
  { icon: "person", title: "People where needed", body: "When a job needs a human hand, a person does it. Not every service is automated." },
];

export const BS_BUDGETS = [
  "Under ₹1,000",
  "₹1,000 to ₹5,000",
  "₹5,000 to ₹15,000",
  "₹15,000 to ₹50,000",
  "Over ₹50,000",
  "Not sure, please suggest",
];

export const BS_CONTACT_BY = ["WhatsApp", "Phone call", "Email"] as const;
export type BsContactBy = (typeof BS_CONTACT_BY)[number];

/** Category title for an id, including the custom catch-all. */
export function bsCategoryTitle(id: string): string {
  if (id === BS_CUSTOM.id) return BS_CUSTOM.title;
  return BS_CATEGORIES.find((c) => c.id === id)?.title ?? "";
}

/** "From ₹1,499", "From ₹299 a month", or "Price on request". */
export function bsPriceText(s: BsService): string {
  if (s.price === null) return "Price on request";
  return `From ₹${s.price.toLocaleString("en-IN")}${s.unit ? " " + s.unit : ""}`;
}

export const BS_ALL_SERVICES: { service: BsService; category: BsCategory }[] = BS_CATEGORIES.flatMap(
  (category) => category.services.map((service) => ({ service, category })),
);

export function bsFindService(slug: string) {
  return BS_ALL_SERVICES.find((x) => x.service.slug === slug);
}

/** The words on a service's own page. Written per category in src/lib/bs-details/. */
export type BsDetail = {
  /** One sentence, used under the title and as the meta description start. */
  summary: string;
  /** Two or three short sentences on what this is and why a business wants it. */
  intro: string;
  /** What is included: 4 to 6 points, each explained in one or two sentences. */
  points: { title: string; body: string }[];
  /** Who usually asks for it: 3 or 4 short examples. */
  goodFor: string[];
  /** What the customer sends us: 2 to 4 items. */
  weNeed: string[];
  /** Usual delivery time, e.g. "2 to 3 working days". */
  time: string;
  /** Costs paid to other companies, if any (domain, ad money, printing). */
  extraCosts?: string;
};

export const bsServiceUrl = (s: BsService) => `${SITE_URL}/business-solutions/${s.slug}`;

/** "₹999", "₹299/month" or "Ask for price", for the tight list rows. */
export function bsPriceShort(s: BsService): string {
  if (s.price === null) return "Ask for price";
  const n = `₹${s.price.toLocaleString("en-IN")}`;
  return s.unit === "a month" ? `${n}/month` : n;
}

/** WhatsApp to Nexvora, asking about one service. */
export function bsAskHref(s: BsService): string {
  const text = `Hello Nexvora, I want to know more about: ${s.name}${s.price === null ? "" : ` (${bsPriceText(s)})`}.
${bsServiceUrl(s)}`;
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp share: the person picks any contact to send this service to. */
export function bsShareHref(s: BsService): string {
  const text = `${s.name}${s.price === null ? "" : `, ${bsPriceText(s)}`}, by Nexvora Technologies:
${bsServiceUrl(s)}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** Free stock photos (Pexels), fetched by scripts/bs-photos/fetch.mjs into
    public/bs/. Keys: "cat-<category id>" and service slugs. A missing photo
    is simply not shown. */
export type BsPhoto = { src: string; alt: string; by: string; page: string; w: number; h: number };
export function bsPhoto(key: string): BsPhoto | undefined {
  return (PHOTOS as Record<string, BsPhoto>)[key];
}

/** Questions on /business-solutions; also sent to search engines as FAQPage. */
export const BS_FAQS: { q: string; a: string }[] = [
  {
    q: "How much will my work cost?",
    a: "Every service shows a starting price. If it is also on our Price page, the price is the same. Tell us what you need and we send the exact price in writing before any work starts. If the price changes, we ask you first.",
  },
  {
    q: "How do I pay?",
    a: "Small fixed-price jobs are paid when the work is done and you are happy with it. Bigger work is normally 50% before we start and the rest as written in your quotation.",
  },
  {
    q: "Do you work outside Kolkata?",
    a: "Yes. We work with people anywhere in India. Everything happens on WhatsApp, phone and email, so you do not need to visit.",
  },
  {
    q: "Can I write to you in Bengali or Hindi?",
    a: "Yes. Write in English, Bengali or Hindi, whichever is easiest for you.",
  },
  {
    q: "How long does it take?",
    a: "Each service page shows the usual time. We confirm the delivery date with your price, before work starts.",
  },
  {
    q: "Do you use AI?",
    a: "Yes, AI tools help with some of the work. A person checks everything before you get it, and you can ask for the changes your quotation includes.",
  },
  {
    q: "Can you help with a school or college project?",
    a: "Yes. We help you prepare the project, notes or presentation and explain it so you can present it yourself. We do not promise marks.",
  },
  {
    q: "What if I do not see my need in the list?",
    a: "Ask anyway. Tell us in your own words and we will say honestly whether we can do it, and at what price.",
  },
];
