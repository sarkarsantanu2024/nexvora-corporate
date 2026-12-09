import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CONTACT, SITE_URL } from "@/lib/site";
import { BS_ALL_SERVICES, BS_CATEGORIES, BS_FAQS, bsServiceUrl } from "@/lib/business-solutions";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ServiceEnquiryForm } from "@/components/service-enquiry-form";
import { BsAiReviewed, BsCustom, BsFaq, BsFinalCta, BsHowWeWork, BsPayment, BsServices } from "@/components/sections";

const URL = `${SITE_URL}/business-solutions`;
const TITLE = "Business Solutions: Website, Logo, Design, Marketing, Documents and IT Help in India";
const MIN_PRICE = Math.min(...BS_ALL_SERVICES.flatMap((x) => (x.service.price === null ? [] : [x.service.price])));
const DESCRIPTION =
  `${BS_ALL_SERVICES.length} services, prices from ₹${MIN_PRICE}, for businesses, students and professionals anywhere in India: websites, logo and design, marketing, AI and WhatsApp automation, documents, project help, IT support and online stores. Exact price in writing before work starts.`;
const OG = { url: `${SITE_URL}/og/bs/business-solutions.jpg`, width: 1200, height: 630, alt: "Nexvora Business Solutions" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { url: URL, title: TITLE, description: DESCRIPTION, images: [OG] },
  twitter: { card: "summary_large_image", images: [OG.url] },
};

// The eight categories as one Service with an OfferCatalog, provided by the
// business declared in layout.tsx (#business). No prices or ratings claimed.
const JSON_LD = [{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${URL}#service`,
  name: "Nexvora Business Solutions",
  url: URL,
  description: DESCRIPTION,
  provider: { "@id": `${SITE_URL}#business` },
  areaServed: { "@type": "Country", name: "India" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Nexvora Business Solutions",
    itemListElement: BS_CATEGORIES.map((c) => ({
      "@type": "OfferCatalog",
      name: c.title,
      description: c.description,
      itemListElement: c.services.map((s) => ({
        "@type": "Offer",
        url: bsServiceUrl(s),
        ...(s.price === null
          ? {}
          : { priceCurrency: "INR", priceSpecification: { "@type": "PriceSpecification", minPrice: s.price, priceCurrency: "INR" } }),
        itemOffered: { "@type": "Service", name: s.name, url: bsServiceUrl(s) },
      })),
    })),
  },
}, {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BS_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}];

const WHATSAPP_TEXT = encodeURIComponent("Hello Nexvora, I would like to discuss a requirement.");

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageBanner
        eyebrow="Nexvora Business Solutions"
        title="Your business needs. One solution partner."
        intro="From building websites and growing your business to designing professional documents, fixing technical problems and creating AI-powered solutions, Nexvora brings many services together under one roof."
        icon="business_center"
        motif={["language", "trending_up", "palette", "smart_toy", "description"]}
        actions={
          <>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-lift transition hover:bg-brand-50"
            >
              Explore our services
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={`${CONTACT.whatsappHref}?text=${WHATSAPP_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              Discuss your requirement
            </a>
          </>
        }
      />
      <Breadcrumbs current="/business-solutions" />
      <BsServices />
      <BsHowWeWork />
      <BsPayment />
      <BsAiReviewed />
      <BsCustom />
      <BsFaq />
      <ServiceEnquiryForm />
      <BsFinalCta />
    </>
  );
}
