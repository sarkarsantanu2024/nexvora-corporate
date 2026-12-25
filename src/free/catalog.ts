// What a free-builder customer can pick: the kind of business they run (the
// radio cards in the registration form) and the demo templates, grouped for
// the gallery. Labels live in src/free/i18n; this file holds only ids.
//
// Every template is a real demo under public/demo/<slug>/, edited with the
// same panel and rendered by the same script (public/nx/nx-content.js) as
// every other site. Adding a template here is the whole job; there is no
// separate editor per demo.

export const BUSINESS_CATEGORIES = [
  "restaurant",
  "grocery",
  "clothing",
  "retail",
  "coaching",
  "education",
  "school",
  "clinic",
  "salon",
  "fitness",
  "photography",
  "travel",
  "realestate",
  "professional",
  "other",
] as const;
export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];

/**
 * A real photograph per category, taken from the demo that best shows that
 * kind of business (src/lib/demos.ts). Recognisable without reading, which
 * matters on a phone, and it looks like the websites they are about to get.
 * The second value is the CSS object-position that keeps the subject in a
 * small crop.
 */
export const CATEGORY_PHOTO: Record<BusinessCategory, { demo: string; pos: string }> = {
  restaurant: { demo: "caterer", pos: "50% 60%" },
  grocery: { demo: "pharmacy", pos: "50% 40%" },
  clothing: { demo: "saree", pos: "50% 15%" },
  retail: { demo: "toy-shop", pos: "50% 50%" },
  coaching: { demo: "coaching", pos: "50% 50%" },
  education: { demo: "spoken-english", pos: "50% 45%" },
  school: { demo: "play-school", pos: "50% 40%" },
  clinic: { demo: "clinic", pos: "50% 25%" },
  salon: { demo: "salon", pos: "50% 30%" },
  fitness: { demo: "yoga", pos: "50% 30%" },
  photography: { demo: "photo-studio", pos: "50% 35%" },
  travel: { demo: "travel-agent", pos: "50% 50%" },
  realestate: { demo: "real-estate", pos: "50% 40%" },
  professional: { demo: "advocate", pos: "50% 35%" },
  other: { demo: "garage", pos: "50% 40%" },
};

export const GALLERY_GROUPS = [
  "food",
  "retail",
  "fashion",
  "coaching",
  "school",
  "fitness",
  "clinic",
  "beauty",
  "photo",
  "travel",
  "realestate",
  "portfolio",
  "local",
  "services",
] as const;
export type GalleryGroup = (typeof GALLERY_GROUPS)[number];

export type Template = { slug: string; base: string; group: GalleryGroup };

/**
 * The designs offered in the free builder: the Care plan one-page websites
 * (public/demo/<base>/care/), one simple page with a banner, about, services
 * and contact. The bigger Grow plan demos are paid work and stay out.
 * A template slug is "<base>-care"; its schema is src/nx/demos/<base>-care.json.
 */
const CARE: [string, GalleryGroup][] = [
  ["restaurant", "food"],
  ["caterer", "food"],
  ["bakery", "food"],
  ["sweets", "food"],
  ["mobile-shop", "retail"],
  ["toy-shop", "retail"],
  ["furniture", "retail"],
  ["optical", "retail"],
  ["pharmacy", "retail"],
  ["saree", "fashion"],
  ["jewellery", "fashion"],
  ["fashion-jewellery", "fashion"],
  ["tailor", "fashion"],
  ["coaching", "coaching"],
  ["abacus", "coaching"],
  ["spoken-english", "coaching"],
  ["computer-center", "coaching"],
  ["play-school", "school"],
  ["activity-center", "school"],
  ["dance", "school"],
  ["music-school", "school"],
  ["drawing", "school"],
  ["yoga", "fitness"],
  ["gym", "fitness"],
  ["clinic", "clinic"],
  ["dental", "clinic"],
  ["salon", "beauty"],
  ["photo-studio", "photo"],
  ["travel-agent", "travel"],
  ["real-estate", "realestate"],
  ["advocate", "portfolio"],
  ["tax-consultant", "portfolio"],
  ["idol-maker", "local"],
  ["banquet-hall", "services"],
  ["event-decorator", "services"],
];
export const TEMPLATES: Template[] = CARE.map(([base, group]) => ({ slug: `${base}-care`, base, group }));

export const TEMPLATE_SLUGS: ReadonlySet<string> = new Set(TEMPLATES.map((t) => t.slug));

/** Which gallery group opens first for each kind of business. */
export const CATEGORY_GROUP: Record<BusinessCategory, GalleryGroup> = {
  restaurant: "food",
  grocery: "retail",
  clothing: "fashion",
  retail: "retail",
  coaching: "coaching",
  education: "coaching",
  school: "school",
  clinic: "clinic",
  salon: "beauty",
  fitness: "fitness",
  photography: "photo",
  travel: "travel",
  realestate: "realestate",
  professional: "portfolio",
  other: "local",
};

export const isCategory = (v: unknown): v is BusinessCategory => typeof v === "string" && (BUSINESS_CATEGORIES as readonly string[]).includes(v);
export const isTemplate = (v: unknown): v is string => typeof v === "string" && TEMPLATE_SLUGS.has(v);

/** The demo folder a template comes from: "restaurant-care" -> "restaurant". */
export const templateBase = (slug: string) => slug.replace(/-care$/, "");
/** Where a template's page is served: the Care one-pager for a Care template. */
export const templatePage = (slug: string) => (slug.endsWith("-care") ? `/demo/${templateBase(slug)}/care/` : `/demo/${slug}/`);
/**
 * Accounts made before the builder moved to the one-page designs have a full
 * demo as their template. Its one-page version, if there is one.
 */
export const onePageFor = (slug: string): string | null => (isTemplate(slug) ? null : isTemplate(`${slug}-care`) ? `${slug}-care` : null);
