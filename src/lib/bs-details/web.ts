import type { BsDetail } from "@/lib/business-solutions";

const DETAILS: Record<string, BsDetail> = {
  "business-website-development": {
    summary: "A clean website for your business, kept online and looked after by us every month.",
    intro:
      "When people hear about your business, many of them search for it on their phone first. A simple website shows them what you sell, where you are and how to reach you. The monthly part keeps it online and lets you ask us for changes.",
    points: [
      { title: "One page, four sections", body: "Home, About, Services and Contact on one page. Easy to read on a phone, with nothing extra to get lost in." },
      { title: "WhatsApp, call and map", body: "A WhatsApp button, a call button and your Google Map location. A customer can reach you or find your shop with one tap." },
      { title: "Hosting and domain looked after", body: "The monthly service keeps your website online and renews your domain every year. You do not have to deal with another company." },
      { title: "Changes when you need them", body: "Send us new prices, photos, timings or a new phone number on WhatsApp and we update it. A new section or a new design is charged separately." },
      { title: "Social media posts every month", body: "The monthly service also includes a few ready posts for your Facebook or Instagram page. The exact number is written on the price page." },
      { title: "In your own name", body: "The domain and every account are in your name. If you ever leave, the website address stays yours." },
    ],
    goodFor: [
      "A grocery or medicine shop in a small town",
      "A coaching centre or tuition teacher",
      "A beauty parlour or salon in the city",
      "A local contractor, electrician or plumber",
    ],
    weNeed: [
      "Your business name, address and phone number",
      "Your logo, if you have one",
      "A few photos of your shop, products or work",
      "A short list of what you sell or the services you give",
    ],
    time: "5 to 7 working days after we get your details",
  },

  "website-redesign": {
    summary: "Your old website given a new, clean look that works well on phones.",
    intro:
      "Many websites made a few years ago look old, open slowly or are hard to use on a phone. A redesign keeps your address and your content but gives the site a fresh look. Customers trust a business more when its website looks cared for.",
    points: [
      { title: "We look at your current site", body: "We check what works, what is broken and what is hard to read. Then we tell you plainly what we plan to change." },
      { title: "New layout and design", body: "A clean, simple design with clear headings and buttons. Colours and fonts match your logo and your shop." },
      { title: "Made for phones first", body: "Most of your visitors use a phone. Every page is checked on a small screen before you see it." },
      { title: "Your content carried over", body: "We move your text, photos and contact details into the new design. We fix spelling and tidy long paragraphs on the way." },
      { title: "Same web address", body: "Your website stays on the same domain, so old links and your Google listing keep working." },
    ],
    goodFor: [
      "A hotel or homestay with a website that looks dated",
      "A school whose old site does not open well on phones",
      "A shop owner whose website was made by a relative years ago",
    ],
    weNeed: [
      "Your website address and login (or your old developer's contact)",
      "Any new photos, prices or text you want added",
      "One or two websites you like the look of, if you have them",
    ],
    time: "5 to 10 working days, depending on the number of pages",
    extraCosts: "If your current hosting or domain needs renewing, that is paid to the hosting or domain company. We show you the amount before you pay.",
  },

  "landing-page-development": {
    summary: "A single page made for one offer, one product or one event, with a clear way to contact you.",
    intro:
      "A landing page is one page with one job: get the visitor to call, WhatsApp or fill a form. It is useful when you run an ad, launch a new product or announce an admission or sale. It keeps the message short so people act on it.",
    points: [
      { title: "One clear message", body: "The page talks about one thing only, like your Diwali offer or new batch admission. Nothing pulls the visitor away." },
      { title: "Strong contact buttons", body: "WhatsApp, call or a short form, placed where the visitor sees them without searching." },
      { title: "Fast on mobile data", body: "Light images and simple code, so the page opens quickly even on a weak phone signal." },
      { title: "Ready for ads", body: "The page can be used as the link in a Facebook, Instagram or Google ad. We can add tracking so you see how many people visited." },
      { title: "Written in plain words", body: "We write or tidy the text so a customer understands the offer in a few seconds. English, Hindi or Bengali, as you need." },
    ],
    goodFor: [
      "A coaching centre announcing new admissions",
      "A shop running a festival sale",
      "A doctor or clinic starting a health camp",
      "A small brand launching one new product",
    ],
    weNeed: [
      "What the offer or event is, with dates and prices",
      "Photos of the product, place or people",
      "The phone or WhatsApp number where enquiries should go",
    ],
    time: "2 to 4 working days",
    extraCosts: "If you want it on your own domain and do not have one, the domain and hosting are paid to those companies. We tell you the cost first.",
  },

  "portfolio-website": {
    summary: "A simple website that shows your work, your skills and how to contact you.",
    intro:
      "A portfolio website is your work shown in one place, with a link you can share. Photographers, designers, tutors, makeup artists and job seekers use it to look serious and get more enquiries. It is easier to send one link than twenty photos on WhatsApp.",
    points: [
      { title: "Your best work up front", body: "A clean gallery or list of projects, with short notes on each. Visitors see what you can do in a few seconds." },
      { title: "About you", body: "A short section on who you are, your experience and what you offer. Written in simple words." },
      { title: "Easy to contact", body: "WhatsApp, call and email buttons, plus links to your Instagram, YouTube or LinkedIn." },
      { title: "Looks good on phones", body: "Most people will open your link on a phone, so the layout is made for that first." },
      { title: "A link you can share", body: "Put it on your visiting card, Instagram bio or job application." },
    ],
    goodFor: [
      "A wedding photographer or videographer",
      "A freelance designer or architect",
      "A makeup artist or mehendi artist",
      "A student or fresher applying for jobs",
    ],
    weNeed: [
      "Photos or files of your best work",
      "A few lines about yourself and what you do",
      "Your contact details and social media links",
    ],
    time: "3 to 5 working days",
    extraCosts: "A domain name and hosting, if you want your own web address, are paid to those companies. We show you the cost before you buy.",
  },

  "ecommerce-website": {
    summary: "An online shop where customers see your products, add them to a cart and pay online.",
    intro:
      "An e-commerce website lets people buy from you without coming to the shop or messaging you for every item. They see photos and prices, choose what they want and pay by UPI or card. You get the order with their address and phone number.",
    points: [
      { title: "Product pages", body: "Each product gets photos, price, sizes or colours and a short description. Customers can search or browse by category." },
      { title: "Cart and checkout", body: "Customers add items, enter their address and pay. They can also choose cash on delivery if you allow it." },
      { title: "Online payment", body: "UPI, cards and net banking through a payment gateway like Razorpay or Cashfree, set up in your name." },
      { title: "Orders in one place", body: "You see every order, mark it packed or sent, and keep the customer's details for next time." },
      { title: "You can add products", body: "We show you how to add new products and change prices yourself, so you do not wait for us." },
      { title: "Works well on phones", body: "Most of your buyers will order from a phone. The whole shop is tested on a small screen." },
    ],
    goodFor: [
      "A saree or clothing shop that already sells on WhatsApp",
      "A home baker or pickle maker shipping across India",
      "A handicraft maker from a village selling to city buyers",
      "A small electronics or mobile accessories shop",
    ],
    weNeed: [
      "Your product list with prices",
      "Clear photos of each product",
      "Your bank and business details for the payment gateway",
      "Your delivery areas and delivery charges",
    ],
    time: "15 to 25 working days, depending on the number of products",
    extraCosts: "Domain, hosting and payment gateway fees are paid to those companies. Courier charges are separate. We show you all of these before you pay.",
  },

  "web-application-development": {
    summary: "A custom online tool for your business, made for the way you actually work.",
    intro:
      "A web application is software that opens in a browser, like a booking system, a student record system or an order tracker. It is useful when Excel sheets and WhatsApp groups are no longer enough. You and your staff log in from any phone or computer.",
    points: [
      { title: "We understand your work first", body: "We talk to you about what you do every day and where time is lost. Then we write down what the tool will and will not do." },
      { title: "Logins for you and your staff", body: "Each person gets a login. You decide who can see or change what." },
      { title: "Screens made for the job", body: "Forms, lists and reports for your exact work, like bookings, fees, stock or job cards. No extra buttons you will never use." },
      { title: "Your data kept safe", body: "Data is stored online with backups. You can download it in Excel when you need it." },
      { title: "Tested before handover", body: "We try every screen with real examples before you start using it. Then we show you and your staff how to use it." },
    ],
    goodFor: [
      "A school or coaching centre keeping student and fee records",
      "A repair shop tracking jobs and customer phones",
      "A travel agent managing bookings",
      "A small factory or wholesaler tracking orders",
    ],
    weNeed: [
      "A clear description of the work you want the tool to handle",
      "Sample forms, Excel sheets or registers you use now",
      "Names of the people who will use it and what each one does",
    ],
    time: "3 to 6 weeks, depending on the size of the tool; the exact time is in the quotation",
    extraCosts: "Hosting, database and any paid services (like SMS or email sending) are paid to those companies. We tell you the expected monthly cost before we start.",
  },

  "responsive-website": {
    summary: "Your website fixed so it looks right and works well on phones, tablets and computers.",
    intro:
      "Many older websites look fine on a computer but break on a phone: text is tiny, buttons overlap, pictures go off the screen. Most of your visitors use a phone, so this makes them leave. We fix the layout so the site works on every screen size.",
    points: [
      { title: "We check every page on a phone", body: "We open your site on small and large screens and list what is broken." },
      { title: "Layout fixed for small screens", body: "Text, images, menus and tables are adjusted so they fit and are easy to read." },
      { title: "Buttons easy to tap", body: "Call, WhatsApp and menu buttons are made big enough for a thumb." },
      { title: "Your design kept", body: "We keep your colours, content and look. Only the parts that break on phones are changed." },
    ],
    goodFor: [
      "A business whose website was made only for computers",
      "A school or college site that is hard to use on phones",
      "A shop owner whose customers complain the site does not open properly",
    ],
    weNeed: [
      "Your website address",
      "Login details or access to the website files",
      "Screenshots of problems you have noticed, if any",
    ],
    time: "2 to 5 working days, depending on the number of pages",
  },

  "pwa-development": {
    summary: "Your website made into a phone app that customers install from a link, no Play Store needed.",
    intro:
      "A PWA lets a customer add your website to their phone like an app, with your logo on the home screen. It opens fast and feels like an app, without going through the Play Store. It is a good step before spending on a full mobile app.",
    points: [
      { title: "Install from a link", body: "Customers tap a link or a button on your website and the app goes on their home screen with your logo." },
      { title: "Opens like an app", body: "It opens full screen, without the browser bar, so it feels like a proper app." },
      { title: "Fast to open", body: "Main pages are saved on the phone, so they open quickly even on slow mobile data." },
      { title: "Works with your website", body: "The app is your website, so any change you make on the site shows in the app too." },
      { title: "Clear about what it is", body: "It is not a Play Store app. Most Android phones install it easily; on iPhones it is added from the Share menu, and we tell your customers how." },
    ],
    goodFor: [
      "A school that wants parents to open notices like an app",
      "A restaurant or sweet shop with regular customers who order often",
      "A coaching centre sharing notes and timetables",
    ],
    weNeed: [
      "Your website address and access to it",
      "Your logo in good quality",
      "The app name you want under the icon",
    ],
    time: "3 to 5 working days",
  },

  "website-speed-optimisation": {
    summary: "Your slow website made faster, so visitors do not leave before it opens.",
    intro:
      "If a website takes too long to open, many people close it and go to the next shop on Google. Slow sites usually have very large photos, too many plugins or poor hosting. We find what is slowing yours down and fix it.",
    points: [
      { title: "Speed check first", body: "We test your site on phone and computer and note what is slow. You get a short list of problems in plain words." },
      { title: "Photos made lighter", body: "Large photos are resized and compressed so they load fast but still look clear." },
      { title: "Clean up extra code", body: "Unused plugins, scripts and old files are removed or switched off where it is safe." },
      { title: "Before and after test", body: "We run the same test after the work so you can see the change yourself." },
      { title: "Honest advice on hosting", body: "If your hosting is the real problem, we tell you, and suggest options. Results depend on your hosting and how the site was built." },
    ],
    goodFor: [
      "A WordPress site that takes ages to open",
      "An online shop with many heavy product photos",
      "A hotel or resort site full of large gallery images",
    ],
    weNeed: [
      "Your website address",
      "Admin login or hosting access",
      "A backup, or permission for us to take one before we start",
    ],
    time: "2 to 4 working days",
    extraCosts: "If your hosting needs upgrading, that is paid to the hosting company. We only suggest it if it is truly needed.",
  },

  "website-seo": {
    summary: "Your website set up properly so Google can read it and show it to people searching.",
    intro:
      "SEO means making your website easy for Google to understand. We fix page titles, descriptions, headings and other basic settings so your pages have a fair chance to appear in search. Where you show up depends on many things, including your competitors, so we do not promise rankings.",
    points: [
      { title: "Page titles and descriptions", body: "Each page gets a clear title and description with words your customers actually search, like your service and your town." },
      { title: "Headings and text fixed", body: "We tidy headings and add plain text where pages have only images, so Google can read them." },
      { title: "Image names and alt text", body: "Photos get proper names and short descriptions, which also helps people using screen readers." },
      { title: "Google Search Console", body: "We connect your site to Google Search Console in your name, and submit your pages so Google knows they exist." },
      { title: "Basic problems fixed", body: "Broken links, missing pages and duplicate titles are found and corrected." },
    ],
    goodFor: [
      "A clinic or diagnostic centre that wants to be found in its area",
      "A local service business like AC repair or pest control",
      "A shop that has a website but gets no visits from Google",
    ],
    weNeed: [
      "Your website address and admin login",
      "The main services or products you want to be found for",
      "The towns or areas you serve",
    ],
    time: "3 to 5 working days; Google can take several weeks to notice the changes",
  },

  "domain-and-hosting": {
    summary: "Help to buy, connect or move your domain and hosting, with everything kept in your name.",
    intro:
      "A domain is your website address, and hosting is where the website lives online. Many people get stuck choosing a plan, connecting the two or setting up email. We do it with you, and make sure the accounts are in your name, not ours.",
    points: [
      { title: "Choosing the right name", body: "We help you pick a short domain name that is easy to say and spell, and check if it is free." },
      { title: "Buying in your name", body: "The domain and hosting are bought in your name with your email. You own them, and you can see the bills." },
      { title: "Connecting everything", body: "We point the domain to your website, set up the security lock (SSL) and check that it opens correctly." },
      { title: "Business email, if you want it", body: "We can set up an email like info@yourshop.in through your hosting or Google Workspace." },
      { title: "Moving from an old provider", body: "If your domain is with someone else, we help you move it into your own account." },
    ],
    goodFor: [
      "A new business that has never bought a domain",
      "Someone whose old web person has the domain in his own name",
      "A shop that wants a proper business email address",
    ],
    weNeed: [
      "The business name and a few name ideas",
      "Your email address and phone number for the accounts",
      "Old login details, if you are moving an existing domain",
    ],
    time: "1 to 2 working days; moving a domain from another company can take up to a week",
    extraCosts: "The domain, hosting and any business email are paid directly to those companies. The price depends on the name and the plan you pick, and we show it before you buy.",
  },

  "website-maintenance": {
    summary: "We keep your website updated, backed up and working, every month.",
    intro:
      "A website needs regular care, like a shop needs cleaning. Software updates, backups and small fixes stop problems before they hit you. You message us on WhatsApp when something needs changing, and we handle it.",
    points: [
      { title: "Regular backups", body: "Your website is backed up, so it can be brought back if something goes wrong." },
      { title: "Updates and security", body: "Plugins, themes and software are kept up to date where your site uses them, to close known security holes." },
      { title: "Checks that it is online", body: "We check that your site opens and the contact buttons and forms still work." },
      { title: "Small fixes", body: "Broken links, a button that stopped working or a page that looks wrong are fixed as part of the plan. Bigger work is quoted separately." },
      { title: "WhatsApp support", body: "Message us when something looks wrong. We tell you what happened in plain words." },
    ],
    goodFor: [
      "A business owner who has no time to look after the website",
      "A school or institute whose site must stay online",
      "An online shop that cannot afford to be down",
    ],
    weNeed: [
      "Your website address",
      "Admin login and hosting access",
      "A WhatsApp number to reach you",
    ],
    time: "Starts within 2 working days, runs every month",
    extraCosts: "Hosting and domain renewal are paid to those companies, unless your plan with us already covers them.",
  },

  "website-content-updates": {
    summary: "Small changes to your website done for you: text, prices, photos or timings.",
    intro:
      "Prices change, timings change, new products come in. If you do not know how to change your website, it slowly goes out of date and customers get wrong information. Send us the change on WhatsApp and we put it on the site.",
    points: [
      { title: "Send it on WhatsApp", body: "Send the new text, price or photo in a message. No forms to fill." },
      { title: "Text and price changes", body: "We change prices, phone numbers, timings, addresses or any written content you send." },
      { title: "Photo changes", body: "We add or swap photos, and resize them so the site stays fast." },
      { title: "Checked before and after", body: "We check spelling and that the change looks right on a phone before we tell you it is done." },
    ],
    goodFor: [
      "A restaurant changing its menu prices",
      "A coaching centre adding a new batch timing",
      "A shop adding new arrivals before a festival",
    ],
    weNeed: [
      "The exact change you want, in a message or photo",
      "Website login, the first time only",
    ],
    time: "Usually within 1 working day",
  },
};

export default DETAILS;
