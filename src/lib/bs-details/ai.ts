import type { BsDetail } from "@/lib/business-solutions";

const AI_COSTS =
  "AI usage fees and hosting are paid to those companies, usually every month based on how much it is used. We tell you the expected amount before we start.";

const WA_COSTS =
  "The WhatsApp Business API is paid to Meta or its partner, usually per conversation or message. Hosting is extra too. We tell you the expected amount before we start.";

const DETAILS: Record<string, BsDetail> = {
  "ai-business-solutions": {
    summary: "We find one repeated task in your business and set up AI to do the first part of it for you.",
    intro:
      "Most businesses have one job that eats hours every day, like answering the same questions, writing product details or sorting orders. We look at your work, pick the task where AI can really help, and set it up for you.",
    points: [
      {
        title: "We understand your work first",
        body: "We talk to you on call or WhatsApp and see how the task is done today, step by step.",
      },
      {
        title: "One clear task to start",
        body: "We pick one task where AI saves real time, such as replying to enquiries or writing product descriptions, and tell you plainly what it will and will not do.",
      },
      {
        title: "Set up with your tools",
        body: "We connect it to what you already use, such as WhatsApp, Google Sheets, email or your website.",
      },
      {
        title: "Tested with real examples",
        body: "A person tests it with your real questions and data before you use it, and fixes wrong answers.",
      },
      {
        title: "You stay in control",
        body: "AI does the first draft or the routine part. You or your staff check anything important, like prices, payments or medical advice.",
      },
    ],
    goodFor: [
      "A shop owner who spends evenings replying to the same messages",
      "A coaching centre that writes the same notices and replies to parents",
      "An online seller writing details for many products",
      "A small office that types data from papers into Excel",
    ],
    weNeed: [
      "A short description of the task that takes your time",
      "Examples of the work (messages, documents or sheets)",
      "Access to the tools it should connect to",
    ],
    time: "7 to 10 working days",
    extraCosts: AI_COSTS,
  },

  "ai-chatbot": {
    summary: "A chatbot on your website or WhatsApp that answers common customer questions from your own information.",
    intro:
      "Customers ask the same things every day: timing, price, location, delivery, stock. A chatbot answers these at any hour from the information you give it, and passes the rest to you.",
    points: [
      {
        title: "Trained on your details",
        body: "We feed it your services, prices, timings, address and common questions, so it answers about your business, not general things.",
      },
      {
        title: "Website or WhatsApp",
        body: "We put it on your website, on WhatsApp, or both, depending on where your customers message you.",
      },
      {
        title: "Hands over to a person",
        body: "When it cannot answer or the customer wants to talk to someone, it takes their name and number and alerts you.",
      },
      {
        title: "Your language",
        body: "It can reply in English, Hindi, Bengali or the language your customers use. We test replies in each language you choose.",
      },
      {
        title: "Tested before going live",
        body: "A person tests it with many real questions and fixes wrong or unclear answers before customers see it.",
      },
      {
        title: "Easy to update",
        body: "When prices or timings change, we update its information. How updates are handled is written in your quotation.",
      },
    ],
    goodFor: [
      "A clinic that gets the same questions about doctor timings every day",
      "A school answering admission queries at night",
      "A tour operator asked about packages again and again",
      "A furniture shop getting delivery and price questions",
    ],
    weNeed: [
      "Your list of services, prices and timings",
      "The questions customers ask most often, with your answers",
      "Website login or WhatsApp number to connect",
    ],
    time: "7 to 10 working days",
    extraCosts:
      "AI usage fees, hosting and, for WhatsApp, the WhatsApp Business API are paid to those companies, usually every month. We tell you the expected amount before we start.",
  },

  "whatsapp-automation": {
    summary: "Automatic WhatsApp replies, order confirmations and reminders sent from your business number.",
    intro:
      "If WhatsApp is where your customers talk to you, a lot of typing is the same every day. Automation sends the routine messages for you, so you reply only where a person is needed.",
    points: [
      {
        title: "Welcome and quick replies",
        body: "New customers get a welcome message with a simple menu, like price list, location or talk to us.",
      },
      {
        title: "Order and booking messages",
        body: "When an order or booking is made, the customer gets a confirmation automatically with the details.",
      },
      {
        title: "Reminders",
        body: "Payment due, appointment tomorrow or pickup ready: reminders go out on time without you remembering each one.",
      },
      {
        title: "Official WhatsApp setup",
        body: "We set it up on the official WhatsApp Business API, not on unofficial tools that often get numbers blocked.",
      },
      {
        title: "Tested on your number",
        body: "A person tests every message flow with you before it goes to customers.",
      },
    ],
    goodFor: [
      "A medicine shop taking orders on WhatsApp",
      "A salon or parlour sending appointment reminders",
      "A tuition teacher reminding parents about fees",
      "A gas or water supplier confirming delivery",
    ],
    weNeed: [
      "The WhatsApp number to use (it must not be on the normal WhatsApp app at the same time)",
      "The messages you send most often",
      "Business documents needed for WhatsApp Business API approval",
    ],
    time: "5 to 7 working days (approval from Meta can take longer)",
    extraCosts: WA_COSTS,
  },

  "automated-follow-ups": {
    summary: "Customers who enquired but did not buy get polite follow-up messages on time, without you tracking each one.",
    intro:
      "Many sales are lost simply because nobody followed up. We set up timed messages by WhatsApp, SMS or email, so every enquiry gets a reminder and you can see who replied.",
    points: [
      {
        title: "Follow-up plan",
        body: "We agree with you when and what to send, for example a reminder after 2 days and another after a week.",
      },
      {
        title: "Messages in your words",
        body: "We write short, polite messages in your language. You approve them before anything is sent.",
      },
      {
        title: "Stops when they reply",
        body: "When the customer replies or buys, the follow-ups stop, so nobody is disturbed again and again.",
      },
      {
        title: "One list to check",
        body: "You see in one sheet or dashboard who got which message and who replied, so you call the warm ones.",
      },
      {
        title: "Tested before use",
        body: "A person tests the full flow with sample enquiries before real customers get messages.",
      },
    ],
    goodFor: [
      "A real estate agent with many site visit enquiries",
      "A coaching centre following up after a demo class",
      "A car or bike showroom following up test rides",
      "An interior designer waiting for quotation replies",
    ],
    weNeed: [
      "Where your enquiries come in (WhatsApp, website form, calls written in a sheet)",
      "What you want to say in each follow-up",
      "Access to the WhatsApp, SMS or email account to send from",
    ],
    time: "4 to 6 working days",
    extraCosts:
      "WhatsApp Business API, SMS or email sending fees and hosting are paid to those companies. We tell you the expected amount before we start.",
  },

  "lead-management-automation": {
    summary: "All your enquiries from website, Facebook, WhatsApp and calls collected in one place, with reminders to call back.",
    intro:
      "When enquiries come from many places, some get missed. We bring them into one list, mark who needs a call, and remind you or your staff so no customer is forgotten.",
    points: [
      {
        title: "All enquiries in one list",
        body: "Leads from your website form, Facebook or Instagram ads and WhatsApp land in one Google Sheet or simple dashboard.",
      },
      {
        title: "Instant alert",
        body: "You or your staff get a WhatsApp or email alert the moment a new enquiry comes in.",
      },
      {
        title: "Status for each lead",
        body: "Each lead gets a status like new, called, interested or closed, so you know where each one stands.",
      },
      {
        title: "Call-back reminders",
        body: "If a lead is not updated for a set time, a reminder goes to the person handling it.",
      },
      {
        title: "Simple weekly count",
        body: "See how many enquiries came, from where, and how many turned into sales.",
      },
    ],
    goodFor: [
      "A builder or property dealer running Facebook ads",
      "An education consultant getting enquiries from many sources",
      "A solar panel installer getting calls from nearby villages",
      "A travel agency with two or three staff answering leads",
    ],
    weNeed: [
      "A list of where your enquiries come from today",
      "Names and numbers of staff who should get alerts",
      "Access to your website form, ad account or WhatsApp number",
    ],
    time: "5 to 7 working days",
    extraCosts:
      "Hosting, and the WhatsApp Business API if alerts go by WhatsApp, are paid to those companies. We tell you the expected amount before we start.",
  },

  "workflow-automation": {
    summary: "Repeated office steps, like copying orders, making bills or sending updates, done automatically between your apps.",
    intro:
      "If you or your staff copy the same details from one place to another every day, that work can usually be automated. It saves time and cuts typing mistakes.",
    points: [
      {
        title: "We map the steps",
        body: "We sit with you on call and write down each step of the work, from where it starts to where it ends.",
      },
      {
        title: "Connect your apps",
        body: "We link the apps you already use, such as Google Forms, Sheets, Gmail, WhatsApp or your website, so data moves on its own.",
      },
      {
        title: "Automatic documents and messages",
        body: "For example, a new order can create a bill PDF, save it in a folder and send it to the customer.",
      },
      {
        title: "Alerts when something fails",
        body: "If a step fails, you get a message, so nothing is lost quietly.",
      },
      {
        title: "Tested and explained",
        body: "A person tests the full flow with real examples, and we explain in simple words how it works and what to do if it stops.",
      },
    ],
    goodFor: [
      "A wholesaler copying WhatsApp orders into a register",
      "A school sending fee receipts by hand",
      "A service centre updating customers about repair status",
      "A small office making the same report every week",
    ],
    weNeed: [
      "A step-by-step description or screen recording of how the work is done today",
      "Sample data (orders, forms or sheets)",
      "Access to the apps involved",
    ],
    time: "5 to 10 working days, depending on the number of steps",
    extraCosts:
      "Some automation tools and hosting charge a monthly fee, paid to those companies. We tell you the expected amount before we start.",
  },

  "email-automation": {
    summary: "Automatic emails for welcome, order updates, reminders and newsletters, sent on time from your business email.",
    intro:
      "Email is still how many offices, buyers and online customers expect to hear from you. We set up the emails you send again and again so they go out on their own at the right time.",
    points: [
      {
        title: "Welcome and thank you emails",
        body: "A new customer or sign-up gets a welcome or thank you email automatically.",
      },
      {
        title: "Order and payment updates",
        body: "Order received, payment received, invoice attached: these emails go out when the event happens.",
      },
      {
        title: "Reminders and renewals",
        body: "Emails before a due date, renewal or appointment, sent on the schedule you choose.",
      },
      {
        title: "Simple newsletter setup",
        body: "A clean email template for offers or news, which you can reuse each month.",
      },
      {
        title: "Lands in the inbox",
        body: "We set up your domain email settings properly so your emails are less likely to go to spam, and test them before use.",
      },
    ],
    goodFor: [
      "An online store sending order and shipping emails",
      "A CA or consultant reminding clients of filing dates",
      "A training institute sending course updates",
      "A software or service business with monthly renewals",
    ],
    weNeed: [
      "The business email or domain to send from",
      "The emails you want automated and when they should go",
      "Your logo for the email template",
    ],
    time: "3 to 5 working days",
    extraCosts:
      "Email sending services may charge a monthly fee once you send many emails. That is paid to them, and we tell you the expected amount before we start.",
  },

  "document-processing-automation": {
    summary: "Details from bills, forms, ID cards or PDFs read automatically and filled into your sheet or software.",
    intro:
      "Typing details from papers and PDFs into Excel takes hours and brings mistakes. AI can read these documents and fill in the details, and your staff only check them.",
    points: [
      {
        title: "Reads your documents",
        body: "AI reads scanned papers, photos or PDFs, such as purchase bills, admission forms or delivery challans, and picks out the details you need.",
      },
      {
        title: "Fills your sheet",
        body: "The details go into a Google Sheet, Excel or your software in the right columns.",
      },
      {
        title: "Flags doubtful entries",
        body: "When a document is unclear or a value looks wrong, the row is marked so a person checks it.",
      },
      {
        title: "Files kept in order",
        body: "Each original document is saved and named properly, linked to its row, so you can find it later.",
      },
      {
        title: "Tested on your papers",
        body: "A person tests it on your real documents, including messy ones, before you use it for daily work.",
      },
    ],
    goodFor: [
      "A distributor entering hundreds of purchase bills each month",
      "A school entering admission form details",
      "An accountant handling clients' bills and receipts",
      "A transport company recording challans and slips",
    ],
    weNeed: [
      "10 to 20 sample documents of each type",
      "The sheet or software where the details should go",
      "A list of the fields you need from each document",
    ],
    time: "7 to 12 working days",
    extraCosts: AI_COSTS,
  },

  "custom-ai-assistant": {
    summary: "A private AI assistant for you or your staff that answers from your own documents, rules and price lists.",
    intro:
      "Staff keep asking the owner the same things: rates, rules, how to do a task. A private assistant answers from your own files, so your team gets help even when you are busy.",
    points: [
      {
        title: "Built on your files",
        body: "We load your price lists, product details, rules and how-to notes, so it answers from your information.",
      },
      {
        title: "For your team only",
        body: "Only people you allow can use it, through a login or a private link.",
      },
      {
        title: "Helps with daily writing",
        body: "It can draft quotations, replies, notices or product descriptions in your style, for your staff to check and send.",
      },
      {
        title: "Shows where the answer came from",
        body: "Where possible, it tells which document an answer came from, so staff can check it.",
      },
      {
        title: "Tested and limited",
        body: "A person tests it with real questions. We set it to say it does not know instead of guessing when the answer is not in your files.",
      },
    ],
    goodFor: [
      "A hardware dealer whose staff keep asking rates and stock",
      "A hospital front desk answering questions about procedures",
      "A franchise owner sharing rules with branch staff",
      "A consultant drafting similar reports for many clients",
    ],
    weNeed: [
      "The documents it should know (price lists, manuals, notes)",
      "Common questions your staff ask",
      "Names of the people who should have access",
    ],
    time: "10 to 15 working days",
    extraCosts: AI_COSTS,
  },

  "ai-integration": {
    summary: "AI features added to your existing website, app or software, such as smart search, auto replies or text writing.",
    intro:
      "You do not need a new system to use AI. We add useful AI features to the website, app or software you already have, so your team and customers get the help inside the screens they know.",
    points: [
      {
        title: "We study what you have",
        body: "We look at your current website, app or software and how it stores data, before suggesting anything.",
      },
      {
        title: "Useful features only",
        body: "Examples: product descriptions written from a few words, search that understands normal language, or short summaries of long notes.",
      },
      {
        title: "Your data handled carefully",
        body: "We send only the data the feature needs to the AI service and tell you which service is used.",
      },
      {
        title: "Fits your screens",
        body: "The feature sits inside your existing screens, so staff do not need to learn a new tool.",
      },
      {
        title: "Tested before release",
        body: "A person tests it on a copy of your system first, then we put it live with you.",
      },
    ],
    goodFor: [
      "An online store that wants better product search",
      "A school app that needs short summaries of notices",
      "A CRM or billing software used by a small team",
      "A news or listings website with lots of text",
    ],
    weNeed: [
      "Access to your website, app or code (or the developer who built it)",
      "What you want the AI feature to do",
      "Sample data to test with",
    ],
    time: "7 to 15 working days, depending on your system",
    extraCosts: AI_COSTS,
  },

  "automated-reporting": {
    summary: "Your daily or weekly sales, stock or lead numbers prepared automatically and sent to your WhatsApp or email.",
    intro:
      "Owners often wait for someone to make a report, or never get one. We set up a report that builds itself from your sheets or software and reaches you at a fixed time.",
    points: [
      {
        title: "Numbers you care about",
        body: "We agree on what you want to see, such as sales, payments due, stock running low or new enquiries.",
      },
      {
        title: "Pulled from your data",
        body: "The report reads from your Google Sheet, Excel, billing software or website orders. No retyping.",
      },
      {
        title: "Sent on schedule",
        body: "Daily at night, every Monday morning or month end: the report reaches your WhatsApp or email on time.",
      },
      {
        title: "Easy to read",
        body: "Short tables and simple charts that you can understand on your phone in a minute.",
      },
      {
        title: "Checked against your data",
        body: "A person checks the first reports against your actual records to make sure the numbers match.",
      },
    ],
    goodFor: [
      "A shop owner with two branches who wants daily sales on WhatsApp",
      "A distributor tracking payments due from retailers",
      "A school tracking fee collection each month",
      "A business owner who wants weekly lead counts from ads",
    ],
    weNeed: [
      "Where your data is kept today (sheet, software or website)",
      "The numbers you want to see and how often",
      "The WhatsApp number or email to receive it",
    ],
    time: "4 to 7 working days",
    extraCosts:
      "Hosting, and the WhatsApp Business API if reports go by WhatsApp, are paid to those companies. We tell you the expected amount before we start.",
  },
};

export default DETAILS;
