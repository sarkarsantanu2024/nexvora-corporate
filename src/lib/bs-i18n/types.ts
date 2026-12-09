// Every word on /business-solutions and its service pages, per language.
// English (en.ts) is the source; bn.ts and hi.ts must have the same shape,
// so a missing translation fails the build instead of showing a blank.
//
// Placeholders in braces ({p}, {n}, {name}...) are filled in by the code:
// keep them exactly as they are in every language.

export type BsLang = "en" | "bn" | "hi";

export type BsCategoryText = { title: string; description: string; note?: string };
type Item = { title: string; body: string };

export type BsText = {
  /** Name of the language in itself: "English", "বাংলা", "हिन्दी". */
  label: string;

  meta: {
    title: string;
    description: string;
    /** Service page title. {name} = service name, {price} = "From ₹999". */
    serviceTitle: string;
    /** Service page description. {summary} = the service's one-line summary. */
    serviceDescription: string;
  };

  price: {
    /** "From {p}", where {p} is "₹999". */
    from: string;
    /** After a monthly price in tight lists: "₹299/month". */
    perMonth: string;
    /** The words after a price, keyed by the English words. */
    units: Record<"+ ₹299 a month" | "a month" | "for 10 products" | "for 5 designs" | "per chapter" | "per update", string>;
    onRequest: string;
    ask: string;
  };

  nav: { home: string; bs: string; language: string };

  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    explore: string;
    discuss: string;
    /** Prefilled WhatsApp message for "Discuss your requirement". */
    whatsappText: string;
  };

  list: {
    kicker: string;
    title: string;
    intro: string;
    bold: string;
    small: string;
    searchLabel: string;
    searchPlaceholder: string;
    popular: string;
    /** "{n} service found" */
    foundOne: string;
    /** "{n} services found" */
    foundMany: string;
    nothing: string;
    nothingTitle: string;
    nothingBody: string;
    nothingCta: string;
    clear: string;
    tabsLabel: string;
    /** "{n} services" */
    count: string;
    startsAt: string;
    request: string;
  };

  /** Short tab labels, keyed by category id. */
  short: Record<string, string>;
  /** Category titles, descriptions and the one note, keyed by category id. */
  categories: Record<string, BsCategoryText>;
  /** All 101 service names, keyed by slug. */
  names: Record<string, string>;
  /** Labels of the "Popular" chips, keyed by slug. */
  popular: Record<string, string>;
  /** Extra everyday words people may type to find a service, keyed by slug. */
  keywords: Record<string, string>;

  how: { kicker: string; title: string; intro: string; /** "Step {n}" */ step: string; steps: Item[] };
  payment: { kicker: string; title: string; items: Item[]; noteBefore: string; refund: string; and: string; terms: string; noteAfter: string };
  ai: { kicker: string; title: string; p1: string; p2: string; items: Item[] };
  custom: { title: string; body: string; cta: string };
  final: { title: string; body: string; whatsapp: string; request: string };
  faq: { kicker: string; title: string; intro: string; items: { q: string; a: string }[] };

  detail: {
    startsAt: string;
    price: string;
    onRequestBody: string;
    included: string;
    goodFor: string;
    weNeed: string;
    sendOnWa: string;
    usualTime: string;
    paidSeparately: string;
    exactPrice: string;
    request: string;
    requestShort: string;
    askWa: string;
    shareWa: string;
    /** "Ask about {name} on WhatsApp" (for screen readers). */
    askAria: string;
    payNote: string;
    payLink: string;
    /** "More in {category}" */
    moreIn: string;
    seeAll: string;
    photo: string;
    /** Heading over the search phrases. */
    alsoSearched: string;
    /** WhatsApp text to Nexvora. {name}, {price}, {url}. */
    askText: string;
    /** WhatsApp share text. {name}, {price}, {url}. */
    shareText: string;
  };

  form: {
    title: string;
    sub: string;
    close: string;
    waFirst: string;
    name: string;
    phone: string;
    phonePh: string;
    service: string;
    choose: string;
    somethingElse: string;
    need: string;
    needPh: string;
    send: string;
    sending: string;
    for: string;
    /** "Remove {name}" */
    remove: string;
    errName: string;
    errPhone: string;
    errCategory: string;
    errDetails: string;
    errCheck: string;
    /** "Thank you, {name}. We have your request." */
    thanks: string;
    refBefore: string;
    refAfter: string;
    sorry: string;
    sorryBody: string;
    sendFiles: string;
    sendIt: string;
    askElse: string;
    back: string;
    /** Lines of the WhatsApp message the form writes. */
    waHello: string;
    waRef: string;
    waName: string;
    waCategory: string;
    waService: string;
    waFiles: string;
  };
};
