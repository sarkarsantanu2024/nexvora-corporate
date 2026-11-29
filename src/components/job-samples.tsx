import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SampleCard } from "@/components/sample-button";
import { PRICE_GROUPS, rupees } from "@/lib/pricing";
import { hasSample } from "@/lib/samples";

/** Samples that also exist as a working page, opened from the sample viewer. */
const LIVE_SAMPLES: Record<string, string> = { vcard: "/demo/vcard/" };

/**
 * Small-job samples on the Demos page: one picture per job on the price list,
 * grouped the same way, so a customer sees what a poster, a visiting card or a
 * Facebook page set-up will look like before paying. A job whose picture is
 * not made yet is simply left out.
 */
export function JobSamples() {
  const groups = PRICE_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => hasSample(i.id)) })).filter(
    (g) => g.items.length > 0,
  );
  if (!groups.length) return null;

  return (
    <section id="job-samples" className="scroll-mt-32 band band-tint">
      <div className="shell py-16 sm:py-20 2xl:py-24">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Small job samples</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            See the work before you pay for it
          </h2>
          <p className="mt-3 text-slate-600">
            One sample for each small job on the{" "}
            <Link href="/price" className="font-semibold text-brand-700 underline underline-offset-4">
              price list
            </Link>
            , at the same price. The businesses on them are made up. Yours is made with your own name, photos and
            prices. Tap any sample to see it big.
          </p>
        </Reveal>

        {groups.map((g) => (
          <div key={g.id} className="mt-12 first-of-type:mt-10">
            <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight sm:text-2xl">
              <span className="icon-tile-soft h-10 w-10">
                <span aria-hidden="true" className="material-symbols-rounded text-[20px]">
                  {g.icon}
                </span>
              </span>
              {g.title}
            </h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {g.items.map((item) => (
                <SampleCard
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  price={rupees(item.price)}
                  live={LIVE_SAMPLES[item.id]}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
