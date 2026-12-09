import type { BsDetail } from "@/lib/business-solutions";

const DETAILS: Record<string, BsDetail> = {
  "website-bug-fixing": {
    summary: "We find what is broken on your website, fix it, and check it works on phone and computer.",
    intro:
      "A button that does nothing, a form that never sends, a page that looks broken on phones. Small faults like these lose you customers every day. Tell us what is wrong and we fix it.",
    points: [
      { title: "We look first", body: "We open your site and find the cause before we touch anything. If the fix is bigger than expected, we tell you the cost first and wait for your yes." },
      { title: "The fix itself", body: "We correct the code, settings or plugin that causes the problem. We change only what is needed." },
      { title: "Checked on phone and computer", body: "We test the fixed page on a phone and a computer, in more than one browser." },
      { title: "A short note of what changed", body: "You get a plain note saying what was wrong and what we did, so the next person can follow it." },
      { title: "Your access stays yours", body: "You keep your hosting, code and passwords. Change your passwords after the work if you like." },
    ],
    goodFor: [
      "A shop whose website shows a blank page on phones",
      "A clinic whose appointment form stopped sending messages",
      "A school site where the menu does not open",
      "A small hotel whose photo gallery stopped loading",
    ],
    weNeed: [
      "Your website address",
      "A screenshot or short video of the problem",
      "Access to your hosting, website admin or code",
    ],
    time: "1 to 2 working days for most fixes",
  },

  "html-css-javascript-fix": {
    summary: "One HTML, CSS or JavaScript problem on your page found, fixed and tested.",
    intro:
      "Text overlapping on phones, a slider that will not move, a layout that breaks in one browser. These are small front-end faults, and each one is priced as one issue. Developers and owners both send us these.",
    points: [
      { title: "One issue at a time", body: "Each problem is treated as one job. If we find it is really two or three separate faults, we tell you before going ahead." },
      { title: "Cause, not a patch", body: "We find why it breaks, for example a wrong CSS rule or a script error, and fix that. We avoid quick hacks that break again later." },
      { title: "Fits your existing code", body: "We follow the way your code is already written, so the fix does not look out of place." },
      { title: "Tested in real browsers", body: "We check Chrome, a phone browser and others where it matters before we hand it back." },
      { title: "Clear handover", body: "You get the changed files or a list of exact changes, ready to put on your site or commit." },
    ],
    goodFor: [
      "A boutique whose product grid looks broken on small phones",
      "A developer stuck on a JavaScript error before a deadline",
      "A coaching centre whose contact popup will not close",
    ],
    weNeed: [
      "The page link or the code files",
      "A screenshot or video of the problem",
      "Which phone or browser it happens on",
    ],
    time: "Same day to 2 working days per issue",
  },

  "react-nextjs-support": {
    summary: "Help with your React or Next.js project: bugs, new parts, build errors and upgrades.",
    intro:
      "Your app is built with React or Next.js and something is stuck. It may be a build error, a page that will not load, or a feature you cannot finish. We work on your code and hand it back tested.",
    points: [
      { title: "We read your code first", body: "We go through the project and tell you what we found and what it will take. If it is bigger than expected, you hear the cost before we start." },
      { title: "Bug and error fixing", body: "Build failures, hydration errors, broken routes, state that does not update. We find the cause and fix it." },
      { title: "New pages or components", body: "We add the screen or feature you need, written the same way as the rest of your project." },
      { title: "Upgrades and packages", body: "We update Next.js, React or old packages and fix what breaks because of the update." },
      { title: "Tested before handover", body: "We run the app, check the changed parts and make sure the build passes." },
      { title: "Your repository, your code", body: "We work in your Git repository or a copy. You keep all the code and access." },
    ],
    goodFor: [
      "A startup whose Next.js site fails to build on Vercel",
      "A freelancer who needs a second pair of hands on a React app",
      "A business whose old React site needs an upgrade",
    ],
    weNeed: [
      "Access to the code (GitHub, GitLab or a zip file)",
      "What is wrong or what you want added",
      "Any error messages or screenshots",
    ],
    time: "1 to 5 working days, depending on the work",
  },

  "vue-angular-support": {
    summary: "Help with your Vue.js or Angular app: bug fixes, new features and version updates.",
    intro:
      "Many business apps and admin panels are built with Vue or Angular. When the person who built it is gone, small problems pile up. We pick up your code, fix what is needed and hand it back tested.",
    points: [
      { title: "A look before we start", body: "We read the project and tell you what we found. If the work is bigger than expected, we tell you the cost first." },
      { title: "Fixing errors", body: "Console errors, forms that do not save, pages that load blank. We trace the cause and fix it." },
      { title: "Adding what you need", body: "A new screen, a report, a filter or a field, built to match your existing code." },
      { title: "Version updates", body: "We move old Vue or Angular versions forward where it is safe, and fix what the update breaks." },
      { title: "Tested and handed back", body: "We run the app and check the changed parts. You keep the code and all access." },
    ],
    goodFor: [
      "A distributor whose Angular order panel stopped saving",
      "A developer who took over a Vue project with no notes",
      "A small company whose admin app needs one more report",
    ],
    weNeed: [
      "Access to the code or repository",
      "A list of the problems or the feature you want",
      "Login details for a test account, if the app has one",
    ],
    time: "1 to 5 working days, depending on the work",
  },

  "api-integration": {
    summary: "We connect your website or app to another service, such as payments, SMS, WhatsApp or courier.",
    intro:
      "An API lets two systems talk to each other. With it your website can send an SMS, check a courier status, take a payment or put an order into a sheet on its own. We set up that connection and test it.",
    points: [
      { title: "Choosing the right service", body: "We read the other service's documents and tell you what it can and cannot do before we build." },
      { title: "Safe setup of keys", body: "API keys are kept in server settings, not in the page code where anyone can see them." },
      { title: "The connection itself", body: "We write the code that sends and receives data, and handles errors when the other side is slow or down." },
      { title: "Tested with real cases", body: "We try it in test mode first, then with a real case, and show you it working." },
      { title: "Notes for later", body: "You get a short note of what was connected, where the keys live and how to change them." },
    ],
    goodFor: [
      "A shop that wants order details sent to WhatsApp",
      "A courier business that wants tracking on its site",
      "A clinic sending SMS reminders for appointments",
      "A startup linking its app to a payment gateway",
    ],
    weNeed: [
      "Which service you want to connect",
      "Your account and API keys for that service",
      "Access to your website or app code",
    ],
    time: "3 to 7 working days",
    extraCosts:
      "Some services charge for use, for example per SMS, per WhatsApp message or per payment. You pay those to the service directly.",
  },

  "database-assistance": {
    summary: "Help with your database: fixing errors, cleaning data, backups and slow queries.",
    intro:
      "Your website or app keeps its data in a database, such as MySQL, PostgreSQL or MongoDB. When it gets slow, shows wrong data or loses records, the whole business feels it. We look into it and set it right.",
    points: [
      { title: "Backup before anything", body: "We take a full backup before we change anything, so nothing is lost." },
      { title: "Finding the problem", body: "We check tables, queries and errors to see what is wrong. If the job is bigger than expected, we tell you the cost first." },
      { title: "Fixing and cleaning", body: "We fix broken records, remove duplicates and correct wrong structure where needed." },
      { title: "Faster queries", body: "We add indexes or rewrite slow queries so pages load quicker." },
      { title: "Regular backups set up", body: "If you have none, we set up automatic backups and show you where they are kept." },
    ],
    goodFor: [
      "A wholesale shop whose stock data shows wrong numbers",
      "A school whose student records page takes ages to open",
      "A developer who needs help with a tricky migration",
    ],
    weNeed: [
      "Access to the database or hosting panel",
      "What is going wrong, with screenshots if you can",
      "Which tables or pages are affected",
    ],
    time: "1 to 4 working days",
  },

  "frontend-development": {
    summary: "We build the screens of your website or app from your design or idea, working on all screen sizes.",
    intro:
      "The frontend is what people see and click. You may have a design in Figma, a sketch on paper or just an idea. We turn it into working pages that look right on phones and computers.",
    points: [
      { title: "From design to pages", body: "We build from your Figma, Canva, image or sketch. If there is no design, we agree on a simple layout first." },
      { title: "Phone first", body: "Most of your visitors use phones. We build for small screens first, then make it work on bigger ones." },
      { title: "Clean, readable code", body: "We use HTML, CSS, JavaScript, React or Next.js, whichever suits your project, written so another developer can follow it." },
      { title: "Connected to your backend", body: "If you already have an API or backend, we connect the screens to it." },
      { title: "Tested before handover", body: "We check every page in different browsers and phone sizes. You keep all the code." },
    ],
    goodFor: [
      "A startup with Figma designs and no frontend developer",
      "A backend developer who needs the screens built",
      "A shop owner who wants a few new pages added to his site",
    ],
    weNeed: [
      "Your design files or a sketch of what you want",
      "Text and images for the pages",
      "Access to your code or repository, if there is one",
    ],
    time: "1 to 3 weeks, depending on the number of pages",
  },

  "web-app-troubleshooting": {
    summary: "We find out why your web app is failing, crashing or giving wrong results, and fix it.",
    intro:
      "Your billing panel, booking system or admin app has stopped working properly. Maybe it shows errors, logs people out or saves wrong data. We find the cause and fix it, without breaking anything else.",
    points: [
      { title: "Finding the cause", body: "We check logs, server settings and code to find what is really going wrong. If the fix is bigger than expected, we tell you the cost first." },
      { title: "Fixing it safely", body: "We take a backup, then fix the fault. We try it on a copy first where we can." },
      { title: "Checking related parts", body: "We test the screens around the fix too, so one repair does not break another page." },
      { title: "Plain explanation", body: "You get a short note of what went wrong, what we changed and how to avoid it next time." },
      { title: "Your app stays yours", body: "You keep the code, server and all passwords." },
    ],
    goodFor: [
      "A pharmacy whose billing app shows a server error",
      "A tuition centre whose fee panel logs everyone out",
      "A small factory whose order app saves wrong totals",
    ],
    weNeed: [
      "Access to the app, server or hosting",
      "A screenshot or video of the problem",
      "When it started and what changed around that time",
    ],
    time: "1 to 3 working days for most problems",
  },

  "app-performance-optimisation": {
    summary: "We make your website or web app load and respond faster, on phones and slow internet too.",
    intro:
      "A slow site loses customers, especially on mobile data in towns and villages. We measure where the time goes, then cut it down. You see the before and after numbers from the same test.",
    points: [
      { title: "Measure first", body: "We test speed with standard tools and note where the delay comes from: images, scripts, server or database." },
      { title: "Lighter images and files", body: "We compress images, remove unused code and load things only when they are needed." },
      { title: "Server and database side", body: "We fix slow queries, add caching and correct server settings where we have access." },
      { title: "Before and after", body: "You get the speed results from before and after our work, from the same tool." },
      { title: "Nothing broken", body: "We test every main page after the changes, on phone and computer." },
    ],
    goodFor: [
      "A shop website that takes too long to open on mobile data",
      "A booking app that hangs when many people use it",
      "A news or blog site with heavy images",
    ],
    weNeed: [
      "Your website or app address",
      "Access to hosting, server or code",
      "Which pages feel slowest to you",
    ],
    time: "2 to 5 working days",
  },

  "pwa-troubleshooting": {
    summary: "We fix your PWA when it will not install, will not update, or does not work offline.",
    intro:
      "A PWA is a website that can be added to the phone home screen like an app. When the install button does not show, old pages keep loading or notifications stop, users lose trust. We find the cause and fix it.",
    points: [
      { title: "Install problems", body: "We check the manifest, icons and settings that decide whether phones offer \"Add to Home screen\"." },
      { title: "Stuck on old version", body: "We fix the service worker so users get new changes without clearing their phone." },
      { title: "Offline and caching", body: "We set what should work without internet and what should always load fresh." },
      { title: "Tested on real phones", body: "We test on Android and iPhone browsers, since they behave differently." },
      { title: "Cost first if bigger", body: "If the problem turns out bigger than expected, we tell you the cost before we fix it." },
    ],
    goodFor: [
      "A school app that parents cannot install on their phones",
      "A restaurant PWA that keeps showing last week's menu",
      "A developer whose service worker caches the wrong files",
    ],
    weNeed: [
      "The PWA's web address",
      "Access to the code or hosting",
      "Which phones show the problem",
    ],
    time: "1 to 3 working days",
  },

  "website-migration": {
    summary: "We move your website to a new hosting, server or domain without losing pages, emails or data.",
    intro:
      "You may want cheaper or faster hosting, or your old provider is closing. Moving a website has many small steps, and one missed step can take the site down. We plan the move and check everything after.",
    points: [
      { title: "Full backup", body: "We copy all files, database and settings before the move starts." },
      { title: "Move and set up", body: "We set up the new hosting, move the files and database, and fix paths and settings." },
      { title: "Domain and email", body: "We point the domain to the new place and make sure email keeps working, if it was on the old hosting." },
      { title: "Little or no downtime", body: "We plan the switch so the site is down for as short a time as possible." },
      { title: "Checked after the move", body: "We open every main page, form and login on the new hosting before we call it done." },
      { title: "All access to you", body: "You get every new login and password. You own the hosting account." },
    ],
    goodFor: [
      "A business leaving expensive hosting for a cheaper one",
      "A school moving its site to a new domain name",
      "A shop moving from a free site builder to its own hosting",
    ],
    weNeed: [
      "Login to your old hosting or site",
      "Login to your new hosting, or we help you choose one",
      "Access to your domain account",
    ],
    time: "2 to 5 working days",
    extraCosts:
      "New hosting and domain renewal are paid by you to the hosting or domain company.",
  },

  "technical-audit": {
    summary: "A plain report on what is wrong with your website or app, and what to fix first.",
    intro:
      "Before you spend on fixes or a new site, it helps to know what is really wrong. We check your site or app from top to bottom. You get a clear list, sorted by what matters most.",
    points: [
      { title: "Speed and phone check", body: "How fast it loads on mobile data and how it looks on small screens." },
      { title: "Security basics", body: "Old plugins, open admin pages, missing HTTPS and weak settings." },
      { title: "Search engine basics", body: "Page titles, broken links, missing sitemap and other basics Google looks at." },
      { title: "Code and setup", body: "For apps, we look at code quality, errors in logs and how backups are done." },
      { title: "A report you can use", body: "A short report in plain words, with each problem marked urgent, important or can wait. You can give it to any developer." },
    ],
    goodFor: [
      "An owner deciding whether to repair or rebuild his site",
      "A startup checking an app before a launch",
      "A business that just took over a site from another agency",
    ],
    weNeed: [
      "Your website or app address",
      "Read access to the code or hosting, if you want a deeper check",
      "Any problems you have already noticed",
    ],
    time: "3 to 5 working days",
  },

  "software-maintenance": {
    summary: "Monthly care for your website or app: updates, backups, small fixes and a check that it works.",
    intro:
      "Software needs regular care, just like a shop needs cleaning. Plugins go old, backups get missed and small faults grow. With monthly maintenance someone keeps an eye on it and fixes small things before they become big.",
    points: [
      { title: "Regular updates", body: "We update plugins, packages and the system safely, and test after each update." },
      { title: "Backups", body: "We check that backups run and that they can actually be restored." },
      { title: "Small fixes each month", body: "Small problems and small changes are covered. Bigger work is quoted to you separately first." },
      { title: "Watching for trouble", body: "We check the site or app is up and look at errors, so we can act early." },
      { title: "Simple monthly note", body: "Each month you get a short note of what was updated and fixed." },
    ],
    goodFor: [
      "A business with a WordPress site that never gets updated",
      "A school running its own admission app",
      "A startup with no in-house developer yet",
    ],
    weNeed: [
      "Access to hosting, code or admin panel",
      "A list of what the site or app does, and who uses it",
      "One contact person for questions",
    ],
    time: "Starts within 2 working days, then every month",
    extraCosts:
      "Hosting, domain and any paid plugins or services are paid by you to those companies.",
  },

  "custom-technical-solutions": {
    summary: "A technical problem that does not fit any list? Tell us, and we find a way to solve it.",
    intro:
      "Some needs are unusual: a script to move data, a small tool for your staff, a fix to something no one else would touch. Tell us the problem in your own words. We tell you if we can do it, how, and the cost before we start.",
    points: [
      { title: "Understand the problem", body: "We talk to you on WhatsApp or a call and ask questions until the need is clear." },
      { title: "Honest answer", body: "We tell you if it can be done, the simplest way to do it, and if something else will serve you better." },
      { title: "Clear quotation", body: "You get the cost and delivery time in writing before any work starts." },
      { title: "Build and test", body: "We build it, test it with real examples and show it to you before handover." },
      { title: "You keep everything", body: "Code, files and access are yours at the end." },
    ],
    goodFor: [
      "A shop that wants its old billing data moved into Excel",
      "An office that needs a small tool to rename and sort files",
      "A developer who needs a one-off script written",
    ],
    weNeed: [
      "Your problem in your own words",
      "Screenshots, files or samples if you have them",
      "Access to the system involved, when we start",
    ],
    time: "Told to you with the quotation, often 2 to 10 working days",
  },
};

export default DETAILS;
