import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import {
  BS_ALL_SERVICES,
  bsAskHref,
  bsFindService,
  bsPhoto,
  bsPriceShort,
  bsPriceText,
  bsServiceUrl,
  bsShareHref,
} from "@/lib/business-solutions";
import { BS_DETAILS } from "@/lib/bs-details";
import { Reveal } from "@/components/reveal";
import { ServiceEnquiryForm } from "@/components/service-enquiry-form";

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0`} fill="currentColor">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

// One static page per service; an unknown slug is a 404, not a render.
export const dynamicParams = false;
export function generateStaticParams() {
  return BS_ALL_SERVICES.map(({ service }) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const found = bsFindService(params.slug);
  const detail = BS_DETAILS[params.slug];
  if (!found || !detail) return {};
  const { service } = found;
  const url = bsServiceUrl(service);
  const title =
    service.price === null ? `${service.name} in India: ask for a price` : `${service.name} price in India: ${bsPriceText(service)}`;
  const description = `${detail.summary} ${service.price === null ? "Tell us what you need" : bsPriceText(service)}. Exact price in writing before work starts. Ask on WhatsApp in English, Bengali or Hindi.`;
  const image = { url: `${SITE_URL}/og/bs/${service.slug}.jpg`, width: 1200, height: 630, alt: service.name };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title, description, images: [image] },
    twitter: { card: "summary_large_image", images: [image.url] },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const found = bsFindService(params.slug);
  const detail = BS_DETAILS[params.slug];
  if (!found || !detail) notFound();
  const { service, category } = found;
  const url = bsServiceUrl(service);
  const photo = bsPhoto(service.slug) ?? bsPhoto(`cat-${category.id}`);
  const others = category.services.filter((s) => s.slug !== service.slug);
  const requestHref = `#request-${category.id}--${service.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.name,
      description: detail.summary,
      url,
      serviceType: category.title,
      provider: { "@id": `${SITE_URL}#business` },
      areaServed: { "@type": "Country", name: "India" },
      ...(photo ? { image: `${SITE_URL}${photo.src}` } : {}),
      ...(service.price === null
        ? {}
        : {
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              priceSpecification: { "@type": "PriceSpecification", minPrice: service.price, priceCurrency: "INR" },
              url,
            },
          }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Business Solutions", item: `${SITE_URL}/business-solutions` },
        { "@type": "ListItem", position: 3, name: service.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white">
        <div className="shell py-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <li><Link href="/" className="transition hover:text-brand-600">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-4 w-4 text-slate-300" /></li>
            <li><Link href="/business-solutions" className="transition hover:text-brand-600">Business Solutions</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-4 w-4 text-slate-300" /></li>
            <li><span className="font-medium text-slate-800" aria-current="page">{service.name}</span></li>
          </ol>
        </div>
      </nav>

      <section className="band band-plain">
        <div className="shell grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14">
          <div className="min-w-0">
            <Link
              href={`/business-solutions#services`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100"
            >
              <span aria-hidden="true" className="material-symbols-rounded text-[16px]">{category.icon}</span>
              {category.no}. {category.title}
            </Link>
            <h1 className="mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-tight tracking-tight">{service.name}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">{detail.summary}</p>

            {/* Phones: the price and the two main buttons up top. The full
                box with share and payment notes is further down. */}
            <div className="mt-5 flex flex-wrap items-center gap-3 lg:hidden">
              {service.price === null ? (
                <p className="mr-auto text-lg font-bold tracking-tight">
                  Price on request
                  <span className="block text-xs font-medium text-slate-500">Exact price before work starts</span>
                </p>
              ) : (
                <p className="mr-auto text-2xl font-bold tracking-tight">
                  {bsPriceShort(service).replace("/month", "")}
                  {service.unit ? <span className="ml-1 text-sm font-medium text-slate-500">{service.unit}</span> : null}
                  <span className="block text-xs font-medium text-slate-500">Starts at</span>
                </p>
              )}
              <a href={requestHref} className="rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white">
                Request
              </a>
              <a
                href={bsAskHref(service)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask about ${service.name} on WhatsApp`}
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
                    Photo from Pexels
                  </a>
                </figcaption>
              </figure>
            ) : null}

            <p className="mt-8 max-w-3xl leading-relaxed text-slate-700">{detail.intro}</p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight">What is included</h2>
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
                <h2 className="text-xl font-bold tracking-tight">Good for</h2>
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
                <h2 className="text-xl font-bold tracking-tight">What we need from you</h2>
                <ul className="mt-4 space-y-2.5 text-slate-700">
                  {detail.weNeed.map((w) => (
                    <li key={w} className="flex gap-2.5 leading-snug">
                      <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                      {w}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-500">You can send these on WhatsApp.</p>
              </div>
            </div>
          </div>

          {/* Price and the three actions, kept in view on a wide screen. */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              {service.price === null ? (
                <>
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight">On request</p>
                  <p className="mt-1 text-sm text-slate-600">Tell us what you need. We reply with a price, free.</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-slate-500">Starts at</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight">
                    {bsPriceShort(service).replace("/month", "")}
                    {service.unit ? <span className="ml-1.5 text-base font-medium text-slate-500">{service.unit}</span> : null}
                  </p>
                </>
              )}
              <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
                <div className="flex gap-3">
                  <dt className="material-symbols-rounded text-[20px] text-brand-500" aria-label="Usual time">schedule</dt>
                  <dd className="text-slate-700">{detail.time}</dd>
                </div>
                {detail.extraCosts ? (
                  <div className="flex gap-3">
                    <dt className="material-symbols-rounded text-[20px] text-brand-500" aria-label="Paid separately">receipt_long</dt>
                    <dd className="text-slate-700">{detail.extraCosts}</dd>
                  </div>
                ) : null}
                <div className="flex gap-3">
                  <dt className="material-symbols-rounded text-[20px] text-brand-500" aria-label="Price">request_quote</dt>
                  <dd className="text-slate-700">Exact price in writing before work starts.</dd>
                </div>
              </dl>

              <div className="mt-6 grid gap-2.5">
                <a
                  href={requestHref}
                  className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Request this service
                </a>
                <a
                  href={bsAskHref(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white transition hover:brightness-105"
                >
                  <WaIcon />
                  Ask on WhatsApp
                </a>
                <a
                  href={bsShareHref(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                >
                  <span aria-hidden="true" className="material-symbols-rounded text-[20px]">share</span>
                  Share on WhatsApp
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Small jobs: pay when the work is done. Bigger work: usually 50% before we start.{" "}
                <Link href="/business-solutions#payment" className="font-semibold text-brand-700 hover:underline">
                  Payment details
                </Link>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="band band-tint">
        <div className="shell py-12 sm:py-16">
          <h2 className="text-2xl font-bold tracking-tight">More in {category.title.toLowerCase()}</h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug} className="border-b border-slate-200/80">
                <Link
                  href={`/business-solutions/${s.slug}`}
                  className="flex min-h-[48px] items-center justify-between gap-3 py-2 text-slate-700 transition hover:text-brand-700"
                >
                  <span>{s.name}</span>
                  <span className={`shrink-0 text-sm tabular-nums ${s.price === null ? "text-slate-500" : "font-semibold text-slate-900"}`}>{bsPriceShort(s)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/business-solutions#services"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline"
          >
            See all 8 categories
          </Link>
        </div>
      </section>

      <ServiceEnquiryForm />
    </>
  );
}
