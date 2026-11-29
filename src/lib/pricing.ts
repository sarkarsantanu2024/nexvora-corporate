// The published price list.
//
// One source of truth: the cards in the small-jobs band and the calculator in
// the slide-over both read from here, so a number can never be right in one
// place and stale in the other.
//
// Everything in PRICE_GROUPS is a fixed-price job between ₹299 and ₹5,999 —
// work small enough that quoting it individually wastes more time than doing
// it. Websites are not on that list: they are sold as one of the plans in
// PACKAGES, and no other website price may appear anywhere on the site.
// Anything larger is discussed and priced on its own (CUSTOM_PLAN).
// NOT_INCLUDED holds the costs that are never part of any figure on this page.
//
// Repriced by Santanu on 2026-11-28. The small jobs came down because AI tools
// made the making faster and customers know it; jobs a customer now does
// for free with an AI chat app (bio-data, CV) were taken off. The one-page
// landing site, the portfolio website and the Excel-to-app job were taken off
// too: the first two clashed with the Care plan's one-page website, and the
// third is custom work, quoted on its own. The PWA job was added.
//
// Printing is never inside a design price. Someone who wants it printed and
// delivered sends the quantity and pincode on WhatsApp and gets one total.

// ₹1,499 rather than ₹1499: the Indian grouping is what people read prices in.
export function rupees(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

export type PriceItem = {
  id: string;
  label: string;
  price: number;
};

export type PriceGroup = {
  id: string;
  icon: string;
  title: string;
  lead: string;
  items: PriceItem[];
};

/** Said under the design group and in the running-costs list. */
export const PRINT_NOTE =
  "Prices here are for the design only. Want it printed and delivered too? WhatsApp me the quantity and your pincode and I will tell you the total cost.";

export const PRICE_GROUPS: PriceGroup[] = [
  {
    id: "design",
    icon: "palette",
    title: "Design, for screen or for print",
    lead: `Send the details and your photos. You approve the design before anything is printed. ${PRINT_NOTE}`,
    items: [
      { id: "visiting-card", label: "Visiting card design", price: 299 },
      // Added 2026-11-29. A one-page card on its own link. Samples: one per
      // demo at /demo/<slug>/card. ₹999 one time: ready-made card apps charge
      // about ₹499 to ₹1,000 every year and the owner fills them in himself.
      { id: "vcard", label: "Digital visiting card: one link with call, WhatsApp, your services and a QR to save your number, in up to 3 languages", price: 999 },
      { id: "poster", label: "Poster or leaflet", price: 399 },
      { id: "flex", label: "Flex, banner or hoarding", price: 499 },
      { id: "sunpack", label: "Sunpack or sign board", price: 499 },
      { id: "menu", label: "Menu card, price list or rate chart", price: 599 },
      { id: "event-card", label: "Wedding, puja or event card", price: 699 },
      { id: "stationery", label: "Letterhead, bill book and envelope set", price: 799 },
      { id: "logo", label: "Logo, with source files", price: 999 },
      { id: "brochure", label: "Brochure or catalogue", price: 1499 },
    ],
  },
  {
    id: "social",
    icon: "thumb_up",
    title: "Social media and your accounts",
    lead: "Set up properly the first time, in your own account, never mine.",
    items: [
      { id: "insta-profile", label: "Instagram business profile set up", price: 299 },
      { id: "fb-page", label: "Facebook business page set up", price: 399 },
      { id: "yt-channel", label: "YouTube channel with banner and about", price: 699 },
      { id: "wa-business", label: "WhatsApp Business with catalogue", price: 699 },
      { id: "gbp", label: "Google Business Profile set up", price: 799 },
      { id: "posts-5", label: "Five social media post designs", price: 599 },
    ],
  },
  {
    id: "documents",
    icon: "description",
    title: "Business documents and sheets",
    lead: "The paperwork that decides whether a customer takes you seriously.",
    items: [
      { id: "formats", label: "Certificate, offer letter or receipt format", price: 299 },
      { id: "billing", label: "Quotation, invoice and letterhead formats", price: 499 },
      { id: "deck", label: "Presentation, up to 15 slides", price: 999 },
      { id: "excel", label: "Excel sheet with formulas that work", price: 999 },
      { id: "profile-pdf", label: "Company profile PDF", price: 1499 },
    ],
  },
  {
    id: "web",
    icon: "bolt",
    title: "For a website you already have",
    lead: "Already have a website? These make it work harder, without building a new one.",
    items: [
      { id: "qr-menu", label: "QR-code menu or price page", price: 999 },
      { id: "site-repair", label: "Repair to a website you already have", price: 1499 },
      { id: "tool", label: "Small calculator or enquiry form tool", price: 1999 },
      // A PWA: the existing website installed from a link and opened like an
      // Android app. It is not a Play Store app, and the label says so.
      { id: "pwa", label: "Your website made into a phone app: your customers install it from a link, no Play Store needed", price: 5999 },
    ],
  },
];

/**
 * The website plans. Set by Santanu on 2026-11-28, replacing the three
 * website plans and the separate care plans of 2026-11-10 to 2026-11-23.
 *
 * Every plan is a one-time website price plus a monthly price, and the
 * monthly part is not optional: it is what keeps the website live. Each
 * plan's monthly service includes everything in the plan before it, and the
 * first line of Grow and Grow Plus says so out loud.
 *
 * Grow Plus is the Grow website plus a phone app (PWA), and more monthly
 * work. Each plan has one `highlight`: the line that sells it, shown big. The yearly price is ten months for twelve: 2 months free.
 *
 * Nothing in here may name another website price; the Business & Custom
 * card (CUSTOM_PLAN) is quoted, never priced.
 */
export type Package = {
  id: string;
  name: string;
  tagline: string;
  /** The small label on the card. */
  label?: string;
  /** The one-time website price. */
  price: number;
  monthly: number;
  featured?: boolean;
  /** What the website itself is. */
  includes: string[];
  /** What is done every month. */
  monthlyIncludes: string[];
  /** A one-time extra, shown in a tinted box under the lists. */
  bonus?: string;
  /** The one thing that sells this plan, shown big under the price. */
  highlight: string;
};

/** Pay for a year at once: ten months for twelve. */
export function yearly(monthly: number): number {
  return monthly * 10;
}

const ACCOUNTS_LINE = "Domain and every account in your own name";
// Hosting is paid by the month or the year and a domain is renewed once a
// year; neither is "renewed monthly". The monthly plan is what pays for both.
const HOSTING_LINE = "Website kept online (hosting) and your domain renewed every year, both paid from this plan";
const AD_LINE = "1 local Facebook ad each month (3 to 5 days, around your shop), ad money included up to ₹200";

export const PACKAGES: Package[] = [
  {
    id: "care",
    name: "Care",
    tagline: "A good-looking website, looked after every month",
    price: 6999,
    monthly: 299,
    includes: [
      "One-page website with four sections: Home, About, Services and Contact",
      "Good, clean design that opens quickly on any phone",
      "WhatsApp button, call button and Google Map (no contact form)",
      ACCOUNTS_LINE,
    ],
    highlight: "4 social media posts every month, and unlimited changes to your website",
    monthlyIncludes: [
      HOSTING_LINE,
      "4 social media posts a month",
      "Backups and safety",
      "Unlimited changes: text, photos, prices, phone number, timings. A new section or a new design is charged separately.",
      "WhatsApp support",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    tagline: "Five pages, your own edit panel, and posts every month",
    label: "Recommended",
    price: 13999,
    monthly: 899,
    featured: true,
    includes: [
      "Five separate pages: Home, About, Services, Gallery and Contact",
      "Premium, up-to-date design",
      "Contact form",
      "Your own edit panel: change text, photos and prices yourself, from your phone",
      ACCOUNTS_LINE,
    ],
    highlight: "Change your website yourself, plus 8 posts and a local Facebook ad every month",
    monthlyIncludes: [
      "Everything in Care's monthly service, plus:",
      "8 social media posts a month instead of 4",
      "Google Business Profile updates",
      "Festival offer banners",
      AD_LINE,
    ],
  },
  {
    id: "grow-plus",
    name: "Grow Plus",
    tagline: "Grow, plus your own phone app and software to run your whole business",
    label: "Most complete",
    price: 16999,
    monthly: 1399,
    highlight: "Your own phone app, and software to run your customers, bills and money",
    includes: [
      "Everything in the Grow website: five pages, premium design, contact form and edit panel",
      "Your website as a phone app (PWA): customers install it from a link and it opens like an app, no Play Store needed",
      ACCOUNTS_LINE,
    ],
    monthlyIncludes: [
      "Everything in Grow's monthly service, plus:",
      "12 social media posts a month instead of 8",
      "2 print designs a month: a poster, offer banner or admission flyer",
      "Facebook lead generation campaign (ad money paid by you, directly to Facebook)",
      "Full business management system: customers, payments, bills, earnings, profit and loss, and reports",
      "Ready-made WhatsApp reminders, one tap to send",
    ],
    bonus: "Joining bonus: a review kit, with a QR card for your counter and a ready-made WhatsApp message asking customers for a Google review",
  },
];

/** The fourth card: quoted, never priced. */
export const CUSTOM_PLAN = {
  name: "Business & Custom",
  tagline: "For work that does not fit a plan",
  includes: [
    "Multi-function websites",
    "Online stores and e-commerce websites",
    "Custom business management systems",
    "Android apps",
    "Custom software",
  ],
  cta: "Call or WhatsApp me for a quote",
};

/** The rules every plan runs on. Shown once under the plan cards. */
export const PLAN_RULES = {
  title: "How the plans work",
  lines: [
    "Website price: 50% in advance, the rest when your website is ready.",
    "The monthly payment starts on the day your website goes live.",
    "Monthly plans run for at least 6 months.",
    "Pay for a year at once and get 2 months free.",
    "If a monthly payment is 15 days late, the website goes offline until it is paid.",
    "If you leave, your domain and all your files are handed over to you.",
  ],
};

/** Prints the "Everything in …" lead line of a plan's monthly list in bold. */
export function careLineParts(line: string): { bold: string; rest: string } {
  if (line.startsWith("Everything in")) return { bold: line, rest: "" };
  return { bold: "", rest: line };
}

/** The comparison table under the plans. Columns follow PACKAGES order. */
export const PLAN_COMPARISON: { row: string; values: string[] }[] = [
  { row: "Website (one time)", values: PACKAGES.map((p) => rupees(p.price)) },
  { row: "Every month", values: PACKAGES.map((p) => rupees(p.monthly)) },
  { row: "Website pages", values: ["1 page, 4 sections", "5", "5"] },
  { row: "Contact form", values: ["No", "Yes", "Yes"] },
  { row: "Edit it yourself panel", values: ["No", "Yes", "Yes"] },
  { row: "Phone app (PWA), installs from a link", values: ["No", "No", "Yes"] },
  { row: "Hosting, yearly domain renewal, backups and unlimited changes", values: ["Yes", "Yes", "Yes"] },
  { row: "Social media posts a month", values: ["4", "8", "12"] },
  { row: "Google Business Profile updates and festival banners", values: ["No", "Yes", "Yes"] },
  { row: "Local Facebook ad each month (ad money up to ₹200 included)", values: ["No", "Yes", "Yes"] },
  { row: "Print designs a month", values: ["None", "None", "2"] },
  { row: "Facebook lead generation campaign", values: ["No", "No", "Yes, ad money paid by you"] },
  { row: "Business management system", values: ["No", "No", "Yes"] },
  { row: "Review kit", values: ["No", "No", "Joining bonus"] },
];

// The line between looking after what exists and building something new.
// Written down because this is the single thing that decides whether a
// monthly plan is worth having or slowly turns into unpaid development.
export const CARE_INCLUDED = [
  "Unlimited changes to text, photos, prices, phone number and timings",
  "Swapping photographs and replacing a banner",
  "Posts, banners and designs, up to the number your plan says",
  "Keeping hosting, domain, backups and safety in order",
  "Telling you what went wrong when something breaks, and fixing it",
];

export const CARE_NOT_INCLUDED = [
  "A new section or a new design",
  "New pages beyond the ones your plan has",
  "A contact form on the Care plan",
  "Posts and designs beyond the number your plan says",
  "Facebook ad money above the ₹200 included, and all lead generation ad money",
  "A new feature, booking system, payment gateway or online shop",
  "A Play Store app or custom software",
];

// The costs outside every figure. Paid to the provider in the customer's own
// name, and saying so plainly here is cheaper than an argument later.
export const NOT_INCLUDED: {
  icon: string;
  label: string;
  note: string;
  /** A second line, shown under the note where one is needed. */
  extra?: string;
}[] = [
  {
    icon: "mail",
    label: "Business email",
    note: "An address like you@yourshop.com is a separate bill paid to the email company. Your monthly plan pays for the hosting and the yearly domain renewal, not email.",
  },
  {
    icon: "dns",
    label: "Edit panel and business software",
    note: "The edit panel (Grow and Grow Plus) and the business management system (Grow Plus) run on Nexvora's own servers. They stay on while the monthly plan is paid. If you ever leave, you get all your text, photos and business records to take with you.",
  },
  {
    icon: "local_shipping",
    label: "Printing and delivery",
    note: PRINT_NOTE,
  },
  {
    icon: "campaign",
    label: "Advertising money",
    note: "Grow and Grow Plus include up to ₹200 a month for one local Facebook ad. Anything above that, and all lead generation ad money, is paid by you directly to Facebook.",
  },
  {
    icon: "credit_card",
    label: "Payment gateway charges",
    note: "Razorpay or Stripe take a percentage of each order. That is between you and them.",
  },
  {
    icon: "sms",
    label: "SMS and WhatsApp API charges",
    note: "Only if your job needs automatic messages. Charged by the provider, per message. The one-tap WhatsApp reminders in Grow Plus cost nothing extra.",
  },
];

const ALL_ITEMS = new Map(
  PRICE_GROUPS.flatMap((g) => g.items).map((i) => [i.id, i]),
);

export function itemById(id: string): PriceItem | undefined {
  return ALL_ITEMS.get(id);
}
