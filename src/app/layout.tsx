import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { BackToTop } from "@/components/back-to-top";
import { ContactDock } from "@/components/contact-dock";
import { OnSiteBookingModal } from "@/components/on-site-booking-modal";
import { PriceCalculator } from "@/components/price-calculator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteChrome } from "@/components/site-chrome";
import { CONTACT, NAV_LINKS, OG_IMAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

// www is the canonical host: the apex 308-redirects to it in Vercel. Defined
// once in lib/site so the canonical tag, the sitemap and the OG image URL
// cannot disagree about which host is the real one.
const SITE = SITE_URL;

// GA4 property for www.nexvoratechnologies.co.in, in the owner's personal
// Google account rather than an employer's. Hard-coded rather than
// left to an environment variable alone: a measurement ID is public by
// definition (it ships in the page source), and the site should not silently
// stop measuring because a variable went missing from a project setting.
// NEXT_PUBLIC_GA_ID still overrides it, which is what a second property or a
// staging site would use.
//
// Only production builds report. Local development and `next start` on a
// laptop would otherwise pollute the figures with our own page views.
const GA_ID =
  process.env.NODE_ENV === "production"
    ? (process.env.NEXT_PUBLIC_GA_ID ?? "G-06RYPVJNB3")
    : undefined;

// The meta description, kept near 160 characters so Google shows all of it
// rather than cutting it mid-sentence. Service, then place, then the one
// instruction that is the whole proposition.
const DESCRIPTION =
  "Affordable websites, web apps, online stores, software and digital services for small businesses in Kolkata and across India. Tell Nexvora on WhatsApp.";

// The longer version, for the LocalBusiness schema and the OG card, where
// there is no length penalty and the extra detail earns its place.
const BUSINESS_DESCRIPTION =
  "You don't need to understand technology, or a big company budget. Tell me on WhatsApp what your business needs and I'll tell you what it costs before we start. Websites, online stores, web apps, Google and Facebook setup, design and marketing for small businesses across India. Kolkata-based Nexvora Technologies also builds EduFlow school management software.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // Service, then place, then brand — the order Google reads it in, and still
  // a sentence a person understands. The old title led with the brand, which
  // only helps people who already know the name.
  title: {
    default:
      "Affordable Website & Web Development in Kolkata | Nexvora Technologies",
    template: "%s · Nexvora Technologies",
  },
  description: DESCRIPTION,
  applicationName: "Nexvora Technologies",
  authors: [{ name: "Santanu Sarkar" }],
  creator: "Nexvora Technologies",
  publisher: "Nexvora Technologies",
  category: "technology",
  keywords: [
    "Nexvora Technologies",
    "website design company Kolkata",
    "affordable website development India",
    "small business website Kolkata",
    "e-commerce website development",
    "portfolio website design",
    "web application development",
    "PWA development",
    "domain and hosting India",
    "digital marketing Kolkata",
    "Facebook page setup",
    "YouTube channel setup",
    "SEO services Kolkata",
    "graphic design Kolkata",
    "EduFlow school management software",
    "SocialPilot AI",
  ],
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Nexvora Technologies",
    title:
      "Need a website for your business? You don't need a big company budget.",
    description: DESCRIPTION,
    locale: "en_IN",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Need a website for your business? You don't need a big company budget.",
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: SITE },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = { themeColor: "#0a1128" };

// Structured data. LocalBusiness (rather than plain Organization) is what puts
// the address, phone and opening details into a Google knowledge panel.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE}#business`,
      name: "Nexvora Technologies",
      url: SITE,
      image: `${SITE}/logo-mark.png`,
      logo: `${SITE}/logo-mark.png`,
      description: BUSINESS_DESCRIPTION,
      telephone: "+91-98042-43159",
      email: CONTACT.email,
      priceRange: "₹₹",
      // City-level only, with no street or postcode: this is a business that
      // works remotely and has no premises to receive anyone at. Google treats
      // that as a service-area business, and the Business Profile should be
      // set the same way — address hidden, service area set to India — or the
      // listing and this markup will disagree with each other.
      address: {
        "@type": "PostalAddress",
        addressLocality: CONTACT.city,
        addressRegion: CONTACT.state,
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      founder: {
        "@type": "Person",
        name: "Santanu Sarkar",
        jobTitle: "Developer",
      },
      sameAs: [
        "https://www.facebook.com/sarkarsantanu69",
        "https://www.linkedin.com/in/santanusarkar86/",
      ],
      identifier: `Udyam ${CONTACT.udyam}`,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          "Custom website development",
          "Portfolio and personal websites",
          "E-commerce and online stores",
          "Web and mobile application development",
          "Domain, hosting and business email",
          "Facebook page and YouTube channel setup",
          "SEO and performance optimisation",
          "Digital marketing and lead generation",
          "Graphic design and brand identity",
          "Social media posts and creatives",
          "Product and marketing images",
          "Short promotional videos",
          "Content writing and translation",
          "Printing and delivery",
          "Excel, PowerPoint and business document work",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    // The routes, declared once. FAQPage markup lives on /faq itself, beside
    // the questions it describes, rather than being asserted from every page.
    {
      "@type": "SiteNavigationElement",
      "@id": `${SITE}#nav`,
      name: NAV_LINKS.map((l) => l.label),
      url: NAV_LINKS.map((l) => `${SITE}${l.href}`),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: "Nexvora Technologies",
      publisher: { "@id": `${SITE}#business` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <head>
        {/* This site has no service worker. One left on the same address by
            another project (see public/sw.js) would keep serving old pages
            and open the site as an app, so any found is removed. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()});if(r.length&&window.caches)caches.keys().then(function(k){k.forEach(function(n){caches.delete(n)})})}).catch(function(){});",
          }}
        />
        {/* One stylesheet for all three faces: Poppins for headings, Inter for
            reading text, and Material Symbols for the icons. Linked rather than
            fetched through next/font because the build machine cannot reach
            Google Fonts, and an icon font cannot be subset by next/font
            anyway. display=swap so the text is readable while they load. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        {/* Chrome lives here rather than in each page, so a new route cannot
            ship without the header, the footer or the two contact buttons. */}
        <SiteChrome
          header={<SiteHeader />}
          footer={<SiteFooter />}
          extras={
            <>
              <PriceCalculator />
              <ContactDock />
              <BackToTop />
              <OnSiteBookingModal />
            </>
          }
        >
          {children}
        </SiteChrome>
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      </body>
    </html>
  );
}
