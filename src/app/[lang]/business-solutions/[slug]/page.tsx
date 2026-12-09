import { notFound } from "next/navigation";
import { bsFindService } from "@/lib/business-solutions";
import { BsServicePage, bsServiceMetadata, bsServiceParams } from "@/components/bs-pages";
import { isBsLang } from "@/lib/bs-i18n";

// /bn/business-solutions/<slug> and /hi/business-solutions/<slug>.
export const dynamicParams = false;
export function generateStaticParams() {
  return ["bn", "hi"].flatMap((lang) => bsServiceParams().map((p) => ({ lang, ...p })));
}

export function generateMetadata({ params }: { params: { lang: string; slug: string } }) {
  return isBsLang(params.lang) ? bsServiceMetadata(params.lang, params.slug) : {};
}

export default function Page({ params }: { params: { lang: string; slug: string } }) {
  if (!isBsLang(params.lang) || params.lang === "en" || !bsFindService(params.slug)) notFound();
  return <BsServicePage lang={params.lang} slug={params.slug} />;
}
