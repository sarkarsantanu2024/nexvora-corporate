import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Demos } from "@/components/sections";
import { JobSamples } from "@/components/job-samples";

export const metadata: Metadata = {
  title: "Demos: Sample Websites for Shops, Clinics, Coaching Centres and More",
  description: "Thirty-five sample websites you can open on your phone: three online stores, a saree shop, a jewellery shop, a dental clinic, a restaurant, a caterer, a travel agent, a coaching centre, a play school and more. Pick the one closest to your business and ask for yours.",
  alternates: { canonical: "https://www.nexvoratechnologies.co.in/demos" },
  openGraph: {
    url: "https://www.nexvoratechnologies.co.in/demos",
    title: "Demos: Sample Websites for Shops, Clinics, Coaching Centres and More",
    description: "Thirty-five sample websites you can open on your phone: three online stores, a saree shop, a jewellery shop, a dental clinic, a restaurant, a caterer, a travel agent, a coaching centre, a play school and more. Pick the one closest to your business and ask for yours.",
    images: [OG_IMAGE],
  },
  twitter: { images: [OG_IMAGE.url] },
};

export default function Page() {
  return (
    <>
      <PageBanner
        {...{
        "eyebrow": "Demos",
        "title": "See what your website could look like before you spend a rupee.",
        "intro": "Thirty-five sample websites, one for each kind of business I am usually asked about, grouped so you can find yours fast. Open the one closest to yours on your phone. The shops and the people in them are made up. The design, the sections and the speed are exactly what you would get, with your own name, photographs and prices.",
        "icon": "web",
        "motif": [
          "storefront",
          "stethoscope",
          "school",
          "checkroom",
          "palette",
          "child_care"
        ],
        "image": {
          "src": "/demo/saree/images/hero.jpg",
          "alt": "A sample saree shop website, one of the demos"
        }
      }}
      />
      <Breadcrumbs current="/demos" />
      <Demos />
      <JobSamples />
    </>
  );
}
