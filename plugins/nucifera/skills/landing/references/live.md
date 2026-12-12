# Before the page goes live: the head and the folder

Read in Step 5, once the pages are built. A page can look finished and still be invisible: a search engine reads its head, and a messenger builds the preview of its link from the head. None of it shows on the screen, so it is the part that gets forgotten: a tab that says "Document", a link that arrives in a chat as a bare line. Everything below is taken from the product's passport and from the page itself. Nothing is invented, and nothing here promises a place in search: it makes the page readable, not ranked.

## 1. The address

Canonical links, the preview's picture, the sitemap and `robots.txt` all need the address the site will live at. When the folder does not name it, ask the user once. While it is unknown, leave those lines out, never write a made-up domain or `example.com` into the page, and name them in the hand-over as "to add when the address is known".

## 2. The head of every page

- `<html lang="…">`: the language of the page's text.
- `<title>`: what this page is and the product's name, in the buyer's words, different on every page, about 50 to 60 characters. Never "Document", "Home" or the bare name.
- `<meta name="description">`: one or two plain sentences from the passport: what is sold, for whom, the price or the main fact. About 150 characters, different on every page, no slogan.
- `<link rel="canonical">`: the page's own full address.
- A favicon: the brand's mark as an SVG, and a 180 px PNG as `apple-touch-icon`.
- No `noindex` left from the time of the sketches.

## 3. The preview of the link

Links to a small business travel through messengers and chats, so the preview is the screen a buyer sees before the first screen. It is built from four lines: `og:title`, `og:description`, `og:image`, `og:url` (with `og:type` and `<meta name="twitter:card" content="summary_large_image">`).

- **The picture** is its own file, 1200 by 630, under about 300 KB, given by its full address. It is the page's big thing cropped to that shape, with the name and, when it is short, the headline set large enough to read at the size of a thumb. A product page uses the product's photo. Never a generated picture where the page has a real one, and never a shot of the whole page: nothing in it can be read.
- `og:title` may be shorter than the title; `og:description` is the promise in one line. A product's preview carries its price.
- Every page of a shop gets its own preview: a link to one product must not arrive looking like the home.

## 4. Structured data

One `<script type="application/ld+json">` a page, saying in schema.org's words what the page shows:

| The page | The type | What goes in |
|---|---|---|
| The home of a business | `Organization` or `LocalBusiness`, and `WebSite` | the name, the address of the site, the logo; a street address, a phone and opening hours only when they are real |
| A product page | `Product` with `offers` | the name, the photo, the description, the price and its currency, whether it is in stock: the same as on the page |
| A block of questions | `FAQPage` | the same questions and answers a visitor reads |
| A page inside a site | `BreadcrumbList` | the path the page shows |

Only what stands on the page goes into the markup. No `aggregateRating` and no `review` without real reviews on that page: a rating invented in markup is the same lie as one invented on the screen, and a search engine removes the page's rich result for it. A fact the project does not have (the seller's address, a phone) is left out, not made up.

## 5. The folder

- `robots.txt` beside the home: everything allowed, and a `Sitemap:` line with the sitemap's full address.
- `sitemap.xml`: the full address of every page a visitor may open. Not the sketches, not the kit.
- File names in lowercase Latin letters with hyphens; the home is `index.html`.
- One `<h1>` a page, the headline; the headings below it go in order. Every picture that says something has an `alt` in the page's language; a decorative one has `alt=""`.
- Some hosts do not publish a folder whose name begins with a dot. Before the site goes live, open it on the host and see that the styles and pictures load; if they do not, move the site's own files from `.design/` to `assets/` and change the paths.

## 6. Check

`verify.mjs` reads the head of every page it walks with `--landing` or `--shop` and warns once, in one line, with what is missing: the language, a real title, a description, the favicon, the three lines of the preview, structured data, a single `<h1>`; apart from them, what waits for the address (the canonical link, `og:url`, the preview's picture as a full address) and, for an `index.html`, a missing `robots.txt` or `sitemap.xml`. It also warns about a `noindex` left in the head and about structured data that does not parse. While the address is unknown that part of the warning stays: say so in the hand-over.

What the script cannot see, check by hand once the site is live: send the link to yourself in a messenger and look at the preview, and run a product page through a rich results test.
