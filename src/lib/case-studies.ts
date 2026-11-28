// The public /projects page (case studies): past and ongoing work, written up as short case
// studies. Added 2026-11-29.
//
// Every fact here is one that can be checked: the client projects come from
// the builds themselves, the three products from the case studies on
// santanu-portfolio-frontend.vercel.app, and the earlier work from the same
// portfolio. Nothing is rounded up. Where a number is not published (orders,
// students, centres) the write-up says so instead of guessing one.
//
// `group` decides the heading a project sits under. "Earlier work" is work
// done before Nexvora existed; it says so, so nobody reads it as a client
// who chose Nexvora.
//
// Not to be confused with src/lib/projects.ts, the super admin list of
// client apps.
//
// Images live in public/projects/. The client screenshots were captured from
// the live sites with headless Chrome; recapture rather than crop by hand.

export type CaseStudyStatus = "Live" | "Ongoing" | "Pilot";

export type CaseStudyGroup = (typeof CASE_STUDY_GROUPS)[number];

export const CASE_STUDY_GROUPS = [
  "Client projects",
  "My own products",
  "Built to show what is possible",
  "Earlier work, before Nexvora",
] as const;

export type CaseStudy = {
  slug: string;
  name: string;
  group: CaseStudyGroup;
  /** What it is, in a few words. */
  kind: string;
  status: CaseStudyStatus;
  /** When, as plainly as it is known. */
  when: string;
  summary: string;
  problem?: string;
  built: string[];
  tech: string[];
  /** Where it stands today. */
  result?: string;
  href?: string;
  image: string;
  alt: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  // ---- Client projects ---------------------------------------------------
  {
    slug: "mantrakidz",
    name: "Mantra Kidz",
    group: "Client projects",
    kind: "Play school franchise: website, edit panel and management software",
    status: "Live",
    when: "Live since November 2026",
    summary:
      "A full revamp for a franchise play school: a new website in English, Bengali and Hindi, an edit panel the owner uses himself, and software that runs the head office and every centre.",
    problem:
      "The old website could not be changed without a developer, and fees, admissions and centre reports were kept in registers and WhatsApp. The head office had no single view of its centres.",
    built: [
      "Website in three languages with a photo and video banner, programmes, gallery, admissions and franchise enquiry pages",
      "Edit panel that matches the website section by section, with typed and voice commands to change text and photos",
      "Head office side: franchise leads, centres, royalty, circulars, enquiries, reports and staff logins",
      "Centre side: enquiries, children, classes, attendance, staff, bills, receipts, dues, expenses and salaries",
      "Fees paid by QR, UPI or bank transfer, with no payment gateway charges",
      "Parent corner, and a phone app that installs from the website (PWA)",
    ],
    tech: ["Next.js", "React", "TypeScript", "Neon Postgres", "Vercel", "PWA"],
    result: "Live with its centres set up. The owner edits the website content and photos himself.",
    href: "https://mantrakidz.nexvoratechnologies.co.in",
    image: "/projects/mantrakidz.jpg",
    alt: "The Mantra Kidz play school website home page",
  },
  {
    slug: "kishorebharati",
    name: "Dum Dum Kishore Bharati High School",
    group: "Client projects",
    kind: "School website and school management software",
    status: "Ongoing",
    when: "Started November 2026",
    summary:
      "A Bengali-first website for a government-aided boys' school, Class 5 to 12, with its own edit panel and software for the school office. The primary school gets its own separate app next.",
    problem:
      "The school's information sat on a government portal page and in office registers. Parents had no simple place to see notices, admissions and timings in Bengali.",
    built: [
      "Website in Bengali by default, with English, built around the school's own seal and history since 1965",
      "Edit panel for notices, photos and pages",
      "Students, classes, staff, attendance, homework and diary, timetable and exams",
      "Fees, library and school events",
    ],
    tech: ["Next.js", "React", "TypeScript", "Neon Postgres", "Vercel"],
    result: "The website is live. The office software is being finished, and the parent corner comes next.",
    href: "https://kishorebharati.vercel.app",
    image: "/projects/kishorebharati.jpg",
    alt: "The Dum Dum Kishore Bharati High School website home page, in Bengali",
  },
  {
    slug: "avocado-tree",
    name: "Avocado Tree",
    group: "Client projects",
    kind: "Website for a digital growth consultancy",
    status: "Live",
    when: "Client website",
    summary:
      "A dark, photography-led website for a digital growth consultancy: the system they sell, their pricing, their articles and a booking call.",
    built: [
      "Pages for their growth system, pricing and articles",
      "A call booking on the website",
      "Built to read as well on a phone as on a laptop",
    ],
    tech: [],
    href: "https://www.avocadotreedigital.com/",
    image: "/work/avocado-tree.png",
    alt: "The Avocado Tree digital consultancy website home page",
  },

  // ---- My own products ---------------------------------------------------
  {
    slug: "halkhata",
    name: "Halkhata",
    group: "My own products",
    kind: "Scan-to-order and credit book for kirana, sweet and street-food shops",
    status: "Live",
    when: "2026",
    summary:
      "Customers scan a QR code at the counter and order without an app or an account. The owner runs orders, a UPI till and the udhaar book from one phone.",
    problem:
      "Orders get lost in family WhatsApp chats, the counter is crowded at peak hours, and credit lives in a paper notebook. Shop owners avoid software that takes a commission, needs an email or needs typing.",
    built: [
      "QR ordering with no app and no sign-up for the customer",
      "Order screen and counter till with UPI QR for the owner",
      "Udhaar (credit) book in English, Bengali or Hindi",
      "New-order alerts on the owner's phone",
      "Stock that cannot go wrong when two orders come in at once",
      "A super admin console to run many shops",
    ],
    tech: ["Next.js", "React", "TypeScript", "Prisma", "Neon Postgres", "Web push", "Vercel"],
    result: "Live with its first real shop. Order numbers are not published.",
    href: "https://halkhata.nexvoratechnologies.co.in",
    image: "/projects/halkhata.jpg",
    alt: "A kirana shop owner pointing at the Halkhata scan-to-order poster on his counter",
  },
  {
    slug: "eduflow",
    name: "EduFlow",
    group: "My own products",
    kind: "Software for coaching, abacus, dance and music centres",
    status: "Live",
    when: "2026",
    summary:
      "Students, monthly fees with a ready UPI QR, attendance, tests, certificates and one-tap WhatsApp reminders, for centres and their franchise head offices.",
    problem:
      "Centre owners collect fees in cash and UPI, chase late payers on WhatsApp from memory, and keep attendance on paper. School software is too big and too costly for them.",
    built: [
      "Students, fees, expenses, attendance, tests and certificates",
      "Monthly fees made automatically, with fee-due, overdue and birthday messages queued each day",
      "One-tap WhatsApp reminders, with no WhatsApp API charges and no payment gateway",
      "Logins for the franchise head office, the centre owner and teachers",
    ],
    tech: ["Next.js", "React", "TypeScript", "Drizzle", "Neon Postgres", "Auth.js", "Vercel"],
    result: "Live with real centres. Centre and student numbers are not published.",
    href: "https://eduflow.nexvoratechnologies.co.in",
    image: "/projects/eduflow.jpg",
    alt: "The EduFlow sign-in screen",
  },
  {
    slug: "healthlocker",
    name: "HealthLocker",
    group: "My own products",
    kind: "Family health records, with consoles for clinics, labs and pharmacies",
    status: "Pilot",
    when: "2026",
    summary:
      "Prescriptions, lab reports, medicines, vaccinations and medical bills for a whole family in one place, with medicine reminders.",
    problem:
      "Family health records are spread across paper, phone photos and hospital portals. Small clinics cannot afford practice software, and not everyone has an email or a card.",
    built: [
      "One record per family member: prescriptions, reports, medicines, vaccinations and expenses",
      "Consoles for clinics, hospitals, labs and pharmacies that write into the patient's record",
      "Sign-in with a username, and payments checked by hand over UPI",
      "Records encrypted, with optional two-step sign-in",
      "Medicine reminders every 30 minutes, and an Android app",
    ],
    tech: ["Next.js", "React", "TypeScript", "Prisma", "Neon Postgres", "Capacitor", "Vercel"],
    result: "Running as a pilot with sample data only. There are no real patients or providers on it yet.",
    href: "https://health-locker-chi.vercel.app",
    image: "/projects/healthlocker.jpg",
    alt: "The HealthLocker home page",
  },
  {
    slug: "dekhao-apna-talent",
    name: "Dekhao Apna Talent",
    group: "My own products",
    kind: "Registrations and payments for a national talent contest",
    status: "Live",
    when: "2026",
    summary:
      "Centres, students, registrations and payments for a national talent contest, run with Mind Mantra Abacus. Every centre owner signs into a panel of their own.",
    built: [
      "Centre and student registration",
      "Payments recorded against each registration",
      "A separate panel for every centre owner",
      "An admin panel to run the whole contest",
    ],
    tech: [],
    href: "https://talent.nexvoratechnologies.co.in",
    image: "/work/dekhao-apna-talent.png",
    alt: "The Dekhao Apna Talent admin panel sign-in screen",
  },
  {
    slug: "paraflow",
    name: "ParaFlow",
    group: "My own products",
    kind: "App for para clubs, community clubs and Puja committees",
    status: "Ongoing",
    when: "Started 2026",
    summary:
      "Members, chanda collection, expenses, Durga Puja sponsors and vendors, and WhatsApp receipts for a club, in one app that works on a phone, in English, Bengali and Hindi.",
    problem:
      "Club money is collected door to door on paper sheets, expenses are approved over the phone, and every new committee starts again from a notebook.",
    built: [
      "Residents and members, stored once even when one person is a member, donor and player",
      "Door-to-door chanda collection, with each collector seeing only their own",
      "Expenses with approval, and one money book for general, Puja, events and sports",
      "Durga Puja: sponsors, vendors and tasks, seen only by the Puja team",
      "Roles for admin, treasurer, secretary, Puja secretary and collectors",
      "Every club's data kept apart from every other club's",
    ],
    tech: ["React", "Vite", "PWA", "Fastify", "PostgreSQL", "Neon", "Vercel"],
    result: "Core modules built. Sports, events, hall bookings and printed receipts come next, before it goes live.",
    image: "/projects/paraflow.jpg",
    alt: "The ParaFlow banner: your club, your community, one simple app",
  },

  {
    slug: "socialpilot",
    name: "SocialPilot AI",
    group: "My own products",
    kind: "Facebook marketing on autopilot, for businesses with several branches",
    status: "Pilot",
    when: "2026",
    summary:
      "Posts written with AI, scheduled and published to Facebook Pages, with reach and enquiries tracked. Built for coaching centres, gyms and play schools where every branch needs to post the same way.",
    built: [
      "Posts written with AI, then scheduled and published to Facebook Pages",
      "Reach and enquiries tracked for each post",
      "An ad suggestion the owner approves before anything runs",
      "Enquiries captured in one place",
    ],
    tech: ["Next.js", "React", "Prisma", "Tailwind"],
    result: "Running with a sample business to show the whole flow.",
    href: "https://socialpilot.nexvoratechnologies.co.in",
    image: "/work/socialpilot.png",
    alt: "The SocialPilot AI home page, showing Facebook page automation",
  },
  {
    slug: "msgflow",
    name: "MsgFlow",
    group: "My own products",
    kind: "Turns WhatsApp orders and enquiries into proper records",
    status: "Ongoing",
    when: "2026",
    summary:
      "Reads the business messages a team already sends on WhatsApp and turns the orders and enquiries in them into proper records, Excel files and reports, then runs the follow-up.",
    problem:
      "Traders keep orders inside WhatsApp groups and scroll back through chats to find one.",
    built: [
      "Messages read and turned into orders and enquiries",
      "Excel files and Google Sheets kept up to date from those records",
      "Follow-ups run automatically",
    ],
    tech: ["Prisma", "AI"],
    result: "Being built. Not in use by a business yet.",
    href: "https://msg-flow.vercel.app/dashboard",
    image: "/work/msgflow.png",
    alt: "The MsgFlow sign-in screen",
  },

  // ---- Built to show what is possible ------------------------------------
  {
    slug: "tirupati-balaji",
    name: "Tirupati Balaji Health Care Group",
    group: "Built to show what is possible",
    kind: "Multi-speciality hospital website (a demonstration, not a client)",
    status: "Live",
    when: "2026",
    summary:
      "A demonstration hospital website, built to show what a multi-speciality hospital could have. It is not a client's site.",
    built: [
      "Departments and doctor profiles",
      "Diagnostics and a photo gallery",
      "Appointment enquiries",
      "Emergency numbers reachable from every page",
    ],
    tech: ["Next.js", "React", "Vercel"],
    href: "https://tirupati-balaji-hospital.vercel.app/",
    image: "/work/tirupati-balaji.png",
    alt: "A demonstration hospital website home page, built to show what is possible",
  },

  // ---- Earlier work ------------------------------------------------------
  {
    slug: "ipi-singapore",
    name: "IPI Singapore",
    group: "Earlier work, before Nexvora",
    kind: "Innovation marketplace portal",
    status: "Live",
    when: "2024 to 2025",
    summary: "The whole front end of an innovation marketplace, built on a headless Drupal back end.",
    built: ["Front end planned and built end to end in Next.js on headless Drupal", "Animation with GSAP"],
    tech: ["React", "Next.js", "Drupal", "Tailwind", "GSAP"],
    href: "https://www.ipi-singapore.org/",
    image: "/projects/ipi-singapore.jpg",
    alt: "The IPI Singapore website",
  },
  {
    slug: "sginnovate",
    name: "SGInnovate",
    group: "Earlier work, before Nexvora",
    kind: "Deep tech ecosystem website, Singapore",
    status: "Live",
    when: "Before Nexvora",
    summary:
      "The website of Singapore's deep tech organisation: its investments, talent programmes, courses, events and a community of more than 190,000 people.",
    built: [
      "Front-end work on the public website",
      "Sections for investments, career development and jobs, events, courses and insights",
    ],
    tech: ["Drupal"],
    href: "https://www.sginnovate.com/",
    image: "/projects/sginnovate.jpg",
    alt: "The SGInnovate website home page",
  },
];
