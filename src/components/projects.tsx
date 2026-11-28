import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CASE_STUDIES, CASE_STUDY_GROUPS, type CaseStudyStatus } from "@/lib/case-studies";
import { CONTACT } from "@/lib/site";

/**
 * Projects: past and ongoing work as short case studies, read from
 * case-studies.ts. One wide card per project, picture and words side by
 * side on a desktop (alternating sides), one under the other on a phone.
 * The status badge says plainly whether it is live, still being built or a
 * pilot, and earlier work sits under its own heading so it is never read as
 * a Nexvora client.
 */
const STATUS_STYLE: Record<CaseStudyStatus, string> = {
  Live: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Ongoing: "bg-amber-50 text-amber-800 ring-amber-200",
  Pilot: "bg-slate-100 text-slate-700 ring-slate-200",
};

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-32 band band-plain">
      <div className="shell py-16 sm:py-20 2xl:py-24">
        {CASE_STUDY_GROUPS.map((group) => {
          const list = CASE_STUDIES.filter((p) => p.group === group);
          if (!list.length) return null;
          return (
            <div key={group} className="mt-14 first:mt-0">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{group}</h2>
              {group === "Built to show what is possible" && (
                <p className="mt-2 max-w-3xl text-slate-600">
                  Made by me to show a kind of business what its website could
                  be. Not a client&apos;s site, and labelled that way.
                </p>
              )}
              {group === "Earlier work, before Nexvora" && (
                <p className="mt-2 max-w-3xl text-slate-600">
                  Front-end work I did before I started Nexvora. They are here
                  to show the kind of work I have done, not as Nexvora clients.
                </p>
              )}
              <div className="mt-7 space-y-8">
                {list.map((p, i) => (
                  <Reveal key={p.slug}>
                    <article
                      id={p.slug}
                      className="grid scroll-mt-32 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm lg:grid-cols-2"
                    >
                      {/* The picture keeps a screen's shape and sits in the
                          middle of its half, so a screenshot is never cut to
                          a sliver to match a long write-up. */}
                      <div
                        className={`bg-slate-50 p-4 sm:p-6 lg:flex lg:items-center lg:p-8 ${i % 2 ? "lg:order-2" : ""}`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-1 ring-slate-200">
                          <Image
                            src={p.image}
                            alt={p.alt}
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col p-6 sm:p-8 2xl:p-10">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ring-1 ring-inset ${STATUS_STYLE[p.status]}`}
                          >
                            {p.status}
                          </span>
                          <span className="text-sm text-slate-500">{p.when}</span>
                        </div>
                        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-600">
                          {p.kind}
                        </p>
                        <h3 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                          {p.name}
                        </h3>
                        <p className="mt-3 leading-relaxed text-slate-700">{p.summary}</p>
                        {p.problem && (
                          <div className="mt-5">
                            <p className="text-sm font-semibold text-slate-900">The problem</p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.problem}</p>
                          </div>
                        )}
                        <div className="mt-5">
                          <p className="text-sm font-semibold text-slate-900">What was built</p>
                          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                            {p.built.map((b) => (
                              <li key={b} className="flex gap-2">
                                <span
                                  aria-hidden="true"
                                  className="material-symbols-rounded mt-px shrink-0 text-[18px] text-brand-500"
                                >
                                  check
                                </span>
                                <span className="leading-snug">{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        {p.tech.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-1.5">
                          {p.tech.map((t) => (
                            <li
                              key={t}
                              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                        )}
                        {p.result && (
                          <p className="mt-5 rounded-xl border-l-4 border-brand-500 bg-brand-50/60 px-4 py-3 text-sm leading-relaxed text-slate-800">
                            <b className="font-semibold">Where it stands: </b>
                            {p.result}
                          </p>
                        )}
                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-700"
                          >
                            Open the live site
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}

        <Reveal delay={140}>
          <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <p className="max-w-2xl text-slate-700">
              Want something like this for your business? Tell me what you do
              on WhatsApp and I will tell you what it would take.
            </p>
            <a
              href={`${CONTACT.whatsappHref}?text=${encodeURIComponent("Hello, I saw your projects page. I need: ")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:brightness-110"
            >
              Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
