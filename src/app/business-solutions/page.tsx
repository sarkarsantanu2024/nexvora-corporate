import { BsMainPage, bsMainMetadata } from "@/components/bs-pages";

// English. Bengali and Hindi are at /bn/business-solutions and
// /hi/business-solutions (src/app/[lang]/business-solutions).
export const metadata = bsMainMetadata("en");

export default function Page() {
  return <BsMainPage lang="en" />;
}
