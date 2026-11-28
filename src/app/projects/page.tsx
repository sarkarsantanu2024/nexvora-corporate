import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Projects } from "@/components/projects";

const TITLE = "Projects: Live and Ongoing Work, With Case Studies";
const DESCRIPTION =
  "Real projects, live and ongoing: a play school franchise website and software, a school website and office software, and my own products for shops, coaching centres and family health records.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.nexvoratechnologies.co.in/projects" },
  openGraph: {
    url: "https://www.nexvoratechnologies.co.in/projects",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { images: [OG_IMAGE.url] },
};

export default function Page() {
  return (
    <>
      <PageBanner
        {...{
          eyebrow: "Projects",
          title: "Real work, live and in progress.",
          intro:
            "Each project here is written up the same way: what the business needed, what was built, and where it stands today. Where a number is not published, it says so rather than guessing one.",
          icon: "work",
          motif: ["school", "storefront", "receipt_long", "medical_services", "language", "phone_iphone"],
          image: {
            src: "/projects/mantrakidz.jpg",
            alt: "The Mantra Kidz play school website, one of the live projects",
          },
        }}
      />
      <Breadcrumbs current="/projects" />
      <Projects />
    </>
  );
}
