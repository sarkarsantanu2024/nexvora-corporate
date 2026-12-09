import type { BsDetail } from "@/lib/business-solutions";

const DETAILS: Record<string, BsDetail> = {
  "business-proposal": {
    summary: "A clear, neat proposal that tells a customer what you will do, by when, and for how much.",
    intro:
      "A proposal is the document you send before a customer says yes. A clean one shows you are serious and makes it easy for them to agree. We write it from your details and set it out in a simple, professional layout.",
    points: [
      { title: "Written from your details", body: "You tell us the work, the customer and your price. We turn it into plain, polite sentences." },
      { title: "Scope and timeline", body: "What you will do, what is not included, and the dates. This avoids arguments later." },
      { title: "Price and payment terms", body: "Your rates, advance and balance, set out in a small table the customer can read in one look." },
      { title: "Your name and logo", body: "Your business name, logo, address and contact number on every page." },
      { title: "Word and PDF files", body: "You get a Word file to change for the next customer, and a PDF to send on WhatsApp or email." },
    ],
    goodFor: [
      "A contractor sending a quote for a building or interior job",
      "A caterer bidding for a wedding or office order",
      "A small supplier writing to a school or a company",
      "A freelancer offering a service to a new client",
    ],
    weNeed: [
      "What the work is and who it is for",
      "Your price and payment terms",
      "Your logo and contact details",
      "An old proposal or sample, if you have one",
    ],
    time: "1 to 2 working days",
  },

  "business-plan": {
    summary: "A written plan for your business: what you sell, who buys, what it costs and how you will earn.",
    intro:
      "A business plan puts your idea on paper in an order others can follow. Banks, partners and family members who invest often ask for one. It also helps you think through costs before you spend money.",
    points: [
      { title: "About the business", body: "What you sell, where, and who your customers are, in plain words." },
      { title: "Market and competition", body: "Who else sells the same thing near you or online, and how you are different." },
      { title: "Costs and money needed", body: "Setup cost, monthly expenses and how much money you need to start or grow, from the figures you give us." },
      { title: "Income and profit estimate", body: "A simple month-by-month or year-by-year estimate in Excel, built on your own numbers. It is an estimate, not a promise." },
      { title: "Plan of work", body: "What you will do first, next and later, with rough dates." },
      { title: "Editable files", body: "Word and Excel files you can update, plus a PDF to share or print." },
    ],
    goodFor: [
      "Someone starting a shop, cafe or small factory",
      "A trader who wants to show a plan to a partner or investor",
      "A young person applying for a government startup scheme",
      "A family business planning a second branch",
    ],
    weNeed: [
      "Your business idea in your own words",
      "Expected costs: rent, stock, staff, machines",
      "Your expected sales or prices",
      "The format, if a bank or scheme has given one",
    ],
    time: "3 to 5 working days",
  },

  "company-profile": {
    summary: "A short company profile in PDF that tells new customers who you are and what you do.",
    intro:
      "A company profile is a few pages about your business that you send when someone asks \"tell me about your company\". Big buyers, tenders and new clients often want one. It saves you explaining the same thing again and again.",
    points: [
      { title: "About you", body: "When you started, what you do and where you work, written in short paragraphs." },
      { title: "Products and services", body: "Your main products or services, each with a line or two and a photo if you have one." },
      { title: "Work done and clients", body: "Past jobs or clients you name, with photos you send. We do not add anything you have not given us." },
      { title: "Contact page", body: "Address, phone, WhatsApp, email, website and map location on the last page." },
      { title: "Your colours and logo", body: "A clean layout in your brand colours so it looks the same as your card and website." },
      { title: "PDF for sharing", body: "A light PDF that opens easily on a phone, plus a print version if you want copies." },
    ],
    goodFor: [
      "A manufacturer sending details to a new dealer",
      "A contractor applying for a tender or a vendor list",
      "A transport or security agency meeting a company",
      "A small firm that keeps being asked for a profile",
    ],
    weNeed: [
      "Details about your business and services",
      "Your logo and some good photos",
      "Names of clients or past work you are happy to show",
    ],
    time: "2 to 4 working days",
    extraCosts: "If you want printed copies, the printing press charges you directly.",
  },

  "project-report": {
    summary: "A project report with costs, income estimate and loan details, in the format your bank asks for.",
    intro:
      "Banks and loan schemes ask for a project report before they give a business loan. It shows what you will buy, what it costs, and how you will pay the loan back. We prepare it from your figures in a clear, standard layout.",
    points: [
      { title: "Project details", body: "What the business is, where it is, and who runs it." },
      { title: "Cost of project", body: "Machines, furniture, stock and other costs listed with amounts from your quotations." },
      { title: "Means of finance", body: "How much is your own money and how much is the loan." },
      { title: "Income and repayment estimate", body: "Expected sales, expenses and loan repayment worked out in Excel from your numbers." },
      { title: "Bank or scheme format", body: "If your bank or a scheme like PMEGP or Mudra gives a format, we follow it." },
      { title: "Word, Excel and PDF", body: "Editable files so changes asked by the bank can be made quickly, plus a PDF to submit." },
    ],
    goodFor: [
      "A trader who needs a bank loan project report",
      "A young person applying under a government loan scheme",
      "A village shop owner buying a machine on loan",
      "A small unit owner expanding with a term loan",
    ],
    weNeed: [
      "Quotations for machines, items or work",
      "Your expected sales and monthly costs",
      "Loan amount and your own contribution",
      "The bank's or scheme's format, if any",
    ],
    time: "2 to 4 working days",
  },

  "pdf-creation": {
    summary: "Your content turned into a clean, readable PDF that looks right on a phone and in print.",
    intro:
      "Many documents look messy when sent as photos or loose Word files. A proper PDF keeps the layout the same on every phone and computer. We set your content into a tidy PDF that is easy to read and share.",
    points: [
      { title: "Clean layout", body: "Proper headings, spacing and page numbers so the reader does not get lost." },
      { title: "Your name and logo", body: "Business name or logo at the top or bottom of the pages, if you want it." },
      { title: "Photos and tables", body: "Your photos and tables placed neatly, not stretched or cut off." },
      { title: "Small file size", body: "Kept light so it sends quickly on WhatsApp and email." },
      { title: "Source file too", body: "You also get the Word file so you can change the text later." },
    ],
    goodFor: [
      "A shop sending a rate list or price list",
      "A coaching centre sharing a notice or form",
      "A society or club sending rules to members",
      "Anyone with photos of papers that need to look neat",
    ],
    weNeed: [
      "Your text, typed or as photos of the pages",
      "Any photos or logo to include",
    ],
    time: "Same day to 1 working day",
  },

  "powerpoint-presentation": {
    summary: "A neat PowerPoint deck with your points, photos and numbers, ready to show at a meeting.",
    intro:
      "A good presentation helps you explain your business, product or idea in a meeting without long talks. We turn your notes into clear slides with short text and good pictures. You can change the slides yourself later.",
    points: [
      { title: "Your points, shorter", body: "We cut long paragraphs into short lines that people can read from across the room." },
      { title: "One look throughout", body: "Same fonts and colours on every slide, in your brand colours if you have them." },
      { title: "Charts and tables", body: "Your numbers shown as simple charts or tables instead of long lists." },
      { title: "Photos and icons", body: "Your own photos, or suitable free photos and icons where you have none." },
      { title: "Editable PowerPoint and PDF", body: "The PowerPoint file to present and edit, and a PDF to send before the meeting." },
    ],
    goodFor: [
      "A business owner meeting a buyer or a bank",
      "A startup showing its idea to investors",
      "A sales person presenting a product to dealers",
      "A manager giving a monthly review to the team",
    ],
    weNeed: [
      "Your points or notes, even rough ones",
      "Logo, photos and any figures to show",
      "How many slides you want, roughly",
    ],
    time: "2 to 3 working days",
  },

  "excel-reports-dashboards": {
    summary: "An Excel sheet that adds up your figures and shows sales, stock or expenses at a glance.",
    intro:
      "Many businesses keep figures in a notebook or in messy sheets. A well-made Excel file does the adding for you and shows totals, month-wise numbers and simple charts. You type the daily entries, the sheet does the rest.",
    points: [
      { title: "Entry sheet", body: "A simple page where you or your staff type each day's sales, purchases or expenses." },
      { title: "Formulas set for you", body: "Totals, balances and month-wise sums work by themselves, so you do not use a calculator." },
      { title: "Summary page", body: "One page that shows the main numbers and small charts: this month, last month, best items." },
      { title: "Locked formulas", body: "Formula cells are protected so nobody deletes them by mistake." },
      { title: "Short how-to", body: "A few plain lines inside the file that explain how to use it." },
    ],
    goodFor: [
      "A shop owner tracking daily sales and expenses",
      "A small distributor following stock and dues",
      "A school office keeping fee records",
      "A manager who needs a monthly report for the owner",
    ],
    weNeed: [
      "What you want to track and see",
      "Your current notebook pages or old sheets",
      "A sample report you like, if any",
    ],
    time: "2 to 4 working days",
  },

  "data-organisation": {
    summary: "Your scattered lists and files sorted into one clean, searchable sheet or folder.",
    intro:
      "Customer numbers in one phone, stock list in a notebook, bills in WhatsApp chats. We collect this into one place and arrange it so you can find things in seconds.",
    points: [
      { title: "Collect in one place", body: "We put your lists and files together into one Excel or Google Sheet, or a clean folder set." },
      { title: "Remove repeats", body: "Duplicate names and numbers are found and removed." },
      { title: "Same format everywhere", body: "Dates, phone numbers and names written the same way, so sorting and searching work." },
      { title: "Sorted and filtered", body: "Columns set up so you can sort by name, area, date or amount." },
      { title: "Folder naming", body: "If it is files, we name and group them so you know what is where." },
    ],
    goodFor: [
      "A shop owner with customer numbers spread across phones",
      "A tuition teacher with student details in many lists",
      "A small office with files spread across folders",
      "A dealer whose stock list is in several notebooks",
    ],
    weNeed: [
      "Your current files, sheets or photos of lists",
      "How you want to search or sort the data",
    ],
    time: "1 to 3 working days, depending on the amount of data",
  },

  "data-entry": {
    summary: "Your paper records or photos typed into Excel or Word, neat and checked.",
    intro:
      "Typing hundreds of entries takes your time away from the shop or office. Send us the pages, we type them into a clean sheet or document. Names and numbers are checked against what you sent.",
    points: [
      { title: "Typed from your pages", body: "We type from paper, photos, PDFs or handwritten registers." },
      { title: "Proper columns", body: "Each item goes into the right column, so the sheet can be sorted and added up." },
      { title: "Checked by a person", body: "Names, numbers and amounts are read back against your pages before delivery." },
      { title: "Formatted for use", body: "Headings, borders and widths set so it prints and reads well." },
      { title: "Your choice of file", body: "Excel, Google Sheets or Word, as you need." },
    ],
    goodFor: [
      "A shop typing an old customer register into Excel",
      "A school office entering student lists",
      "A clinic putting patient contact lists on computer",
      "A society entering member details and dues",
    ],
    weNeed: [
      "Clear photos or scans of the pages",
      "The columns you want, or a sample sheet",
    ],
    time: "1 to 2 working days for most jobs; large jobs are given a date first",
  },

  "letters-and-emails": {
    summary: "A clear, polite letter or email written for you, in the right tone and format.",
    intro:
      "Some letters matter: a complaint to a company, a request to a bank, a notice to a tenant. We write it in correct, simple English (or Bengali or Hindi) so it is understood the first time.",
    points: [
      { title: "Right format", body: "Date, address, subject and sign-off set out the way offices expect." },
      { title: "Clear and polite", body: "Your point is said plainly and politely, without long or hard words." },
      { title: "Facts from you", body: "Names, dates and amounts are taken from what you tell us and checked." },
      { title: "Your letterhead", body: "If you have a letterhead, the letter is set on it." },
      { title: "Word and PDF", body: "A Word file to change or print, and a PDF to send." },
    ],
    goodFor: [
      "A shop owner writing to a bank or supplier",
      "A landlord sending a notice to a tenant",
      "A small business replying to a customer complaint",
      "Someone writing to a municipality or electricity office",
    ],
    weNeed: [
      "What the letter is about and who it goes to",
      "Names, dates and any reference numbers",
      "Your letterhead, if you have one",
    ],
    time: "Same day to 1 working day",
  },

  "quotation-invoice-formats": {
    summary: "Ready formats for quotations and bills with your name, logo, GST and auto totals.",
    intro:
      "Hand-written bills and quotes look rough and take time. We make you a quotation and an invoice format in Excel or Word. You fill in the items and the totals work by themselves.",
    points: [
      { title: "Your details on top", body: "Business name, logo, address, phone and GST number, if you have one." },
      { title: "Item table", body: "Rows for item, quantity, rate and amount, with the total worked out for you." },
      { title: "Tax and discount", body: "GST and discount lines added if you need them, with the right formulas." },
      { title: "Terms and bank details", body: "Payment terms, validity and your bank or UPI details at the bottom." },
      { title: "Easy to reuse", body: "Clear the old entries and fill the next one. Save each bill as PDF to send." },
    ],
    goodFor: [
      "A small shop that writes bills by hand",
      "A contractor sending quotes on WhatsApp",
      "A caterer or decorator giving event estimates",
      "A freelancer who needs a simple invoice",
    ],
    weNeed: [
      "Your business details, logo and GST number if any",
      "A sample of your current bill or quote",
      "Any terms you always write",
    ],
    time: "1 to 2 working days",
  },

  "document-conversion": {
    summary: "Files changed from one format to another, PDF to Word, photo to text, with layout fixed.",
    intro:
      "Sometimes you have a PDF but need to edit it, or a scanned page that you need typed. We convert the file and tidy the layout so it is usable, not a jumble.",
    points: [
      { title: "Any common format", body: "PDF, Word, Excel, PowerPoint, images and Google Docs, in either direction." },
      { title: "Layout fixed", body: "After converting, we fix broken tables, spacing and fonts by hand." },
      { title: "Scans made editable", body: "Scanned pages or photos are turned into text you can change, and checked against the original." },
      { title: "Bengali and Hindi too", body: "Documents in Bengali or Hindi are handled, with spelling checked by a person." },
      { title: "Ready to use", body: "You get the new file plus a PDF copy where it helps." },
    ],
    goodFor: [
      "A shop with a PDF price list that needs changing",
      "A teacher with a scanned question paper to edit",
      "An office with old Word files that look broken",
      "Anyone who needs a photo of a document typed",
    ],
    weNeed: [
      "The file or clear photos of the pages",
      "Which format you want it in",
    ],
    time: "Same day to 1 working day",
  },

  "business-documentation": {
    summary: "Help with the everyday papers a business needs: forms, policies, checklists and records.",
    intro:
      "A growing business needs more paperwork: staff rules, checklists, forms, registers. We prepare these in simple language so your staff can follow them. You get files you can print and change.",
    points: [
      { title: "Forms and registers", body: "Order forms, leave forms, visitor registers and similar papers set up neatly." },
      { title: "Rules and policies", body: "Simple staff rules, return or refund policy, and working hours, written from what you decide." },
      { title: "Checklists", body: "Opening and closing checklists, cleaning lists, or step-by-step work notes." },
      { title: "Templates you keep", body: "Formats you can fill in again and again in Word or Excel." },
      { title: "Plain language", body: "Written so a new staff member understands it on the first read." },
    ],
    goodFor: [
      "A restaurant setting staff rules and checklists",
      "A shop writing its return and refund policy",
      "A small office making leave and expense forms",
      "A clinic or salon needing a simple customer form",
    ],
    weNeed: [
      "A list of documents you need",
      "Your rules or how things are done now",
      "Any old formats you use",
    ],
    time: "2 to 4 working days, depending on how many documents",
  },
};

export default DETAILS;
