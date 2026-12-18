// /on-site-services: Nexvora On-Site. The words live here, apart from the
// layout, so the page, the pop-up, the FAQ markup and the form agree.
//
// The offer (2026-12-18): book with a short form; a developer reaches the
// customer within 3 days of booking, depending on availability; up to 2 days
// on site; whatever is still pending after that is finished remotely.
//
// Facts used only where the rest of the site already states them: 13+ years
// (/about), Udyam registration (lib/site), Bengali, Hindi and English
// (lib/faq), and the travel rule from the "Can we meet face to face?" answer
// in lib/faq: the customer arranges travel, stay and food, and the trip itself
// is not charged on top. No testimonials, logos or figures are invented.

export const ONSITE_PATH = "/on-site-services";

/** Days on site, at most. */
export const ONSITE_DAYS = 2;
/** A developer reaches the customer within this many days of booking. */
export const ONSITE_REACH_DAYS = 3;

export const ONSITE_WHATSAPP_TEXT =
  "Hello Nexvora, I would like to book an on-site visit at my business location.";

export const ONSITE_DIFFERENT: { icon: string; title: string; body: string }[] = [
  { icon: "storefront", title: "We come to your business location", body: "Your office, shop, school or factory. You do not have to travel or explain everything over the phone." },
  { icon: "event_available", title: "Someone reaches you within 3 days", body: "After you book, a developer visits within 3 days, on a date and time confirmed with you on WhatsApp." },
  { icon: "fact_check", title: "We understand your actual requirements", body: "We see how your work really runs, talk to the people who do it, and plan around that." },
  { icon: "code", title: "Work starts while we are there", body: "Up to 2 days on site: planning, building, setting up and testing at your location, with you watching." },
  { icon: "school", title: "Your staff get practical training", body: "Hands-on training on the system they will use, in Bengali, Hindi or English." },
  { icon: "cloud_sync", title: "Anything pending is finished remotely", body: "If the agreed work is not complete in 2 days, the rest is done remotely, with updates on WhatsApp until handover." },
];

export const ONSITE_SERVICES: { id: string; icon: string; title: string; items: string[] }[] = [
  {
    id: "web",
    icon: "language",
    title: "Website & Digital Development",
    items: ["Business websites", "E-commerce websites", "Web applications", "Website redesign", "Domain, hosting and deployment", "Business email setup"],
  },
  {
    id: "software",
    icon: "inventory_2",
    title: "Business Software & Automation",
    items: ["Custom business software", "Billing and inventory solutions", "Customer management", "Order management", "Excel automation", "Business dashboards"],
  },
  {
    id: "growth",
    icon: "trending_up",
    title: "Business Growth & Digital Marketing",
    items: ["Google Business Profile", "Local SEO", "Social media setup", "Digital marketing configuration", "Lead generation systems", "Business enquiry management"],
  },
  {
    id: "design",
    icon: "palette",
    title: "Graphic Design & Branding",
    items: ["Logo and branding", "Visiting cards", "Brochures and catalogues", "Business presentations", "Marketing materials", "Print design"],
  },
  {
    id: "ai",
    icon: "smart_toy",
    title: "AI & Business Automation",
    items: ["AI-powered business assistants", "WhatsApp automation", "Workflow automation", "Document processing", "Automated reporting", "Customer support automation"],
  },
  {
    id: "support",
    icon: "support_agent",
    title: "Technical Support & Training",
    items: ["Website and application troubleshooting", "Software setup", "Configuration", "Testing and bug fixing", "Staff training", "Technical knowledge transfer"],
  },
];

export const ONSITE_CUSTOMERS: { icon: string; title: string }[] = [
  { icon: "storefront", title: "Retail shops and distributors" },
  { icon: "school", title: "Schools and coaching centres" },
  { icon: "factory", title: "Manufacturers and small industries" },
  { icon: "restaurant", title: "Hotels and restaurants" },
  { icon: "local_hospital", title: "Clinics and professional offices" },
  { icon: "work", title: "Service providers and growing businesses" },
];

export const ONSITE_TIMELINE: { day: string; title: string; body: string }[] = [
  { day: "Booking", title: "Book and confirm", body: "You fill the short form. We confirm the date and time on WhatsApp. A developer reaches you within 3 days." },
  { day: "Day 1", title: "Understand and start", body: "Requirement discussion, agreed scope and price, then building and setting up starts at your location." },
  { day: "Day 2", title: "Build, test, train", body: "More building and configuration, testing with you, fixing problems, and training your staff." },
  { day: "After the visit", title: "Finish remotely", body: "Anything still pending is completed remotely, with updates on WhatsApp, followed by final handover." },
];

export const ONSITE_CHECKLIST: string[] = [
  "Reliable Wi-Fi or internet connection",
  "A suitable workspace, if we work at your premises",
  "Required documents, content, photos and business information",
  "Access credentials and the necessary approvals",
  "Travel and accommodation, as agreed before the visit",
];

export const WB_DISTRICTS: string[] = [
  "Kolkata",
  "Howrah",
  "Hooghly",
  "North 24 Parganas",
  "South 24 Parganas",
  "Nadia",
  "Bardhaman",
  "Birbhum",
  "Bankura",
  "Purulia",
  "Paschim Medinipur",
  "Purba Medinipur",
  "Jhargram",
  "Murshidabad",
  "Malda",
  "Uttar Dinajpur",
  "Dakshin Dinajpur",
  "Jalpaiguri",
  "Darjeeling",
  "Alipurduar",
  "Cooch Behar",
];

export const ONSITE_WHY: { icon: string; title: string; body: string }[] = [
  { icon: "workspace_premium", title: "13+ years of hands-on experience", body: "Web and software development, done by the person you meet, not passed to someone you never see." },
  { icon: "person", title: "Direct professional involvement", body: "No account manager in the middle. The person who plans the work is the person who builds it." },
  { icon: "tune", title: "Built for your business", body: "Solutions shaped around how you actually work, not a fixed package you have to fit into." },
  { icon: "request_quote", title: "Transparent quotations", body: "The scope, the price and what is paid separately are agreed with you before any work starts." },
  { icon: "construction", title: "Practical implementation", body: "Working systems your team can use, not a report about what could be done." },
  { icon: "school", title: "Training and knowledge transfer", body: "Your staff learn to use and look after what was built, so you are not dependent on us for every small change." },
  { icon: "translate", title: "Bengali, Hindi and English", body: "Discussion, training and notes in whichever language your team is most comfortable with." },
  { icon: "verified", title: "MSME (Udyam) registered", body: "Nexvora Technologies is a registered micro enterprise. The Udyam number is in the footer of every page." },
];

export const ONSITE_FAQ: { q: string; a: string }[] = [
  {
    q: "Do you provide services throughout West Bengal?",
    a: "Yes. We travel to businesses in every district of West Bengal, from Kolkata to Cooch Behar. The date and time of each visit are confirmed with you on WhatsApp after you book.",
  },
  {
    q: "How soon will someone come after I book?",
    a: "Within 3 days of booking, depending on the developer's availability. You choose a preferred date and time on the form, and we confirm the exact slot on WhatsApp before the visit.",
  },
  {
    q: "How long will you work at my location?",
    a: "Up to 2 days on site. Many smaller jobs are finished within that time. If any agreed work is still pending after 2 days, it is completed remotely, with updates on WhatsApp, until final handover.",
  },
  {
    q: "Can you complete website development at my location?",
    a: "Planning, design, building, testing and training can all start at your location. Whatever is left after the 2 days on site, such as final changes or going live, is completed remotely.",
  },
  {
    q: "Can you work from a nearby hotel?",
    a: "Yes. If there is no suitable workspace at your premises, we can work from a nearby decent hotel or another working place we both agree on, and come to your premises for meetings, reviews and training.",
  },
  {
    q: "What facilities must I arrange?",
    a: "Reliable Wi-Fi or internet, a suitable workspace if we work at your premises, the documents, content and photos the project needs, access to the accounts involved, and the travel and stay arranged as agreed.",
  },
  {
    q: "Is travel included in the project price?",
    a: "The project price covers the work. Travel, stay and food are arranged by you, as agreed before the visit, and we do not charge extra for the trip itself.",
  },
  {
    q: "Will you fix bugs?",
    a: "Yes. Testing and fixing problems in the agreed work are part of the job, on site during the visit and remotely afterwards, until handover.",
  },
  {
    q: "Will you train my employees?",
    a: "Yes. Practical training on the system they will use is part of the visit, in Bengali, Hindi or English. Any training still needed after the visit can be done on a video call.",
  },
  {
    q: "What happens if additional features are requested?",
    a: "Features outside the agreed scope need a separate quotation. Once you approve the price, they are added, on site if time allows or remotely afterwards.",
  },
  {
    q: "Do you provide support after final handover?",
    a: "Yes. Problems in the work that was agreed and delivered are fixed. Ongoing help, such as hosting, backups and regular changes, is covered by a monthly plan or quoted separately, agreed with you in advance.",
  },
  {
    q: "How can I book an on-site visit?",
    a: "Fill the short booking form with your name, mobile number, full address with a landmark, a Google Maps link if you have one, and your preferred date and time. We confirm the visit on WhatsApp. You can also book directly on WhatsApp.",
  },
];

/** Visiting hours offered by the booking form's time picker (24-hour HH:MM). */
export const ONSITE_TIME_MIN = "10:00";
export const ONSITE_TIME_MAX = "18:00";

/** "14:30" → "2:30 PM". */
export function timeLabel(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** Accepts the links Google Maps shares: maps.google.com, google.com/maps, goo.gl and maps.app.goo.gl. */
export function isMapsLink(v: string) {
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    const h = u.hostname.toLowerCase();
    return h === "goo.gl" || h === "maps.app.goo.gl" || /(^|\.)google\.[a-z.]+$/.test(h) && (h.startsWith("maps.") || u.pathname.startsWith("/maps"));
  } catch {
    return false;
  }
}

/** yyyy-mm-dd for a date in the Asia/Kolkata calendar, `addDays` from today. */
export function istDate(addDays: number, now = Date.now()) {
  return new Date(now + 5.5 * 3600_000 + addDays * 86_400_000).toISOString().slice(0, 10);
}
