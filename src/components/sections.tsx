import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PromiseCarousel } from "@/components/promise-carousel";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { FAQS } from "@/lib/faq";
import { HELP_GROUPS } from "@/lib/help";
import {
  CARE_INCLUDED,
  CARE_NOT_INCLUDED,
  CUSTOM_PLAN,
  careLineParts,
  NOT_INCLUDED,
  PACKAGES,
  PLAN_COMPARISON,
  PLAN_RULES,
  PRICE_GROUPS,
  rupees,
  yearly,
} from "@/lib/pricing";
import { VISIBLE_DEMOS, DEMO_GROUPS, NEW_DEMO_GROUPS, CARE_DEMO_SLUGS } from "@/lib/demos";
import { PRODUCTS } from "@/lib/products";
import { SERVICES } from "@/lib/services";
import { HeroChat } from "@/components/hero-chat";
import { BsCatalog, type CatalogCategory } from "@/components/bs-catalog";
import { HeroHeading } from "@/components/hero-heading";
import { HeroSlider } from "@/components/hero-slider";
import { CAPABILITIES, CONTACT } from "@/lib/site";
import { WORK } from "@/lib/work";
import { BS_AI_POINTS, BS_CATEGORIES, BS_PAYMENT, BS_STEPS, bsPhoto } from "@/lib/business-solutions";
import { bsAllTerms } from "@/lib/bs-search";
import { BS_TEXT, bsDetailIn, bsName, bsPath, bsPriceShortIn, fill, type BsLang } from "@/lib/bs-i18n";

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

// What people say happened to them last time, which is usually why the
// website never happened again. Set as speech bubbles rather than bullets,
// because that is how they were said.
//
// These are complaints about how the work was done, not about the work
// itself. An earlier version of this list used "you will need hosting" and
// "you will need a domain" as scare lines, which was dishonest twice over:
// both are genuinely needed, and both are things I charge for. Every line
// here is answered by something stated elsewhere on this site — one price
// told first, everything in your own name, a reply the same working day.
const EXCUSES = [
  "Website will cost ₹30,000.",
  "The price went up after the work started.",
  "Nobody told me what I was actually paying for.",
  "They stopped replying once the payment was made.",
  "The domain is in their company's name, not mine.",
  "I still cannot change my own phone number on it.",
  "It has been 4 months and it is still not live.",
];

// Who this is actually for, said as the person rather than the industry.
const WHO = [
  {
    icon: "storefront",
    title: "Local shop",
    body: "You have a real business and a real footfall, but nothing online that a new customer can find.",
  },
  {
    icon: "school",
    title: "Teacher or tutor",
    body: "You want students and parents to find your courses, see your fees and message you.",
  },
  {
    icon: "photo_camera",
    title: "Photographer",
    body: "You want people to see your work before they call you, not after.",
  },
  {
    icon: "medical_services",
    title: "Clinic or professional",
    body: "Your services, timings, location and contact number, in one place people trust.",
  },
  {
    icon: "badge",
    title: "Freelancer",
    body: "A portfolio at your own name that you can send to a client in one link.",
  },
  {
    icon: "shopping_bag",
    title: "Small seller",
    body: "You want to show your products online, and take orders and payment for them.",
  },
  {
    icon: "rocket_launch",
    title: "Just starting out",
    body: "No big budget yet, but you want to look like a proper business from day one.",
  },
  {
    icon: "table_view",
    title: "Running on Excel",
    body: "The spreadsheet, the notebook and the WhatsApp group have stopped coping. You need software.",
  },
];

// What you are promised before anything is sold. This is the founder's own
// position, not a service-level agreement written by somebody else.
const PROMISES = [
  {
    icon: "receipt_long",
    title: "I tell you the price first",
    body: "One number for the work we agreed, settled before it starts. No hourly meter running in the background, and the price does not move because the job turned out harder than I thought. If you ask for something extra later, I tell you what it costs before I build it.",
  },
  {
    icon: "handshake",
    title: "I don't go quiet once work starts",
    body: "You keep messaging the same WhatsApp number you started on. While the work is going on, and long after the site is live, you get a reply from me, not from an office.",
  },
  {
    icon: "notifications_active",
    title: "I keep you updated",
    body: "A message when I start, a message when something is ready for you to look at, and a message when it goes live. You never have to ring and ask.",
  },
  {
    icon: "record_voice_over",
    title: "I explain things in plain language",
    body: "You do not need to understand coding, hosting, APIs or databases. Ask me anything, twice if you like, and you will get an answer without jargon.",
  },
  {
    icon: "key",
    title: "Your business stays yours",
    body: "Your domain, Google account and Facebook page are in your name. Your website stays online on my hosting while your plan is paid. If you leave, I hand over your domain and all your files.",
  },
  {
    icon: "warning",
    title: "If there is a problem, I say so",
    body: "Sometimes a job takes longer. Sometimes the plan has to change. You hear that from me the same day I know it, not after the deadline has gone.",
  },
  {
    icon: "inventory_2",
    title: "You know what you are getting",
    body: "Before we start, what is included and what is not included are both written down. Small business does not mean small respect.",
  },
  {
    icon: "verified_user",
    title: "A registered business, not a stranger",
    body: `A registered MSME (Udyam ${CONTACT.udyam}) based in Kolkata, with a proper invoice for every job.`,
  },
];

// The whole process, in the order it happens.
const STEPS = [
  {
    icon: "chat",
    title: "You tell me what you need",
    body: "WhatsApp is enough. Text, photos, a screenshot, a voice note, or just explain the idea. You do not have to prepare anything technical.",
  },
  {
    icon: "request_quote",
    title: "I explain the work and the price",
    body: "What can be done, what I recommend, what it will cost, what is included, what is not, and how long it should take. If something is unclear, ask.",
  },
  {
    icon: "payments",
    title: "You agree it, and I start",
    body: "Nothing begins until you have the price and have said yes to it. For a website you pay 50% to start and the rest when it is ready. Small jobs are paid when you are happy with the finished work.",
  },
  {
    icon: "notifications_active",
    title: "I keep you updated",
    body: "You do not have to keep asking whether it has started or when it will be ready. I will tell you.",
  },
  {
    icon: "visibility",
    title: "You see it before it goes live",
    body: "You check the work and tell me what needs changing. Changes within what we agreed are part of the job, not a new bill.",
  },
  {
    icon: "rocket_launch",
    title: "It goes online",
    body: "Once you have approved it and paid the rest, I put it live. Your monthly payment starts that day.",
  },
];

// "You explain the business, I'll explain the technology." Left column is what
// a customer actually says; right column is what it turns into.
const PLAIN_EXAMPLES = [
  {
    said: "I want people to see my products and call me.",
    built: "A website with your catalogue, your photos and a call button.",
  },
  {
    said: "I want parents to see our courses and contact us on WhatsApp.",
    built: "A course page with fees, timings and a WhatsApp button.",
  },
  {
    said: "I want customers to order from my shop.",
    built: "An online shop with UPI and card payment, and a bill they can keep.",
  },
  {
    said: "I want people to find my business on Google.",
    built: "A Google listing set up properly, and a site Google can read.",
  },
  {
    said: "I want an online booking system.",
    built: "A booking page, with the day's list on your phone.",
  },
  {
    said: "I have an Excel file and want software instead.",
    built: "A small application that does the same job without breaking.",
  },
  {
    said: "I have no time to post on Facebook and Instagram.",
    built: "Posts made for you every month, with festival banners on the right days.",
  },
  {
    said: "I want more people from my area to come to my shop.",
    built: "A small Facebook ad shown only to people living near your shop.",
  },
  {
    said: "I want my customers to keep my shop on their phone.",
    built: "Your website as a phone app they install from a link, no Play Store needed.",
  },
  {
    said: "I keep forgetting who has not paid.",
    built: "Software that shows who owes what, and sends WhatsApp reminders in one tap.",
  },
  {
    said: "I want one link I can send that has all my details.",
    built: "A digital visiting card with call, WhatsApp, your services and a QR code.",
  },
  {
    said: "I need a banner, visiting cards and a leaflet for my shop.",
    built: "The designs made, and printed and delivered to your pincode if you want.",
  },
];

// The transparent version. Saying who this is not for is what makes the rest
// of the page believable.
const NOT_FOR = [
  "You want the cheapest page anybody will make, and it does not matter how it works or who fixes it later.",
  "You want a large agency with a sales team, an account manager and a floor of people you will never meet.",
  "You want somebody who will agree to every date you name whether or not it is possible.",
];

const RIGHT_FOR = [
  "You want somebody to understand your actual business before quoting for it.",
  "You want a sensible solution instead of features you will never open.",
  "You want to know exactly what you are paying for.",
  "You want to talk directly to the person doing the work.",
  "You want somebody who still cares about the site after it has gone live.",
];


// Split down the middle for the two ticker rows, in the order they are
// declared in lib/site — the order there is deliberate, so it is kept.
const CAPABILITY_ROWS = [
  CAPABILITIES.slice(0, Math.ceil(CAPABILITIES.length / 2)),
  CAPABILITIES.slice(Math.ceil(CAPABILITIES.length / 2)),
];

/* ---------------------------------------------------------------------------
   The banner's slides. Each one is a whole banner: a short label, a heading,
   one or two lines, the buttons and a picture, laid out like the first. The
   first slide (inside Hero) holds the page's h1; these use h2.
--------------------------------------------------------------------------- */

function HeroSlide({ children }: { children: ReactNode }) {
  return <div className="shell grid grid-cols-1 items-center gap-10 pb-4 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)] lg:gap-14 lg:pt-10 2xl:pt-12 max-lg:[&>*:nth-child(2)]:hidden">{children}</div>;
}

function SlideBadge({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "green" }) {
  return (
    <p className={`inline-flex items-center gap-2.5 rounded-full border bg-white py-1.5 pl-2 pr-4 text-xs font-semibold uppercase tracking-widest shadow-sm sm:text-sm ${tone === "green" ? "border-emerald-100 text-emerald-700" : "border-brand-100 text-brand-700"}`}>
      <span className={`grid h-6 w-6 place-items-center rounded-full ${tone === "green" ? "bg-emerald-50" : "bg-brand-50"}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${tone === "green" ? "bg-emerald-500" : "bg-brand-600"}`} />
      </span>
      {children}
    </p>
  );
}

function SlideTitle({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <h2 className="mt-6 text-[1.9rem] font-bold leading-[1.2] tracking-tight sm:text-4xl sm:leading-[1.2] lg:text-[2.9rem] 2xl:text-[3.4rem]">
      {children}{" "}
      <span className="bg-gradient-to-r from-brand-600 to-violet-600 bg-clip-text text-transparent">{accent}</span>
    </h2>
  );
}

function SlideButtons({ primary, secondary }: { primary: { href: string; title: string; sub: string; external?: boolean }; secondary: { href: string; title: string; sub: string; icon: string } }) {
  const P = primary.external ? "a" : Link;
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <P
        href={primary.href}
        {...(primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group inline-flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-brand-600 to-violet-600 px-5 py-3.5 text-white shadow-lift transition duration-300 hover:brightness-110 sm:px-6"
      >
        <span className="mr-auto text-left">
          <span className="block text-base font-semibold leading-tight">{primary.title}</span>
          <span className="block text-sm text-brand-100">{primary.sub}</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-0.5" />
      </P>
      <Link href={secondary.href} className="group inline-flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift sm:px-6">
        <span className="icon-tile h-11 w-11">
          <span aria-hidden="true" className="material-symbols-rounded text-[24px]">
            {secondary.icon}
          </span>
        </span>
        <span className="mr-auto text-left">
          <span className="block text-base font-semibold leading-tight">{secondary.title}</span>
          <span className="block text-sm text-slate-500">{secondary.sub}</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:text-brand-600" />
      </Link>
    </div>
  );
}

function SlideChecks({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 hidden flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-slate-700 sm:flex">
      {items.map((t) => (
        <li key={t} className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-rounded text-[20px] text-brand-600">
            check_circle
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

const demoCard = (slug: string) => VISIBLE_DEMOS.find((d) => d.slug === slug);

function FreeBuilderSlide() {
  const shot = demoCard("restaurant");
  return (
    <HeroSlide>
      <div>
        <SlideBadge tone="green">New · Free website builder</SlideBadge>
        <SlideTitle accent="Free.">Make your business website yourself.</SlideTitle>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 lg:text-lg">
          Pick a ready one-page website for your kind of business, put in your own name, photos, prices and phone number, and watch it change as you type.
        </p>
        <p className="mt-3 hidden max-w-xl text-base font-medium leading-relaxed text-slate-800 sm:block lg:text-lg">
          Making it and seeing it costs nothing. Put it online for ₹499 a month, only when you are ready.
        </p>
        <SlideButtons primary={{ href: "/free", title: "Build my website free", sub: "No payment to start" }} secondary={{ href: "/free#designs", title: "See the designs", sub: "Shops, food, clinics, classes", icon: "web" }} />
        <SlideChecks items={["32 ready designs", "English, বাংলা and हिन्दी", "Change it from your phone"]} />
      </div>
      {/* The builder itself: the form on the left, the website on the right. */}
      <div className="relative mx-auto w-full max-w-xl">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 truncate rounded bg-white px-2 py-0.5 text-[11px] text-slate-500 ring-1 ring-slate-200">nexvoratechnologies.co.in/free</span>
          </div>
          <div className="grid grid-cols-[38%_1fr]">
            <div className="space-y-3 border-r border-slate-100 p-3 sm:p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Top bar</div>
              {[
                ["Business name", "Your shop name"],
                ["Line under the name", "Since 1998"],
                ["Phone", "+91 98xxx xxxxx"],
              ].map(([l, v]) => (
                <div key={l}>
                  <div className="text-[10px] font-semibold text-slate-500 sm:text-[11px]">{l}</div>
                  <div className="mt-1 truncate rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] text-slate-800 sm:text-xs">{v}</div>
                </div>
              ))}
              <div className="rounded-lg bg-brand-600 py-1.5 text-center text-[11px] font-bold text-white sm:text-xs">Saved</div>
            </div>
            <div className="relative aspect-[4/5] sm:aspect-[5/6]">
              {shot ? <Image src={shot.image} alt="" fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover" /> : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-center gap-2 bg-white/95 px-3 py-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-rose-700 text-[10px] font-bold text-white">YS</span>
                <span className="truncate text-xs font-bold text-slate-900">Your shop name</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                <div className="text-base font-bold leading-tight sm:text-lg">Fresh food, two minutes from the market</div>
                <div className="mt-2 inline-flex rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold">WhatsApp us</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xl ring-1 ring-slate-100 sm:-left-6">
          <span className="text-emerald-600">●</span> Changes show as you type
        </div>
      </div>
    </HeroSlide>
  );
}

function PricesSlide() {
  return (
    <HeroSlide>
      <div>
        <SlideBadge>Prices, written down</SlideBadge>
        <SlideTitle accent="from ₹6,999.">A business website</SlideTitle>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 lg:text-lg">
          Three plans. Each is a one-time website price plus a small monthly payment that covers the hosting, social media posts and your changes.
        </p>
        <p className="mt-3 hidden max-w-xl text-base font-medium leading-relaxed text-slate-800 sm:block lg:text-lg">Small jobs from ₹299. Bigger work gets its own number before anything starts.</p>
        <SlideButtons primary={{ href: "/price", title: "See all prices", sub: "What each plan includes" }} secondary={{ href: "/price#plans", title: "Compare the plans", sub: "Care, Grow and Enterprise", icon: "compare" }} />
        <SlideChecks items={["One agreed price for the agreed work", "Payment agreed before work starts", "Your accounts stay in your name"]} />
      </div>
      <div className="mx-auto grid w-full max-w-xl gap-3">
        {PACKAGES.map((p, k) => (
          <Link
            key={p.id}
            href="/price#plans"
            className={`group flex items-center gap-4 rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-lift sm:p-5 ${p.featured ? "border-brand-300 ring-4 ring-brand-100 lg:-ml-6" : "border-slate-200"}`}
            style={{ transitionDelay: `${k * 60}ms` }}
          >
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-bold ${p.featured ? "bg-gradient-to-br from-brand-600 to-violet-600 text-white" : "bg-brand-50 text-brand-700"}`}>{p.name[0]}</span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-bold text-slate-900">{p.name}</span>
                {p.label ? <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-700">{p.label}</span> : null}
              </span>
              <span className="mt-0.5 block truncate text-sm text-slate-500">{p.tagline}</span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-xl font-bold text-slate-900">{rupees(p.price)}</span>
              <span className="block text-sm text-slate-500">+ {rupees(p.monthly)}/month</span>
            </span>
          </Link>
        ))}
      </div>
    </HeroSlide>
  );
}

function SamplesSlide() {
  const picks = ["restaurant", "salon", "clinic", "coaching", "saree", "gym"].map(demoCard).filter((d): d is NonNullable<typeof d> => !!d);
  return (
    <HeroSlide>
      <div>
        <SlideBadge>Sample websites</SlideBadge>
        <SlideTitle accent="your kind of business.">See a website made for</SlideTitle>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 lg:text-lg">
          Restaurants, salons, clinics, coaching centres, shops and more. Open one on your phone and see how your own could look and work.
        </p>
        <p className="mt-3 hidden max-w-xl text-base font-medium leading-relaxed text-slate-800 sm:block lg:text-lg">Every sample comes in a simple one-page version and a bigger five-page one.</p>
        <SlideButtons primary={{ href: "/demos", title: "See the samples", sub: `${VISIBLE_DEMOS.length} businesses to look at` }} secondary={{ href: "/projects", title: "Things I have built", sub: "Real projects, written up", icon: "work" }} />
        <SlideChecks items={["Opens fast on any phone", "WhatsApp, call and map buttons", "Your own photos and prices"]} />
      </div>
      <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
        {picks.map((d, k) => (
          <Link key={d.slug} href={`/demo/${d.slug}/`} className={`group relative overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-200 ${k % 3 === 1 ? "sm:translate-y-6" : ""}`}>
            <Image src={d.image} alt={d.alt} width={360} height={460} sizes="(min-width: 1024px) 190px, 45vw" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-sm font-semibold leading-tight text-white">{d.name}</span>
          </Link>
        ))}
      </div>
    </HeroSlide>
  );
}

export function Hero() {
  return (
  <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(55rem_38rem_at_50%_0%,black,transparent)]" />
      <div className="animate-drift absolute -left-40 -top-52 h-[34rem] w-[34rem] rounded-full bg-brand-300/35 blur-[120px]" />
      <div className="animate-drift absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-violet-400/25 blur-[120px] [animation-delay:-6s]" />
    </div>

    <div className="relative">
      <HeroSlider labels={["Free website builder", "Talk to me", "Prices", "Sample websites"]} durations={[8000, 8000, 7000, 7000]}>
        <FreeBuilderSlide />
        <HeroSlide>
      <Reveal>
        <p className="inline-flex items-center gap-2.5 rounded-full border border-brand-100 bg-white py-1.5 pl-2 pr-4 text-xs font-semibold uppercase tracking-widest text-brand-700 shadow-sm sm:text-sm">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-50">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-600" />
          </span>
          Based in Kolkata, working with small businesses across India
        </p>
        <HeroHeading />
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 lg:text-lg">
          I build simple, professional websites and online services for
          shops, tutors, teachers, photographers, clinics, freelancers,
          small businesses and people starting something new.
        </p>
        <p className="mt-3 hidden max-w-xl text-base font-medium leading-relaxed text-slate-800 sm:block lg:text-lg">
          You can tell me on WhatsApp what you need, and I will tell you what is
          possible and what it will cost.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-brand-600 to-violet-600 px-5 py-3.5 text-white shadow-lift transition duration-300 hover:brightness-110 sm:px-6"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-inset ring-white/25">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-6 w-6"
                fill="currentColor"
              >
                <path d={WHATSAPP_PATH} />
              </svg>
            </span>
            <span className="mr-auto text-left">
              <span className="block text-base font-semibold leading-tight">
                WhatsApp me
              </span>
              <span className="block text-sm text-brand-100">
                Reply the same working day
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </a>
          <Link
            href="/what-i-can-do"
            className="group inline-flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift sm:px-6"
          >
            <span className="icon-tile h-11 w-11">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[24px]"
              >
                list_alt
              </span>
            </span>
            <span className="mr-auto text-left">
              <span className="block text-base font-semibold leading-tight">
                See what I can do
              </span>
              <span className="block text-sm text-slate-500">
                In plain language, not technical names
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:text-brand-600" />
          </Link>
        </div>

        {/* The four terms a first-time buyer is quietly checking for. */}
        <ul className="mt-6 hidden flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-slate-700 sm:flex">
          {[
            "One agreed price for the agreed work",
            "Small jobs from ₹299, websites from ₹6,999",
            "Payment agreed before work starts",
            "Your accounts stay under your control",
            "Registered MSME",
          ].map((t) => (
            <li key={t} className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[20px] text-brand-600"
              >
                check_circle
              </span>
              {t}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Not a photograph.
          There is no office and no team, so a picture of either would be the
          first thing on the page that is not true — and not doing that is
          what this site is selling. What goes here instead is the transaction
          itself, playing live: the enquiry arrives, the dots appear, the
          answer goes back. See hero-chat for why it quotes no price. */}
      <Reveal delay={120}>
        {/* Scaled down so the banner stays short; the layout box is the scaled height. */}
        <div className="h-[30rem] 2xl:h-[33rem]">
          <div className="origin-top scale-[.72] 2xl:scale-[.8]">
            <HeroChat />
          </div>
        </div>
      </Reveal>
        </HeroSlide>
        <PricesSlide />
        <SamplesSlide />
      </HeroSlider>
    </div>

    {/* The shorthand, on a band of its own. It stays because people scan
        for the word they came looking for — but it sits below the plain
        sentence, not above it.

        Two rows drifting in opposite directions rather than a static block of
        chips: a wall of eighteen identical pills reads as a price list nobody
        finishes, whereas something moving gets looked at, and the row that
        moves the other way stops the pair reading as one sliding sheet. It
        pauses under the cursor, so the movement never costs anyone the
        ability to actually read a name. */}
    <div className="relative overflow-hidden border-y border-slate-200 bg-white/70 py-7 backdrop-blur sm:py-9">
      <div className="shell">
        {/* A bare list of everything reads as a business with no speciality.
            Naming the four areas and then saying what it saves the customer
            is the same breadth, argued rather than announced. */}
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Websites, software, design and digital services, without dealing
          with five different people
        </p>
      </div>

      <div className="marquee relative mt-5 space-y-3">
        {[CAPABILITY_ROWS[0], CAPABILITY_ROWS[1]].map((row, r) => (
          <div
            key={r}
            style={{ ["--marquee-duration" as string]: r === 0 ? "52s" : "64s" }}
            className={`marquee-track gap-3 ${r === 1 ? "is-reverse" : ""}`}
          >
            {/* The list twice over: the first copy is the real one, the
                second exists only to fill the gap the first leaves behind. */}
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 gap-3 pr-3"
              >
                {row.map((c) => (
                  <li
                    key={c.label}
                    className="group inline-flex shrink-0 items-center gap-2.5 rounded-2xl border border-slate-200 bg-white py-2 pl-2 pr-4 text-sm font-medium text-slate-700 shadow-sm transition duration-300 hover:border-brand-300 hover:text-brand-700 hover:shadow-lift"
                  >
                    <span className="icon-tile-soft h-9 w-9 rounded-xl">
                      <span
                        aria-hidden="true"
                        className="material-symbols-rounded text-[20px]"
                      >
                        {c.icon}
                      </span>
                    </span>
                    {c.label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>

      <div className="shell">
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
          <span className="font-semibold text-slate-800">
            Starting small is fine.
          </span>{" "}
          You do not need all of this on day one. We can build what you
          need now and add the rest when your business grows.
        </p>
      </div>
    </div>
  </section>
  );
}

export function PuttingOff() {
  return (
  <section className="relative overflow-hidden band band-tint">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(60rem_40rem_at_30%_0%,black,transparent)]"
    />
    <div className="shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 2xl:py-24">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Sound familiar?
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Maybe you have been putting off your website
        </h2>
        <p className="mt-5 leading-relaxed text-slate-600">
          Because of how it went last time, or how it went for somebody you
          know. The problem is rarely the website itself. It is not being
          told the real number, not being able to reach anyone afterwards,
          and not owning the thing you paid for.
        </p>
        <p className="mt-4 text-lg font-semibold text-slate-900">
          It does not have to be.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          If all you need today is a small site with your business name,
          your photos, your services, your location and a WhatsApp button,
          start with that. If later you need online payment, booking, an
          app, customer logins or something built specially for you, that
          can be built too.
        </p>
        <p className="mt-5 rounded-2xl border-l-4 border-brand-500 bg-white px-5 py-4 font-medium text-slate-800 shadow-sm">
          You hear the price before any work starts, your domain and
          accounts are in your name, and you talk to the person doing the
          work, not to a sales desk.
        </p>
      </Reveal>

      <Reveal delay={120}>
        <ul className="space-y-3">
          {EXCUSES.map((line, i) => (
            <li
              key={line}
              className={
                i % 2 === 0
                  ? "max-w-md rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-5 py-3.5 text-slate-700 shadow-sm"
                  : "ml-auto max-w-md rounded-2xl rounded-tr-sm border border-slate-200 bg-white px-5 py-3.5 text-slate-700 shadow-sm"
              }
            >
              &ldquo;{line}&rdquo;
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
  );
}

export function WhoIsItFor() {
  return (
  <section className="band band-plain">
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Who I work with
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Is this for someone like you?
        </h2>
        <p className="mt-3 text-slate-600">
          If your business is small today, that is not a problem. You do
          not have to pretend to be a big company to have a good website.
        </p>
      </Reveal>

      <ul className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WHO.map((row, i) => (
          <Reveal as="li" key={row.title} delay={(i % 4) * 70}>
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:border-brand-300 hover:shadow-lift sm:p-6">
              <span className="icon-tile h-12 w-12">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[24px]"
                >
                  {row.icon}
                </span>
              </span>
              <span className="mt-4 block font-semibold tracking-tight">
                {row.title}
              </span>
              <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">
                {row.body}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
  );
}

export function WhatICanDo() {
  return (
  <section
    id="help"
    className="relative scroll-mt-32 overflow-hidden band band-tint"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(50rem_35rem_at_80%_0%,black,transparent)]"
    />
    <div className="shell relative py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          What I can do
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          What can I help you with?
        </h2>
        <p className="mt-3 text-slate-600">
          You do not have to know the technical name for it. You can just tell me
          what you want to do.
        </p>
      </Reveal>

      <div className="mt-11 grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        {HELP_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={(i % 4) * 80} className="h-full">
            <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift sm:p-7">
              <span className="icon-tile h-12 w-12">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[24px]"
                >
                  {g.icon}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {g.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {g.lead}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="material-symbols-rounded mt-px shrink-0 text-[18px] text-brand-500"
                    >
                      check
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              Need something more advanced?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              AI, automation, software built from scratch, mobile apps and
              cloud hosting are all possible as well. Most of the software
              I run for other people started as one of those conversations.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              Don&apos;t know what you need?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              That is completely fine, and it is how most jobs here start.
              Tell me the problem first. Working out what will actually fix
              it is my part of the job, not yours.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
  );
}

export function MyPromise() {
  return (
  <section
    id="promise"
    className="scroll-mt-32 band band-plain"
  >
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          My promise
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          What can you expect from me?
        </h2>
      </Reveal>

      <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((p, i) => (
          <Reveal key={p.title} delay={(i % 4) * 70} className="h-full">
            <div className="group flex h-full gap-4">
              <span className="icon-tile-soft h-12 w-12">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[24px]"
                >
                  {p.icon}
                </span>
              </span>
              <span>
                <span className="block font-semibold tracking-tight">
                  {p.title}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">
                  {p.body}
                </span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );
}

export function PromiseBand() {
  return (
  <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-brand-700 via-brand-600 to-violet-600 text-white">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50"
    />
    <div
      aria-hidden="true"
      className="animate-drift pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
    />
    <div className="shell relative py-16 sm:py-20 2xl:py-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100">
          In my own words
        </p>
        <p className="mt-3 text-sm text-brand-100/80">
          Read it in your language
        </p>
        <PromiseCarousel />

        <div className="mt-9 flex items-center justify-center gap-4">
          <Image
            src="/santanu-sarkar.jpg"
            alt=""
            width={640}
            height={640}
            className="h-14 w-14 rounded-full border-2 border-white/80 object-cover"
          />
          <span className="text-left">
            <span className="block font-semibold">Santanu Sarkar</span>
            <span className="block text-sm text-brand-100">
              Developer, Nexvora Technologies
            </span>
          </span>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-700 shadow-lift transition hover:bg-brand-50"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 text-[#25D366]"
              fill="currentColor"
            >
              <path d={WHATSAPP_PATH} />
            </svg>
            Tell me what you need
          </a>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <span
              aria-hidden="true"
              className="material-symbols-rounded text-[20px]"
            >
              call
            </span>
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </div>
  </section>
  );
}

export function HowItWorks() {
  return (
  <section
    id="how"
    className="scroll-mt-32 band band-plain"
  >
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          How it works
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Six steps, and no surprises on the bill
        </h2>
      </Reveal>

      <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {STEPS.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 100} className="relative">
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift sm:p-7">
              <div className="flex items-center gap-4">
                <span className="icon-tile h-12 w-12">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded text-[24px]"
                  >
                    {s.icon}
                  </span>
                </span>
                <span className="text-4xl font-bold tabular-nums text-slate-100 transition group-hover:text-brand-100">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <p className="mt-8 text-slate-600">
          That is the whole process. There is no complicated paperwork in
          the middle of it.
        </p>
      </Reveal>
    </div>
  </section>
  );
}

export function NoTechNeeded() {
  return (
  <section className="relative overflow-hidden band band-tint">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(55rem_35rem_at_20%_0%,black,transparent)]"
    />
    <div className="shell relative py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          No technical knowledge needed
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          &ldquo;But I don&apos;t know anything about websites.&rdquo;
        </h2>
        <p className="mt-5 leading-relaxed text-slate-600">
          That is fine. You do not need to know HTML, CSS, React, hosting,
          databases, APIs, SEO or any other word like them. There is no
          shame in not knowing technology. That is exactly why you are
          talking to somebody who does.
        </p>
        <p className="mt-4 font-semibold text-slate-900">
          You only have to say what you want your customer to be able to do. That is
          enough to start.
        </p>
      </Reveal>

      <ul className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLAIN_EXAMPLES.map((row, i) => (
          <Reveal as="li" key={row.said} delay={(i % 3) * 80}>
            <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="rounded-2xl rounded-tl-sm bg-brand-50 px-4 py-3 text-sm font-medium leading-snug text-brand-900">
                &ldquo;{row.said}&rdquo;
              </p>
              <div className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded shrink-0 text-[20px] text-brand-500"
                >
                  subdirectory_arrow_right
                </span>
                <span>{row.built}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={140}>
        <p className="mt-8 text-lg font-semibold text-slate-900">
          You explain the business. I will explain the technology.
        </p>
      </Reveal>
    </div>
  </section>
  );
}

export function Pricing() {
  return (
  <section
    id="price"
    className="scroll-mt-32 band band-plain"
  >
    {/* The website plans come first: they are what most people open
        this page for. The intro and the small jobs follow. */}
    <div className="shell pt-16 sm:pt-20 2xl:pt-24">
      {/* The three website plans. No struck-through "worth" total: a
          crossed-out price is the oldest trick on a sales page, and on a
          site whose whole argument is that it does not do sales tricks it
          costs more trust than it earns. Three cards side by side on a
          desktop, one under the other on a phone. */}
      <Reveal>
        <div id="plans" className="scroll-mt-32">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Website plans: one price for the website, a small amount every month
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Every website I build is one of these plans. You pay for the
            website once, and the monthly part keeps it live, safe and up to
            date. Not sure which one fits? Ask me and I will tell you which
            one you actually need.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {PACKAGES.map((p) => (
              <div
                key={p.id}
                className={`flex h-full flex-col rounded-2xl border p-6 shadow-sm sm:p-7 ${
                  p.featured
                    ? "border-brand-500 bg-white ring-1 ring-brand-500"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-bold tracking-tight">
                      {p.name}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      {p.tagline}
                    </p>
                  </div>
                  {p.label ? (
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
                        p.featured
                          ? "bg-brand-600 text-white"
                          : "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200"
                      }`}
                    >
                      {p.label}
                    </span>
                  ) : null}
                </div>

                {/* Two figures, never added together: one is paid once,
                    the other every month. */}
                <div className="mt-5">
                  <p className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">
                      {rupees(p.price)}
                    </span>
                    <span className="text-sm text-slate-500">website, one time</span>
                  </p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-bold tracking-tight text-brand-700">
                      + {rupees(p.monthly)}
                    </span>
                    <span className="text-sm text-slate-500">a month</span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    or {rupees(yearly(p.monthly))} a year (2 months free)
                  </p>
                </div>

                {/* The one line that sells this plan, set apart so it is the
                    first thing read after the price. */}
                <p className="mt-5 flex gap-2.5 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 px-4 py-3 text-[15px] font-semibold leading-snug text-amber-950 ring-1 ring-inset ring-amber-300">
                  <span aria-hidden="true" className="material-symbols-rounded mt-px shrink-0 text-[22px] text-amber-600">
                    star
                  </span>
                  <span>{p.highlight}</span>
                </p>

                <div className="mt-6 flex-1 border-t border-slate-100 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                    Your website
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {p.includes.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="material-symbols-rounded mt-px shrink-0 text-[18px] text-brand-500"
                        >
                          check
                        </span>
                        <span className="leading-snug">{line}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                    Every month
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {p.monthlyIncludes.map((line) => {
                      const { bold, rest } = careLineParts(line);
                      return (
                        <li key={line} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="material-symbols-rounded mt-px shrink-0 text-[18px] text-brand-500"
                          >
                            check
                          </span>
                          <span className="leading-snug">
                            {bold && <strong className="font-semibold text-slate-900">{bold}</strong>}
                            {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                {p.bonus ? (
                  <p className="mt-5 flex gap-2.5 rounded-xl border border-violet-200 bg-violet-50 px-3.5 py-3 text-sm font-medium leading-snug text-violet-950">
                    <span aria-hidden="true" className="material-symbols-rounded mt-px shrink-0 text-[20px] text-violet-600">
                      redeem
                    </span>
                    <span>{p.bonus}</span>
                  </p>
                ) : null}

                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-semibold shadow-lift transition ${
                    p.featured
                      ? "bg-gradient-to-br from-brand-600 to-violet-600 text-white hover:brightness-110"
                      : "border border-slate-300 bg-white text-slate-800 hover:border-brand-400 hover:text-brand-700"
                  }`}
                >
                  Ask me about {p.name}
                </a>
              </div>
            ))}
          </div>

          {/* Business & Custom: quoted, never priced, so it is a band
              rather than a fourth card with an empty price. */}
          <div className="mt-6 grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h3 className="text-xl font-bold tracking-tight">{CUSTOM_PLAN.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{CUSTOM_PLAN.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {CUSTOM_PLAN.includes.map((line) => (
                  <li
                    key={line}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
                  <path d={WHATSAPP_PATH} />
                </svg>
                {CUSTOM_PLAN.cta}
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-700"
              >
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* The rules every plan runs on, said once under the cards. */}
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold tracking-tight text-emerald-900">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[24px]"
              >
                handshake
              </span>
              {PLAN_RULES.title}
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PLAN_RULES.lines.map((line) => (
                <li
                  key={line}
                  className="flex gap-2 rounded-xl bg-white/70 px-3.5 py-2.5 text-sm text-emerald-950"
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded shrink-0 text-[18px] text-emerald-600"
                  >
                    check
                  </span>
                  <span className="leading-snug">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* The same three plans as a table, for the reader who wants to
              compare rather than read. */}
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[760px] text-sm">
              <caption className="sr-only">
                What each website plan includes
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left">
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-700">
                    What you get
                  </th>
                  {PACKAGES.map((p) => (
                    <th
                      key={p.id}
                      scope="col"
                      className="px-4 py-3 text-center font-semibold text-slate-900"
                    >
                      <span className="block">{p.name}</span>
                      <span className="block text-xs font-medium text-slate-500">
                        {rupees(p.price)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON.map((r) => (
                  <tr key={r.row} className="border-b border-slate-100 last:border-0">
                    <th
                      scope="row"
                      className="px-4 py-3 text-left font-medium text-slate-700"
                    >
                      {r.row}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={PACKAGES[i].id}
                        className={`px-4 py-3 text-center ${
                          v === "No" || v === "None" ? "text-slate-400" : "font-semibold text-slate-900"
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </div>

    <div className="shell grid gap-12 pb-12 pt-16 sm:pt-20 lg:grid-cols-2 lg:gap-16 2xl:pt-24">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Price
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          How much will it cost?
        </h2>
        <p className="mt-5 leading-relaxed text-slate-600">
          Every website is one of three plans: Care, Grow and Enterprise.
          Each plan is one price for the website and a small payment every
          month. Small jobs have fixed prices too, all written on the Price
          page.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          Only bigger work, like an online shop, custom software or an
          app, gets its own number. Once I know what you actually need, I
          will look at it properly and tell you that number before any
          work starts.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          No surprise invoice later because the job quietly became
          &ldquo;more complicated&rdquo; without anyone discussing it with
          you.
        </p>
      </Reveal>

      <Reveal delay={120} className="self-start">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            How it works
          </p>
          <p className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            One agreed price for the agreed work.
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-500 sm:text-3xl">
            Websites: 50% in advance, the rest when it is ready.
          </p>
          <ul className="mt-7 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-700">
            {[
              "You know the price before the work begins.",
              "What is included and what is not are both written down.",
              "Changes within what we agreed are not a fresh bill.",
              "A proper invoice for every job.",
            ].map((line) => (
              <li key={line} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded shrink-0 text-[20px] text-brand-600"
                >
                  check_circle
                </span>
                <span className="leading-snug">{line}</span>
              </li>
            ))}
          </ul>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="currentColor"
            >
              <path d={WHATSAPP_PATH} />
            </svg>
            Ask me what yours would cost
          </a>
        </div>
      </Reveal>
    </div>

    {/* The small end of the price list — the one part of this section
        that does carry numbers, because here they are real. */}
    <div className="shell pb-16 sm:pb-20 2xl:pb-24">
      <Reveal>
        <div className="rounded-[1.75rem] border border-brand-200 bg-brand-50/60 p-6 shadow-sm sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-700 shadow-sm">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[18px]"
                >
                  bolt
                </span>
                Small jobs
              </p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl 2xl:text-4xl">
                Small job? ₹299 to ₹5,999, usually back in one to three days.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-700">
                Not everything is a website. Sometimes you need one poster
                for tomorrow&apos;s offer, a bill format, a presentation
                by Monday, or a QR-code menu page, and nobody wants to
                quote for work that small.
              </p>
              <p className="mt-3 leading-relaxed text-slate-700">
                I do. Send it on WhatsApp with whatever details and photos
                you have. Most small jobs come back in one to three days,
                and the simplest ones the same day. If it needs a change,
                say so and it comes back changed.
              </p>
            </div>

            <div className="rounded-2xl border border-white bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                How this one works
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {[
                  "You are told the price before I touch it.",
                  "Want to see what you get first? There is a sample of every job on the Demos page.",
                  "Small jobs are paid when you are happy with the finished work.",
                  "Design prices are for the design only. Want it printed and delivered? WhatsApp me the quantity and your pincode and I will tell you the total cost.",
                  "₹5,999 is where this band ends, not where the work does. An online shop, custom software or a Play Store app gets a proper look and its own number.",
                  "Domain, hosting and any advertising money are separate, and never inside these figures.",
                ].map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="material-symbols-rounded shrink-0 text-[20px] text-brand-600"
                    >
                      check_circle
                    </span>
                    <span className="leading-snug">{line}</span>
                  </li>
                ))}
              </ul>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="currentColor"
                >
                  <path d={WHATSAPP_PATH} />
                </svg>
                Send me a small job now
              </a>
            </div>
          </div>

          {/* Every number here comes from pricing.ts, the same list the
              calculator adds up — so the page and the panel can never
              disagree about what something costs. */}
          <div className="mt-8 grid gap-4 border-t border-brand-200/70 pt-8 sm:grid-cols-2 2xl:grid-cols-4">
            {PRICE_GROUPS.map((g) => (
              <div
                key={g.id}
                className="group flex h-full flex-col rounded-2xl border border-white bg-white p-5 shadow-sm sm:p-6"
              >
                <span className="icon-tile-soft h-11 w-11">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded text-[22px]"
                  >
                    {g.icon}
                  </span>
                </span>
                <h4 className="mt-4 font-semibold tracking-tight">
                  {g.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {g.lead}
                </p>
                <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100 text-sm">
                  {g.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-3 py-2"
                    >
                      <span className="leading-snug text-slate-700">
                        {item.label}
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums text-slate-900">
                        {rupees(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-slate-600">
            Not on the list? Ask anyway. If it is small and I can do it,
            it is priced the same way.
          </p>
        </div>
      </Reveal>

      <CarePlans />

      {/* The running costs, said out loud rather than buried. */}
      <Reveal delay={140}>
        <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-amber-900">
            <span
              aria-hidden="true"
              className="material-symbols-rounded text-[26px]"
            >
              info
            </span>
            What is not in the price
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-amber-900/90">
            These are running costs. They are paid to the provider, in
            your own name, and I do not add anything on top of them. You
            will be told what each one costs before you commit to it.
            Finding this out after the work is done is exactly the kind of
            surprise this page exists to avoid.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NOT_INCLUDED.map((row) => (
              <li
                key={row.label}
                className="flex gap-3 rounded-2xl bg-white/70 p-4"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded shrink-0 text-[22px] text-amber-700"
                >
                  {row.icon}
                </span>
                <span className="text-sm leading-snug text-amber-950">
                  <span className="block font-semibold">{row.label}</span>
                  <span className="mt-1 block text-amber-900/90">
                    {row.note}
                  </span>
                  {row.extra && (
                    <span className="mt-1.5 block text-amber-900/90">
                      {row.extra}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
  );
}

/**
 * What the monthly part of every plan covers, and what is a separate job.
 * Since 2026-11-28 the monthly price sits on each plan card, so this block
 * only draws the line between looking after what exists and building
 * something new.
 */
function CarePlans() {
  return (
    <Reveal delay={120}>
      <div id="care" className="mt-12 scroll-mt-32">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Every month
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          What the monthly payment covers
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
          The monthly part of your plan keeps your website live, safe and up
          to date, and does the work your plan lists every month.
        </p>

        {/* The line between looking after and building. Printed, because it is
            the only thing that keeps a monthly plan from turning into a booking
            system somebody expected for free. */}
        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[20px] text-brand-600"
              >
                check_circle
              </span>
              What a plan covers
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
              {CARE_INCLUDED.map((line) => (
                <li key={line} className="leading-snug">
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:border-l lg:border-slate-200 lg:pl-6">
            <h3 className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[20px] text-slate-400"
              >
                info
              </span>
              What is a separate job
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
              {CARE_NOT_INCLUDED.map((line) => (
                <li key={line} className="leading-snug">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              None of these are refused. They are quoted as their own job,
              with their own number, the same way everything else here is.
            </p>
          </div>
        </div>

        <p className="mt-6 rounded-2xl border-l-4 border-brand-500 bg-white px-5 py-4 font-medium text-slate-800 shadow-sm">
          You do not have to remember how your website works. Just WhatsApp
          me when you need something.
        </p>
      </div>
    </Reveal>
  );
}

export function Examples() {
  return (
  <section
    id="examples"
    className="scroll-mt-32 band band-plain"
  >
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Examples
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Things I have actually built
        </h2>
        <p className="mt-3 text-slate-600">
          Not mock-ups or template previews, but screenshots of software that
          is running right now. Each card says whether it is my own
          product, a client&apos;s site or a demo. Open any of them and look
          for yourself.
        </p>
      </Reveal>

      <div className="mt-11 grid gap-6 lg:grid-cols-3">
        {WORK.map((w, i) => {
          const shot = (
            <>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
                <Image
                  src={w.image}
                  alt={w.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                    {w.kind}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">
                    {w.name}
                  </h3>
                </div>
                {w.href && (
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-brand-600" />
                )}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {w.blurb}
              </p>
            </>
          );

          const base =
            "group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 sm:p-5";

          return (
            <Reveal key={w.name} delay={(i % 3) * 80} className="h-full">
              {w.href ? (
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${base} hover:border-brand-300 hover:shadow-lift`}
                >
                  {shot}
                </a>
              ) : (
                <div className={base}>{shot}</div>
              )}
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={140}>
        <p className="mt-8 text-slate-600">
          Your job does not have to be this big. Most of what I do in a
          week is a poster, a page or a spreadsheet that somebody needed
          by Friday.
        </p>
        <p className="mt-3 text-slate-600">
          Want to see what a website for your kind of shop or centre would
          look like?{" "}
          <Link
            href="/demos"
            className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
          >
            Open the sample websites
          </Link>
          {": "}a saree shop, a clinic, a coaching centre and thirty-two more.
        </p>
      </Reveal>
    </div>
  </section>
  );
}

/**
 * The sample websites, one card each.
 *
 * Every card opens its demo in the same tab, so the visitor feels they have
 * walked into that business's own website; the strip at the top of every
 * demo brings them back here. The card picture
 * is the demo's own hero photograph, served from its folder, so the card can
 * never show a design the demo no longer has.
 */
export function Demos() {
  return (
  <section id="demos" className="scroll-mt-32 band band-plain">
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Sample websites
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Pick the one closest to your business
        </h2>
        <p className="mt-3 text-slate-600">
          Each of these is a complete website you can open on your phone.
          The names, addresses and prices on them are made up. The look,
          the sections and the speed are what you would actually get.
          Yours comes with your own name, photographs and prices, at the
          website price on the Price page.
        </p>
        <p className="mt-3 text-slate-600">
          Most samples come in two versions. <b className="font-semibold text-slate-800">Care plan</b> is one simple
          page with Home, About, Services and Contact. <b className="font-semibold text-slate-800">Grow plan</b> is the
          full five-page website with a contact form and your own edit panel.
          Open both and see which one fits your business.
        </p>
        <p className="mt-3 text-slate-600">
          Every Grow plan sample has a <b className="font-semibold text-slate-800">Login</b> button at the top. Log in with
          username <b className="font-semibold text-slate-800">demo</b> and password <b className="font-semibold text-slate-800">123</b> to
          see the owner&apos;s side: the edit panel from the Grow plan and the business management system from Enterprise, filled with sample records. Nothing you do there is saved anywhere but your own phone or computer.
        </p>
      </Reveal>

      {DEMO_GROUPS.map((group) => (
      <div key={group} className="mt-12 first-of-type:mt-11">
        <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight sm:text-2xl">
          {group}
          {NEW_DEMO_GROUPS.has(group) && (
            <span className="rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
              New
            </span>
          )}
        </h3>
      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VISIBLE_DEMOS.filter((d) => d.group === group).map((d, i) => (
          <Reveal key={d.slug} delay={(i % 3) * 80} className="h-full">
            <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift sm:p-5">
            <a
              href={`/demo/${d.slug}`}
              className="flex flex-1 flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
                <Image
                  src={d.image}
                  alt={d.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 backdrop-blur">
                  Sample
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                    {d.kind}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">
                    {d.name}
                  </h3>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-brand-600" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {d.blurb}
              </p>
              {!CARE_DEMO_SLUGS.has(d.slug) && (
                <p className="mt-4 text-sm font-semibold text-brand-700">
                  Open the sample
                </p>
              )}
            </a>
            {/* Two versions of the same business: what the Care plan
                (one simple page) and the Grow plan (the full site) look like. */}
            {CARE_DEMO_SLUGS.has(d.slug) && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={`/demo/${d.slug}/care`}
                  className="rounded-xl border border-slate-300 px-3 py-2.5 text-center text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-700"
                >
                  Care plan
                  <span className="block text-xs font-medium text-slate-500">One simple page</span>
                </a>
                <a
                  href={`/demo/${d.slug}`}
                  className="rounded-xl bg-brand-600 px-3 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
                >
                  Grow plan
                  <span className="block text-xs font-medium text-brand-100">Full website</span>
                </a>
                {/* Same business as a digital visiting card, built from the
                    same data by scripts/vcard-demos/build.mjs. */}
                <a
                  href={`/demo/${d.slug}/card`}
                  target="_blank"
                  rel="noopener"
                  className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-700"
                >
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">contact_page</span>
                  Digital visiting card
                </a>
              </div>
            )}
            </div>
          </Reveal>
        ))}
      </div>
      </div>
      ))}

      <Reveal delay={140}>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="max-w-2xl text-slate-700">
            Your kind of business not here? Tell me what you do on WhatsApp
            and I will send you the closest sample, or make one.
          </p>
          <a
            href={`${CONTACT.whatsappHref}?text=${encodeURIComponent("Hello, I saw the sample websites on your site. My business is: ")}`}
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

export function Products() {
  return (
  <section
    id="products"
    className="scroll-mt-32 band band-tint"
  >
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          My own software
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          I also build my own software
        </h2>
        <p className="mt-3 text-slate-600">
          Nexvora is not only a service business. These are my own
          products. Some are live, some are coming soon, and one is a
          demo. Each card says which.
        </p>
      </Reveal>

      <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {PRODUCTS.map((p, i) => {
          const card = (
            <>
              <div className="flex items-start justify-between gap-3">
                {/* Monogram in the product's own accent, so the grid
                    reads as seven distinct things rather than seven
                    identical boxes. */}
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${p.accent} text-lg font-bold text-white shadow-lift ring-1 ring-inset ring-white/25 transition duration-300`}
                >
                  {p.name.charAt(0)}
                </span>
                {p.href ? (
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-brand-600" />
                ) : (
                  <span className="mt-1 shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Coming soon
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {p.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-brand-600">
                {p.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {p.blurb}
              </p>
              <div
                className={`mt-5 h-1 w-0 rounded-full bg-gradient-to-r ${p.accent} transition-all duration-500 group-hover:w-16`}
              />
            </>
          );

          const base =
            "group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300";

          return (
            <Reveal key={p.name} delay={(i % 4) * 70} className="h-full">
              {p.href ? (
                <a
                  href={p.href}
                  className={`${base} hover:border-brand-300 hover:shadow-lift`}
                >
                  {card}
                </a>
              ) : (
                <div className={`${base} opacity-75`}>{card}</div>
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
  );
}

export function ServicesDetail() {
  return (
  <section
    id="services"
    className="relative scroll-mt-32 overflow-hidden band band-plain"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(50rem_35rem_at_20%_100%,black,transparent)]"
    />
    <div className="shell relative py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          The longer list
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          If you want the detail, here it is
        </h2>
        <p className="mt-3 text-slate-600">
          You do not need to read this part to send me a message. It is
          here for people who like to know exactly what they are buying.
        </p>
      </Reveal>

      <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 70} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-brand-300 hover:shadow-lift sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br from-brand-100 to-violet-400/20 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
              />
              <span className="pointer-events-none absolute right-5 top-4 text-3xl font-bold tabular-nums text-slate-100 transition group-hover:text-brand-100">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="icon-tile-soft relative h-12 w-12">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[24px]"
                >
                  {s.icon}
                </span>
              </span>
              <h3 className="relative mt-5 text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );
}

export function WhyIStarted() {
  return (
  <section
    id="mission"
    className="relative scroll-mt-32 overflow-hidden band band-tint"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(60rem_40rem_at_70%_0%,black,transparent)]"
    />
    <div className="shell relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 2xl:py-24">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Why I started Nexvora
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          The quote is the problem, not the technology
        </h2>
        <p className="mt-5 leading-relaxed text-slate-600">
          I have watched too many small businesses be told that going
          online is expensive and complicated. A shop may only need a
          simple website. A tutor may need one page with the courses and a
          WhatsApp button. A photographer needs a portfolio. A small clinic
          needs an enquiry page. Somebody starting out just needs a proper
          place on the internet they can show a customer.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          What they get instead is a quotation written for a company ten
          times their size, running costs nobody explained, and a
          marketing retainer they cannot justify. So most of them stay
          offline, or end up with a half-finished page nobody ever updates.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          They should not have to spend like a large company. So I build
          to the actual size of the business in front of me. You do not
          have to buy ten things when you only need two.
        </p>
        <p className="mt-5 rounded-2xl border-l-4 border-brand-500 bg-white px-5 py-4 font-medium text-slate-800 shadow-sm">
          Start small. Spend carefully. Grow when you are ready.
        </p>
      </Reveal>

      <Reveal delay={120}>
        <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-lift">
          <Image
            src="/mission-shop.jpg"
            alt="A shop owner standing outside his shop"
            width={1000}
            height={780}
            className="h-64 w-full rounded-[1.4rem] object-cover sm:h-80 lg:h-[26rem]"
          />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          The customer I actually build for.
        </p>
      </Reveal>
    </div>
  </section>
  );
}

export function Founder() {
  return (
  <section
    id="founder"
    className="relative scroll-mt-32 overflow-hidden band band-plain"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-100/50 blur-3xl"
    />
    <div className="shell relative grid items-start gap-10 py-16 sm:py-20 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16 2xl:py-24">
      <Reveal className="mx-auto w-full max-w-[300px] text-center lg:mx-0 lg:text-left">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 h-full w-full rounded-[1.75rem] bg-gradient-to-br from-brand-500 to-violet-600"
          />
          <Image
            src="/santanu-sarkar.jpg"
            alt="Santanu Sarkar, founder of Nexvora Technologies"
            width={640}
            height={640}
            className="relative w-full rounded-[1.75rem] border-4 border-white object-cover shadow-lift"
          />
        </div>
        <p className="mt-6 text-lg font-semibold tracking-tight">
          Santanu Sarkar
        </p>
        <p className="text-sm text-slate-600">
          Developer, Nexvora Technologies
        </p>
        <SocialLinks className="mt-4 justify-center lg:justify-start" />
      </Reveal>

      <Reveal delay={100} className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          About me
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Who will actually do the work?
        </h2>
        <p className="mt-5 leading-relaxed text-slate-600">
          I am Santanu. Nexvora is a small technology business based in
          Kolkata, and it is mine. I do the work myself, from working out
          what you need, to building the website or the software, to
          helping you get it online. When a job genuinely needs another
          pair of hands, a photographer, a printer, someone for a language
          I do not write, I bring that person in for that piece of it. Your
          job stays mine either way: I choose them, I check what they hand
          back, and you deal only with me.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          I have 13+ years of hands-on experience building websites and web
          applications professionally, most of them at Webspiders. But you
          do not need to know any of my technical background to work with
          me. What matters more is this: if you call or message Nexvora,
          you are talking to the person who will do the work. There is no
          sales team promising one thing while somebody else quietly works
          out how to build it.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          I will tell you what I think is practical. And if I think you do
          not need something, I will tell you that too. I want your
          business to get online, not your bill to get bigger.
        </p>

        {/* How we will actually talk to each other, including the part
            most people are too polite to ask about. */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <span className="icon-tile-soft h-11 w-11">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[22px]"
              >
                videocam
              </span>
            </span>
            <h3 className="mt-4 font-semibold tracking-tight">
              Mostly we can do this over the phone
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Phone, WhatsApp and video call handle almost every job, in
              Bengali, Hindi or English. It is quicker for you, and it
              keeps your cost down. If you would rather sit across a table,
              say so and we will find somewhere in Kolkata to meet.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <span className="icon-tile-soft h-11 w-11">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[22px]"
              >
                flight_takeoff
              </span>
            </span>
            <h3 className="mt-4 font-semibold tracking-tight">
              Meeting in person, if I agree it is needed
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Some jobs are better done face to face, and for those I will
              travel. Whether a job is one of them is my decision, and I
              will say yes or no plainly rather than leave you waiting. If
              I do travel, you arrange the travel, the stay and the food,
              and I add no charge on top for the trip itself.
            </p>
          </div>
        </div>

        <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {[
            {
              icon: "call",
              term: "Phone and WhatsApp",
              value: CONTACT.phoneDisplay,
              href: CONTACT.whatsappHref,
            },
            {
              icon: "mail",
              term: "Email",
              value: CONTACT.email,
              href: CONTACT.emailHref,
            },
            {
              icon: "location_on",
              term: "Based in",
              value: CONTACT.location,
              href: null,
            },
            {
              icon: "verified_user",
              term: "Registered MSME",
              value: `Udyam ${CONTACT.udyam}`,
              href: null,
            },
          ].map((row) => (
            <div key={row.term} className="group flex items-start gap-3">
              <span className="icon-tile-soft h-10 w-10">
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded text-[22px]"
                >
                  {row.icon}
                </span>
              </span>
              <div className="min-w-0">
                <dt className="text-sm font-semibold">{row.term}</dt>
                <dd className="mt-0.5 break-words text-sm text-slate-600">
                  {row.href ? (
                    <a
                      href={row.href}
                      className="hover:text-brand-600 hover:underline"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
  );
}

export function NotRightForYou() {
  return (
  <section className="band band-tint">
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Being straight with you
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Maybe I am not the right person for you
        </h2>
        <p className="mt-3 text-slate-600">
          I do not want to take every job that comes to me. It is better
          for both of us if you know that now rather than later.
        </p>
      </Reveal>

      <div className="mt-11 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              Probably look elsewhere if
            </h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
              {NOT_FOR.map((line) => (
                <li key={line} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded shrink-0 text-[20px] text-slate-400"
                  >
                    do_not_disturb_on
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="h-full rounded-2xl border border-brand-200 bg-brand-50/60 p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              Message me if
            </h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
              {RIGHT_FOR.map((line) => (
                <li key={line} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded shrink-0 text-[20px] text-brand-600"
                  >
                    check_circle
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
  );
}

export function Faq() {
  return (
  <section
    id="faq"
    className="scroll-mt-32 band band-plain"
  >
    <div className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16 2xl:py-24">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Questions
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          The things people ask me first
        </h2>
        <p className="mt-4 leading-relaxed text-slate-600">
          If your question is not here, ask it on WhatsApp. No question
          about your own money is a silly one.
        </p>
        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-5 w-5"
            fill="currentColor"
          >
            <path d={WHATSAPP_PATH} />
          </svg>
          Ask me directly
        </a>
      </Reveal>

      <Reveal delay={100}>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold tracking-tight marker:hidden">
                <span>{f.q}</span>
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded mt-0.5 shrink-0 text-[22px] text-brand-600 transition-transform duration-300 group-open:rotate-45"
                >
                  add
                </span>
              </summary>
              <p className="mt-3 max-w-3xl pr-8 text-sm leading-relaxed text-slate-600">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
  );
}

export function Contact() {
  return (
  <section
    id="contact"
    className="band band-tint scroll-mt-32 py-16 sm:py-20 2xl:py-24"
  >
    <div className="shell">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          Contact
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl">
          Have an idea but don&apos;t know where to start?
        </h2>
        <p className="mt-5 leading-relaxed text-slate-600">
          That is fine. Just send me a message like one of these:
        </p>
        <ul className="mt-5 space-y-3">
          {[
            "I have a small shop and need a website.",
            "I am a tutor and want to get students online.",
            "I want to start a business and need a website.",
          ].map((line) => (
            <li
              key={line}
              className="max-w-lg rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-5 py-3.5 text-slate-700 shadow-sm"
            >
              &ldquo;{line}&rdquo;
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-relaxed text-slate-600">
          That is enough to start. I will ask you the questions I need. No
          technical knowledge required.
        </p>
      </Reveal>

      <div className="mt-11 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,52%)] lg:gap-10">
        <div className="grid gap-4 self-start sm:grid-cols-2">
          {[
            {
              icon: "chat",
              term: "WhatsApp",
              value: "Text, photo or voice note",
              href: CONTACT.whatsappHref,
            },
            {
              icon: "call",
              term: "Phone",
              value: CONTACT.phoneDisplay,
              href: CONTACT.phoneHref,
            },
            {
              icon: "mail",
              term: "Email",
              value: CONTACT.email,
              href: CONTACT.emailHref,
            },
            {
              icon: "location_on",
              term: "Based in",
              value: CONTACT.location,
              href: null,
            },
          ].map((row, i) => {
            // "Based in" is the one row with nowhere to go — there is no
            // address to open in a map — so it renders as a plain card rather
            // than as a link that does nothing.
            const inner = (
              <>
                <span className="icon-tile-soft h-12 w-12">
                  <span
                    aria-hidden="true"
                    className="material-symbols-rounded text-[24px]"
                  >
                    {row.icon}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">
                    {row.term}
                  </span>
                  <span className="mt-1 block break-words text-sm text-slate-600">
                    {row.value}
                  </span>
                </span>
              </>
            );
            const shell =
              "group flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";

            return (
              <Reveal key={row.term} delay={60 * i} className="h-full">
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`${shell} transition duration-300 hover:border-brand-300 hover:shadow-lift`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={shell}>{inner}</div>
                )}
              </Reveal>
            );
          })}

          <Reveal delay={260} className="sm:col-span-2">
            <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600 shadow-sm">
              Most of the work runs on WhatsApp and video call. Some jobs
              are better done face to face, and for those I will travel.
              Whether yours is one of them is my decision, and you will get
              a plain yes or no. If I do come, you cover the travel, stay
              and food, and there is no extra charge for the trip.
            </p>
          </Reveal>
        </div>

        {/* There was an embedded map here, pinned to a private address, for a
            business with no premises anyone can visit. A map is only worth the
            space when the reader can act on it. */}
        <Reveal delay={120}>
          <div className="flex h-full flex-col justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-lift">
            <span className="icon-tile h-14 w-14">
              <span
                aria-hidden="true"
                className="material-symbols-rounded text-[28px]"
              >
                schedule
              </span>
            </span>
            <p className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">
              Message any time. I reply the same working day.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Fill in the short form, or just send a
              message, a voice note or a photograph of something you have
              written down, and you will hear back from me, not from an
              assistant, and not next week.
            </p>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-max items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5 shrink-0"
                fill="currentColor"
              >
                <path d={WHATSAPP_PATH} />
              </svg>
              Tell me what you need
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
  );
}


/* ------------------------------------------------------------------------
   /business-solutions (Nexvora Business Solutions). Data in
   src/lib/business-solutions.ts; the request form is its own client
   component (service-enquiry-form.tsx), like ContactForm on /contact.
   ------------------------------------------------------------------------ */

const sectionKicker = "text-sm font-semibold uppercase tracking-[0.2em] text-brand-600";
const sectionTitle = "mt-3 text-3xl font-bold tracking-tight sm:text-4xl 2xl:text-5xl";

/** Section B: search, popular jobs and the eight categories with prices. */
export function BsServices({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang];
  return (
  <section id="services" className="relative scroll-mt-32 overflow-hidden band band-tint">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(50rem_35rem_at_80%_0%,black,transparent)]"
    />
    <div className="shell relative py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className={sectionKicker}>{t.list.kicker}</p>
        <h2 className={sectionTitle}>{t.list.title}</h2>
        <p className="mt-4 leading-relaxed text-slate-600">{t.list.intro}</p>
        <p className="mt-3 font-semibold text-slate-900">{t.list.bold}</p>
        <p className="mt-3 text-sm text-slate-500">{t.list.small}</p>
      </Reveal>

      <BsCatalog
        categories={bsCatalogData(lang)}
        popular={Object.entries(t.popular).map(([slug, label]) => ({ slug, label }))}
        base={bsPath(lang)}
        text={t.list}
      />
    </div>
  </section>
  );
}

function bsCatalogData(lang: BsLang): CatalogCategory[] {
  const t = BS_TEXT[lang];
  const en = BS_TEXT.en;
  return BS_CATEGORIES.map((c) => {
    const ph = bsPhoto(`cat-${c.id}`);
    const ct = t.categories[c.id] ?? { title: c.title, description: c.description, note: c.note };
    return {
      id: c.id,
      icon: c.icon,
      title: ct.title,
      short: t.short[c.id] ?? ct.title,
      description: ct.description,
      note: ct.note,
      photo: ph ? { src: ph.src, alt: ph.alt } : undefined,
      services: c.services.map((s) => ({
        name: bsName(s, lang),
        slug: s.slug,
        price: bsPriceShortIn(s, lang),
        priced: s.price !== null,
        // Search finds a service by its name in this language and in English,
        // plus everyday words people type.
        keys: [
          bsName(s, lang),
          s.name,
          ct.title,
          t.short[c.id],
          en.keywords[s.slug],
          lang === "en" ? "" : t.keywords[s.slug],
          bsDetailIn(s.slug, lang)?.summary,
          bsAllTerms(s.slug),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      })),
    };
  });
}

/** Section C: the seven steps from asking to delivery. */
export function BsHowWeWork({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang].how;
  return (
  <section id="how-we-work" className="scroll-mt-32 band band-plain">
    <div className="shell py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className={sectionKicker}>{t.kicker}</p>
        <h2 className={sectionTitle}>{t.title}</h2>
        <p className="mt-3 text-slate-600">{t.intro}</p>
      </Reveal>

      <ol className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BS_STEPS.map((s, i) => (
          <Reveal as="li" key={s.icon} delay={(i % 4) * 80} className="h-full">
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="icon-tile-soft h-11 w-11">
                  <span aria-hidden="true" className="material-symbols-rounded text-[22px]">
                    {s.icon}
                  </span>
                </span>
                <span className="text-sm font-semibold text-slate-400">{fill(t.step, { n: i + 1 })}</span>
              </div>
              <h3 className="mt-4 font-semibold tracking-tight">{t.steps[i]?.title ?? s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.steps[i]?.body ?? s.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
  );
}

/** Payment and delivery policy. No payment is taken on the page. */
export function BsPayment({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang].payment;
  return (
  <section id="payment" className="relative scroll-mt-32 overflow-hidden band band-tint">
    <div className="shell relative py-16 sm:py-20 2xl:py-24">
      <Reveal className="max-w-3xl">
        <p className={sectionKicker}>{t.kicker}</p>
        <h2 className={sectionTitle}>{t.title}</h2>
      </Reveal>

      <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BS_PAYMENT.map((p, i) => (
          <Reveal key={p.icon} delay={(i % 3) * 80} className="h-full">
            <div className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="icon-tile-soft h-11 w-11">
                <span aria-hidden="true" className="material-symbols-rounded text-[22px]">
                  {p.icon}
                </span>
              </span>
              <span>
                <span className="block font-semibold tracking-tight">{t.items[i]?.title ?? p.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{t.items[i]?.body ?? p.body}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-600">
          {t.noteBefore}{" "}
          <Link href="/refunds" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
            {t.refund}
          </Link>{" "}
          {t.and}{" "}
          <Link href="/terms" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
            {t.terms}
          </Link>
          {t.noteAfter}
        </p>
      </Reveal>
    </div>
  </section>
  );
}

/** Section D: how AI is used, and what a person still does. */
export function BsAiReviewed({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang].ai;
  return (
  <section id="ai-and-people" className="scroll-mt-32 band band-plain">
    <div className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 2xl:py-24">
      <Reveal>
        <p className={sectionKicker}>{t.kicker}</p>
        <h2 className={sectionTitle}>{t.title}</h2>
        <p className="mt-5 leading-relaxed text-slate-600">{t.p1}</p>
        <p className="mt-4 leading-relaxed text-slate-600">{t.p2}</p>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {BS_AI_POINTS.map((p, i) => (
          <Reveal key={p.icon} delay={(i % 2) * 80} className="h-full">
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="icon-tile-soft h-11 w-11">
                <span aria-hidden="true" className="material-symbols-rounded text-[22px]">
                  {p.icon}
                </span>
              </span>
              <h3 className="mt-4 font-semibold tracking-tight">{t.items[i]?.title ?? p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.items[i]?.body ?? p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );
}

/** Section E: anything not in the eight lists. */
export function BsCustom({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang].custom;
  return (
  <section className="band band-tint">
    <div className="shell py-14 sm:py-16">
      <Reveal>
        <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{t.body}</p>
          </div>
          <a
            href="#request-custom"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-800"
          >
            {t.cta}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
  );
}

/** Section F: the closing call. */
export function BsFinalCta({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang].final;
  return (
  <section className="relative overflow-hidden border-b border-slate-200 bg-ink text-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
    <div className="shell relative py-16 text-center sm:py-20">
      <Reveal className="mx-auto max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h2>
        <p className="mt-4 leading-relaxed text-slate-300">{t.body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(BS_TEXT[lang].hero.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:brightness-105"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="currentColor">
              <path d={WHATSAPP_PATH} />
            </svg>
            {t.whatsapp}
          </a>
          <a
            href="#request"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t.request}
          </a>
        </div>
      </Reveal>
    </div>
  </section>
  );
}

/** Questions about Business Solutions (same look as the home page FAQ). */
export function BsFaq({ lang = "en" }: { lang?: BsLang }) {
  const t = BS_TEXT[lang].faq;
  return (
  <section id="questions" className="scroll-mt-32 band band-plain">
    <div className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16 2xl:py-24">
      <Reveal>
        <p className={sectionKicker}>{t.kicker}</p>
        <h2 className={sectionTitle}>{t.title}</h2>
        <p className="mt-4 leading-relaxed text-slate-600">{t.intro}</p>
      </Reveal>
      <Reveal delay={100}>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {t.items.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold tracking-tight marker:hidden">
                <span>{f.q}</span>
                <span
                  aria-hidden="true"
                  className="material-symbols-rounded mt-0.5 shrink-0 text-[22px] text-brand-600 transition-transform duration-300 group-open:rotate-45"
                >
                  add
                </span>
              </summary>
              <p className="mt-3 max-w-3xl pr-8 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
  );
}
