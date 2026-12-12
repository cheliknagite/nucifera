# nucifera

A design skill for Claude Code. It makes Claude design interfaces in one precise style, in the line of Linear, Raycast and Reflect: a monochrome dark theme and a light "Dusk" theme with a violet accent, and it checks the rendered screens before handing them over.

> Named after *Cocos nucifera*, the coconut palm: a dark shell with a light inside, like the two themes. Status: 0.24.0, early. See "What it does not promise".

## What it does

- **Starts with a scene, not a template.** Before any code Claude writes to `.design/DESIGN.md`: who looks at the screen and where, the direction, the accent, one signature element taken from the subject's own world (a route strip for a delivery, an appointment book for a barbershop), which Claude offers you to keep, take its recommendation or describe your own, what must be visible on the first screen, and a motion map: every change of state with its recipe.
- **Builds from a closed set of tokens and components.** `tokens.css` defines both themes by role (surfaces, lines, text, accent, main action); `kit.css` has about fifteen components (rows, hero card, stat, chips, fields, key-value, states). No raw colours in screens.
- **Gives each screen a face.** Before building, Claude names what makes the screen unlike any other product's and reads two reference cards for that screen type next to a "generic twin": how a default generator would build the same content. The cards describe real products (what they measure, what to take, what not to copy) as text only.
- **Moves with intent, in two tempos.** Frequent things move at the speed of shipped products (menus in 240 ms); rare moments get a calm tempo. Ready recipes in `kit.css` and `motion.js`: presses that answer, menus that grow from their trigger, a sliding selection, sheets you can drag away, toasts, screen changes with direction, a waiting ladder that never flickers. Seven moments, at most one per screen: a photo that grows into its detail, the signature arriving once, a number that settles after an action, a success check, one pass of light over the main button, a landing's live product window, and on websites a window that pours out of the element you clicked and back into it, like the Mac genie. Prices and results never wait for an animation, and reduced motion keeps the meaning. App screens move with weight as well: a list's first show arrives row by row, a tappable row presses in under a soft light, a tab's content comes in from its side, a changed number rolls while its row lights up, loading waits under one passing light, success runs a light along the block's edge. Small controls only change state.
- **Knows a shop from a landing.** A site that sells many goods gets a shop's first screen (the goods, the way to the catalogue, the cart), a catalogue, a product page and a cart built by rules from usability tests and consumer law, and `verify.mjs --shop` checks each page as its kind.
- **Finishes the part nobody sees.** Before a page goes live it gets a real title and description, the preview of its link for messengers (a picture, a title, one line), structured data that says only what the page shows, a favicon, `robots.txt` and a sitemap; `verify.mjs` lists in one line what is still missing. Nothing there is invented, and nothing promises a place in search.
- **Has a landing mode of its own, built against the AI look.** In a blind test of nineteen real first screens the line between "alive" and "AI-looking" was neither who made the page nor dark against light: alive screens show one big strong thing, AI-looking ones show many small things of one kind (icon grids, rows of columns, a dense dashboard, a wall of text). It is built to sell as well as to look right: a measured checklist (a first phone screen that says what, for whom, where and from what price; a messenger or a call before any form; a real named person, real photos and real reviews or none; plain prices with one honest risk reversal; the process with a sample of the result; plain words; a fast static first screen) runs through the plan, the check and the critic. So the `landing` skill first reads the project folder and writes the product's passport (what it is, who buys, the pain, what only it does, the proof, the objections), shows it to you to check the facts and asks you two things with ready answers (what matters most to your buyer, and what the page's signature will be: the one invention it is remembered by) (with an empty folder or bare code it drafts the passport from guesses and a short look at the market, marks the guesses and asks at most five questions with ready answers), and picks three hooks: true points of the product strong enough to carry a page. Then it finds three concepts, each selling a different hook in a headline that says at once what the product is, and each built on a different big thing (a picture of the product's world, characters, huge type, the product shown large) and each with its own arrangement and motion, all in the plugin's own dark house look (one palette, Geist for text, one display face, kept to the headline and the name in the header, from a short list: Unbounded, Geologica or Fixel Display); it describes the pictures the concepts need and asks you to bring them before it sketches, because a picture cannot be faked with lines and boxes. No invented interface for a product without screens, no faint drawn backdrops, glows or shiny figures, and copy checked against the phrases that read as AI-written (dash-joined halves, threes, "not just X but Y"). The fragile parts come ready: `scene.js` runs breathing pictures, layered worlds, scroll stops and replaying demos while they are on screen, with a still frame under reduced motion; `landing.css` holds picture placement, nine section compositions and a header and footer; `starter.html` is a catalogue of working mechanics (its look is deliberately not a model). Every section gets at most one planned motion; buttons, links and text stay quiet. On a phone a section is rebuilt, not squeezed. Once you like something, the next rounds change one thing at a time and keep the best version; after two misses in a row it stops sketching and shows you real sites blind on one numbered sheet (`scripts/shoot.mjs`). A world behind the page is drawn layers set in depth and kept alive by code, never one dimmed picture or flat code blocks; generated pixel art is snapped to one grid and palette and sheets are cut into clean sprites (`scripts/pixels.py`, Python with Pillow and numpy), shown at one whole scale per screen.
- **Works in an order, not only by rules.** For a new product or kind of screen it reads the project, writes the screen's passport, asks you two things with ready answers (what people do on the screen most often, and what it will be remembered by), shows two or three variants of the key screen on real data, then changes one thing at a time; screens are checked with hard data (the longest name, zero and many items) and read by the critic as a first-time user would.
- **Reads without effort.** Body text 16px, secondary text 14px in one grey, data as plain label-value lists instead of boxes and grids, a status shown only when it is the exception, drawings that need no legend.
- **Names the AI tells and what to do instead.** Sixteen rules in the core and a dated list of 50 in the references: no coloured glows, no gradient buttons, no decorative dots, no small grey text in several shades, no data cut into boxes, no eyebrow labels on every heading, no washed-out photos, no airy screens where users came for data, and more. A vague "avoid the AI look" only swaps one default for another; named patterns with replacements hold.
- **Checks pixels with code.** `scripts/verify.mjs` renders every mockup screen at 360, 390 and 430px in the dark theme and at 390px in the light one, and reports overflow, contrast, touch targets, fonts that did not load, small text, extra shades of grey, coloured glows, glass count, accent use and Cyrillic line-height, plus motion lint (`transition: all`, ease-in, endless loops). No npm packages: it uses your installed Chrome, Edge or Chromium. Landing pages get a walk in real time, screen by screen, through the browser's debugging port: it fails a page with an empty screen, a stretch of sparse ones or a first screen that stands still, a page that scrolls sideways on a phone and example blocks left from the starter. It looks at the first screen in three more desktop windows (a wide monitor, a common laptop, a small low one) and at the page once more on a 360px phone, counts the words a visitor can see (not the ones hidden in the code), and reports words lying on other words, heavy sections, a first screen without one big thing, runs of small things of one kind, dash-joined headings, pixel art at a fractional scale or at two scales on one screen, media cut by the screen edge, stretched images, fixed elements lying over text and script errors. It finds holes; whether the page is good stays with the critic and with you.
- **Asks a fresh critic.** The `design-critic` agent sees only the screenshots, the brief, DESIGN.md and the reference cards. It returns at most five rule-backed findings and a level verdict: is the screen closer to the references or to the generic twin? Asked twice in both orders, with a copy check. On "closer to the twin" Claude changes the face of the screen, not the polish. Claude waits for it before handing over.
- **Keeps images honest.** Generated images are for heroes, empty states and share images, never for items on sale, their condition or anything next to a price; a brief recipe, one look for the whole set and a checklist of generator tells.
- **Handles Cyrillic properly**: subsets, line-height and tracking limits, the "її" test.

## Install

```bash
claude plugin marketplace add cheliknagite/nucifera
claude plugin install nucifera@nucifera
```

Then, once per project, inside Claude Code:

```
/nucifera:init
```

It copies the tokens into `.design/`, adds a short "Design" block to the project's `CLAUDE.md` (a line in the project file makes Claude reach for the skill far more reliably), and turns off Anthropic's `frontend-design` plugin for this project only, because two design skills pull in different directions.

Requirements: Claude Code; Node 18 or newer (22 or newer for the landing walk; the check runs at low priority on four cores, `NUCIFERA_VERIFY_JOBS` changes the number); Chrome, Edge or Chromium for `verify.mjs` (set `UI_BROWSER` to its path if it is not found). Without a browser the skill still works and marks the hand-over "PIXELS UNVERIFIED".

Update: `claude plugin marketplace update` or `/plugin marketplace update`.

## Use

Ask for any screen or mockup as usual ("design the checkout screen"); ask for a landing or a site ("build the landing for this product") and the landing mode starts with three sketches. For a new kind of screen or before a release run `/nucifera:critique`.

Your brand goes into `.design/brand.css` (colours through `--brand-*`, logo, display font). The brief always wins: if you ask for a glow, you get a good glow.

## What it does not promise

- It removes measurable AI tells and keeps a consistent, precise style. Whether people prefer its screens to ones made without it has not been measured in a fair blind test, for this skill or any other design skill. Treat it as one well-checked opinion, not a proven improvement.
- The style is one look by design. If you want something else entirely, this is not your skill.
- Code checks see geometry and colour, not taste. The critic helps with hierarchy; the final choice is yours.
- Hooks, the critic agent and the verify script work in Claude Code. In claude.ai only the core text of the skill applies.

## Contents

```
plugins/nucifera/
  skills/ui/SKILL.md            the core (about 3,400 tokens)
  skills/ui/references/         style, components, motion, Cyrillic typography, signature moves, refusals, verify, image direction
  skills/ui/references/exemplars/  reference cards per screen type, with a generic twin each (text only)
  skills/ui/assets/             tokens.css, kit.css, motion.js, brand.template.css, frame.html + frame.js (mockups), probe.js
  skills/ui/scripts/verify.mjs  screenshots and measurements
  skills/landing/               the landing mode: SKILL.md, references (product passport and hooks, big things, finish, pictures, world layer, page, parts, shop, live), scripts (pixels, shoot)
    assets/                     ready parts: scene.js, landing.css, starter.html
  skills/init, skills/critique  manual commands
  agents/design-critic.md       the critic
  hooks/hooks.json              a one-line reminder at session start
```

## License

MIT No Attribution (MIT-0). Use it for anything: personal projects, free or paid products, change it, sell it. No credit required.

Geist and Geist Mono are by Vercel under the SIL Open Font License 1.1 and load from Google Fonts. The display faces a landing may load (Unbounded, Geologica, Fixel Display) are under the same licence.

## Credits

The rules were informed by public research and by ideas from other design skills; no text was copied:

- anthropics/skills frontend-design: tell clusters, "the brief wins", spending boldness in one place.
- pbakaus/impeccable: operate vs persuade screens, honouring pinned aesthetics.
- MrIago/better-frontend: grounding design in the subject, decorative dots and pills over images as tells.
- connerkward/ckw-design-skill: rendering and judging the image, not the code.
- arsprengel/design-skill-claude-code: a scene and direction contract before code.
- Leonxlnx/taste-skill, funboy322/avoid-ai-design, AdrianKrebs/design-slop-cop: catalogues and thresholds of AI tells.
- VoltAgent/awesome-design-md: the Linear DESIGN.md as a reference for precision.
- emilkowalski/skills, kylezantos/design-motion-principles, jakubkrehel/make-interfaces-feel-better, mthines/agent-skills, bitjaru/styleseed, yetone/native-feel-skill: motion decisions, review and restraint.

kokos.
