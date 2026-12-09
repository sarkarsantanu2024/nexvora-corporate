import { notFound } from "next/navigation";
import { BsMainPage, bsMainMetadata } from "@/components/bs-pages";
import { isBsLang } from "@/lib/bs-i18n";

// /bn/business-solutions and /hi/business-solutions. Only these two exist:
// any other first segment is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "bn" }, { lang: "hi" }];
}

export function generateMetadata({ params }: { params: { lang: string } }) {
  return isBsLang(params.lang) ? bsMainMetadata(params.lang) : {};
}

export default function Page({ params }: { params: { lang: string } }) {
  if (!isBsLang(params.lang) || params.lang === "en") notFound();
  return <BsMainPage lang={params.lang} />;
}
