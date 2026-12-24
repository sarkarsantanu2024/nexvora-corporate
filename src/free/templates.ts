// The gallery cards: each template with its demo's name and real hero photo
// (from the demo catalogue, so a renamed demo is renamed here too).

import { DEMOS } from "@/lib/demos";
import { CATEGORY_PHOTO, TEMPLATES, type BusinessCategory, type GalleryGroup } from "./catalog";

export type TemplateCard = { slug: string; group: GalleryGroup; name: string; image: string; alt: string };

export const TEMPLATE_CARDS: TemplateCard[] = TEMPLATES.map((t) => {
  const d = DEMOS.find((x) => x.slug === t.slug);
  return { slug: t.slug, group: t.group, name: d?.name ?? t.slug, image: d?.image ?? `/demo/${t.slug}/images/hero.jpg`, alt: d?.alt ?? "" };
});

export const cardFor = (slug: string) => TEMPLATE_CARDS.find((c) => c.slug === slug);

/** The photo for a kind of business, with where to crop it. */
export function categoryPhoto(c: BusinessCategory): { src: string; pos: string } {
  const { demo, pos } = CATEGORY_PHOTO[c];
  return { src: DEMOS.find((d) => d.slug === demo)?.image ?? `/demo/${demo}/images/hero.jpg`, pos };
}
