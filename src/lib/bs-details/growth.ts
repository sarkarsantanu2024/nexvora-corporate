import type { BsDetail } from "@/lib/business-solutions";

const DETAILS: Record<string, BsDetail> = {
  "business-growth-strategy": {
    summary: "A simple written plan for how your business can find more customers and sell more.",
    intro:
      "Many owners work hard every day but are not sure what to try next: a website, ads, a new product or a new area. We sit with your numbers and your situation and write down a few clear steps. The plan is meant to be followed, not kept in a drawer.",
    points: [
      { title: "We learn your business", body: "A call or meeting to understand what you sell, who buys, where they come from and what is not working." },
      { title: "Where you stand now", body: "A short, honest look at your strengths, your weak points and what nearby competitors do." },
      { title: "A few clear steps", body: "We pick the steps that fit your money and time, for example a Google listing, WhatsApp follow-ups or a new offer." },
      { title: "What to do first", body: "Steps are put in order, with what to do this month and what can wait." },
      { title: "In plain words", body: "You get a short PDF in simple English, Hindi or Bengali. No jargon. Results depend on how the plan is carried out and on many outside things." },
    ],
    goodFor: [
      "A shop owner whose sales have stopped growing",
      "A young person starting a new business in a small town",
      "A family business planning to open a second branch",
    ],
    weNeed: [
      "A short description of your business and what you sell",
      "Rough monthly sales and where customers come from, if you know",
      "What you have already tried",
    ],
    time: "3 to 5 working days after our call",
  },

  "digital-marketing-plan": {
    summary: "A clear plan for which online channels to use, what to post and how much to spend.",
    intro:
      "Facebook, Instagram, Google, WhatsApp, YouTube: it is easy to try everything and get nothing. A digital marketing plan picks the few channels that suit your business and says what to do on each. It helps you stop wasting money and time.",
    points: [
      { title: "Who your customers are", body: "We write down who buys from you, their age, area and what they search for or watch." },
      { title: "The right channels", body: "We pick the two or three channels that fit you best, and say why we left out the others." },
      { title: "What to post and when", body: "Types of posts, how often to post and ideas for the first month." },
      { title: "A sensible ad budget", body: "If ads make sense, we suggest how to start small and what to watch. Ad results are not guaranteed." },
      { title: "How to check if it works", body: "Simple things to track, like enquiries per week, so you know what to keep and what to drop." },
    ],
    goodFor: [
      "A boutique that posts on Instagram but gets few orders",
      "A coaching centre planning admission season promotion",
      "A restaurant opening a new outlet",
      "A home business selling through WhatsApp",
    ],
    weNeed: [
      "Details of your business, products and prices",
      "Links to your current pages or website, if any",
      "How much you can spend each month on marketing, roughly",
    ],
    time: "3 to 5 working days",
  },

  "competitor-analysis": {
    summary: "A clear report on what similar businesses near you or online are doing, and what you can learn.",
    intro:
      "Your customers compare you with others before they buy. Knowing what your competitors charge, offer and say online helps you decide your own prices and offers. We study them and give you a short report you can act on.",
    points: [
      { title: "Who your competitors are", body: "We list the main businesses your customers compare you with, local and online." },
      { title: "Their prices and offers", body: "What they charge, what deals they run and what extras they give, as far as it is publicly visible." },
      { title: "Their online presence", body: "Their website, Google reviews, Facebook and Instagram pages: what works for them and what does not." },
      { title: "Gaps you can use", body: "Things customers want that others are not giving well, where you can stand out." },
      { title: "A short report", body: "A simple PDF with findings and a few suggested actions. Only public information is used." },
    ],
    goodFor: [
      "A new café opening in a busy area",
      "A tuition centre in a town with many tutors",
      "An online seller deciding on prices",
    ],
    weNeed: [
      "Names or links of competitors you know of",
      "Your area or the market you sell in",
      "What you want to find out most",
    ],
    time: "2 to 4 working days",
  },

  "local-business-marketing": {
    summary: "A plan and setup to help people in your area find you, trust you and walk in.",
    intro:
      "Most small businesses get customers from within a few kilometres. Local marketing focuses on those people: the ones searching on Google Maps, asking in local WhatsApp groups or passing your shop. We help you show up in the places your neighbours look.",
    points: [
      { title: "Google Maps listing checked", body: "We check your Google Business Profile for correct name, timings, photos and phone number." },
      { title: "Local WhatsApp promotion", body: "Ready messages and images you can share in local groups and with your saved customers." },
      { title: "Offline and online together", body: "Ideas like a QR code at the counter for reviews, or a pamphlet that sends people to your WhatsApp." },
      { title: "Ask for reviews the right way", body: "A simple way to ask happy customers for Google reviews. We never post fake reviews." },
      { title: "Local ads, if they fit", body: "Advice on small, area-based Facebook or Google ads. Results depend on many things and are not guaranteed." },
    ],
    goodFor: [
      "A medicine shop or clinic in a residential area",
      "A sweet shop in a small town",
      "A gym or yoga centre in the city",
      "A hardware or paint shop near a market",
    ],
    weNeed: [
      "Your shop address and the areas you serve",
      "Photos of your shop and products",
      "Access to your Google Business Profile, if you have one",
    ],
    time: "3 to 5 working days",
    extraCosts: "Ad money, if you choose to run ads, is paid to Facebook or Google. Printing of pamphlets or QR stands is paid to the printer.",
  },

  "social-media-marketing": {
    summary: "We plan, design and post on your Facebook and Instagram pages every month.",
    intro:
      "Regular posts keep your business in front of customers who already follow you, and help new people find you. Most owners do not have time to design and post every week. We do it for you, and you approve the posts before they go up.",
    points: [
      { title: "Monthly post plan", body: "At the start of each month we share what we plan to post, linked to festivals, offers and your products." },
      { title: "Designed posts", body: "Clean, readable designs with your logo and colours, in English, Hindi or Bengali as you need. The number of posts is written in your quotation." },
      { title: "Captions and hashtags", body: "Short, plain captions with a clear message and a WhatsApp or call link." },
      { title: "Posted on time", body: "We schedule and post on your pages, so you do not have to remember." },
      { title: "Monthly summary", body: "A short note on reach, likes and messages, in plain words. Growth is not guaranteed and depends on many things." },
    ],
    goodFor: [
      "A boutique or jewellery shop",
      "A restaurant, café or cloud kitchen",
      "A coaching institute or play school",
      "A salon or spa",
    ],
    weNeed: [
      "Access to your Facebook and Instagram pages",
      "Your logo and product or shop photos",
      "Offers, prices and festival plans for the month",
    ],
    time: "Starts within 3 working days, runs every month",
    extraCosts: "If you want to boost posts or run ads, the ad money is paid to Meta (Facebook and Instagram) directly.",
  },

  "facebook-instagram-setup": {
    summary: "Your business Facebook page and Instagram account set up properly, ready to post.",
    intro:
      "A proper business page looks trustworthy and gives customers your number, address and timings in one place. Many pages are half done, with a wrong category or no profile picture. We set yours up correctly and link the two accounts.",
    points: [
      { title: "Business page created", body: "A Facebook business page with the right name, category, address, timings and phone number." },
      { title: "Instagram business account", body: "Your Instagram set up as a business account and linked to the Facebook page." },
      { title: "Profile and cover images", body: "Your logo sized correctly for the profile, and a simple cover image with your name and what you do." },
      { title: "WhatsApp button", body: "A WhatsApp or call button added, so people can message you from the page." },
      { title: "In your name", body: "You are the owner and main admin. We only stay as an extra admin if you want us to." },
    ],
    goodFor: [
      "A new shop opening this month",
      "A home baker or tailor starting to take orders",
      "A tutor who wants a page separate from a personal profile",
    ],
    weNeed: [
      "Your business name, address, timings and phone number",
      "Your logo or a good photo of the shop",
      "Your personal Facebook login for a few minutes, or to add us as admin",
    ],
    time: "1 to 2 working days",
  },

  "social-media-content-plan": {
    summary: "A ready monthly calendar of what to post, with ideas and captions, for you to post yourself.",
    intro:
      "If you like to post yourself but never know what to say, a content plan solves that. Each month you get a list of post ideas with dates and captions. You or your staff just follow it.",
    points: [
      { title: "A month of post ideas", body: "Ideas for each posting day, mixing products, offers, tips and behind-the-scenes." },
      { title: "Festival and season dates", body: "Local festivals, exam season, wedding season and other dates that matter to your customers." },
      { title: "Ready captions", body: "Short captions written in plain words, in the language your customers use." },
      { title: "Photo and video tips", body: "Simple notes on what photo or short video to take for each post, using your phone." },
      { title: "Easy to follow", body: "Shared as a simple sheet or PDF you can open on your phone. Designs are not included, unless added in the quotation." },
    ],
    goodFor: [
      "A shop owner who posts on Instagram but runs out of ideas",
      "A teacher or coach building a following",
      "A small brand with a staff member handling posts",
    ],
    weNeed: [
      "What you sell and who you sell to",
      "Links to your social media pages",
      "Offers or events planned for the month",
    ],
    time: "Starts within 2 working days, runs every month",
  },

  "google-business-profile": {
    summary: "Your Google Business Profile created or fixed, so you show properly on Google Maps and Search.",
    intro:
      "When someone searches for a shop or service near them, Google shows a map with businesses. Your Google Business Profile is what appears there, with your number, timings, photos and reviews. A complete, correct profile makes it easier for people to call or visit you.",
    points: [
      { title: "Profile created or claimed", body: "We create your profile, or help you claim one that already exists, in your own Google account." },
      { title: "Correct details", body: "Name, category, address, map pin, phone, WhatsApp, timings and services filled in properly." },
      { title: "Photos added", body: "Shop front, inside, products and logo, so people recognise you when they come." },
      { title: "Verification help", body: "We guide you through Google's verification, which may be by phone, video or post. Google decides the method and the time it takes." },
      { title: "Review link", body: "A short link and QR code you can share with customers to ask for reviews." },
    ],
    goodFor: [
      "A clinic or diagnostic lab",
      "A restaurant or sweet shop",
      "A car or bike repair garage",
      "A shop in a village market that does not show on Maps yet",
    ],
    weNeed: [
      "Your business name, address and phone number",
      "A Gmail account in your name",
      "Photos of your shop front, inside and products",
    ],
    time: "1 to 2 working days for setup; Google verification can take a few days to a few weeks",
  },

  "seo-audit": {
    summary: "A check of your website that shows what stops Google from showing it, and what to fix.",
    intro:
      "If your website gets few visitors from Google, there is usually a reason: slow pages, missing titles, broken links or thin content. An SEO audit finds these problems and puts them in a list. You can fix them yourself, give the list to your developer, or ask us.",
    points: [
      { title: "Technical check", body: "Speed, phone friendliness, broken links, missing pages and whether Google can read your pages." },
      { title: "Page check", body: "Titles, descriptions, headings and text on your main pages." },
      { title: "Local check", body: "Whether your Google Business Profile and your address details match across the web." },
      { title: "Competitor look", body: "A quick look at what nearby or similar businesses do that helps them show up." },
      { title: "A clear fix list", body: "Problems sorted by importance, explained in plain words. No ranking is promised." },
    ],
    goodFor: [
      "A business with a website but almost no enquiries from it",
      "A shop owner who paid for SEO before and wants to know what was done",
      "A developer or agency wanting a second opinion",
    ],
    weNeed: [
      "Your website address",
      "The main services and areas you want to be found for",
      "Access to Google Search Console, if you have it",
    ],
    time: "2 to 3 working days",
  },

  "local-seo": {
    summary: "Work on your website and Google listing so people nearby can find you when they search.",
    intro:
      "Local SEO is about searches like \"dentist near me\" or \"cake shop in Barasat\". It mixes your Google Business Profile, your website and your listings on other sites. We set these up properly so you have a fair chance to appear. Rankings depend on many things and are never guaranteed.",
    points: [
      { title: "Google Business Profile", body: "Your profile completed with the right category, services, photos and correct details." },
      { title: "Website pages for your area", body: "Your town and service areas added to your website in a natural way, with your address and map." },
      { title: "Same details everywhere", body: "Your name, address and phone made the same on your website, Google, Justdial and other listings." },
      { title: "Local listings", body: "Your business added to a few trusted directories that people in India use." },
      { title: "Review plan", body: "A simple way to ask real customers for reviews. We never write or buy fake reviews." },
    ],
    goodFor: [
      "A dental or eye clinic",
      "An AC, plumbing or electrical service in the city",
      "A school or coaching centre in a small town",
      "A hotel or lodge near a tourist spot",
    ],
    weNeed: [
      "Your website login and Google Business Profile access",
      "Your exact address and the areas you serve",
      "The main services you want to be found for",
    ],
    time: "5 to 7 working days for the setup; changes in Google results can take several weeks",
  },

  "lead-generation-strategy": {
    summary: "A plan to get more enquiries from interested people, and to follow up so they turn into customers.",
    intro:
      "A lead is a person who has shown interest, like someone who asked a price on WhatsApp. Many businesses get some leads but lose them because no one follows up. We plan where your leads should come from and what happens after they message you.",
    points: [
      { title: "Where leads can come from", body: "We look at Google, Facebook, Instagram, your website, referrals and walk-ins, and pick what suits you." },
      { title: "An offer worth asking about", body: "A clear reason for people to contact you, like a free trial class or a first-visit discount." },
      { title: "A simple way to collect them", body: "A form, a WhatsApp link or a Google Sheet so no enquiry is lost." },
      { title: "Follow-up steps", body: "What to send, and when, after someone asks. Ready message templates included." },
      { title: "What to measure", body: "Simple numbers to track, like enquiries and how many become customers. Results are not guaranteed." },
    ],
    goodFor: [
      "A coaching centre that wants more admission enquiries",
      "A real estate agent or builder",
      "An interior designer or contractor",
      "A tour and travel operator",
    ],
    weNeed: [
      "What you sell and to whom",
      "How you get enquiries now and what happens to them",
      "How much you can spend on ads each month, if any",
    ],
    time: "3 to 5 working days",
  },

  "promotional-campaign": {
    summary: "A planned offer or campaign for a festival, sale or launch, with messages and design ideas ready.",
    intro:
      "Durga Puja, Diwali, Eid, the new year or a shop opening: these are times when people are ready to buy. A planned campaign means your offer, posts, WhatsApp messages and banners are ready before the day, not made in a rush. It helps you make the most of busy seasons.",
    points: [
      { title: "The offer", body: "We help you decide an offer that is simple to understand and makes sense for your margins." },
      { title: "The timeline", body: "What to announce, and when, from a few days before to the last day." },
      { title: "Messages and captions", body: "Ready text for WhatsApp, Facebook and Instagram, in the language your customers use." },
      { title: "Design ideas", body: "What the posters, posts and banners should say and show. Designs can be added to the quotation." },
      { title: "Where to promote", body: "Advice on posts, WhatsApp, local groups, ads or printed material, based on your budget. Sales results are not guaranteed." },
    ],
    goodFor: [
      "A clothing shop planning a Puja sale",
      "A sweet shop for Diwali or Bhai Phonta",
      "A new restaurant opening",
      "A coaching centre for admission season",
    ],
    weNeed: [
      "The festival, event or date",
      "Products or services you want to push",
      "Your budget for ads or printing, if any",
    ],
    time: "2 to 4 working days; plan at least two weeks before the event",
    extraCosts: "Ad money is paid to Facebook or Google, and printing is paid to the printer. We show these before you spend.",
  },

  "online-ads-setup": {
    summary: "Your Facebook, Instagram or Google ad set up correctly, aimed at the right people and area.",
    intro:
      "Online ads can bring enquiries quickly, but a badly set ad burns money fast. We set up the ad account in your name, choose the area and audience, and write the ad. We also show you how to check if it is working. Results depend on many things and are not guaranteed.",
    points: [
      { title: "Ad account in your name", body: "The ad account and payment method are yours. You pay Facebook or Google directly." },
      { title: "The right area and people", body: "We set the location, age and interests to match your real customers, not all of India." },
      { title: "Ad text and image", body: "A clear message with one offer and one action, like WhatsApp or call. Images can be your photos or a simple design." },
      { title: "Sensible budget", body: "We suggest starting small and increasing only if it works. You decide the amount." },
      { title: "How to read the results", body: "We show you where to see clicks, messages and cost, and what those numbers mean." },
    ],
    goodFor: [
      "A shop running a local sale",
      "A coaching centre looking for admissions",
      "A home business selling across India on WhatsApp",
    ],
    weNeed: [
      "What you want to promote and the area to target",
      "Photos or a design for the ad",
      "A debit card, credit card or UPI to pay the ad money",
    ],
    time: "1 to 2 working days; Facebook or Google may take up to a day to approve the ad",
    extraCosts: "The ad money is paid by you directly to Facebook (Meta) or Google. You decide how much, and it is separate from our charge.",
  },
};

export default DETAILS;
