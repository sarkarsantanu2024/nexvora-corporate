// www is the canonical host: the apex 308-redirects to it in Vercel.
export const SITE_URL = "https://www.nexvoratechnologies.co.in";

// The card WhatsApp, Facebook and LinkedIn draw when the URL is pasted. It is
// a real 1200x630 file in public/ rather than a generated image, so what gets
// shared is exactly what was approved — and every route spreads this same
// object, because a page that sets its own `openGraph` replaces the parent's
// wholesale rather than inheriting the image from it.
export const OG_IMAGE = {
  url: `${SITE_URL}/og-cover.png`,
  width: 1200,
  height: 630,
  alt: "Nexvora Technologies. Need a website for your business? You don't need a big company budget.",
};

// Contact details and capability shorthand live here because they appear in
// three or four places each — header, hero, footer, contact section — and a
// phone number that disagrees with itself across a page is worse than none.
// No street address anywhere on the site. There is no office, and the
// registered address is a private one — publishing it invited people to turn
// up somewhere they cannot be received, and put a home address on the open
// web for no return.
//
// The city stays. "Kolkata, West Bengal" is true, it is what Google's local
// ranking actually reads, and it tells a customer the one thing they want to
// know before they enquire — roughly where this person is. The schema in
// layout.tsx carries the same city-level address and areaServed instead of a
// PostalAddress with a street in it.
export const CONTACT = {
  phoneDisplay: "+91 98042 43159",
  phoneHref: "tel:+919804243159",
  whatsappHref: "https://wa.me/919804243159",
  email: "sarkarsantanu69@gmail.com",
  emailHref: "mailto:sarkarsantanu69@gmail.com",
  city: "Kolkata",
  state: "West Bengal",
  country: "India",
  location: "Kolkata, West Bengal, India",
  udyam: "UDYAM-WB-10-0214167",
};

// The shorthand people scan for before they read a word of copy. Icons are
// Material Symbols ligatures; the font is loaded in the layout.
export const CAPABILITIES: { icon: string; label: string }[] = [
  { icon: "language", label: "Website" },
  { icon: "badge", label: "Portfolio" },
  { icon: "web", label: "Web app" },
  { icon: "cloud", label: "SaaS" },
  { icon: "install_mobile", label: "PWA" },
  { icon: "database", label: "Database" },
  { icon: "psychology", label: "AI" },
  { icon: "design_services", label: "Web design" },
  { icon: "palette", label: "Graphic design" },
  { icon: "dns", label: "Domain and hosting" },
  { icon: "shopping_bag", label: "Online store" },
  { icon: "thumb_up", label: "Social media" },
  { icon: "campaign", label: "Digital marketing" },
  { icon: "description", label: "Excel, PPT, documents" },
  { icon: "local_shipping", label: "Print and delivery" },
  { icon: "movie", label: "Video and reels" },
  { icon: "translate", label: "Content writing" },
];

// Deliberately short, and in the order a nervous first-time buyer wants it:
// what can you do for me, how does this work, what does it cost, who are you,
// and the questions I am too embarrassed to ask. Anything that reads like a
// corporate software catalogue has been left off.
// Real routes rather than anchors on one long page: each of these is a page
// Google can rank on its own terms, which a single scrolling document cannot
// be. Order is the one a nervous first-time buyer wants — what can you do for
// me, how does this work, what does it cost, can I see it, who are you, and
// the questions I am too embarrassed to ask.
// `highlight` draws the link as the pill with the moving border (.nav-cta in
// globals.css). Business Solutions only; one highlighted item is the limit.
export const NAV_LINKS: { href: string; label: string; highlight?: boolean }[] = [
  { href: "/what-i-can-do", label: "What I can do" },
  { href: "/business-solutions", label: "Business Solutions", highlight: true },
  { href: "/how-it-works", label: "How it works" },
  { href: "/price", label: "Price" },
  { href: "/demos", label: "Demos" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About me" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

// Pages that belong under a menu item rather than beside it. The desktop menu
// is full at 1280px, so these show indented under their parent in the phone
// menu, in the footer, and on the parent page itself; the parent stays
// highlighted while one of them is open.
export const SUB_LINKS: { href: string; label: string; parent: string }[] = [
  { href: "/on-site-services", label: "On-Site Services", parent: "/business-solutions" },
];
