# The first screen: alive or AI-looking

Basis: the blind test of nineteen real first screens (`hooks.md`), and three rounds of sketches built by this skill that were rejected as AI-looking. Every sketch of that round was called AI-looking in review.

## 1. One big thing, and air around it

- One thing leads: a picture, characters, huge type or the product shown large (`hooks.md`). It takes most of the screen, or the headline itself is set huge.
- Few words: a headline of two to seven words, one sentence, one action (one button; a second, quieter one only when it leads to the same goal), a short header. A wall of text reads as AI-made even beside a good photograph.
- Air: what is not the big thing or the words is empty, or is the picture.
- **Nothing stands beside the big thing as an interface box**: no cards, tiles, chips, small charts or panels next to it. The only raised object is the main action.

## 2. What reads as AI

Every item here was named in reviews of AI-built sites, or by the user about sketches of this skill:

- **Many small things of one kind**: a grid of icon cards, three identical feature cards, 21 thin columns, panels of one size, a dashboard, a row of pills holding phrases. The eye finds nothing to hold.
- **An interface invented from rounded boxes**: a panel, a table and a scheme drawn for a product that has no such screens.
- **The noise on a dark page**: a near-black page carrying an icon grid, cards or faint lines, the headline centred over them; also a purple-to-blue gradient. The dark itself is the house look (section 3), not a tell.
- **The builder's skeleton**: the name on the left and the phone on the right, a headline, one sentence and two pill buttons beside a picture, the same on every sketch. Three looks on one skeleton read as three templates.
- **Decoration standing in for a picture**: a backdrop of faint lines barely visible (a quiet rich backdrop is another thing: `world.md`, section 4), glows, gradient blobs, particles, a golden figure with a sheen and a shadow.
- **Plastic pictures**: waxy 3D, perfect symmetry, everything equally sharp, stock people at laptops.
- **Motion everywhere**: the same fade-in on every block, things that pulse.
- **Smooth copy**: phrases joined with dashes, things in threes, "not just X but Y", a promise that fits any competitor (`page.md`, section 4).

Dark itself is not the problem: dark first screens with one strong picture were liked. Nor is a centred headline, nor the fact that a page was made with AI: four of the six AI-built screens in the test were liked, and one studio-built page was called AI. What matters is what the screen shows.

## 3. The house look

A landing wears the look this plugin was made for, the same on every product: the `ui` skill's tokens as they are (the near-black canvas `--bg-0` and its raised surfaces `--bg-1` to `--bg-3`, the monochrome text greys, the light action, hairline borders), dense and precise like the best product sites, nothing decorative. In review, sketches that each wore a different look were rejected as template-like; pages came together only in the house look.

- **One theme per landing, dark or light, never both.** Dark is the default. The house light theme (`data-theme="light"`) is the other choice, and it is the user's to make: offer it when the page will be carried by daylight photographs (a local service, shops, people, places), which sit naturally on a light page and look like bright holes on a dark one. Show the chosen first screen once in each theme, blind, and build only the one picked. No theme switch on the page. 
- **One brand colour.** Every landing has one: the product's own, or, when it has none, one taken from its world (the yellow of a work lamp, the green of a garden). It colours the action (`--cta-bg`, with `--cta-fg` at 4.5:1 on it) and small details: step numbers, a badge, a link, one highlighted word or figure, the logo mark. Never the canvas, never large fills, never a second colour. A page without it reads as an unowned template. 

- What changes between products is what the page shows and how: the hook, the big thing, the arrangement, the motion, the pictures. The palette and the text face stay.
- Colour comes in with the content (the pictures, the character, the product) and with the one brand colour; the rest of the chrome stays monochrome.
- One raised surface may carry the main object (the product at work, the character's stage, a report); the text stands on the canvas, not in boxes.
- The product's own brand (a logo, a mascot) sits inside this look, and the header shows it: the name or logo, three or four links, the action (`.site-head`).
- `.design/brand.css` holds the display face (`--brand-font-display`: the headline's `--t-hero` follows it) and the brand colour (`--brand-accent`, `--cta-bg`, `--cta-fg`); it does not override `--bg-*`, `--fg-*` or `--line-*`. Contrast for text stays at 4.5:1, over pictures too.
- The dark of the house look is not the AI look: what read as AI on dark pages was the noise on them (section 2).

## 4. Type

- One **display face**, the same for the three concepts, and it has one job: the page's headline and the name in the header. Everything else is set in the text face, Geist (`--font-sans`): section headings, prices, figures, buttons, the names of goods. Where they need weight, Geist goes to 600 or 700 and tightens; it does not change face. A price or a figure wears the display face only when it is itself the page's one big thing. A display face on every level reads as shouting, and a wide one makes a price half as long again.
- The display face comes from a short list, each with full Cyrillic, at weight 600:
  - **Unbounded**: wide, a poster's voice. Games, tech, loud products; a headline of up to four words.
  - **Geologica**: calm and even. Services and tools; headlines that run longer.
  - **Fixel Display**: soft and open. Shops, food, things for the home.

  Pick by the product and the headline's length, and say which and why in one line under the sketches; show the same first screen in another face of the list when the user asks. Unbounded and Geologica load from Google Fonts with the Cyrillic subsets. Fixel Display (MacPaw, OFL) is not there: declare it with `@font-face` from `https://cdn.jsdelivr.net/gh/MacPaw/Fixel@main/fonts/webfonts/FixelDisplay-SemiBold.woff2`, and copy the file beside the page before it goes live.
- Outside the list: Geist as its own headline reads as no face at all, and serifs and rounded faces leave the house look. Another face only when the user names it.
- A huge headline sets in two or three lines in every desktop window, from a 1366 laptop to a 1920 monitor: its column is wide enough for that (about half the screen or more, 640 px at least), and its size is tied to that column, not to the window's width alone. A display face broken into one or two words a line reads as squeezed; shorten the headline or widen its column, never shrink the type to fit.
- Check every face on «її», «ії», «дії», «Їжак» before it goes into a sketch (`../ui/references/typography-ua.md`).
- Size: a headline of 64 to 120 px at 1440; huge type 120 to 200 px; tight line height (0.9 to 1.05) for the big sizes.

## 5. Material

`.solid` (a figure with a sheen) and `.cast` (a shadow under an object) read as AI decoration when used by default; they are for a user who asks for them. Shadows stay dark, never coloured; no glow around text.

## 6. Before you show it

- Describe the screen in one line as a visitor would. If the line is about boxes, lines or a dark page, the big thing is missing.
- Count the small things of one kind on the screen: more than five in a row or a grid is a finding.
- The screen holds together at 1440 by 900 and in three more desktop windows: 1920 by 940, 1536 by 730 and 1366 by 650 (`verify.mjs --landing` shoots them as `first-*.png`). Look at each: nothing climbs onto the headline in the low ones, nothing floats lost in the wide one.
- Watch it for ten seconds: the picture breathes, the headline has arrived, nothing collides.
