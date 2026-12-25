# Free website builder (/free): development report

Written 2026-12-24. For whoever maintains the site next.

## What a customer does

1. Opens **/free**. On the first visit a registration box opens by itself over the
   page. It can be closed and opened again, and it never pops up again once the
   customer has registered or logged in in that browser.
2. Picks **English, বাংলা or हिन्दी** (remembered in the browser and on the account).
3. Fills three short steps:
   - **You:** name, mobile number (+91, 10 digits, starts 6–9) and a 6-digit PIN.
   - **Your business:** business name, and the kind of business, picked from 15 photo cards.
   - **Address:** road name, locality, landmark (optional) and PIN code; ticks the terms.
     Marketing consent is a separate box and optional.
4. Gets a **private link** once (`/free/open/<secret>`). It logs them in on any
   device without the PIN.
5. Lands on **/free/designs**: 35 ready websites in 14 groups. They are the **Care
   plan one-page websites** (`/demo/<business>/care/`: top banner, about,
   services, address with map, footer), not the bigger Grow plan demos. Their
   own kind of business opens first. Each card can be previewed at computer,
   tablet or phone width. "Use this website" fills in their business name, the
   initials in the round badge, their address, phone, WhatsApp and a Google Maps
   link, then opens the studio.
6. **/free/studio**: the edit panel on the left and the live website on the right.
   - Device switch: computer, tablet or phone.
   - Every part of the website shows an **Edit** mark and an outline on hover.
     Clicking anywhere on the right opens that part on the left; links in the
     preview do not navigate.
   - **Logo:** the Top bar has a "Logo (optional)" photo field. The logo takes the
     place of the round initials badge.
   - The address section also holds the **Google Maps link**, phone and WhatsApp.
     A full Google Maps place link puts the exact pin on the map. A Share link
     (`maps.app.goo.gl`) is followed once when saving to get the full link.
     Typed words become a map search, so they never block saving.
   - Every change saves by itself, and the preview reloads in place.
   - Undo and Redo work on single changes.
   - Photo upload works as in the client panel.
   - Saved copies can be made and brought back.
   - "Change website" switches design. It asks first and keeps a copy of the old
     work, so switching back restores it.
   - "Get help" and "Put it online" open WhatsApp with the project ID filled in.
7. Logs back in later at /free with **mobile + PIN**. Five wrong PINs lock the
   account for 15 minutes.

Making and previewing are free. Hosting is ₹499 a month, downloading the
website files costs ₹3,000, and special features are quoted. This is separate
from the Care / Grow / Enterprise plans, and /price is unchanged.

## How it is built

The builder reuses the existing edit-panel ("nx") system rather than adding a
second editor.

- **Each customer's website is an nx client site.** It has a row in `nx_sites`
  with `template = <business>-care` (schema `src/nx/demos/<business>-care.json`,
  made by `node scripts/nx-annotate.mjs <business>-care`), a random site id `fb-xxxxxxxxxxxx` and
  `url = /w/<site>`. The content lives in `nx_content` like every client's.
- **`/w/<site>`** (`src/app/w/[site]/route.ts`) serves the Care page's own
  HTML with the customer's site id in `<meta name="nx-site">`. It removes the
  "Care plan sample" strip, its script and the "this is a sample" footer line,
  and `public/nx/nx-content.js` fills in the
  customer's content.
  - Before going live, only the customer and Nexvora can open it, it always
    shows the draft, and it is noindex.
  - Once Nexvora sets it **live** in /admin/free, it is public and shows the
    published content. Setting it live publishes the latest draft automatically.
- **Studio ↔ panel.** The panel (`/panel/<site>`) runs in a frame.
  - `src/nx/panel/provider.tsx` posts `nx:saved` and `nx:edits` to the studio,
    and accepts `nx:undo-edit` and `nx:redo-edit`.
  - `nx-content.js` reloads on `nx:reload` when opened with `?nx-frame=1`, keeping
    the scroll position. In that mode it adds the Edit marks and posts
    `nx:pick {section}` on a click. The studio passes it to the panel as
    `nx:open-section`, and the panel goes to `/panel/<site>/<section>`.
  - Free-builder sites get the extra `header.logo` field in `clientSchema`
    (`src/nx/schemas.ts`).
  - Accounts made while the builder used the full demos are moved to the
    one-page version of their design the next time the studio opens. Their old
    work is kept under "Saved copies".
  - In the frame, the panel's top bar, business menu and Publish buttons are
    hidden (`useEmbedded`).
- **Customers and projects** are in `src/free/store.ts`. The Neon tables are made
  on first use:
  - `fb_customers`: ID `NXC-…`, unique phone, bcrypt PIN hash, lockout, language,
    marketing consent, verified flag.
  - `fb_projects`: ID `NXP-…`, site, template, sha-256 of the private link,
    status / publish / hosting / export.
  - `fb_versions`: saved copies, the last 40 per site. They are kept apart from
    `nx_history`, which belongs to Publish / Undo publish.
  - Without `DATABASE_URL` everything goes to `.nx-data/_free.json` for local
    development.
- **Login** uses the existing signed `nx_session` cookie with role `client` and
  only the customer's one site, so the panel's own checks apply unchanged.
  Session ids start with `fb:`.
- **Language** text is in one place: `src/free/i18n/{en,bn,hi}.ts`. The Bengali
  and Hindi files are typed against the English one, so a missing translation
  fails the build. The panel itself speaks English and Bengali; Hindi readers
  see it in English.

### Routes

| Route | What |
| --- | --- |
| `/free` | Landing page and registration / login box |
| `/free/designs` | Template gallery (logged in) |
| `/free/studio` | Editor with live preview (logged in) |
| `/free/open/<secret>` | Private link: logs in, goes to the studio |
| `/w/<site>` | The customer's website |
| `/admin/free` | Nexvora: customer list, filters, WhatsApp, statuses, CSV |
| `POST /api/free/register`, `/login`, `/logout`, `/template`, `/link`, `/versions`, `GET/PATCH /api/free/me`, `/api/free/admin` | APIs |

### Other changes

- **/offer** pages now 301 to /free, in every language and every
  `website-for-…` page (Bengali and Hindi go to `/free?lang=bn|hi`).
  `/demo/nexvora` goes to /free too. `/offer/img/...` pictures are still served.
- **Sitemap:** the offer pages are out and /free is in.
- **Home page:** a new section after the hero shows sample websites turning over
  on a laptop and a phone. It plays by itself, stops on hover, focus or reduced
  motion, has arrows, dots and swipe, and links to /free.
- **Care pages are wider** to match the full demos: 1560px content, a bigger
  hero, a wider banner card and wider text. The change is in
  `scripts/care-demos/build.mjs`; rebuild with `node scripts/care-demos/build.mjs`,
  then re-annotate with `node scripts/nx-annotate.mjs <all>-care`.
- **Terms and privacy** in the form open as a normal new browser tab.
- **Leads sheet:** `scripts/leads/google-sheet.gs` adds a **"Free builder"** tab
  with one row per registration and a status dropdown.

## Security

- PINs are bcrypt-hashed. Five wrong tries lock the account for 15 minutes, and an
  unknown number takes the same time to answer.
- The private link is 24 random bytes and only its sha-256 is stored. Making a new
  link (studio menu) kills the old one.
- Site ids are random, so nothing is guessable from a customer or project ID.
- There is a per-IP limit on register, login, link and template calls, plus a
  hidden trap field against bots.
- All content is checked by the existing `validateContent` before saving. A
  customer's cookie can edit only their own site.
- The mobile number is not verified by SMS (no paid service). Nexvora ticks
  "Verified" in /admin/free after speaking to them.

## Tested (local, file storage)

- `npx tsc --noEmit -p .` is clean.
- **Register:**
  - Every field error comes back as a key and is shown in the chosen language.
  - A duplicate mobile gives "exists" and switches to login.
  - Success sets the session and returns the private link.
  - Filled in end to end in headless Chrome, all three steps.
- **Template:**
  - An unknown slug is refused.
  - The first choice prefills the business name, phone, WhatsApp, WhatsApp text,
    map and Google title.
  - Switching keeps a copy, and switching back restores it.
- **Login:** a wrong PIN is refused; the right PIN with "+91 98765 43210"
  formatting works. The private link logs in and a bad link goes to `/free?link=bad`.
- **`/w/<site>`:** the site id is swapped, the sample strip and script are gone,
  noindex and no-store are sent, and unknown sites 404.
- **Redirects:** /offer, /offer/bn, /offer/website-for-gym and
  /offer/hi/website-for-gym all 301 to /free; /offer/img still 200.
- **Screens checked by screenshot:**
  - the /free modal (desktop and phone)
  - the photo business cards
  - the address step
  - the studio with live preview
  - the home page slider (desktop and phone)
- **Not tested:** the Neon database path, which needs `DATABASE_URL`. It uses the
  same patterns as `src/nx/store.ts` and makes its tables on first use. Try one
  registration on the preview deployment before telling customers.

## To do on deploy

1. **Google Sheet:** open the sheet's Apps Script, paste the new
   `scripts/leads/google-sheet.gs`, then Deploy > Manage deployments > edit >
   New version > Deploy. The "Free builder" tab appears with the first
   registration.
2. Make sure `NX_SESSION_SECRET` is set on Vercel. It falls back to
   `DATABASE_URL` otherwise, which works but is better kept separate.

## Left for later

- Hindi labels inside the edit panel itself.
- Photos are stored as compressed data URLs in the content (3 MB cap), as in the
  client panel. Move them to object storage if many customers upload a lot.
- Static-files export (₹3,000) is handled by hand for now. The admin records
  "paid / delivered".
- Own web address for live sites (today a live site is at `/w/<site>`).
