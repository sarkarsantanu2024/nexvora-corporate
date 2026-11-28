# Small-job samples: the brief

Each small job on the price page (`src/lib/pricing.ts`, `PRICE_GROUPS`) gets one
sample a shopkeeper can look at before paying: "this is what you will get".
They open as a picture from a "See a sample" button.

## How a sample is made

- Write one self-contained HTML file: `scripts/job-samples/src/<id>.html`, where
  `<id>` is the item id in `PRICE_GROUPS` (for example `visiting-card`).
- Put the canvas size in the head: `<meta name="sample-size" content="1600x1000">`.
  `body` must be exactly that size (`margin:0; width:1600px; height:1000px; overflow:hidden`).
- Render it: `node scripts/job-samples/render.mjs <id>` (from the repo root). It writes
  `public/samples/<id>.jpg`. **Open that JPG with the Read tool and look at it.** Fix
  anything that is cut off, overlapping, unreadable or ugly, and render again. Do not
  stop at the first render.
- Google Fonts by `<link>` are fine. Inline SVG and CSS are fine. No JavaScript needed.
- Photos: use real photos already in the repo, by relative path from the HTML file:
  `../../../public/demo/<slug>/images/<file>.jpg` (list a folder to see what is there).
  Indian photos only; never use a photo of a person as if they were the business owner
  by name.

## How it must look

- Show the finished product the way the customer will see it, presented nicely: a
  visiting card shown front and back on a soft background with a shadow, a poster as
  a poster, a profile set-up as a phone or desktop screen mock-up, a spreadsheet as a
  spreadsheet window, and so on. Professional, modern, clean, the quality a
  shopkeeper would happily pay for. Real Indian small-business feel (Kolkata).
- Use an **invented** Kolkata business for each sample (a sweet shop, saree shop,
  coaching centre, clinic, salon, restaurant, gym, play school and so on; vary them
  across samples). Invented address, phone `+91 90000 00000`, email
  `hello@example.com`, website `www.example.com`. Prices in ₹ with Indian grouping.
- Text on the designs in English; a little Bengali is welcome where natural (shop
  name under the English one, a festival greeting). Make sure Bengali renders (use a
  font such as "Noto Sans Bengali" or "Hind Siliguri").
- Every sample carries a small, tidy label in one corner: `SAMPLE · Nexvora Technologies`
  (it must contain the word "Sample", the renderer checks).
- **Never** show Google ratings, review counts or stars, fake follower counts that look
  real (round, modest numbers are fine on social mock-ups, e.g. "1.2K followers"), or
  any real brand's logo (no real company names apart from platform names like
  Facebook, Instagram, YouTube, Google, WhatsApp where the job is about that platform;
  draw their UI generically, do not copy their logos exactly).
- No lorem ipsum. Every word reads like a real business wrote it.

## When you finish

Render all your ids, look at every JPG, then reply with the list of files and one line
per sample saying what it shows. Do not edit any file other than your own
`scripts/job-samples/src/<id>.html` files.
