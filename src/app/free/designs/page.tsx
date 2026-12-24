import type { Metadata } from "next";
import { Gallery } from "@/free/gallery";

export const metadata: Metadata = { title: "Pick your website", robots: { index: false, follow: false } };

export default function DesignsPage() {
  return <Gallery />;
}
