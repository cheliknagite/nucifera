---
name: landing
description: >-
  Use when the user asks to design, build or redo a landing page, a product
  website, a home page, a promo or marketing page, a small site of several
  pages, or an online shop. Runs the landing mode of the nucifera style: it reads the project and
  writes the product's passport, asks the user what the page sells and what it
  is remembered by, then shows three concepts of that, each built on one big thing (a picture of the product's world, characters, huge
  type or the product itself), pictures gathered before the sketches, the
  sketches shown before any build, then the page and its checks. Not
  for app screens, forms or dashboards: those use the ui skill.
license: MIT-0
---

# Landing mode

A landing persuades; an app screen operates. Two kinds of page failed in review. Pages built by the quiet rules of app screens read as empty and sterile. Pages built by this mode's own earlier rules (an interface drawn from rounded boxes, a backdrop of faint lines, smooth copy full of dashes) read as made by AI, and so did sketches that each wore a different look of their own: they read as templates of a website builder. In a blind test of nineteen real first screens the line between "alive" and "AI-looking" was neither who made the page nor dark against light. This skill's own starter page was among the screens called AI-looking. Alive pages show **one big strong thing**; AI-looking ones show **many small things of one kind** (a grid of icons, a row of thin columns, a dense dashboard, a wall of text), or nothing at all.

So a landing needs six things, and each step below exists to produce them:

1. **One point it sells and one invention it is remembered by**: the first screen says at once what the product is and why one needs it, the page is built around one hook and one signature, both chosen by the user (`references/product.md`, sections 2 to 4), and everything a buyer needs to act (the price, the person, the proof, the action) is easy to find (`references/convert.md`).
2. **One big thing** on the first screen: a picture of the product's world, characters, huge type, or the product itself shown large. Something a visitor could describe an hour later.
3. **The house look**: the plugin's own dark, precise look on every product (`references/finish.md`, section 3). What changes from product to product is what the page shows, not its palette.
4. **Pictures on every screen**, made or chosen for this product, doing most of the work.
5. **Life where it means something**: the big thing breathes, demos play, a headline or a figure arrives once.
6. **Words the buyer would say.**

Priority: the user's brief > the project's `.design/brand.css` and `.design/DESIGN.md` > this mode > the `ui` skill's defaults. From `../ui/SKILL.md` these still hold: the kit's mechanics, its look, contrast, touch sizes, Cyrillic type checks, copy in the product's own words. A landing wears that house look (the `ui` tokens, dark, monochrome chrome, the light action, Geist for text) with one display face for the huge headline (`references/finish.md`, sections 3 and 4). It works when it carries a big thing (a huge headline, a picture, a character, a quiet living backdrop) and reads as AI only when it carries boxes and faint lines.

**A small change to an existing landing** (one block, the copy, a colour, spacing): read `.design/DESIGN.md` and the page, make the change, run verify once. No concept round and no critic.

**A shop** (many goods a visitor chooses from) is not a landing with a catalogue attached: its first screen shows the goods, the way to the catalogue and the cart. Decide the kind of site in Step 1; for a shop read `references/shop.md`, which says how each step below changes.

**Reading.** Read this file and the references each step names, nothing more; `../ui/SKILL.md` is not needed for a landing. Copy the asset files without reading them: their classes and calls are listed in `references/parts.md`.

## Step 1. Understand the product

Read `references/product.md`; for a shop, `references/shop.md` too.

- Read the project folder for what the product is, whom it is for, what it solves and does (`references/product.md`, section 1), and `.design/calibration.md` (what this user liked and rejected before) when it exists.
- Write the product's passport at the top of `.design/DESIGN.md` (section 2), with one line on who arrives, from where and what they should feel in the first three seconds, the kind of site (a landing, a landing with a page or two, or a shop: `references/shop.md`, section 1), and the list of material: real screens, photos of the product, the team, the clients and the place, artwork, real numbers. A product without screens has no interface to show yet: an interface invented from boxes is the most AI-looking thing a landing can carry.
- When the folder says little (an idea in one sentence, code without descriptions, a product not built yet), follow section 7: a draft with guesses, a short look at the market, at most five questions with ready answers.
- Find the hooks (section 3) and five ideas for the page's signature (section 4).
- When the project has no look of its own yet (no brand, no earlier page, no references in the brief) and the user has not said what they like, read `references/hooks.md`, section 6, and make a blind sheet of real first screens. If no browser or no web search is at hand, skip the sheet and say so.
- Show the passport and, below it in the same message, the two choices that are the user's (what matters most to the buyer; what the page's signature will be: section 2), the questions for unknown facts (when there are any) and the sheet. About the passport ask facts only: is this right, is anything missing? About the sheet: which screens are close, and what in them? End your turn there: the hook and the signature are never chosen for the user unless they say "you choose".

## Step 2. Three concepts and their pictures

Read `references/hooks.md`, `references/finish.md`, `references/pictures.md` and `references/convert.md`, sections 1, 2 and 9.

A shop: the three concepts are three first windows of its home, and they follow `references/shop.md`, sections 2 and 8, wherever this step and the next say otherwise; a signature that is a selector or a game goes below the first row of goods.

1. Name the category default (for most products: a headline on the left, a product screenshot on the right, a dark empty page) and set it aside. Set aside the previous project's arrangement too.
2. Write three concepts, one short paragraph each, all showing the chosen hook with the chosen signature (`references/product.md`, section 5). Each names its headline, its big thing, the arrangement of its first screen and what moves on it, and differs from the other two in **all three** (`references/hooks.md`, section 3): a picture of the world, characters, huge type, the product shown large and a living world are different big things, and the three never share one skeleton. All three wear the house look with one display face and the one brand colour (`references/finish.md`, sections 3 and 4), so the user chooses what the page shows, not a palette. Each first screen also sells (`references/convert.md`, section 1): under the hook a plain line with what it is, for whom, where and the starting price, and the action. A product with a brand of its own brings its logo, mascot or accent into that look.
3. List the pictures the three first screens need. For each one that does not exist, describe it (`references/pictures.md`, section 3) in `.design/pictures.md` under the names `hero-a`, `hero-b`, `hero-c`, ask the user to bring it (their own photo, licensed stock, or a picture they make or commission) into `.design/img/`, and end your turn there: a sketch is built on the real pictures, never on a drawn stand-in. When the files are there, check them (`references/pictures.md`, section 5) and convert and resize them yourself (section 4). If the user wants the sketches first, put a plain frame marked "picture" with the description inside it. A concept of huge type, or of the product shown large, may need no picture; a concept of a living world needs two or three of its layers for the sketch (`references/world.md`, section 5), not its full set.

## Step 3. Sketch the three first screens

Copy `../ui/assets/tokens.css`, `kit.css`, `motion.js` and this skill's `assets/landing.css` and `scene.js` into `.design/`, without reading them. A concept in pixel art reads `references/world.md`, sections 5 and 6, and `references/pictures.md`, section 6, first: one pixel size on a screen, pictures snapped, the character from a clean sprite.

1. Sketch the three first screens in one file, `.design/concepts.html`, each in its own `<section class="first" data-concept>`, all in the house look (the kit's tokens as they are): the real headline and action in the product's words, the big thing at its full size with the real picture in place, the display face loaded, the main motion running (the picture breathes, the characters idle, a figure counts). A concept with nothing that lives after its entrance (huge type on the canvas) sets `data-hook="still"` on its section and says in its line where the page's life will be. Label them A, B, C and put one neutral line at the bottom edge of each: what it is, what moves, what the rest of the page would show. About 300 lines for the three, composed for 1440 by 900, no other sections. Prefix your own class names (`lp-…`): the kit owns `.app`, `.row`, `.card`, `.hero`, `.section` and others. `<body class="app">` turns the kit on.
2. Check them from the project folder: `node <this skill's folder>/../ui/scripts/verify.mjs .design/concepts.html --widths 1440 --light none --landing --each "[data-concept]"`. Look at the shots (`each-<n>-motion-*.png`, `each-<n>-still.png`) and fix what it reports and what is broken.
3. When daylight photographs will carry the page, add the theme choice: the same first screen once dark and once light, without labels beyond 1 and 2 (`references/finish.md`, section 3). Show the user the file with its shots (`each-<n>-still.png`, so they can look without opening it) and ask one question: A, B, C, or their own (a mix, another idea). Do not recommend one before they have looked. Write the choice into `.design/DESIGN.md`, and the user's own words into `.design/calibration.md` (one dated line per verdict, quoted).
4. The next round follows `references/hooks.md`, section 6: nothing liked, three new concepts; something liked, narrow it one thing at a time and keep the best so far; two misses in a row, stop and show real examples blind.

Do not build the page before the answer: a round of sketches costs far less than a rebuilt site.

## Step 4. Plan the page

Read `references/page.md` and `references/convert.md`. Add a "Sections" table to `.design/DESIGN.md` and build from it:

| Section | Visitor's question | Composition | What is shown | Picture | Motion | Phone | Words | Link |
|---|---|---|---|---|---|---|---|---|

- The rows follow the sale of the chosen hook: its promise, its proof, how it works, the other functions as support, the objections of the passport answered, the action (`references/product.md`, section 6). The signature returns in at least two rows below the first screen.
- Every section answers a first-time reader in three short lines: for whom it is (an overline), what it is (the heading), who does it and what it gives (one line under it) (`references/page.md`, section 4). They hold what `references/convert.md` asks for: the person behind it, real proof, the prices with what each includes and one honest risk reversal, the process with a sample of the result, the questions, and the action returning after each of them.
- "What is shown" is never empty, and "Picture" names the picture that carries the section (the file, or the one still to be made) and what the section shows if that picture never comes (its real phrases set large, a figure, a list), so one missing picture does not break the plan. Pictures do most of the work; a drawn scene, a chart or a rebuilt screen joins them, it does not replace them.
- No two neighbouring rows share a composition; a home page uses at least four.
- "Motion" names one planned motion (`references/page.md`, section 1); plain text blocks take reveal. Nothing moves for decoration.
- "Phone" says how the section is rebuilt on a narrow screen where a plain stack would lose what it shows (`references/page.md`, section 10); "stack" where nothing is lost.
- The home page stays short; "Link" names the detail page a block leads to.

Then list the pictures still missing and get them the same way as in Step 2, before you build.

## Step 5. Build

- The page goes where the project keeps its pages (`index.html` in the project root when nothing says otherwise) and links the assets as `.design/…`. `.design/brand.css` holds the display face and, when the product has one, its accent (`references/finish.md`, section 3); the house tokens stay as they are.
- `assets/starter.html` is a catalogue of working mechanics (`references/parts.md`): the moments, the demos, the phone forms, the bottom bar. Take mechanics from it; never its look, its colours, its drawn scenes or its first screen.
- Build the first screen of the chosen sketch, then the sections from the table, each with its composition's class.
- On a phone the text leads and the big thing stays inside the first screen; every section takes the form its "Phone" cell names, and nothing scrolls sideways. A bottom bar repeats the main action once the hero button has scrolled away (`.cta-bar`, `nuMotion.ctaBar`).
- Before the check, give every page the part nobody sees (`references/live.md`): a real title and description, the preview of its link (a picture, a title, one line), structured data that says only what the page shows, a favicon, and beside the home `robots.txt` and `sitemap.xml`. What needs the site's address waits for it; ask the user for the address, never invent one.
- One theme, the one chosen: dark by default, light when the user picked it. No switch. A header with the name or logo, a few links and the action; neighbouring sections on different surfaces, a footer of the kind its real links call for (`references/page.md`, section 6).

## Step 6. Check

1. From the project folder run `node <this skill's folder>/../ui/scripts/verify.mjs <page> --landing --light none` on each page. It shoots the page still and walks it in real time at 1440 and at 390; what it fails and warns about is listed in `references/page.md`, section 11. Fix every FAIL; at most three rounds. A site of several pages: give each page its own folder (`--out verify/<page>`). A shop's pages are checked as their own kinds: `--landing --shop home`, `--shop list`, `--shop product` (`references/shop.md`, section 9). Then look at every `walk-*.png` and the three `first-*.png` (a wide monitor, a common laptop, a small low one) yourself: one big thing on the first screen, a picture on every screenful, no run of small things of one kind, every label readable at 390.
2. Read every heading, lead and button aloud against `references/page.md`, section 4: a phrase from its list is rewritten, not polished. Then answer the list of `references/convert.md`, section 10, and fix every "no".
3. If a browser tool is at hand, open the page: the motion runs, stops off screen and stands still under reduced motion; every demo plays. If not, say so in the hand-over.
4. Run the `design-critic` agent once (without the plugin installed: a subagent given `agents/design-critic.md`). Hand it eight shots at most: `walk-1440-01`, one motion frame, three desktop screens that differ most, `walk-390-01` and the phone screen rebuilt most; with them the brief, `.design/DESIGN.md` and the calibration files. Ask it two extra questions: "What would a visitor describe an hour after seeing only the first screen?" and "What does this product do and why would one need it, judging only by the first screen?", and ask it to read the page as a cold reader (its own instruction says how). If the honest answer is "a dark page with boxes" or "a site like any other", go back to the big thing, not to polish. Its rule-backed findings get one more round of fixes and a last verify run.
5. Hand over: file paths, the shots, what was not checked, and what in the head still waits for the site's address (`references/live.md`, section 1). When the user gives a verdict, append their words to `.design/calibration.md`.

## Ten rules of this mode

For a shop, `references/shop.md`, section 8, says where rules 1, 2, 5, 6 and 9 bend.

1. The first screen holds one big thing, a headline, one sentence and one action. The headline, with the line under it, says what the product is and why one needs it; a metaphor a visitor cannot connect to a product fails. The big thing takes most of the screen, or the headline itself is the big thing set huge. Nothing beside it competes: no cards, tiles, chips, small charts or a dashboard. A shop's home is the one exception: a short hero with its goods right under it (`references/shop.md`, section 2).
2. Many small things of one kind read as AI-made anywhere on the page: a grid of identical icon cards, rows of thin columns, panels of one size, a row of pills holding phrases. Show one thing large, or vary the sizes so one leads.
3. No real screens yet, no interface. Show the world, the work, the people and the result; a rebuilt screen appears lower on the page only when the product exists, at a readable size. A bot's chat is a real interface when its real messages exist: it may be rebuilt as a chat.
4. A picture on every screenful, made or chosen for this product (`references/pictures.md`). Never people at laptops, plastic 3D blobs, or faint drawn lines standing in for a picture.
5. The house look on every landing (`references/finish.md`, sections 3 and 4): the `ui` tokens, one theme (dark by default, light by the user's choice), monochrome chrome with one brand colour on the action and small details, Geist for text and one display face with Cyrillic for the huge headline; a header with the name or logo.
6. The world lives on the first screen (never dimmed for the text), may return in the final call, and otherwise inside panels; the sections between stand on the plain canvas (`references/world.md`, section 4). A backdrop behind the whole page only on request, and then light without small objects. No world in flat code blocks, no glow, no gradient blobs, no particles, no faint lines, no drawn rails or frames.
7. Motion means something: the big thing breathes slowly, demos play while in view, a headline or a figure arrives once. Nothing pulses; not every block fades in.
8. Words the buyer would say (`references/page.md`, section 4): plain and short, outcomes, names and numbers from the product; no phrase that would fit any competitor, no names of technologies, no costs the buyer did not ask about. Prices in plain numbers, the action in a messenger or a call before any form (`references/convert.md`).
9. Neighbouring sections differ in composition and in surface (canvas, raised block, tinted strip) and flow into each other: no picture ends in a hard edge against the canvas, and the final call returns to the hero's world (`references/page.md`, section 6). Text stands in its own zone or on an opaque panel at a contrast of 4.5:1; a huge headline sets in two or three lines.
10. Everything works without motion, on a phone, and before the script runs.

## Reference files

- `references/product.md`: reading the project, the product's passport, the user's two choices (the hook and the signature), the page that sells one hook.
- `references/convert.md`: what makes a landing sell, measured: the first screen, the action, proof, price and risk, the process, words, speed, and the check.
- `references/hooks.md`: the kinds of big thing, three concepts, what to do after the answer.
- `references/finish.md`: what makes a first screen alive, what reads as AI, colour, light and type.
- `references/pictures.md`: where pictures come from, how to describe them, how to place them.
- `references/parts.md`: ready code: moments, demos, classes, the starter's mechanics.
- `references/world.md`: motion and life: what may move, demos, scroll stops.
- `references/page.md`: the plan, compositions, words, the phone, the check.
- `references/live.md`: before the page goes live: the title and description, the preview of the link, structured data, `robots.txt` and the sitemap.
- `references/shop.md`: which kind of site this is; a shop's home, catalogue, product page, cart, promotions and the law, and their check.
- `scripts/pixels.py`: generated pixel art snapped to one grid and palette, sheets cut into sprites. `scripts/shoot.mjs`: first screens of real sites on one numbered sheet, for a blind look.
- `../ui/references/`: components, motion recipes, image trust rules, Cyrillic type.
