import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { en } from "@/free/i18n/en";
import { FreeLanding } from "@/free/landing";

export const metadata: Metadata = {
  title: en.page.title,
  description: en.page.metaDescription,
  alternates: { canonical: `${SITE_URL}/free` },
  openGraph: { title: en.page.title, description: en.page.metaDescription, url: `${SITE_URL}/free` },
};

export default function FreePage({ searchParams }: { searchParams: { link?: string } }) {
  return <FreeLanding badLink={searchParams.link === "bad"} />;
}
