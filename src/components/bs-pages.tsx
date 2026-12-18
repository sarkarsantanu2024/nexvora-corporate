import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CONTACT, SITE_URL } from "@/lib/site";
import { BS_ALL_SERVICES, BS_CATEGORIES, bsFindService, bsPhoto } from "@/lib/business-solutions";
import {
  BS_HTML_LANG,
  BS_LANGS,
  BS_TEXT,
  bsAlternates,
  bsAskHrefIn,
  bsDetailIn,
  bsName,
  bsPath,
  bsPriceIn,
  bsPriceParts,
  bsPriceShortIn,
  bsShareHrefIn,
  bsUrl,
  fill,
  type BsLang,
} from "@/lib/bs-i18n";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import { bsSearchTerms } from "@/lib/bs-search";
import { ServiceEnquiryForm, type EnquiryFormText } from "@/components/service-enquiry-form";
import { BsAiReviewed, BsCustom, BsFaq, BsFinalCta, BsHowWeWork, BsPayment, BsServices } from "@/components/sections";

// /business-solutions and its 101 service pages, in English, Bengali and
// Hindi. The route files under src/app only pick the language.

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0`} fill="currentColor">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

const MIN_PRICE = Math.min(...BS_ALL_SERVICES.flatMap((x) => (x.service.price === null ? [] : [x.service.price])));

/** The form's words and names in one language (only what the form needs). */
function formText(lang: BsLang): EnquiryFormText {
  const t = BS_TEXT[lang];
  return {
    t: t.form,
    categories: BS_CATEGORIES.map((c) => ({ id: c.id, title: t.categories[c.id]?.title ?? c.title })),
    names: t.names,
  };
}

/** Bengali and Hindi pages: the language on the wrapper, so phones pick the
    right font and screen readers the right voice. */
function LangWrap({ lang, children }: { lang: BsLang; children: React.ReactNode }) {
  if (lang === "en") return <>{children}</>;
  return (
    <div lang={BS_HTML_LANG[lang]} className="indic">
      {children}
    </div>
  );
}

/** Breadcrumb trail on the left, the three languages on the right. */
function BsTopBar({ lang, slug, current }: { lang: BsLang; slug?: string; current?: string }) {
  const t = BS_TEXT[lang];
  const trail = [
    { name: t.nav.home, url: SITE_URL },
    { name: t.nav.bs, url: bsUrl(lang) },
    ...(slug && current ? [{ name: current, url: bsUrl(lang, slug) }] : []),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.url })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="border-b border-slate-200 bg-white">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
              <li>
                <Link href="/" className="transition hover:text-brand-600">{t.nav.home}</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-4 w-4 text-slate-300" /></li>
              <li>
                {slug ? (
                  <Link href={bsPath(lang)} className="transition hover:text-brand-600">{t.nav.bs}</Link>
                ) : (
                  <span className="font-medium text-slate-800" aria-current="page">{t.nav.bs}</span>
                )}
              </li>
              {slug && current ? (
                <>
                  <li aria-hidden="true"><ChevronRight className="h-4 w-4 text-slate-300" /></li>
                  <li><span className="font-medium text-slate-800" aria-current="page">{current}</span></li>
                </>
              ) : null}
            </ol>
          </nav>
          <div role="group" aria-label={t.nav.language} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="material-symbols-rounded mr-0.5 text-[20px] text-slate-400">translate</span>
            {BS_LANGS.map((l) => {
              const on = l === lang;
              return (
                <Link
                  key={l}
                  href={bsPath(l, slug)}
                  hrefLang={BS_HTML_LANG[l]}
                  lang={BS_HTML_LANG[l]}
                  aria-current={on ? "page" : undefined}
                  className={`indic rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                    on ? "bg-ink text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {BS_TEXT[l].label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* /business-solutions                                                 */
/* ------------------------------------------------------------------ */

export function bsMainMetadata(lang: BsLang): Metadata {
  const t = BS_TEXT[lang];
  const url = bsUrl(lang);
  const description = fill(t.meta.description, { n: BS_ALL_SERVICES.length, min: `₹${MIN_PRICE}` });
  const og = { url: `${SITE_URL}/og/bs/business-solutions.jpg`, width: 1200, height: 630, alt: "Nexvora Business Solutions" };
  return {
    title: t.meta.title,
    description,
    alternates: { canonical: url, languages: bsAlternates() },
    openGraph: { url, title: t.meta.title, description, images: [og], locale: BS_HTML_LANG[lang].replace("-", "_") },
    twitter: { card: "summary_large_image", images: [og.url] },
  };
}

export function BsMainPage({ lang }: { lang: BsLang }) {
  const t = BS_TEXT[lang];
  const url = bsUrl(lang);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Nexvora Business Solutions",
      url,
      inLanguage: BS_HTML_LANG[lang],
      description: fill(t.meta.description, { n: BS_ALL_SERVICES.length, min: `₹${MIN_PRICE}` }),
      provider: { "@id": `${SITE_URL}#business` },
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Nexvora Business Solutions",
        itemListElement: BS_CATEGORIES.map((c) => ({
          "@type": "OfferCatalog",
          name: t.categories[c.id]?.title ?? c.title,
          itemListElement: c.services.map((s) => ({
            "@type": "Offer",
            url: bsUrl(lang, s.slug),
            ...(s.price === null
              ? {}
              : { priceCurrency: "INR", priceSpecification: { "@type": "PriceSpecification", minPrice: s.price, priceCurrency: "INR" } }),
            itemOffered: { "@type": "Service", name: bsName(s, lang), url: bsUrl(lang, s.slug) },
          })),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: BS_HTML_LANG[lang],
      mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <LangWrap lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        icon="business_center"
        motif={["language", "trending_up", "palette", "smart_toy", "description"]}
        actions={
          <>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-lift transition hover:bg-brand-50"
            >
              {t.hero.explore}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(t.hero.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              {t.hero.discuss}
            </a>
          </>
        }
      />
      <BsTopBar lang={lang} />
      {/* Nexvora On-Site lives under Business Solutions. English only, like
          the page it links to. */}
      {lang === "en" ? (
        <div className="border-b border-slate-200 bg-brand-50/60">
          <div className="shell flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-sm text-slate-700 sm:items-center">
              <span aria-hidden="true" className="material-symbols-rounded text-[22px] text-brand-600">home_work</span>
              <span>
                <strong className="font-semibold text-slate-900">New: Nexvora On-Site.</strong> A developer visits your business
                anywhere in West Bengal within 3 days of booking, works there for up to 2 days, and finishes the rest remotely.
              </span>
            </p>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href="#book-visit"
                className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Book a site visit
              </a>
              <Link
                href="/on-site-services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-500"
              >
                How it works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
      <BsServices lang={lang} />
      <BsHowWeWork lang={lang} />
      <BsPayment lang={lang} />
      <BsAiReviewed lang={lang} />
      <BsCustom lang={lang} />
      <BsFaq lang={lang} />
      <ServiceEnquiryForm text={formText(lang)} />
      <BsFinalCta lang={lang} />
    </LangWrap>
  );
}

/* ------------------------------------------------------------------ */
/* /business-solutions/<slug>                                          */
/* ------------------------------------------------------------------ */

export const bsServiceParams = () => BS_ALL_SERVICES.map(({ service }) => ({ slug: service.slug }));

export function bsServiceMetadata(lang: BsLang, slug: string): Metadata {
  const found = bsFindService(slug);
  const detail = bsDetailIn(slug, lang);
  if (!found || !detail) return {};
  const t = BS_TEXT[lang];
  const { service } = found;
  const name = bsName(service, lang);
  const url = bsUrl(lang, slug);
  const price = bsPriceIn(service, lang);
  const title = fill(t.meta.serviceTitle, { name, price });
  const description = fill(t.meta.serviceDescription, { summary: detail.summary, price });
  const image = { url: `${SITE_URL}/og/bs/${slug}.jpg`, width: 1200, height: 630, alt: name };
  return {
    title,
    description,
    alternates: { canonical: url, languages: bsAlternates(slug) },
    openGraph: { url, title, description, images: [image], locale: BS_HTML_LANG[lang].replace("-", "_") },
    twitter: { card: "summary_large_image", images: [image.url] },
  };
}

export function BsServicePage({ lang, slug }: { lang: BsLang; slug: string }) {
  const found = bsFindService(slug);
  const detail = bsDetailIn(slug, lang);
  if (!found || !detail) return null;
  const t = BS_TEXT[lang];
  const d = t.detail;
  const { service, category } = found;
  const name = bsName(service, lang);
  const catTitle = t.categories[category.id]?.title ?? category.title;
  const url = bsUrl(lang, slug);
  const photo = bsPhoto(service.slug) ?? bsPhoto(`cat-${category.id}`);
  const others = category.services.filter((s) => s.slug !== service.slug);
  const requestHref = `#request-${category.id}--${service.slug}`;
  const price = bsPriceParts(service, lang);
  const priced = service.price !== null;
  const terms = bsSearchTerms(slug, lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    ...(terms.length ? { alternateName: terms } : {}),
    description: detail.summary,
    url,
    inLanguage: BS_HTML_LANG[lang],
    serviceType: catTitle,
    provider: { "@id": `${SITE_URL}#business` },
    areaServed: { "@type": "Country", name: "India" },
    ...(photo ? { image: `${SITE_URL}${photo.src}` } : {}),
    ...(priced
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            priceSpecification: { "@type": "PriceSpecification", minPrice: service.price, priceCurrency: "INR" },
            url,
          },
        }
      : {}),
  };

  return (
    <LangWrap lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BsTopBar lang={lang} slug={slug} current={name} />

      <section className="band band-plain">
        <div className="shell grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14">
          <div className="min-w-0">
            <Link
              href={`${bsPath(lang)}#services`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100"
            >
              <span aria-hidden="true" className="material-symbols-rounded text-[16px]">{category.icon}</span>
              {category.no}. {catTitle}
            </Link>
            <h1 className="mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-tight tracking-tight">{name}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">{detail.summary}</p>

            {/* Phones: the price and the two main buttons up top. */}
            <div className="mt-5 flex flex-wrap items-center gap-3 lg:hidden">
              <p className="mr-auto text-2xl font-bold tracking-tight">
                {price.amount}
                {price.unit ? <span className="ml-1 text-sm font-medium text-slate-500">{price.unit}</span> : null}
                <span className="block text-xs font-medium text-slate-500">{priced ? d.startsAt : d.exactPrice}</span>
              </p>
              <a href={requestHref} className="rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white">
                {d.requestShort}
              </a>
              <a
                href={bsAskHrefIn(service, lang)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fill(d.askAria, { name })}
                className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white"
              >
                <WaIcon />
              </a>
            </div>

            {photo ? (
              <figure className="mt-8">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100">
                  <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-slate-400">
                  <a href={photo.page} target="_blank" rel="noopener noreferrer" className="hover:text-slate-600">
                    {d.photo}
                  </a>
                </figcaption>
              </figure>
            ) : null}

            <p className="mt-8 max-w-3xl leading-relaxed text-slate-700">{detail.intro}</p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight">{d.included}</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {detail.points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={(i % 2) * 60} className="h-full">
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="text-sm font-bold tabular-nums text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1.5 font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold tracking-tight">{d.goodFor}</h2>
                <ul className="mt-4 space-y-2.5 text-slate-700">
                  {detail.goodFor.map((g) => (
                    <li key={g} className="flex gap-2.5 leading-snug">
                      <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">{d.weNeed}</h2>
                <ul className="mt-4 space-y-2.5 text-slate-700">
                  {detail.weNeed.map((w) => (
                    <li key={w} className="flex gap-2.5 leading-snug">
                      <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                      {w}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-500">{d.sendOnWa}</p>
              </div>
            </div>
          </div>

          {/* Price and the three actions, kept in view on a wide screen. */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm text-slate-500">{priced ? d.startsAt : d.price}</p>
              <p className={`mt-1 font-bold tracking-tight ${priced ? "text-3xl" : "text-2xl"}`}>
                {price.amount}
                {price.unit ? <span className="ml-1.5 text-base font-medium text-slate-500">{price.unit}</span> : null}
              </p>
              {priced ? null : <p className="mt-1 text-sm text-slate-600">{d.onRequestBody}</p>}
              <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
                <div className="flex gap-3">
                  <dt className="material-symbols-rounded text-[20px] text-brand-500" aria-label={d.usualTime}>schedule</dt>
                  <dd className="text-slate-700">{detail.time}</dd>
                </div>
                {detail.extraCosts ? (
                  <div className="flex gap-3">
                    <dt className="material-symbols-rounded text-[20px] text-brand-500" aria-label={d.paidSeparately}>receipt_long</dt>
                    <dd className="text-slate-700">{detail.extraCosts}</dd>
                  </div>
                ) : null}
                <div className="flex gap-3">
                  <dt className="material-symbols-rounded text-[20px] text-brand-500" aria-label={d.price}>request_quote</dt>
                  <dd className="text-slate-700">{d.exactPrice}</dd>
                </div>
              </dl>

              <div className="mt-6 grid gap-2.5">
                <a
                  href={requestHref}
                  className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  {d.request}
                </a>
                <a
                  href={bsAskHrefIn(service, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white transition hover:brightness-105"
                >
                  <WaIcon />
                  {d.askWa}
                </a>
                <a
                  href={bsShareHrefIn(service, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                >
                  <span aria-hidden="true" className="material-symbols-rounded text-[20px]">share</span>
                  {d.shareWa}
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                {d.payNote}{" "}
                <Link href={`${bsPath(lang)}#payment`} className="font-semibold text-brand-700 hover:underline">
                  {d.payLink}
                </Link>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="band band-tint">
        <div className="shell py-12 sm:py-16">
          <h2 className="text-2xl font-bold tracking-tight">{fill(d.moreIn, { category: lang === "en" ? catTitle.toLowerCase() : catTitle })}</h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug} className="border-b border-slate-200/80">
                <Link
                  href={bsPath(lang, s.slug)}
                  className="flex min-h-[48px] items-center justify-between gap-3 py-2 text-slate-700 transition hover:text-brand-700"
                >
                  <span>{bsName(s, lang)}</span>
                  <span className={`shrink-0 text-sm tabular-nums ${s.price === null ? "text-slate-500" : "font-semibold text-slate-900"}`}>
                    {bsPriceShortIn(s, lang)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`${bsPath(lang)}#services`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            {d.seeAll}
          </Link>
          {terms.length ? (
            <div className="mt-10 border-t border-slate-200 pt-6">
              <h2 className="text-sm font-semibold text-slate-500">{d.alsoSearched}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {terms.map((x) => (
                  <li key={x} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <ServiceEnquiryForm text={formText(lang)} />
    </LangWrap>
  );
}
