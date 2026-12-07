# Ready parts: what is already built

Read this before the sketches and before the build. The fragile pieces of a landing are written once and tested; use them and spend the effort on the big thing, the pictures and the words. The parts carry mechanics, not a look: colours, fonts and the arrangement come from the chosen concept.

| File (in `assets/`) | What it is |
|---|---|
| `scene.js` | `window.nuScene`: runs canvas scenes, backdrops, layered worlds, scroll stops and replaying demos by the contract of `world.md`, and the landing moments |
| `landing.css` | pictures on the first screen, the header and footer, the scene boxes, nine section compositions. Load it after `tokens.css` and `kit.css` |
| `starter.html` | a catalogue of working mechanics on one invented product; its look is not a model (section 1) |
| `backdrops.js` | the starter's drawn backdrops; an example of the `nuScene.backdrop` mechanism only. Drawn backdrops of faint lines read as AI-made: do not draw one for a product |

Copy `landing.css` and `scene.js` into `.design/` next to `tokens.css`, `kit.css` and `motion.js` before the sketches; `starter.html` is opened at the build.

## 1. The starter page: mechanics, not a look

The starter is a garden planner built from every part: a header, a first screen, nine compositions, demos, moments, the phone forms, a bottom bar. Its look (a near-black page, one green, a figure with a sheen, drawn nights as columns, backdrops of faint lines) was itself called AI-looking in the blind test (`finish.md`). So:

- **Take its mechanics**: the skeleton, the classes, the calls, the timing, the demo and phone patterns.
- **Never its look**: not its colours, not its font, not its drawn scenes or backdrops, not its first screen, not its `.solid` figure. The first screen comes from the chosen sketch; the look from the kit's tokens and `.design/brand.css`.
- At 390 it shows the phone forms of `page.md`, section 10: the figure and its caption on one row, the 21 evenings as a calendar, the plot in two columns. Look at them before writing the phone styles of a section.
- The page needs `<body class="app">`: without it the kit does not set the type or the colours.
- Every block that still shows the invented product carries `data-example`. Remove the attribute when the block shows the real product; delete the blocks the page plan does not use. `verify.mjs --landing` fails a page with an example left in it.
- The sections stand in the order of a visitor's questions (`page.md`). Take the compositions the plan names; a home page needs at least four different ones, not all nine.
- The page's own classes keep the `lp-` prefix; the parts' classes have none.
- Do not read `landing.css` and `scene.js` through: this file lists what they give. Read the starter in pieces. Every part of it has three pieces under one name: its styles (`/* ---- name`), its markup (`<!-- ==== name`) and its script (`/* ---- name`); search for the name. Start with the header ("site-head"), then take the sections the plan keeps. Its phone forms are examples of layout only: its drawn nights and plot are the look it must not pass on.
- The tokens you need without opening `tokens.css`: colours `--bg-0` to `--bg-3`, `--fg-1`, `--fg-2`, `--line-1` to `--line-3`; type `--font-sans`, `--t-hero`, `--t-section`, `--t-lead`, `--t-title`, `--t-body`, `--t-small`; space `--s-1` to `--s-8`, `--s-12`, `--s-16`; radius `--r-sm` to `--r-xl`; motion `--dur-exit`, `--dur-enter`, `--dur-moment`, `--ease-out`, `--ease-move`.
- The display face (`--brand-font-display`, which `--t-hero` and `.t-hero` follow) and the brand colour go into `.design/brand.css` (`finish.md`, sections 3 and 4); the house colours stay in the kit's tokens. `--obj` and `--obj-ink` colour only `.solid` and `.tile`, which a page uses only when the user asks.

## 2. Scenes: `nuScene`

```js
nuScene.canvas(box, {            // box: the .scene element; a canvas is added if it has none
  still: 8.8,                    // the second that shows the scene at its most telling moment
  from: 1,                       // optional: the second it starts at
  pointer: false,                // true: draw gets the mouse as { x, y } from -1 to 1, eased
  draw(ctx, t, w, h, pointer) {  // t: seconds the scene has run; w, h: CSS pixels
    const u = t % 10;            // loops: make everything a pure function of t
  },
});
```

`canvas` keeps the contract for you: one canvas at a pixel ratio of 2 at most, a loop that runs only while the scene is on screen in a visible tab, one frame at `still` under reduced motion, on weak devices and before the start, a redraw on resize. Because `draw` is a pure function of `t`, the still frame and every screenshot are exact. Take randomness from `nuScene.rand(seed)`, so the scene is the same on every load. Things outside the canvas that follow the scene (a lit tile, a label, a notification) are updated from `draw`, and only when their state changes.

```js
nuScene.backdrop(box, {          // a quiet backdrop drawn by code behind the page (world.md, section 4), never faint lines
  draw(ctx, t, w, h, env) {      //   env.u: the scroll through the box, 0 to 1
                                 //   env.calm(el, pad, alpha): a calm zone under a block of text (40px, .8 by default)
  },
});
nuScene.layers(box)              // a world from artwork: .world > .world__layer (data-px="3" on .world: moves in whole art pixels)
                                 //   data-depth="0…1": how far a layer leans after the mouse
                                 //   data-drift="90": seconds per pass for a strip that tiles sideways
nuScene.stops(panels, pos => {}) // a journey: pos glides 0, 1, 2… as each panel passes the middle of the screen
nuScene.play(box, {              // a product demo: replays while on screen, shows its result otherwise
  reset() {}, pause: 3600,
  steps: [[900, () => {}], [1500, () => {}]],   // [ms after the previous step, what happens]
});
nuScene.ease(u)  nuScene.out(u)  nuScene.lerp(a, b, u)  nuScene.clamp(v)  nuScene.ink(el, '--token')
nuScene.calm()                   // true while motion is allowed (no reduced motion, not a weak device)
```

Two scenes in the starter show the pattern: the 21 nights and the season band. Drawn scenes belong in demos and charts lower on the page (`world.md`, section 3); on a first screen a drawn scene is one big bold object, never fine lines, columns or small labels.

A step that carries words stays long enough to read: in the starter one message holds from the first event to the last, then gives way to the one that matters. A label that changes with every tick of the scene cannot be read.

### Moments: one planned motion per section

Stronger than an app screen allows, so they live here and not in the `ui` kit. Each plays once, as its block comes into view; nothing is hidden without the script, and under reduced motion every block stands in its final state.

| Call or class | What happens | Use it for |
|---|---|---|
| `nuScene.words(heading)` | the words rise out of their own line, one after another | the page's headline, a section heading that carries the idea |
| `nuScene.count(el)` | the figure counts up to its value and settles ("147", "$27,400", "30 years") | a statement, a key number |
| `nuScene.each(box, { gap })` | the children arrive one after another | tiles, cards, steps, close-ups |
| `nuScene.chart(svg)` | `[data-draw="line"]` draws, `[data-draw="fill"]` comes up under it, `[data-draw="mark"]` lands last | every SVG chart |
| `nuScene.assemble(box)` | the children come together as the page scrolls the box into view | a product object made of parts |
| `nuScene.tied(el, u => {})` | your own motion tied to the scroll, `u` from 0 to 1 | one object per page at most; never text |
| `.spot` and `nuScene.spot()` | the card lifts and a soft light follows the pointer over its face and edge | cards and tiles a visitor can explore |
| `.travels` | on a site of several pages the one object with this class on both pages moves from its old place to its new one; pages cross-fade | the object a block and its detail page share |

Quiet by choice: buttons and links answer with a little more light and a leaning arrow (`.btn .arrow`), plain text blocks fade up with `nuMotion.reveal`, and text is never tied to the scroll.

## 3. Pictures, panels and material

| Class | What it makes |
|---|---|
| `.first--picture` | the first screen with a picture behind everything: put a `.pic` first inside `.first`; the copy stands over its calm side |
| `.pic` | a picture filling its box (`<div class="pic"><img …></div>`); set `--pic-at: 65% 50%` for the subject's centre on any crop |
| `.pic--breathe` | the picture zooms slowly, about 6 % over 24 seconds, there and back; still under reduced motion |
| `.pic--mask-left`, `-right`, `-bottom` | a soft darkening on the side where the text stands, in the page colour; the rest of the picture stays as it is |
| `.stage` | a box that clips and stacks its content |
| `.backdrop` | wraps a stretch of the page that shares one picture or scene behind it (`nuScene.backdrop`, or a `.pic` inside) |
| `.panel` | an opaque raised panel: text over a picture, a product view |
| `.frame` | an image or product view inside the margins: a radius, a hairline |
| `.example` | the label on an example that could pass for real data |
| `.solid`, `.cast`, `.tile`, `.btn--lit` | a figure with a sheen, a contact shadow, raised tiles, a lit button: only when the user asks for this material (`finish.md`, section 5) |

## 4. The first screen and the page

| Class | What it is |
|---|---|
| `.wrap` | the page container: 1200px at most, side gutters |
| `.site-head`, `.site-head__logo` | the header: a logo, a `nav`, an action; every landing has one |
| `.block`, `.block--lift`, `.strip` | section surfaces: a raised rounded block inside the margins, the same lifted for the main one, a tinted strip across the full width (`page.md`, section 6) |
| `.proofline` | two or three real facts in one quiet line under the action (`<b>` for the figures) |
| `.send` | a typed first step, only for a product that begins with input: a `.field` with an input and the action beside it |
| `.ph` | one calm grade for real snapshots on the dark theme |
| `.first` | the first screen: a column as tall as the window; `.first__hook` is the big thing's own area and takes the height that is left; `.first--backdrop` puts it behind the copy; `.first--picture` puts a `.pic` behind everything. Its `.wrap` grows to fill the column: with a column of your own inside `.first` (copy above, a scene below) give that `.wrap` `flex: 0 0 auto`, or an empty band opens between the action and the scene |
| `.scene`, `.scene__poster` | a canvas scene's box, and the image under an artwork or film scene |
| `.world`, `.world__layer` | a layered world |
| `.px`; `.world--px` with `data-px` and `--px` | pixel art at a whole scale without smoothing; a pixel world whose layers lean in whole art pixels (`world.md`, section 6) |
| `.section-top`, `.caption` | a section's heading block and a one-line caption |
| `.site-foot` | the footer: the logo with one line, then columns of links; it paints its own opaque surface (`--bg-1`) from edge to edge of the window, so it never stands over the backdrop (`page.md`, section 6) |
| `.site-foot--line` | the footer for five links or fewer: the logo, a `nav` of links and one small `p` in a row |
| `.site-foot__name`, `--quiet` | the product's name set large across the footer: `<div class="site-foot__name" aria-hidden="true" style="--chars:6"><span>Name</span></div>` as the footer's last child. `--chars` is the number of letters; tune `--wide` (about .6 for the text face, about .8 for a wide display face) until the word spans the width uncut (`verify.mjs` warns when its end is cut off) |

From `kit.css`: `.section` (the space between sections), `.t-hero`, `.t-section`, `.t-lead`, `.faq`, `.cta-bar`, `.btn`. From `motion.js`: `nuMotion.reveal` and `nuMotion.ctaBar`.

Four things that break without a word from `verify.mjs`, so look for them:

- **A main button outside `.first` and `.section`** is as wide as its row (the kit's `.btn--primary` is full width; the landing narrows it only inside those two). A first screen of your own without `.first` sets `width: auto` on its buttons.
- **Your own columns on a composition**: a rule of yours such as `.lp-steps { grid-template-columns: ... }` also beats the composition's phone rule, and the section stays in two columns at 390. When you change a composition's columns, repeat its phone rule for your class.
- **A block sized by `aspect-ratio` inside `.final`** (a scene in the final call) collapses to no width: `.final` centres its children. Give the block `width: 100%`.
- **The last of an odd number of close-ups** (the third of three) spans the full width: it needs a picture about 1200 px wide, not the one cut for a half.

## 5. Section compositions

One class per composition of `page.md`; neighbours never share one.

| Composition | Class | Notes |
|---|---|---|
| First screen | `.first` | the first screen, arranged by the chosen sketch |
| Split, object leads | `.split` | the object is the first child and takes the larger half; `.split--flip` puts it on the right, `.split--top` aligns the halves at the top |
| Stage | `.show` | a heading, one wide `.frame` or `.panel`, `.show__note` |
| Close-ups | `.closeups` | two to four `figure`s of unequal size, each a `.frame` and a `.caption` |
| Statement | `.statement` | `.statement__big`, `.statement__note`; a chart may stand under it as its proof |
| Steps rail | `.steps` | three to five children, each a `.steps__object`, an `h3`, a sentence |
| Comparison | `.compare` | two columns, or `.compare--rows`; the product's side is `.is-ours` |
| Band | `.band` | a photo, a scene or a world across the content width; `.band__text` on its masked side |
| Table | `.plans` | a `table`: labels once on the left, the main plan's cells `.is-main` |
| List | `.faq` | `<details name="faq">`, one open at a time |
| Final call | `.final` | an object, one sentence, one action; with `.stage` it is a lit panel |

Rhythm: a statement and the final call are calm screens, and calm screens work between dense ones. Two calm screens in a row read as emptiness, so plans and questions share one screen (`.split.split--top`) instead of standing as two screens of text.

## 6. What the parts do not do

They do not choose the idea, and they carry no pictures and no look: a page built from them with the kit's colours and font and no big thing is the AI-looking page again. They are a floor: change sizes, proportions, colours, fonts and the first screen's arrangement to fit the concept the user chose.
