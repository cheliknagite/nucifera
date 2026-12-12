# Verify: code measures, a fresh critic looks, the user chooses

Code measures geometry and colour; a separate critic judges hierarchy from images; the choice between two decent options belongs to a human, ideally blind.

## 1. Measure with code

```
node <skill-dir>/scripts/verify.mjs .design/<file>.html [--widths 360,390,430] [--light 390 | --light none]
```

- Needs Chrome, Edge or Chromium installed (no npm packages). Without a browser: hand over with "PIXELS UNVERIFIED".
- Mockups built from `assets/frame.html` (with `frame.js` and `probe.js` next to them) get screenshots of every screen at each width in the dark theme and at the light widths in "Dusk", plus measurements per screen. The still shots are taken with reduced motion, so moments show their end state. Other pages (landings) and URLs get screenshots only: the first screen at 360, 390, 430 and 1440 and a long view (`page-<width>-long.png`; at 1440 and 390 the walk takes it in the real window, so blocks sized by the window keep their shape), each local page inside a frame of exactly that width (headless browsers do not lay out narrower than about 500px), and the light theme when the page reads `?theme=light`. A site of several pages: `--out <folder>` for each page, or the next page's shots replace the last one's. Then it walks such a page in real time through the browser's debugging port (Node 22 or newer; `--walk off` skips it), screen by screen at 1440 and at 390, and saves `walk-<width>-NN.png` and three frames of the first screen (`walk-1440-motion-*.png`). With `--landing` it also shoots the first screen in three more desktop windows (`first-1920x940.png`, `first-1536x730.png`, `first-1366x650.png`) and reads the page once more at 360. It reports screens that are nearly empty or sparse, a first screen where nothing moves after its entrance, a stretch with no words, words lying on other words, media cut by the screen edge (`data-bleed` marks a picture meant to run off it), stretched images, a small fixed element lying over text, and script errors; with `--landing` these are FAILs: a nearly empty screen, two sparse screens in a row, or more than a third of the screens thin (detail on under a fifth of them; one calm screen between dense ones is rhythm), a still first screen (`data-hook="still"` on `<html>` declares a concept of still art), a page that scrolls sideways at 390 or 360, and a block still marked `data-example` from the landing starter. A walk that could not start is a FAIL with `--landing` (a page that was not checked has not passed): run it again. `--shop home | list | product` checks a page of a shop as its kind (the landing skill, `references/shop.md`, section 9): goods, the way to the catalogue and the cart in the home's first window; a catalogue that starts with its goods; on a product page the price, the buy button and the terms together, and no pinned bar beside the button it repeats. With `--landing` or `--shop` it also reads the page's head once and warns, in one line, about what a search engine or a link's preview would miss (the landing skill, `references/live.md`): a real title and description, the preview's three lines, structured data, a favicon, and what still waits for the site's address. A catalogue and a product page are not judged as landings, and the shop findings are warnings. It finds holes; it cannot tell whether a page is good, so look at every shot; for local pages it counts the words a visitor can see (hidden panels and closed answers are not counted; `data-note` marks a builder's note), warns above about 110 words a section on a page of over 600, and warns when the questions' `<details>` can stay open together.
- Output: `.design/verify/report.md`, `report.json`, PNGs. Exit code 1 if anything FAILs.

FAIL (fix before hand-over): overflow past the screen edge, contrast below 4.5:1 (3:1 for large text), touch targets under 44px, input text under 16px, coloured glow, gradient on a control, more than two glass elements, a font that did not load, Cyrillic heading line-height under 1.12.
WARN (look, fix unless intended): clipped text, text under 13px, more than one secondary grey, accent in more than three places, tabular digits outside prices and counters, heading weight over 600, small chips, and from the page's CSS: `transition: all`, ease-in, endless animations outside loaders.

Rounds: fix all FAILs, run again; at most three rounds. If the same FAIL survives a fix, stop and report it with the screenshot. Change one thing at a time and undo a change that adds failures.

## 2. Look yourself, with this checklist (yes or no)

0. The cold user (`process.md`, section 6): from the screen's own words, what it is, what can be done, what happens after the main button, what every number and status means.
1. One main element and one main action on the first screen.
2. Three readable levels of text (title, body 16px, secondary 14px in one grey), and nothing to decode: no legend needed, no data in boxes, nothing said twice.
3. No cramped areas; no empty area larger than a third of the screen (unless empty or success state).
4. At most three surface steps; no card in a card; glass only where allowed and readable.
5. The signature from DESIGN.md is there and carries the screen; the rest is standard. A grey screen with one accent and no signature fails.
6. Nothing from the Never table in SKILL.md and refusals.md.
7. Real data in the right language, one price format; loading, empty and error are distinguishable where relevant.
8. Main action under the thumb; where the host platform has native controls, they are used; no fake platform UI in a real page.
9. Dark theme has no hue except status colours, the main button near-white. Light theme is not an inversion: cards visible, button dark with a white label, links dark violet, hero a night window, same fonts and radii.
10. Every requirement of the brief is on screen; the hard data holds (`process.md`, section 5): the longest name, zero and many items, a missing photo; one sample story across the screens; stand-ins look like stand-ins.
11. Motion: the motion map is in DESIGN.md. Triggered in a browser, menus grow from their trigger, exits are faster, nothing waits for an animation, prices and results are there at once; a moment plays once on its event, at most one per screen; with reduced motion emulated nothing travels and all content is visible.

Screenshot checks: in Cyrillic headings the dots of Ї do not touch descenders above and "її" shows four dots; price digits line up; photos are clear; the light (landing only) has no banding and no seam under the header.

## 3. Fresh critic (agent `design-critic`)

Run it for a new kind of screen and before a release, not for every small change. Give it only: the screenshot paths, the brief, `.design/DESIGN.md`, and the two exemplar cards with the twin used for the screen. Do not explain your choices to it. It returns at most five rule findings (rule, screenshot, place, concrete fix) and a level verdict with at most two level findings, each naming an element of an exemplar; zero findings is a valid answer. Apply rule findings and level findings; ignore bare taste claims. On "closer to the twin", make one pivot, not polish. Then ask it for a verdict per finding (resolved / partial / not resolved) without a new search. It sees still images, so for motion it reviews the motion map (fix, add at most three, leave as is), not the motion itself. Wait for its answer before you hand over; if it cannot run or does not answer, write "CRITIC NOT RUN" in the hand-over instead of skipping it silently.

## 4. The user's blind choice

When two decent variants remain, show them side by side with letters instead of names and let the user choose. Agreement between experts on close pairs is about 65%; model judges are near chance there, so the human decides.
