import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CONTACT, SITE_URL } from "@/lib/site";
import { WORK } from "@/lib/work";
import {
  ONSITE_CHECKLIST,
  ONSITE_CUSTOMERS,
  ONSITE_DIFFERENT,
  ONSITE_FAQ,
  ONSITE_PATH,
  ONSITE_SERVICES,
  ONSITE_TIMELINE,
  ONSITE_WHATSAPP_TEXT,
  ONSITE_WHY,
  WB_DISTRICTS,
} from "@/lib/on-site";
import { OnSiteBookingForm } from "@/components/on-site-form";

// Nexvora On-Site: the same services, started at the customer's premises
// anywhere in West Bengal. A developer reaches them within 3 days of booking,
// works on site for up to 2 days, and finishes anything pending remotely. The
// booking modal (components/on-site-booking-modal) opens from any link to
// #book-visit, on any page. Linked from
// Business Solutions (its banner, the mobile menu and the footer), rather
// than as a tenth item in the desktop menu, which is already full at 1280px.

const PAGE_URL = `${SITE_URL}${ONSITE_PATH}`;
const TITLE = "On-Site Website, Software & Business Solutions in West Bengal | Nexvora";
const DESCRIPTION =
  "Website, software, automation or digital services at your location in West Bengal. Book online: a developer visits within 3 days, works on site for up to 2 days, and finishes the rest remotely.";
const HERO = {
  src: "/bs/p4308091.jpg",
  alt: "A technology professional working on a laptop with a business owner taking notes at her table",
};
const OG = { url: `${SITE_URL}${HERO.src}`, width: 1600, height: 1000, alt: "Nexvora On-Site: we work with you, at your location" };

export const metadata: Metadata = {
  // absolute: the brief's title already ends in the brand, so the layout's
  // "· Nexvora Technologies" template would only repeat it.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Nexvora Technologies",
    title: "Nexvora On-Site: Your Business. Your Location. Our Technology Solutions.",
    description: DESCRIPTION,
    locale: "en_IN",
    images: [OG],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexvora On-Site: Your Business. Your Location. Our Technology Solutions.",
    description: DESCRIPTION,
    images: [OG.url],
  },
};

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0`} fill="currentColor">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

const WA_HREF = `${CONTACT.whatsappHref}?text=${encodeURIComponent(ONSITE_WHATSAPP_TEXT)}`;

// Structured data. A Service with West Bengal and its districts as the
// service area, provided by the business declared in the layout (which has a
// city-level address only, so there is no branch or street to invent). The
// FAQPage is built from the same array the page renders.
const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Nexvora On-Site Business Solutions",
    serviceType: "On-site website, software and business technology implementation",
    url: PAGE_URL,
    description: DESCRIPTION,
    image: OG.url,
    provider: { "@id": `${SITE_URL}#business` },
    areaServed: [
      { "@type": "State", name: "West Bengal", containedInPlace: { "@type": "Country", name: "India" } },
      ...WB_DISTRICTS.map((d) => ({ "@type": "AdministrativeArea", name: `${d} district, West Bengal` })),
    ],
    availableLanguage: ["en", "bn", "hi"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services available on site",
      itemListElement: ONSITE_SERVICES.map((c) => ({
        "@type": "OfferCatalog",
        name: c.title,
        itemListElement: c.items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ONSITE_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Business Solutions", item: `${SITE_URL}/business-solutions` },
      { "@type": "ListItem", position: 3, name: "On-Site Services", item: PAGE_URL },
    ],
  },
];

/** Section heading: eyebrow, h2 and an optional line under it. */
function Heading({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-[clamp(1.5rem,2.8vw,2.25rem)] font-bold leading-tight tracking-tight">
        {title}
      </h2>
      {intro ? <p className="mt-3 text-lg leading-relaxed text-slate-600">{intro}</p> : null}
    </div>
  );
}

function Tick() {
  return (
    <span aria-hidden="true" className="material-symbols-rounded mt-0.5 text-[20px] text-brand-500">
      check_circle
    </span>
  );
}

export default function Page() {
  // Real screenshots only: own products and client work, not the labelled demo.
  const work = WORK.filter((w) => w.kind !== "Demo I built to show what is possible").slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />

      {/* 1. Hero. The house dark band, but with the photograph framed beside
          the words and shown on phones too: on this page the picture is the
          point (someone working at the customer's own table). */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_right,black,transparent_70%)]" />
          <div className="absolute -left-32 -top-40 h-[24rem] w-[24rem] rounded-full bg-brand-500/30 blur-[110px]" />
        </div>
        <div className="shell relative grid items-center gap-10 py-11 sm:py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pl-2 pr-4 text-[0.7rem] font-semibold uppercase tracking-widest text-brand-100 sm:text-xs">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/15">
                <span aria-hidden="true" className="material-symbols-rounded text-[16px] text-white">
                  home_work
                </span>
              </span>
              Nexvora On-Site
            </p>
            <h1 id="hero-title" className="mt-4 text-[clamp(1.8rem,3.8vw,3.1rem)] font-bold leading-[1.12] tracking-tight">
              Your Business. Your Location. Our Technology Solutions.
            </h1>
            <p className="mt-3 text-[clamp(1.05rem,1.4vw,1.3rem)] font-medium text-brand-100">
              From Planning to Final Delivery – We Work With You, At Your Location.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
              Need a website, business software, automation or digital solution? Nexvora Technologies travels to your location
              across West Bengal to understand your requirements, then develop, set up, test and train your staff on site. Anything
              still pending after the visit is completed remotely until final delivery.
            </p>
            <p className="mt-5 inline-flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white">
              <span aria-hidden="true" className="material-symbols-rounded text-[20px] text-brand-300">
                event_available
              </span>
              Visit within 3 days of booking · Up to 2 days on site · The rest finished remotely
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#book-visit"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-lift transition hover:bg-brand-50"
              >
                Book a Site Visit
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href={WA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discuss your requirements on WhatsApp"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
              >
                <WaIcon />
                WhatsApp Us
              </a>
            </div>
          </div>
          <figure className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/15">
              <Image src={HERO.src} alt={HERO.alt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-slate-400">Planning the work together, at the customer&apos;s own table.</figcaption>
          </figure>
        </div>
        <div aria-hidden="true" className="h-1 bg-gradient-to-r from-brand-500 via-violet-500 to-brand-500" />
      </section>

      {/* Breadcrumbs: this page sits under Business Solutions. */}
      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white">
        <div className="shell py-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <li>
              <Link href="/" className="transition hover:text-brand-600">Home</Link>
            </li>
            <li aria-hidden="true" className="flex items-center"><ChevronRight className="h-4 w-4 text-slate-300" /></li>
            <li>
              <Link href="/business-solutions" className="transition hover:text-brand-600">Business Solutions</Link>
            </li>
            <li aria-hidden="true" className="flex items-center"><ChevronRight className="h-4 w-4 text-slate-300" /></li>
            <li>
              <span className="font-medium text-slate-800" aria-current="page">On-Site Services</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* 2. What makes it different */}
      <section aria-labelledby="different" className="band band-plain">
        <div className="shell py-14 sm:py-20">
          <Heading
            id="different"
            eyebrow="Why on site"
            title="What makes Nexvora On-Site different?"
            intro="You get a professional working directly with you, in your business, from the first discussion to the final handover."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ONSITE_DIFFERENT.map((x) => (
              <li key={x.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="icon-tile-soft h-11 w-11">
                  <span aria-hidden="true" className="material-symbols-rounded text-[22px]">{x.icon}</span>
                </span>
                <h3 className="mt-4 font-semibold tracking-tight">{x.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" aria-labelledby="services-title" className="band band-tint">
        <div className="shell py-14 sm:py-20">
          <Heading
            id="services-title"
            eyebrow="Services"
            title="Services available on site"
            intro={
              <>
                The same work listed on{" "}
                <Link href="/business-solutions" className="font-semibold text-brand-700 hover:underline">Business Solutions</Link>,
                done at your location.
              </>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ONSITE_SERVICES.map((c, i) => (
              <article key={c.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-11 w-11">
                    <span aria-hidden="true" className="material-symbols-rounded text-[22px]">{c.icon}</span>
                  </span>
                  <h3 className="text-lg font-semibold leading-snug tracking-tight">
                    <span className="sr-only">{String.fromCharCode(65 + i)}. </span>
                    {c.title}
                  </h3>
                </div>
                <ul className="mt-5 space-y-2.5 text-slate-700">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-2.5 leading-snug">
                      <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-8 flex max-w-3xl items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 ring-1 ring-inset ring-slate-200">
            <span aria-hidden="true" className="material-symbols-rounded text-[20px] text-brand-500">info</span>
            All services are subject to a requirement assessment and a confirmed scope of work. The scope and price are agreed with
            you on the first day, before work starts. What is not finished in the 2 days on site is completed remotely.
          </p>
        </div>
      </section>

      {/* 4. Who it is for */}
      <section aria-labelledby="who" className="band band-plain">
        <div className="shell py-14 sm:py-20">
          <Heading id="who" eyebrow="Who it is for" title="Who can use this service?" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ONSITE_CUSTOMERS.map((c) => (
              <li key={c.title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="icon-tile-soft h-12 w-12">
                  <span aria-hidden="true" className="material-symbols-rounded text-[24px]">{c.icon}</span>
                </span>
                <span className="font-semibold tracking-tight">{c.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Process */}
      <section aria-labelledby="process" className="band band-tint">
        <div className="shell py-14 sm:py-20">
          <Heading
            id="process"
            eyebrow="Process"
            title="From booking to handover"
            intro="Up to 2 days at your location, then the rest remotely. Your own plan is written for your project on the first day."
          />
          <ol className="relative mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ONSITE_TIMELINE.map((s, i) => (
              <li key={s.day} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 ring-1 ring-inset ring-brand-100">
                    {s.day}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid max-w-4xl gap-3 text-sm leading-relaxed text-slate-700 sm:grid-cols-2">
            <p className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 ring-1 ring-inset ring-slate-200">
              <span aria-hidden="true" className="material-symbols-rounded text-[20px] text-brand-500">info</span>
              The developer reaches you within 3 days of booking, depending on availability. The exact date and time are
              confirmed with you on WhatsApp.
            </p>
            <p className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 ring-1 ring-inset ring-slate-200">
              <span aria-hidden="true" className="material-symbols-rounded text-[20px] text-brand-500">schedule</span>
              Small jobs are often finished in the visit itself. Larger ones continue remotely after the 2 days on site, with
              updates on WhatsApp until handover.
            </p>
          </div>
        </div>
      </section>

      {/* 6 and 7. Where we work, and what to arrange */}
      <section aria-labelledby="where" className="band band-plain">
        <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading id="where" eyebrow="Working location" title="Where will we work?" />
            <div className="mt-8 grid gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-brand-600">Option 1</p>
                <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold tracking-tight">
                  <span aria-hidden="true" className="material-symbols-rounded text-[22px] text-brand-500">storefront</span>
                  Your location
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">
                  We work at your office, shop, institution or business premises, close to the people who will use what we build.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-brand-600">Option 2</p>
                <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold tracking-tight">
                  <span aria-hidden="true" className="material-symbols-rounded text-[22px] text-brand-500">hotel</span>
                  A nearby working location
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">
                  If there is no suitable workspace, we work from a nearby decent hotel or another place we both agree on, and come to
                  your premises for reviews and training.
                </p>
              </div>
              <p className="text-sm text-slate-600">Both arrangements are confirmed with you before the visit.</p>
            </div>
          </div>

          <div>
            <Heading id="arrange" eyebrow="Your part" title="What do you need to arrange?" />
            <ul className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              {ONSITE_CHECKLIST.map((c) => (
                <li key={c} className="flex gap-3 leading-snug text-slate-700">
                  <Tick />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-slate-600">
              The work location, travel and stay are agreed with you on WhatsApp before the visit. There is no extra charge for the
              trip itself.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Coverage */}
      <section aria-labelledby="coverage" className="band band-tint">
        <div className="shell py-14 sm:py-20">
          <Heading
            id="coverage"
            eyebrow="Service area"
            title="Serving Businesses Across West Bengal"
            intro={`We are based in ${CONTACT.city} and travel to all 21 districts below. Visits are subject to advance scheduling and confirmation.`}
          />
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {WB_DISTRICTS.map((d) => (
              <li key={d} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700">
                <span aria-hidden="true" className="material-symbols-rounded text-[17px] text-brand-500">location_on</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Why Nexvora, with real work */}
      <section aria-labelledby="why" className="band band-plain">
        <div className="shell py-14 sm:py-20">
          <Heading id="why" eyebrow="About Nexvora" title="Why choose Nexvora?" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ONSITE_WHY.map((x) => (
              <li key={x.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span aria-hidden="true" className="material-symbols-rounded text-[26px] text-brand-500">{x.icon}</span>
                <h3 className="mt-3 font-semibold tracking-tight">{x.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{x.body}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-xl font-bold tracking-tight">Some of our real work</h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {work.map((w) => (
              <li key={w.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] bg-slate-100">
                  <Image src={w.image} alt={w.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover object-top" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{w.kind}</p>
                  <p className="mt-1 font-semibold tracking-tight">{w.name}</p>
                  {w.href ? (
                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      Visit {w.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <Link href="/projects" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            See all projects and demos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 10. FAQ. Native details/summary: keyboard and screen readers work
          without any script. */}
      <section aria-labelledby="faq" className="band band-tint">
        <div className="shell py-14 sm:py-20">
          <Heading id="faq" eyebrow="Questions" title="Frequently asked questions" />
          <div className="mt-8 max-w-4xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {ONSITE_FAQ.map((f) => (
              <details key={f.q} className="group/faq px-5 sm:px-6">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="material-symbols-rounded text-[22px] text-slate-400 transition group-open/faq:rotate-180">
                    expand_more
                  </span>
                </summary>
                <p className="pb-5 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Booking form */}
      <section id="book" aria-labelledby="book-title" className="band band-plain scroll-mt-32">
        <div className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <Heading
              id="book-title"
              eyebrow="Booking"
              title="Book a site visit"
              intro="A short form: who you are, where you are, and when suits you."
            />
            <ol className="mt-8 space-y-4 text-slate-700">
              {[
                "Fill the short form with your address and a preferred date and time.",
                "We message you on WhatsApp to confirm the exact slot.",
                "A developer reaches you within 3 days of booking, depending on availability.",
                "Up to 2 days on site. Anything pending is completed remotely.",
              ].map((s, i) => (
                <li key={s} className="flex gap-3 leading-snug">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700 ring-1 ring-inset ring-brand-100">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="mt-8 space-y-2 text-sm text-slate-600">
              <p>
                Call:{" "}
                <a href={CONTACT.phoneHref} className="font-semibold text-slate-900 hover:text-brand-700">{CONTACT.phoneDisplay}</a>
              </p>
              <p>
                Email:{" "}
                <a href={CONTACT.emailHref} className="font-semibold text-slate-900 hover:text-brand-700">{CONTACT.email}</a>
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-300 bg-white p-5 sm:p-7">
            <OnSiteBookingForm id="os" />
          </div>
        </div>
      </section>
    </>
  );
}
