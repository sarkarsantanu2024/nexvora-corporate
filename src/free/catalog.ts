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

export type Template = { slug: string; group: GalleryGroup };

/**
 * The demos offered in the free builder. The online stores (craft-store,
 * stationery-store, mishti-store) are custom, quoted work and stay out.
 */
export const TEMPLATES: Template[] = [
  { slug: "restaurant", group: "food" },
  { slug: "bakery", group: "food" },
  { slug: "sweets", group: "food" },
  { slug: "caterer", group: "food" },
  { slug: "mobile-shop", group: "retail" },
  { slug: "hardware-paint", group: "retail" },
  { slug: "toy-shop", group: "retail" },
  { slug: "furniture", group: "retail" },
  { slug: "optical", group: "retail" },
  { slug: "pharmacy", group: "retail" },
  { slug: "saree", group: "fashion" },
  { slug: "tailor", group: "fashion" },
  { slug: "jewellery", group: "fashion" },
  { slug: "fashion-jewellery", group: "fashion" },
  { slug: "coaching", group: "coaching" },
  { slug: "abacus", group: "coaching" },
  { slug: "spoken-english", group: "coaching" },
  { slug: "computer-center", group: "coaching" },
  { slug: "play-school", group: "school" },
  { slug: "activity-center", group: "school" },
  { slug: "dance", group: "school" },
  { slug: "music-school", group: "school" },
  { slug: "drawing", group: "school" },
  { slug: "yoga", group: "fitness" },
  { slug: "gym", group: "fitness" },
  { slug: "clinic", group: "clinic" },
  { slug: "dental", group: "clinic" },
  { slug: "pathology-lab", group: "clinic" },
  { slug: "homeopathy", group: "clinic" },
  { slug: "salon", group: "beauty" },
  { slug: "photo-studio", group: "photo" },
  { slug: "travel-agent", group: "travel" },
  { slug: "real-estate", group: "realestate" },
  { slug: "advocate", group: "portfolio" },
  { slug: "tax-consultant", group: "portfolio" },
  { slug: "garage", group: "local" },
  { slug: "printing-press", group: "local" },
  { slug: "idol-maker", group: "local" },
  { slug: "banquet-hall", group: "services" },
  { slug: "event-decorator", group: "services" },
];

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
