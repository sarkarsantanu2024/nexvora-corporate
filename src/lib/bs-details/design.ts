import type { BsDetail } from "@/lib/business-solutions";

const PRINT_NOTE =
  "Printing is paid separately to the printer. WhatsApp us the quantity and your pincode and we will tell you the total before anything is printed.";

const DETAILS: Record<string, BsDetail> = {
  "logo-design": {
    summary: "A clear logo for your business, with files ready for your signboard, cards, website and WhatsApp.",
    intro:
      "Your logo is the mark people remember when they see your shop board, bag or WhatsApp photo. A simple, clean logo makes even a small business look settled and trusted.",
    points: [
      {
        title: "A few first ideas",
        body: "We send you a few different logo ideas based on your business name and what you sell. You pick the one you like.",
      },
      {
        title: "Changes on your choice",
        body: "We adjust colour, font and shape on the idea you picked. The number of change rounds is written in your quotation.",
      },
      {
        title: "Works big and small",
        body: "We check the logo on a signboard size and on a small WhatsApp profile photo, so it stays clear in both.",
      },
      {
        title: "All the files you need",
        body: "You get PNG files for phone and web, a print-ready PDF, and the source file. The files are yours.",
      },
      {
        title: "Colour and black versions",
        body: "You get a colour version and a plain black or white version for stamps, rubber seals and photocopies.",
      },
    ],
    goodFor: [
      "A new grocery shop in a small town getting its first signboard",
      "A home baker selling cakes on Instagram and WhatsApp",
      "A coaching centre that wants a proper look on its banners",
      "A small transport or courier business painting its vans",
    ],
    weNeed: [
      "Your business name, exactly as it should be written",
      "What you sell and who your customers are",
      "Any colours you like or want to avoid",
      "A photo of any old logo or board, if you have one",
    ],
    time: "3 to 5 working days",
  },

  "business-card-design": {
    summary: "A neat visiting card with your name, number and logo, ready to send to any printer.",
    intro:
      "A visiting card is still the first thing many customers keep in their wallet or pin near the phone. A clean card with the right details makes it easy for them to call you again.",
    points: [
      {
        title: "Front and back design",
        body: "We design both sides: your logo and name on one side, phone, WhatsApp, address and services on the other.",
      },
      {
        title: "Easy to read",
        body: "We keep the phone number big and clear, so an older customer can read it without glasses.",
      },
      {
        title: "QR code if you want",
        body: "We can add a QR code for your WhatsApp, Google Maps location, website or UPI.",
      },
      {
        title: "Print-ready file",
        body: "You get a print-ready PDF with the correct size and margins, plus a PNG to share on WhatsApp. The source file is yours too.",
      },
      {
        title: "Checked before you print",
        body: "A person checks every number, spelling and email on the card before we send the final file.",
      },
    ],
    goodFor: [
      "A plumber or electrician who leaves cards at every house he visits",
      "A doctor or lawyer opening a new chamber",
      "A sales person who meets shop owners every day",
      "A hardware shop that hands a card with every bill",
    ],
    weNeed: [
      "Name, designation and business name",
      "Phone, WhatsApp, email and address",
      "Your logo, if you have one",
    ],
    time: "1 to 2 working days",
    extraCosts: PRINT_NOTE,
  },

  "letterhead-design": {
    summary: "A proper letterhead for your quotations, bills and letters, usable in Word and for printing.",
    intro:
      "When you send a quotation or letter on a clean letterhead, the other side takes it more seriously. It also saves you from typing your address and number again every time.",
    points: [
      {
        title: "Header and footer",
        body: "Your logo and name sit at the top. Address, phone, email and GST number go at the bottom or top, as you like.",
      },
      {
        title: "Word file you can type in",
        body: "We give you a Word file with the letterhead set, so you can type a quotation or letter and print it from your own computer.",
      },
      {
        title: "Print-ready version",
        body: "You also get a print-ready PDF if you want to print letterhead pads at a press.",
      },
      {
        title: "Matches your other material",
        body: "We use the same colours and fonts as your logo and visiting card, so everything looks like one business.",
      },
    ],
    goodFor: [
      "A contractor who sends quotations to offices and builders",
      "A school that writes notices and certificates to parents",
      "A CA or tax consultant sending letters to clients",
      "A small factory replying to dealer enquiries",
    ],
    weNeed: [
      "Your logo",
      "Business name, full address, phone, email and GST number if any",
      "A sample letter you send today, if you have one",
    ],
    time: "1 to 2 working days",
    extraCosts: PRINT_NOTE,
  },

  "brochure-design": {
    summary: "A folded brochure that explains your products or services clearly, ready for print and WhatsApp.",
    intro:
      "A brochure answers the questions customers ask again and again: what you do, what it includes and how to contact you. You can hand it over at the counter or send it as a PDF on WhatsApp.",
    points: [
      {
        title: "Layout that fits your content",
        body: "We suggest a size and fold, such as a tri-fold or a two-page leaflet, based on how much you need to say.",
      },
      {
        title: "Text cleaned up",
        body: "We tidy your text into short headings and points so a customer can read it in a minute.",
      },
      {
        title: "Your photos placed well",
        body: "We use your product or shop photos. If photos are missing, we can use suitable stock photos and tell you which ones are stock.",
      },
      {
        title: "Print and phone versions",
        body: "You get a print-ready PDF for the press and a lighter PDF that opens fast on WhatsApp. The source file is yours.",
      },
      {
        title: "Changes as agreed",
        body: "You check the draft and ask for changes. The number of revision rounds is written in your quotation.",
      },
    ],
    goodFor: [
      "A nursing home explaining its services and doctors",
      "A tour operator listing packages for Puja holidays",
      "A school sharing admission details with parents",
      "A farm equipment dealer in a district town",
    ],
    weNeed: [
      "The text or points you want to include",
      "Your logo and contact details",
      "Product or shop photos, if you have them",
    ],
    time: "3 to 5 working days",
    extraCosts: PRINT_NOTE,
  },

  "company-profile-design": {
    summary: "A clean multi-page company profile PDF that you can send to buyers, offices and tenders.",
    intro:
      "Big buyers, offices and tender departments often ask for a company profile before they talk business. A tidy PDF that shows who you are, what you do and past work makes that first step easier.",
    points: [
      {
        title: "Clear page plan",
        body: "We plan the pages: about you, services or products, past work, clients if you can share them, and contact details.",
      },
      {
        title: "Your content put in order",
        body: "You send rough notes or an old profile. We arrange it into short sections that are easy to read.",
      },
      {
        title: "Photos and work samples",
        body: "We place your site photos, product photos or certificates neatly so they support what you say.",
      },
      {
        title: "PDF for email and WhatsApp",
        body: "You get a PDF that is light enough to send on WhatsApp and email, plus a print-ready version and the source file.",
      },
      {
        title: "Checked by a person",
        body: "Names, numbers and spellings are checked before delivery. We only use facts you give us.",
      },
    ],
    goodFor: [
      "A civil contractor applying for government or private tenders",
      "A garment maker sending details to new buyers",
      "An IT or service firm pitching to offices",
      "A security agency meeting housing societies",
    ],
    weNeed: [
      "Your business details and the services or products you offer",
      "Photos of your work, site or products",
      "Certificates, registrations and client names you are allowed to show",
    ],
    time: "4 to 7 working days",
    extraCosts: PRINT_NOTE,
  },

  "product-catalogue-design": {
    summary: "A product catalogue with photos, names and details that shops and customers can browse on phone or paper.",
    intro:
      "A catalogue lets a buyer see all your items in one place without calling you for each one. Dealers and retailers can forward it on WhatsApp, so more people see your items.",
    points: [
      {
        title: "Products arranged by type",
        body: "We group items into sections, such as by category, size or price range, so a buyer finds things fast.",
      },
      {
        title: "Same layout on every page",
        body: "Each product gets a photo, name, code and short details in the same place, so the catalogue looks neat.",
      },
      {
        title: "Photo cleanup",
        body: "We crop and brighten your product photos and can remove plain backgrounds where needed.",
      },
      {
        title: "Phone and print files",
        body: "You get a PDF that is easy to send on WhatsApp and a print-ready PDF. The source file is yours so items can be updated later.",
      },
      {
        title: "Contact on every page",
        body: "Your WhatsApp number or order details go on the pages, so a buyer can order the moment they see something.",
      },
    ],
    goodFor: [
      "A saree or garment wholesaler sending new stock to retailers",
      "A furniture maker showing designs to customers",
      "A hardware or sanitary supplier with many item codes",
      "A handicraft group selling at fairs and online",
    ],
    weNeed: [
      "Product photos",
      "A list of product names, codes and details (an Excel sheet or even a notebook photo is fine)",
      "Your logo and contact details",
    ],
    time: "5 to 10 working days, depending on the number of products",
    extraCosts: PRINT_NOTE,
  },

  "posters-and-banners": {
    summary: "Eye-catching posters and banners for your shop, event or offer, ready for flex printing.",
    intro:
      "A banner outside your shop or a poster at the local market tells people about your offer before they walk in. It needs to be read from a distance in a few seconds.",
    points: [
      {
        title: "Readable from far",
        body: "We keep the main line big and short, like the offer or opening date, so people can read it while passing.",
      },
      {
        title: "Correct size for printing",
        body: "Tell us the size in feet or inches. We set the file to that size so the flex or vinyl prints sharp.",
      },
      {
        title: "Your photos and logo",
        body: "We use your logo, shop photo or product photos to make it look like your business.",
      },
      {
        title: "Files for print and WhatsApp",
        body: "You get a print-ready file for the flex printer and a small version to share on WhatsApp and Facebook. The source file is yours.",
      },
    ],
    goodFor: [
      "A shop announcing a grand opening or a Durga Puja sale",
      "A coaching centre putting up admission banners near schools",
      "A village fair or sports event organiser",
      "A restaurant showing a new thali or offer",
    ],
    weNeed: [
      "The text and offer you want on it",
      "The size you will print, if you know it",
      "Your logo and any photos",
    ],
    time: "1 to 2 working days",
    extraCosts: PRINT_NOTE,
  },

  "social-media-creatives": {
    summary: "A set of 5 post designs for Facebook, Instagram and WhatsApp in your business colours.",
    intro:
      "Regular posts keep your business in front of local customers. Five ready designs let you post through the week without making each one yourself on the phone.",
    points: [
      {
        title: "Five separate designs",
        body: "You get 5 post designs. Each can be about a product, an offer, a tip or a customer message.",
      },
      {
        title: "Right size for each app",
        body: "We make square posts for Facebook and Instagram, and can give a tall version for WhatsApp Status and Stories.",
      },
      {
        title: "Your look every time",
        body: "We use your logo, colours and fonts so people start to recognise your posts.",
      },
      {
        title: "Short caption ideas",
        body: "With each design we can give a short caption you can copy and paste while posting.",
      },
      {
        title: "Files are yours",
        body: "You get the image files to post anytime. The editable source files are included.",
      },
    ],
    goodFor: [
      "A boutique showing new arrivals every week",
      "A gym or yoga class sharing timings and offers",
      "A clinic posting health tips for local families",
      "A sweet shop posting daily specials",
    ],
    weNeed: [
      "What each of the 5 posts should be about",
      "Product or shop photos",
      "Your logo and contact details",
    ],
    time: "2 to 3 working days",
  },

  "festival-designs": {
    summary: "A festival greeting or offer design with your logo, ready to post or print before the day.",
    intro:
      "Customers notice which shops wish them on Diwali, Eid, Durga Puja, Poila Baisakh or Christmas. A good greeting or offer post on the right day keeps your name in their mind.",
    points: [
      {
        title: "Made for the festival",
        body: "The design fits the festival you choose, with suitable colours and a short greeting or offer line.",
      },
      {
        title: "Your logo and number",
        body: "Your logo, shop name and WhatsApp number go on it, so every forward brings your name along.",
      },
      {
        title: "Language of your choice",
        body: "The text can be in English, Hindi, Bengali or the language your customers read. We check spelling with you.",
      },
      {
        title: "Ready before the day",
        body: "Send the request a few days early and you will have it before the festival morning.",
      },
      {
        title: "Post and print sizes",
        body: "You get a post size for WhatsApp and Facebook. A print size can be made too if you want a poster.",
      },
    ],
    goodFor: [
      "A jewellery shop wishing customers on Dhanteras and Akshaya Tritiya",
      "A grocery store announcing a Diwali or Eid offer",
      "A school wishing parents on Independence Day",
      "A local leader or club greeting people on Durga Puja",
    ],
    weNeed: [
      "The festival and the date",
      "Any offer or message you want on it",
      "Your logo and contact details",
    ],
    time: "1 working day (send it a few days before the festival)",
  },

  "menu-card-design": {
    summary: "A clear menu card for your restaurant, cafe or stall, ready for print and to share on WhatsApp.",
    intro:
      "A good menu helps customers decide fast and helps them notice your best items. You can also share it as a photo or PDF for home delivery orders on WhatsApp.",
    points: [
      {
        title: "Dishes in clear sections",
        body: "We group items into sections like starters, main course, rolls or sweets, with prices easy to read.",
      },
      {
        title: "Veg and non-veg marks",
        body: "We add the green and red marks and any notes such as spice level or serves two.",
      },
      {
        title: "Fits your size",
        body: "Single page, folded card, table tent or wall board: we design to the size you will use.",
      },
      {
        title: "Print and WhatsApp files",
        body: "You get a print-ready PDF and a phone-friendly image for WhatsApp orders. The source file is yours, so prices can be changed later.",
      },
    ],
    goodFor: [
      "A dhaba on the highway",
      "A cafe or bakery in a city market",
      "A roll and chowmein stall taking phone orders",
      "A sweet shop with a long list of items",
    ],
    weNeed: [
      "Your list of items and prices (a photo of the old menu is fine)",
      "Your logo and contact number",
      "Photos of dishes, if you want them on the menu",
    ],
    time: "2 to 3 working days",
    extraCosts: PRINT_NOTE,
  },

  "presentation-design": {
    summary: "Clean, easy-to-follow slides for your meeting, pitch, class or project.",
    intro:
      "Crowded slides lose the room. We turn your notes into simple slides with one idea per page, so you can talk and people can follow.",
    points: [
      {
        title: "Your content in order",
        body: "You send your notes or an old deck. We arrange it into a clear flow from start to end.",
      },
      {
        title: "Fewer words per slide",
        body: "We cut long text into short points and move the details to your speaking notes.",
      },
      {
        title: "Charts and simple visuals",
        body: "Numbers you give us become simple charts or tables. We do not add numbers you have not given.",
      },
      {
        title: "File you can edit",
        body: "You get a PowerPoint or Google Slides file you can change yourself, plus a PDF copy to share.",
      },
      {
        title: "Changes as agreed",
        body: "You check the draft and ask for changes. The number of revision rounds is written in your quotation.",
      },
    ],
    goodFor: [
      "A small business owner meeting a bank for a loan",
      "A college student presenting a final year project",
      "A trainer or teacher taking a class",
      "A startup pitching to an investor or a buyer",
    ],
    weNeed: [
      "Your notes, outline or old presentation",
      "Your logo and colours, if any",
      "Any charts, numbers or photos to include",
    ],
    time: "2 to 4 working days",
  },

  "branding-kit": {
    summary: "A set of matching designs for your business: logo use, colours, cards, letterhead and social media look.",
    intro:
      "When your board, card, bill and WhatsApp posts all look different, customers do not connect them to one business. A branding kit puts the same look on all of them.",
    points: [
      {
        title: "Colours and fonts fixed",
        body: "We fix your main colours and fonts and write them down on one page, so anyone who designs for you later uses the same.",
      },
      {
        title: "Logo usage sheet",
        body: "A simple sheet showing how to use your logo on light and dark backgrounds, and what not to do with it.",
      },
      {
        title: "Visiting card and letterhead",
        body: "Matching visiting card and letterhead designs, with print-ready files.",
      },
      {
        title: "Social media look",
        body: "A profile photo, a cover image and a post layout you can reuse for Facebook, Instagram and WhatsApp.",
      },
      {
        title: "All source files",
        body: "Every file is handed over to you, including the editable source files. The exact list of items is written in your quotation.",
      },
    ],
    goodFor: [
      "A new restaurant or cafe getting ready to open",
      "A family business that is opening a second branch",
      "A clinic or diagnostic centre that wants one look across all papers",
      "A small brand selling packed food or spices",
    ],
    weNeed: [
      "Your logo, or tell us if you need one made",
      "Business name, contact details and what you sell",
      "Photos of your current board, card or packaging, if any",
    ],
    time: "7 to 10 working days",
    extraCosts: PRINT_NOTE,
  },
};

export default DETAILS;
