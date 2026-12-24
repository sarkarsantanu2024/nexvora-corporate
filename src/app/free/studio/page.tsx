import type { Metadata } from "next";
import { Studio } from "@/free/studio";

export const metadata: Metadata = { title: "Your website", robots: { index: false, follow: false } };

export default function StudioPage() {
  return <Studio />;
}
