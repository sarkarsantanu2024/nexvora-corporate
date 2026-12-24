// The gallery cards: each template with its demo's name and real hero photo
// (from the demo catalogue, so a renamed demo is renamed here too).

import { DEMOS } from "@/lib/demos";
import { CATEGORY_PHOTO, TEMPLATES, templateBase, templatePage, type BusinessCategory, type GalleryGroup } from "./catalog";

export type TemplateCard = { slug: string; base: string; group: GalleryGroup; name: string; image: string; alt: string; page: string };

export const TEMPLATE_CARDS: TemplateCard[] = TEMPLATES.map((t) => {
  const d = DEMOS.find((x) => x.slug === t.base);
  return { slug: t.slug, base: t.base, group: t.group, name: d?.name ?? t.base, image: d?.image ?? `/demo/${t.base}/images/hero.jpg`, alt: d?.alt ?? "", page: templatePage(t.slug) };
});

/** A template's card; also finds the one-page card for an older full-demo slug. */
export const cardFor = (slug: string) => TEMPLATE_CARDS.find((c) => c.slug === slug || c.base === templateBase(slug));

/** The photo for a kind of business, with where to crop it. */
export function categoryPhoto(c: BusinessCategory): { src: string; pos: string } {
  const { demo, pos } = CATEGORY_PHOTO[c];
  return { src: DEMOS.find((d) => d.slug === demo)?.image ?? `/demo/${demo}/images/hero.jpg`, pos };
}
