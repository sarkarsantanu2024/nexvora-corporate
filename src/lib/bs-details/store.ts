import type { BsDetail } from "@/lib/business-solutions";

const DETAILS: Record<string, BsDetail> = {
  "online-store-development": {
    summary: "Your own online shop with products, cart, UPI and card payments, cash on delivery and an order panel.",
    intro:
      "An online store lets people see your products, order and pay any time, without calling you. It is your own shop on the internet, not a listing on someone else's marketplace. You decide prices and offers.",
    points: [
      { title: "Products and categories", body: "Each product gets photos, price, sizes or weights and stock. Customers can search and filter." },
      { title: "Cart and checkout", body: "Customers add items, enter their address and choose UPI, card or cash on delivery." },
      { title: "Order panel for you", body: "You see every new order, mark it packed or delivered, and get a message when an order comes in." },
      { title: "Works well on phones", body: "Most buyers shop from phones, so the store is built for small screens first and tested on them." },
      { title: "Your data, your store", body: "You own the store, the product list and the customer data. We hand over every login." },
      { title: "Tested before launch", body: "We place test orders and payments end to end before the store goes live." },
    ],
    goodFor: [
      "A saree shop that wants buyers from other states",
      "A grocery shop taking orders on WhatsApp that wants a proper system",
      "A home baker selling cakes in her town",
      "A handicraft maker from a village selling across India",
    ],
    weNeed: [
      "Product list with prices (an Excel sheet or photos of a register is fine)",
      "Product photos",
      "Your logo, shop name and delivery areas",
      "Bank details for the payment gateway account",
    ],
    time: "2 to 4 weeks",
    extraCosts:
      "Domain, hosting and payment gateway fees (Razorpay, PhonePe and others charge a small cut per payment) are paid by you to those companies, not to us.",
  },

  "product-catalogue-setup": {
    summary: "We add your products to your website or store, with names, prices, photos and categories.",
    intro:
      "You may have a store already but no time to fill it. Or your products sit in a register, a Tally list or a WhatsApp gallery. We put them in your store neatly, so customers can find them.",
    points: [
      { title: "From your list to the store", body: "We take your Excel, register photos or price list and enter each product." },
      { title: "Sorted into categories", body: "Products are grouped the way your customers look for them, such as by type, brand or price." },
      { title: "Photos fitted", body: "Photos are cropped and sized the same, so the store looks tidy and loads fast." },
      { title: "Sizes, weights and stock", body: "Options like size, colour, weight and stock count are set where your store supports them." },
      { title: "Checked before handover", body: "We go through the store on a phone and fix spelling, prices and missing photos." },
    ],
    goodFor: [
      "A hardware shop with hundreds of items and no time to type",
      "A clothing store moving from WhatsApp to a website",
      "A medical supply distributor setting up a product list",
    ],
    weNeed: [
      "Your product list with prices",
      "Product photos, or permission to use the maker's photos",
      "Login to your store or website",
    ],
    time: "2 to 5 working days, depending on how many products",
  },

  "product-descriptions": {
    summary: "Clear, honest product descriptions for 10 products, written so buyers understand what they get.",
    intro:
      "A good description answers the buyer's questions before he asks: size, material, use, care. That means fewer calls and fewer returns. We write short descriptions in plain words for your products.",
    points: [
      { title: "Based on your facts", body: "We write from the details you give us. We do not add features the product does not have." },
      { title: "What buyers ask", body: "Size, weight, material, how to use and how to care for it, in short lines." },
      { title: "Easy to read on phones", body: "Short paragraphs and a few clear points, not a wall of text." },
      { title: "Search friendly", body: "We use the words people actually type, so the product is easier to find on Google and in your store." },
      { title: "Checked by a person", body: "We use AI tools to help draft, and a person checks each description against your details." },
    ],
    goodFor: [
      "A spice seller listing products on his own store",
      "A furniture shop with only names and prices online",
      "A handloom weaver selling on a marketplace",
    ],
    weNeed: [
      "Product names, photos and key details (size, material, use)",
      "Anything special about your products or your shop",
      "English, Hindi or Bengali: which language you want",
    ],
    time: "1 to 2 working days for 10 products",
  },

  "online-ordering-system": {
    summary: "Customers order from your menu or product list online, and orders reach you on one screen.",
    intro:
      "Taking orders on phone calls and WhatsApp means missed messages and wrong orders. An online ordering system lets customers pick items, add notes and send the order. You see it clearly with name, address and total.",
    points: [
      { title: "Simple order page", body: "Customers see your items with prices, choose quantity and send the order from their phone." },
      { title: "Pickup or delivery", body: "Customers choose home delivery or pickup, and you can set delivery areas and minimum order." },
      { title: "Pay online or on delivery", body: "Customers pay by UPI or card, or choose cash on delivery if you allow it." },
      { title: "Order alerts", body: "You get each new order on your phone, with a WhatsApp or email alert where possible." },
      { title: "Your order list", body: "A panel shows today's orders, what is pending and what is done. The data is yours." },
    ],
    goodFor: [
      "A restaurant taking home delivery orders on calls",
      "A kirana store with regular WhatsApp customers",
      "A sweet shop taking festival orders in advance",
      "A dairy taking daily milk orders in a small town",
    ],
    weNeed: [
      "Your menu or product list with prices",
      "Delivery areas and timings",
      "Your phone number and email for order alerts",
    ],
    time: "1 to 2 weeks",
    extraCosts:
      "Hosting, domain and payment gateway fees (charged per payment by Razorpay, PhonePe or similar) are paid by you to those companies.",
  },

  "qr-menu-system": {
    summary: "A QR code on each table that opens your menu on the customer's phone, easy for you to update.",
    intro:
      "Printed menus get dirty and go out of date when prices change. With a QR menu the customer scans a code on the table and sees your menu on his phone. You change a price or item in minutes, without reprinting.",
    points: [
      { title: "Menu on the phone", body: "Your items, prices and photos in clear sections, easy to read on any phone." },
      { title: "QR codes to print", body: "We give you print-ready QR codes for tables, counter and takeaway bags." },
      { title: "Easy updates", body: "You or we can change prices, add items or mark something out of stock." },
      { title: "Veg and non-veg marks", body: "Green and red marks, spice level or other notes where you want them." },
      { title: "Tested in your shop", body: "We scan the codes on different phones to make sure they open fast." },
    ],
    goodFor: [
      "A family restaurant changing prices every few months",
      "A roadside dhaba that wants a cleaner look",
      "A cafe in the city with a long drinks menu",
      "A sweet shop showing its daily items",
    ],
    weNeed: [
      "Your current menu (a photo is fine)",
      "Your logo and shop name",
      "Food photos, if you want them shown",
    ],
    time: "2 to 4 working days",
    extraCosts: "Printing the QR stands or stickers is paid to your printer.",
  },

  "digital-business-catalogue": {
    summary: "A neat digital catalogue of your products or services, easy to share on WhatsApp and email.",
    intro:
      "Instead of sending 30 photos one by one, send one link or one PDF. A digital catalogue shows your products with photos, prices and contact details. Customers can browse it and forward it to others.",
    points: [
      { title: "All products in one place", body: "Photos, names, prices or price ranges, sorted into sections." },
      { title: "Link or PDF", body: "You get a web link, a PDF, or both, whichever suits how you share." },
      { title: "Order buttons", body: "A WhatsApp or call button so the customer can ask or order straight from the catalogue." },
      { title: "Made for phones", body: "Pages are sized to read easily on a phone screen." },
      { title: "Checked for mistakes", body: "We check prices, spellings and phone numbers against what you gave us." },
    ],
    goodFor: [
      "A wholesale trader sending rates to shopkeepers",
      "A furniture maker in a small town showing his designs",
      "A gift shop sharing festival items on WhatsApp groups",
    ],
    weNeed: [
      "Product list with prices",
      "Product photos",
      "Your logo, address and WhatsApp number",
    ],
    time: "3 to 5 working days",
  },

  "online-payment-integration": {
    summary: "We add UPI, card and net banking payments to your website or app, and test them with real payments.",
    intro:
      "Customers want to pay online in a few taps. We connect a payment gateway such as Razorpay, PhonePe or Cashfree to your website or app, so money comes into your bank account.",
    points: [
      { title: "Choosing a gateway", body: "We help you pick a gateway that suits your business and help with the sign-up steps." },
      { title: "Connecting it", body: "We add the payment step to your checkout, booking or fee page." },
      { title: "Success and failure handled", body: "Orders are marked paid only when the payment is confirmed. Failed payments show a clear message." },
      { title: "Tested end to end", body: "We test in test mode first, then make a small real payment to check money reaches you." },
      { title: "Your account, your money", body: "The gateway account is in your name. Money goes straight to your bank, never through us." },
    ],
    goodFor: [
      "A coaching centre collecting fees online",
      "A shop website that only takes cash on delivery today",
      "A clinic taking advance payment for appointments",
    ],
    weNeed: [
      "Access to your website or app",
      "Business and bank details for the gateway sign-up (you fill them in)",
      "Your gateway login, if you already have one",
    ],
    time: "2 to 5 working days, after the gateway approves your account",
    extraCosts:
      "The payment gateway (Razorpay, PhonePe, Cashfree or others) charges a fee on each payment. That fee is theirs, not ours.",
  },

  "inventory-management": {
    summary: "A simple system to track your stock, so you know what is in hand and what to reorder.",
    intro:
      "Counting stock by hand or in a register takes time and mistakes creep in. An inventory system keeps count as goods come in and go out. You see low stock early and stop losing sales.",
    points: [
      { title: "Stock in and out", body: "Record purchases and sales, and the stock count updates on its own." },
      { title: "Low stock alerts", body: "Set a minimum for each item and see a list of what to reorder." },
      { title: "Works on phone and computer", body: "Check stock from the shop counter, the godown or home." },
      { title: "Staff logins", body: "Give staff their own login with only the parts they need." },
      { title: "Reports and Excel export", body: "See stock value, fast and slow items, and download reports to Excel." },
      { title: "Your data stays yours", body: "You own all the stock data, and can download it any time." },
    ],
    goodFor: [
      "A hardware shop with hundreds of items",
      "A medicine distributor tracking batches",
      "A clothing store with sizes and colours",
      "A small factory tracking raw material",
    ],
    weNeed: [
      "Your item list, with current stock if you have it",
      "How you buy and sell today (a short call is enough)",
      "Who in your team will use it",
    ],
    time: "2 to 4 weeks",
    extraCosts: "Hosting and domain are paid by you to those companies.",
  },

  "order-management": {
    summary: "One place to see every order, from new to packed to delivered, so nothing is missed.",
    intro:
      "When orders come from WhatsApp, calls, the website and walk-ins, some get lost. An order management system puts them all in one list. Everyone in the team sees what is pending and what is done.",
    points: [
      { title: "All orders in one list", body: "Add orders from any source, or bring them in on their own from your website." },
      { title: "Clear status", body: "Mark each order as new, packed, sent or delivered. Filter by date or status." },
      { title: "Customer and payment details", body: "Name, phone, address, paid or cash on delivery, all on the order." },
      { title: "Bills and slips", body: "Print a bill or packing slip for each order." },
      { title: "Staff access", body: "Each staff member gets a login and sees only what they need." },
      { title: "You own the data", body: "All order data is yours and can be downloaded to Excel any time." },
    ],
    goodFor: [
      "A home food business taking many WhatsApp orders a day",
      "A printing press tracking jobs for many customers",
      "An online seller packing orders from two places",
    ],
    weNeed: [
      "How orders come in today, and the steps until delivery",
      "Your bill format, if you want bills printed",
      "Names of staff who will use it",
    ],
    time: "2 to 4 weeks",
    extraCosts: "Hosting and domain are paid by you to those companies.",
  },

  "customer-management": {
    summary: "Keep all your customers, their orders and follow-ups in one place, instead of in your phone.",
    intro:
      "Customer details often live in a phone contact list, a diary and old WhatsApp chats. A customer management system keeps them together. You know who bought what, who owes money and whom to call back.",
    points: [
      { title: "Customer list", body: "Name, phone, address, notes and what they bought, all on one page per customer." },
      { title: "Follow-up reminders", body: "Set a date to call back, and see today's follow-ups when you open the app." },
      { title: "Dues and history", body: "See past orders and any amount pending for each customer." },
      { title: "Import your old list", body: "We bring in your existing contacts from Excel or your phone." },
      { title: "Your customers stay yours", body: "You own the data. It is not shared or sold, and you can download it any time." },
    ],
    goodFor: [
      "An insurance agent keeping track of renewals",
      "A tuition centre following up with parents",
      "A wholesale trader tracking dues from shops",
      "A builder keeping in touch with flat buyers",
    ],
    weNeed: [
      "Your current customer list, in any form",
      "What you want to note for each customer",
      "Who in your team will use it",
    ],
    time: "1 to 3 weeks",
    extraCosts: "Hosting and domain are paid by you to those companies.",
  },

  "business-process-improvement": {
    summary: "We look at how your daily work is done and suggest simpler, faster ways using tools you can manage.",
    intro:
      "Many small businesses lose hours every day on repeated work: writing the same bill twice, searching old chats, counting stock by hand. We sit with you, see how things are done now, and suggest what to change.",
    points: [
      { title: "See how you work now", body: "We talk to you and your staff, on a call or in person in Kolkata, and note each step." },
      { title: "Find the slow spots", body: "We point out where time is lost, where mistakes happen and what is done twice." },
      { title: "Simple suggestions", body: "We suggest practical fixes, often free tools like Google Sheets or WhatsApp Business, before anything costly." },
      { title: "A written plan", body: "You get a short plan in plain words: what to change, in what order, and what it may cost." },
      { title: "Help to set it up", body: "If you want, we set up the changes too, quoted separately." },
    ],
    goodFor: [
      "A shop owner who spends every evening on accounts",
      "A small clinic with long waiting and lost files",
      "A distributor managing orders on paper",
    ],
    weNeed: [
      "An hour of your time to explain your daily work",
      "Samples of bills, registers or sheets you use",
      "The main problem you want solved",
    ],
    time: "3 to 7 working days for the plan",
  },

  "digital-business-setup": {
    summary: "We help set up the basic online tools your business needs: email, WhatsApp Business, Google listing, UPI QR and more.",
    intro:
      "Starting out online can feel confusing. Which apps, which accounts, in whose name? We help you set up the basics properly, in your name, so you are ready to take customers online.",
    points: [
      { title: "WhatsApp Business", body: "Profile, catalogue, quick replies and away message set up on your number." },
      { title: "Google Business Profile", body: "Your shop on Google Maps with address, hours and photos, so people nearby can find you." },
      { title: "Business email", body: "An email address with your own name, like info@yourshop.in, if you have a domain." },
      { title: "UPI and payment QR", body: "Help getting a business UPI QR from your bank or app, ready to display." },
      { title: "Everything in your name", body: "All accounts are made in your name with your phone and email. We hand over every password." },
    ],
    goodFor: [
      "A new shop opening next month",
      "A village grocery that wants to take orders on WhatsApp",
      "A home tutor starting to take students online",
      "A small trader who has never used any online tool",
    ],
    weNeed: [
      "Your business name, address and phone number",
      "Your logo and a few shop photos, if you have them",
      "Access to your phone for OTPs while we set things up",
    ],
    time: "2 to 4 working days",
    extraCosts:
      "Domain and business email plans, if you choose them, are paid by you to those companies.",
  },
};

export default DETAILS;
