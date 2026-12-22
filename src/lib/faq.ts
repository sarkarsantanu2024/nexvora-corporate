import { CONTACT } from "@/lib/site";

// The questions people actually ask on WhatsApp before they agree to anything.
// Answers are kept to what is true and already promised elsewhere on the page —
// nothing here should be a claim we cannot keep on a bad week.
export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "I don't know what I need. Can I still message you?",
    a: "Yes. That is the normal way this starts. Tell me what your business does and what you want a customer to be able to do: see your products, book a slot, order something, find your shop. I will work out the rest and tell you what I think you need, and what you do not.",
  },
  {
    q: "How much will it cost?",
    a: "Every website is one of three plans, each a one-time website price plus a monthly payment. Care is ₹6,999 plus ₹399 a month: a one-page website, 4 social media posts a month, backups and unlimited small changes, with the hosting and the yearly domain renewal paid from the plan. Grow is ₹14,999 plus ₹999 a month: five pages, a contact form and your own edit panel, plus 8 social media posts, Google Business Profile updates, festival banners and a small local Facebook ad every month. Enterprise is ₹24,999 plus ₹1,499 a month: the Grow website as a phone app your customers install from a link, with 12 posts, 2 print designs a month, a lead generation campaign and full business management software. Small jobs run from ₹299. Anything bigger, like an online shop or an app, gets its own number. You will know that number before any work starts.",
  },
  {
    q: "Can I change my website myself?",
    a: "Yes, on the Grow and Enterprise plans. A Login button on your website opens a private edit panel that matches your website section by section. You can change text, photos, prices, phone number, address and social links any time, and hide a section you have no content for yet. The design stays protected, so nothing can break. On the Care plan, just WhatsApp me the change: small changes are unlimited.",
  },
  {
    q: "What does the business management software do?",
    a: "It comes with the Enterprise plan. You and your staff log in from your own website and see one simple screen for the business: customers, payments, bills, earnings, profit and loss, and a monthly or yearly report you can save as PDF. The screens change with the kind of business: a coaching centre sees students, batches and fees; a shop sees items, stock and bills; a clinic sees patients and appointments. It is made for a phone and for someone who has never used software before. One tap opens WhatsApp with a ready-made reminder for anyone who owes you money.",
  },
  {
    q: "My job is very small. Will you even take it?",
    a: "Yes, and there is a whole price band for it: ₹299 to ₹5,999. A poster, a visiting card, a brochure, a flex or sunpack board, social media post designs, a Facebook page or YouTube channel set up, a quotation or bill format, an Excel sheet that calculates, a QR-code menu page, a digital visiting card, or your existing website made into a phone app. Design prices are for the design only: if you want it printed and delivered, send me the quantity and your pincode and I will tell you the total. Most small jobs come back in one to three days, the simplest ones the same day. A lot of people start here before they ask me about a website, which is a sensible way to do it.",
  },
  {
    q: "How does the payment work?",
    a: "Websites: 50% in advance, and the rest when your website is ready. The monthly payment starts the day your website goes live. Small jobs are paid when you are happy with the finished work. Bigger custom work is split into stages, agreed and written down before it starts. Whatever we agree is what you pay. If you ask for something that was not in what we agreed, I tell you what it costs before I build it, and you decide.",
  },
  {
    q: "Will the website be in my name or yours?",
    a: "Your domain, your Google account and your social pages are registered in your name and stay under your control. Your website stays online on my hosting while your plan is paid, and the edit panel and business software run on my servers. A payment gateway, if you ever need one, has its own account rules. If you leave, your domain and all your files and records are handed over to you, without needing my permission.",
  },
  {
    q: "What happens after the website is live? Do I have to pay every month?",
    a: "Yes. The monthly payment is part of every plan and starts on the day your website goes live: ₹399 for Care, ₹999 for Grow, ₹1,499 for Enterprise. It pays for keeping the website online (hosting) and for renewing your domain each year, plus backups, your changes and the posts your plan lists, and on Grow and Enterprise the banners and ads too. You can stop any time with one WhatsApp message. Pay for a year at once and get 2 months free.",
  },
  {
    q: "What happens if I stop paying the monthly amount?",
    a: "The monthly payment is what keeps the website live, so every plan has one. If a payment is 15 days late, the website goes offline until it is paid. If you decide to leave, your domain and all your files are handed over to you.",
  },
  {
    q: "Can we meet face to face?",
    a: "Most of the work runs on phone, WhatsApp and video call, and that keeps your cost down. If you would rather sit across a table, say so and we will find somewhere in Kolkata to meet. Some jobs are better done face to face, and for those I will travel. Whether yours is one of them is my decision, and I will tell you plainly either way. If I do come, you arrange the travel, the stay and the food, and I do not charge extra for the trip itself.",
  },
  {
    q: "Which language can I write to you in?",
    a: "Bengali, Hindi or English, whichever is easiest. A voice note is fine. So is a photograph of something you have written on paper.",
  },
  {
    q: "What if the work takes longer than you said?",
    a: "You hear it from me the same day I know, not after the date has passed. Sometimes a requirement turns out to be harder, or the plan needs changing. If something changes, I will tell you, even when the news is not good.",
  },
  {
    q: "I already have a website. Can you repair it instead?",
    a: "Often, yes. Send me the address and I will tell you honestly whether it is worth repairing or whether rebuilding it will cost you less in the end.",
  },
  {
    q: "Will I get a proper bill?",
    a: `A proper invoice for every job, with the payment terms we agreed written on it. Nexvora is a registered MSME (Udyam ${CONTACT.udyam}) based in Kolkata.`,
  },
];
