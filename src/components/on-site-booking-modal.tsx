"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OnSiteBookingForm } from "@/components/on-site-form";
import { ONSITE_PATH } from "@/lib/on-site";

/** Any link to this hash opens the booking modal, on any page. */
export const BOOK_VISIT_HASH = "#book-visit";

/**
 * Nexvora On-Site booking modal.
 *
 * Never opens by itself: only when the visitor clicks a "Book a site visit"
 * button, which is a plain link to #book-visit (header, phone menu, Business
 * Solutions, /on-site-services). Mounted once in the layout, so every
 * marketing page has it.
 *
 * Two screens: first the offer in a few lines, then the booking form
 * ("Book a site visit" moves on, "Back" returns).
 *
 * Deliberately plain: a white card, a real photograph, solid colours and
 * straight rules. Native <dialog>, so focus stays inside, and Esc, the X or a
 * tap outside closes it.
 */
export function OnSiteBookingModal() {
  const pathname = usePathname() || "/";
  const ref = useRef<HTMLDialogElement | null>(null);
  const [step, setStep] = useState<"offer" | "form">("offer");
  const close = () => ref.current?.close();

  // #book-visit opens it. The hash is dropped at once, so the same button
  // opens it again next time.
  useEffect(() => {
    const pick = () => {
      if (window.location.hash !== BOOK_VISIT_HASH) return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      const d = ref.current;
      if (d && !d.open) {
        setStep("offer");
        d.showModal();
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  // No page scroll behind it.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const lock = () => (document.documentElement.style.overflow = d.open ? "hidden" : "");
    const obs = new MutationObserver(lock);
    obs.observe(d, { attributes: true, attributeFilter: ["open"] });
    return () => obs.disconnect();
  }, []);

  // Moving to another page closes it (not on the first render).
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    ref.current?.close();
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="bv-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-0 mt-auto max-h-[94dvh] w-full max-w-none overflow-y-auto rounded-t-2xl border-0 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-black/60 sm:m-auto sm:max-h-[92dvh] sm:w-[min(56rem,calc(100%-2rem))] sm:rounded-xl"
    >
      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        {/* Real people at a real table, not an illustration. */}
        <div className="relative hidden bg-slate-200 md:block">
          <Image
            src="/bs/p4307866.jpg"
            alt=""
            fill
            sizes="(min-width:768px) 48rem, 1px"
            quality={80}
            className="object-cover object-[65%_center]"
          />
          {step === "offer" ? (
            <p className="absolute inset-x-0 bottom-0 bg-ink px-5 py-3 text-xs leading-snug text-slate-200">
              Anywhere in West Bengal, from Kolkata to Cooch Behar.
            </p>
          ) : (
            <div className="absolute inset-x-0 bottom-0 bg-ink px-5 py-4 text-sm leading-relaxed text-slate-200">
              <p className="font-semibold text-white">How it works</p>
              <ul className="mt-1.5 space-y-1">
                <li>A developer reaches you within 3 days of booking, as per availability.</li>
                <li>Up to 2 days working at your location.</li>
                <li>Anything pending is finished remotely.</li>
              </ul>
            </div>
          )}
        </div>

        <div className="relative px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <span aria-hidden="true" className="material-symbols-rounded text-[24px]">close</span>
          </button>
          <p className="pr-10 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Nexvora On-Site</p>

          {step === "offer" ? (
            <>
              <h2 id="bv-title" className="mt-2 pr-8 text-[1.6rem] font-bold leading-tight text-ink sm:text-3xl">
                We come to your business and do the work there.
              </h2>
              <p className="mt-3 leading-relaxed text-slate-700">
                Website, billing software, Google listing, WhatsApp automation, staff training. Tell us where you are, and a
                developer comes to you.
              </p>

              <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                {[
                  ["Within 3 days", "of booking, a developer reaches you (as per availability)"],
                  ["Up to 2 days", "working at your shop, office or school"],
                  ["Then remotely", "anything still pending is finished online"],
                ].map(([a, b]) => (
                  <div key={a} className="flex gap-4 py-3">
                    <dt className="w-32 shrink-0 font-bold text-ink">{a}</dt>
                    <dd className="text-slate-700">{b}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="inline-flex items-center justify-center rounded-lg bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  Book a site visit
                </button>
                {pathname === ONSITE_PATH ? null : (
                  <Link
                    href={ONSITE_PATH}
                    onClick={close}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-800 hover:border-slate-500"
                  >
                    How it works
                  </Link>
                )}
                <button
                  type="button"
                  onClick={close}
                  className="px-3 py-2 text-sm font-medium text-slate-500 underline-offset-4 hover:text-slate-800 hover:underline sm:ml-auto"
                >
                  Not now
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 id="bv-title" className="mt-2 pr-8 text-2xl font-bold leading-tight text-ink">
                Book a site visit
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Anywhere in West Bengal. We confirm the date and time with you on WhatsApp.
              </p>
              <div className="mt-5">
                <OnSiteBookingForm id="bv" compact />
              </div>
              <button
                type="button"
                onClick={() => setStep("offer")}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-800"
              >
                <span aria-hidden="true" className="material-symbols-rounded text-[18px]">arrow_back</span>
                Back
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
