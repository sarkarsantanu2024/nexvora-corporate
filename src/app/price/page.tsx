import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Pricing } from "@/components/sections";

export const metadata: Metadata = {
  title: "Price: Small Jobs From ₹299, Websites From ₹6,999",
  description: "Real numbers, written down. Small digital jobs from ₹299, business websites from ₹6,999 plus ₹299 a month, and bigger custom projects quoted on what they need. Plus a plain list of what is not in any plan: business email, printing, extra ad money and payment gateway fees.",
  alternates: { canonical: "https://www.nexvoratechnologies.co.in/price" },
  openGraph: {
    url: "https://www.nexvoratechnologies.co.in/price",
    title: "Price: Small Jobs From ₹299, Websites From ₹6,999",
    description: "Real numbers, written down. Small digital jobs from ₹299, business websites from ₹6,999 plus ₹299 a month, and bigger custom projects quoted on what they need. Plus a plain list of what is not in any plan: business email, printing, extra ad money and payment gateway fees.",
    images: [OG_IMAGE],
  },
  twitter: { images: [OG_IMAGE.url] },
};

export default function Page() {
  return (
    <>
      <PageBanner
        {...{
        "eyebrow": "Price",
        "title": "Price should never be the reason a business stays offline.",
        "intro": "So the numbers are on the page rather than behind a phone call. Small digital jobs from ₹299, business websites from ₹6,999, and bigger custom projects (a web application, a database, a mobile app) quoted on what they actually need. Plus an honest list of the running costs that are never hidden inside any figure here.",
        "icon": "sell",
        "motif": [
          "currency_rupee",
          "receipt_long",
          "inventory_2",
          "handshake",
          "dns",
          "local_shipping"
        ],
        "image": {
          "src": "/banners/rupee-notes.jpg",
          "alt": "Indian rupee notes and coins"
        },
        "onPricePage": true
      }}
      />
      <Breadcrumbs current="/price" />
      <Pricing />
    </>
  );
}
