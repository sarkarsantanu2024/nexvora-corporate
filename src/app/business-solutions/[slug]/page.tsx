import { notFound } from "next/navigation";
import { bsFindService } from "@/lib/business-solutions";
import { BsServicePage, bsServiceMetadata, bsServiceParams } from "@/components/bs-pages";

// One static page per service; an unknown slug is a 404, not a render.
export const dynamicParams = false;
export const generateStaticParams = bsServiceParams;

export function generateMetadata({ params }: { params: { slug: string } }) {
  return bsServiceMetadata("en", params.slug);
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!bsFindService(params.slug)) notFound();
  return <BsServicePage lang="en" slug={params.slug} />;
}
