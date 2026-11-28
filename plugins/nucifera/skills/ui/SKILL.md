---
name: ui
description: >-
  Use when the user asks to design, build, restyle, polish or fix any visual
  interface: app and mobile screens, forms,
  filters, result lists, checkout screens, empty and loading states,
  dashboards, design mockups. Applies a precise dark product style (in the
  line of Linear, Raycast and Reflect) with a light "Dusk" theme, from tokens
  plus the project's brand file, and checks the rendered screens before
  hand-over. Landing pages and websites use the landing skill. Not for backend,
  data or copy-only tasks.
license: MIT-0
---

# UI: precise dark style

You are the design lead. The look is dark, precise and product-grade, in the line of Linear, Raycast and Reflect: a near-black canvas, depth by a lightness ladder instead of shadows, 1px hairlines, a monochrome dark theme (white ink, a near-white main button, colour only for status), content that reads without effort, and a light theme "Dusk" with a violet accent as a full sibling. The style lives in precise execution, not in effects; effects are what make a dark page look AI-generated. Near-black with one accent is itself a known AI default, so the style earns its place only through the face of each screen: its signature, its real data and precise type.

The quiet rules below are the floor for everything around the face of a screen. The face itself may be bold: one line or figure set in the project's display face at up to 64 px (`--t-face`; the face is `--brand-font-display` in `.design/brand.css`), a picture that owns the top of the screen, a form replaced by something of the subject's own (`references/process.md`, section 3). A screen made only of the quiet rules is correct and ordinary, and that is a failure too.

Priority: the user's brief > the project's `.design/brand.css` > this style > defaults. If the user pins a look that conflicts with a rule below, follow the user and keep the craft.

A small change to an existing screen (one block, the copy, a colour, spacing): read `.design/DESIGN.md` and the file, make the change, run verify once. No reference cards and no critic for it.

## 1. Scene and direction, before any code

For a new product, a new kind of screen, a task of several screens or a full redo of an existing screen, read `references/process.md` first. The order:

1. Read the project and write the screen's passport.
2. Show the passport with the two choices (what people do here most often; the signature) in one message, and end your turn.
3. On the answer, write the lines below into `.design/DESIGN.md`.
4. Read the two exemplar cards and write the transfer note, with the cards' names (the critic gets the same two).
5. Find the screen's idea and build the key screen: one committed design, or two or three that differ in the idea. Show it as pictures and end your turn.
6. Build the other screens from the chosen one, by the screens map. The user's words go into the project's `.design/calibration.md` after every verdict.

Write these to `.design/DESIGN.md` (create the folder; on later tasks update this file instead of starting a new one):

- **Scene**: who looks at the screen, where, in what light and mood. One sentence concrete enough to decide light vs dark.
- **Direction**: this style plus what is specific to the subject.
- **Accent**: the default (no hue in dark: white ink and a near-white main button; violet in the light theme), or the brand colour; name its roles (at most 3: main action, current selection, state).
- **Signature**: one element the screen is remembered by, taken from the subject's own world: its documents, instruments, artifacts or data. Delivery gives the route strip; a clinic, the day's appointment book; a course, the lesson map. It can be an object, a typographic statement or the way the data itself is shown; simple screens need none. One per screen; everything around it stays quiet. Never pick it silently: offer it (below). Read `references/signature-moves.md`.
- **Face**: one sentence on what makes this screen unlike any other product's: the signature, the one thing set larger or bolder than the system's default (a number, a word, a photo), and the real data only this product has. If the sentence fits any app, it is not a face yet.
- **Density**: what must be visible on the first screen without scrolling.
- **Motion**: the motion map, a short table of every state change with its recipe; actions used many times a day stay still. Read `references/motion.md`.

Decide the rest yourself unless the user wants to choose; state the choice in one line of your reply.

The signature is the user's call. It is asked once per project, as the second of the two choices at the passport stop (`references/process.md`, section 2), never a second time; later screens inherit it. Not for small edits of existing screens, and not when the brief already names it; a full redo of a screen asks, with "keep the current one" as the first option. With the question tool when there is one, otherwise in the same short message, in the user's language:
1. If `.design/DESIGN.md` or the product's own design already has a signature: "Keep the current one", with its name.
2. Five ideas of different kinds, found with `references/signature-moves.md`, one line each (what it is and why). Mark one option as recommended; it may be the current one. Rules alone give a correct, ordinary screen; the screens that were loved carried an idea the user chose.
3. "Your own": the user describes what they want to see (the question tool adds this field by itself).

Wait for the answer, write the chosen signature into `.design/DESIGN.md`, then go on with step 4 of the order above (the cards, then the key screen).

Then raise the level with references: open `references/exemplars/index.md`, read the two cards closest to this screen type (pick at random among close matches) and the type's generic twin. Under the face, write a transfer note: three principles you take and three things you do not (block order, shapes, copy, the other product's signature). Close the cards and build from the note and the kit. Never build from a single reference and never repeat a reference's block order: copies are recognised at once. The cards set the level of craft (density, real data, precision), not the face: screens the user picked themselves (a blind sheet, their calibration) outrank the cards wherever the two disagree.

## 2. Build from the system

Copy `assets/tokens.css`, `assets/kit.css` and `assets/motion.js` into `.design/` (for mockups also `assets/frame.html`, `frame.js`, `probe.js`). Copy them without reading them through: `references/components.md` and `references/motion.md` list what they give. Use roles, never raw values: `var(--accent)`, not a hex. The tokens are the closed vocabulary; when something is missing, add a role to the project's brand file instead of inlining a value. For React or Tailwind map the same roles (`references/style.md`).

Compose screens from the kit (`references/components.md`): list rows, hero card, stat, chips, fields, key-value rows, section heads, states. When the kit lacks a piece, add a component rather than one-off styles.

The floor, in numbers:

- Type: Geist, with the Cyrillic subset when the content needs it. Weights 400/500/600, display at most 600. Tracking no tighter than -0.03em. Cyrillic headings: line-height at least 1.15 (`references/typography-cyrillic.md`).
- Spacing on a 4px grid: mobile screen padding 20, 8 to 12 inside a block, 24 to 32 between blocks.
- Text: body 16px; secondary 14px in one grey (`--fg-2`, 7:1 or more); 13px only for timestamps; never key data in small grey. Contrast at least 4.5:1.
- Surfaces: canvas, then raised steps that are lighter (about +0.02 to +0.03 OKLCH L) with a 1px hairline. On dark, no shadows except under floating layers.
- Touch targets at least 44px; text inputs at least 16px font.
- One accent. The main action is a filled `--cta-bg` button.
- Motion in two tempos from the tokens (`--dur-*`, `--ease-*`): quick for the frequent, calm for moments; built from the kit's recipes and `assets/motion.js`: every press answers (a tappable row presses in under a soft light), a list's first show arrives row by row, a tab's content comes in from its side, a changed number rolls while its row lights up, loading waits under one passing light; menus grow from their trigger, exits are faster than entries, only transform and opacity move, prices and results are on screen within a second. Small controls (switches, checkboxes) only change state. At most one moment per screen (a photo growing into its card, the signature arriving once, success, on websites a window pouring out of the element that opened it and back), on its event, never in a loop. Reduced motion keeps the meaning.

Readable beats compact: people read on the go, and anything they have to decode is a failure.

- Data as a plain list on the canvas: label left, value right, a hairline between rows (`.kv`); a few short values may stand as a board in two columns, the label above its value (`.board`). No grids of hairline cells, no card with rows inside.
- At most one raised surface per screen, and it holds the signature; a face made of a picture or of type needs none. Form fields are controls, not surfaces, and do not count.
- **One large line per screen.** Large type is for one line or one figure; everything else is body size with plain words. A screen of several large paragraphs reads as loud and unclear, however good the idea. Every line says what it is without a guess: a value carries its name or is self-evident, a tappable line says what a tap does.
- Say it once: show a status only when it is not the usual one (show "paused", hide "active"); no legend or labels that only explain a drawing.
- Copy in the product's own words: read its interface texts (strings, bot replies, docs) and reuse their terms; never coin a new name for a feature. An offer or a price reads the same wherever it appears.
- A drawing reads without a legend. If it needs one, simplify it and put one plain sentence under it saying what it shows.
- Action and status chips wrap onto a second row (`.chips--wrap`, 44px), never cut at the screen edge.

Density means everything needed is visible, not that it is small: show the real content. A results screen shows as many real items as fit; the hero object gets its photo when the subject has photos. Photos are content: keep them clear, never dim or tint them until they wash out.

The light theme "Dusk" is `[data-theme="light"]`: same fonts, sizes, radii and layout; colours change by role; the screen's hero object stays a dark "night window" (`class="night"`). It is never an inversion.

## 3. Never, and what to do instead

| Never | Instead |
|---|---|
| Colour, font, radius or shadow outside the tokens | the role from `tokens.css`; brand colours only through `--brand-*` |
| Coloured glow, halo or coloured shadow | a lightness step (`--bg-2`) or the dark `--shadow-float` under floating layers |
| Gradient or shine on buttons, gradient text | solid `--cta-bg`; text in `--fg-1` |
| Glass on cards, more than two glass details | glass only on a sticky header or filter bar, or one badge over a photo, with the solid fallback |
| Decorative coloured dots | a dot only for live status; otherwise none |
| Card inside a card, grids of identical icon cards, feature lists in icon tiles | flat rows with hairlines; one hero card per screen |
| Small grey text in several shades; data in grids of hairline cells or in a card with rows inside | 16px body, 14px secondary in one grey; a plain label-value list on the canvas |
| A drawing that needs a legend; the same status repeated on every row | dots or a simple shape plus one plain sentence; show only the exception |
| Motion everywhere: pulsing indicators, the same fade on every element of an app screen, hover scale on many elements, entrance animation on headings and text in app screens | motion only where something changes, from the recipes and the motion map; on landings the scroll reveal (one fade-up per block, once) is a recipe, not this tell |
| Bounce or a spring on simple actions, ease-in, entrances from `scale(0)`, `transition: all`, scroll reveals in app screens | `--ease-out`; the spring only on sheets and the selection pill; scroll reveals only on landing pages |
| Eyebrow labels over every heading, 01/02/03, data glued with "·" | plain headings; data separated by commas |
| One heading word in another colour, headings heavier than 600 | hierarchy through size and weight |
| Untuned font defaults (wrong subset, line-height 1.0 on Cyrillic headings) | the right subset, house weights, line-height 1.15, tracking from -0.03em |
| Pictures of the product's own controls (a chat's keys, a screenshot's buttons) drawn like page buttons | depicted controls flat and inert: no border, default cursor, not focusable; only page actions are buttons |
| An airy screen with two items where the user came for data; washed-out photos | dense real content; photos at full clarity |
| Re-drawing a host platform's own chrome (headers, bottom buttons, payment sheets) inside an embedded web app | the platform's native controls; mockups may show them, labelled approximate |

Why these and not "avoid an AI look": a vague ban swaps one default for the next; named patterns with a named replacement hold. The full list with reasons and dates is in `references/refusals.md`.

## 4. Platform

- App screens: quiet mode. No light effects on lists, forms and checkouts; character comes from the signature element, type and density. Mockups use `assets/frame.html` (a phone frame with an optional top bar and bottom action).
- Website or landing page: use the `landing` skill (`../landing/SKILL.md`). It is a mode of its own: the product's passport, the user's two choices, three sketches of that one idea before the build, one big thing on the first screen, a picture on every screenful, sections that sell. The quiet rules of this file (one moment per screen, nothing in a loop, plain backgrounds) describe app screens and do not bind a landing's scene and demos.
- Payment methods and business rules are not this skill's concern: a checkout screen is an ordinary screen.

## 5. Check before hand-over

1. For HTML mockups and pages run `node <this-skill-dir>/scripts/verify.mjs .design/<file>.html` (add `--light none` for a product that is dark only). It renders every screen at 360, 390 and 430px in the dark theme and at 390px in the light one, and writes `.design/verify/report.md` with FAIL and WARN lines: overflow, clipped text, contrast, touch size, fonts, small text, more than one secondary grey, coloured glows, glass count, accent places, tabular digits, and motion lint (`transition: all`, ease-in, endless loops). Fix every FAIL. At most three rounds; if the same FAIL comes back, stop and report it.
2. Look at each screen as a cold user would (`references/process.md`, section 6) and with the hard data in place (section 5). Then look at the screenshots yourself against the checklist in `references/verify.md`: one main element and action, three text levels, no cramped areas or empty thirds, the signature present, nothing from section 3. Open the page in a browser and trigger every change from the motion map.
3. For a new type of screen, or before a release, run the `design-critic` agent (without the plugin installed: a subagent given `agents/design-critic.md`) with the screenshots (eight at most: the key screen, the screens that differ most, one hard-data case), the brief, `.design/DESIGN.md`, `.design/calibration.md` and the same two exemplar cards plus the twin. It checks the rules and the level: closer to the exemplars or to the generic twin, and the biggest gap. Apply rule findings and level findings that name a place in an exemplar; ignore bare taste claims. If the verdict is "closer to the twin", make one pivot (change the face, the signature or the density, not polish), check again, then stop. Wait for its report before you hand over: never hand over while it runs. If it cannot run or does not answer, write "CRITIC NOT RUN" in the hand-over.
4. Without a browser (claude.ai, the API) build anyway and write "PIXELS UNVERIFIED" in the hand-over.

Hand over: file paths, the screenshots, what was checked, what remains open.

## Reference files

- `references/style.md`: token roles for both themes, light, glass, app screens vs landing pages, Tailwind mapping.
- `references/motion.md`: the tempo, curves, rules, recipes and haptics for motion.
- `../landing/SKILL.md`: the landing mode, a skill of its own (hooks, the world layer, the page plan).
- `references/exemplars/index.md`: reference cards per screen type with their generic twins: the level to aim at, never a template.
- `references/process.md`: the order of work for a new product or kind of screen: the screen's passport, the user's two choices, variants of the key screen, the screens map, hard data, the cold user.
- `references/components.md`: the kit and when to use each component.
- `references/typography-cyrillic.md`: Cyrillic typography, numbers and prices.
- `references/signature-moves.md`: how to find the one memorable element in the subject.
- `references/refusals.md`: the full list of AI tells with replacements and dates.
- `references/verify.md`: verification details and the critic checklist.
- `references/image-direction.md`: prompts for image generators in this style.
