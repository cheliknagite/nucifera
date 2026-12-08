# The page: sections, compositions, pictures, words

Read after the user has chosen a concept (`hooks.md`). Basis: landings built with this skill and the reviews they got (October and November 2026), and measurements of about twenty strong landings.

## 1. The plan

Add a "Sections" table to `.design/DESIGN.md`, one row per section, and build from it:

| Section | Visitor's question | Composition | What is shown | Picture | Motion | Phone | Words | Link |
|---|---|---|---|---|---|---|---|---|
| Hero | What is it, is it for me? | first screen | the big thing | `hero.webp`: the bar at 7:40, steam, a fogged window | the picture breathes, the headline arrives | text first, the picture a band below | 30 | none |
| Routine | What does it take off my hands? | comparison | the morning by hand against the morning with the bot | `queue.webp`: a queue at the counter | the chart fills once | the two sides stacked, labels kept | 50 | how it works |
| Output | What do I get? | band | the cup waiting with the name on it | `ready.webp` (to be made) | reveal | the picture above the text | 30 | none |

The order follows the questions a visitor asks: what is it and is it for me; what routine does it remove; what do I get; why trust it; how does it work; what does it cost and how do I try it; what else do I need to know; the final call. Merge sections that answer the same question.

**Motion is planned, not left to chance.** Each section gets one motion that fits what it shows (`parts.md`, section 2): the first picture breathes (`.pic--breathe`), the headline's words rise (`words`), a figure counts up (`count`), steps arrive one by one (`each`), a chart draws and its marks land (`chart`), a demo replays (`play`). Plain text blocks such as plans and questions fade up (`nuMotion.reveal`). Most sections need little motion: a page where every block moves reads as AI-made. Kept quiet on purpose: buttons and links answer with a little light and a leaning arrow, and text is never tied to the scroll.

If the product already has a design (a look, real screens in its `.design/DESIGN.md`), the page carries it.

## 2. Compositions

Pick one per section; each has a ready class in `assets/landing.css` and a working example in `assets/starter.html` (`parts.md`). Neighbouring sections never share one, and a home page uses at least four. Swapping the sides of a split does not make it a different composition.

| Composition | Class | What it is | Good for |
|---|---|---|---|
| First screen | `.first`, `.first--picture` | the big thing and the words, as the chosen sketch arranged them | the hero |
| Split, object leads | `.split` | the object takes the larger half, the text the smaller | one feature; at most twice per page |
| Stage | `.show` | one wide object at a readable size, a heading above, one line below | the real output, a demo |
| Close-ups | `.closeups` | two to four pictures of unequal size, each a real crop with a one-line caption | details worth zooming into; never icon cards |
| Statement | `.statement` | one number or sentence set very large, one line of support | proof, scale, a promise |
| Steps rail | `.steps` | three to five steps along a line, each with its own picture | how it works |
| Comparison | `.compare` | by hand against the product, before against after, headed by its takeaway | the routine removed |
| Photo band | `.band` | a real photo or illustration across the content width, text on its masked side | the world around the product |
| Table | `.plans` | plans or specifications, labels once on the left | pricing |
| List | `.faq` | questions or links, one open at a time | questions |
| Final call | `.final` | the page's world once more (the hero's picture or the backdrop, open), a headline that asks for the action, the action group | the end; never a card holding a stray photo |

## 3. Pictures: something to look at on every screen

- Every section shows a real thing, and most often it is a picture (`pictures.md`). Scroll the plan in your head: a screenful of text and empty canvas is a hole to fill or a section to merge.
- What to show, best first: a real photograph; a picture made for the page; the real product (a screenshot cropped to what matters, or live markup when it exists); a chart from real numbers. Never an interface invented for a product that has none.
- **No screens yet**: the steps, the comparison and the stage each carry a made picture of the work itself (for a moving company: the crew at the door, the wrapped furniture in the van, the keys handed back), never a drawn panel, board or scheme. A chart stays only when its numbers are real.
- Vary the sizes: one picture leads a section, the others are smaller. A grid of equal tiles is the AI look again.
- Crop, do not shrink. A full window scaled down until its text is unreadable shows nothing.
- Every picture sits inside the page margins with a radius, or runs as a deliberate band or a full-bleed screen. Nothing is cut by the screen edge by accident.
- If the plan needs pictures the project does not have, get them before building (`SKILL.md`, Step 4).

## 4. Words

- **Written for someone who sees the product for the first time.** A section says, in this order: for whom it is (a short overline: "for your clients", "for the director"), what it is (a heading of three to eight words), who does it and what it gives (one to three plain sentences), and shows one thing. Copy written as if the reader already knew the product is the commonest fault of a page that looks finished. In review a page the critic had called alive was unclear to its owner: for whom each section is, what it is, who does it.
- Count words by the section, not by the page: about 40 to 90 a section. A service page of six sections comes to about 300 to 750 words (a guide, not a limit: `convert.md`, section 6); a product with a dozen sections may pass a thousand, and that is right when each section explains itself. The page is as long as the decision needs: never stretched with air or repeats, never cut where a visitor still has a question.
- Copy uses the product's own words; one thing has one name everywhere; one format for prices, percents and dates.
- Words of the buyer, not of the maker: what they get and who leads them to the start, said plainly; no names of technologies, services or models (the buyer does not care what it runs on); no talk of costs the buyer did not ask about (`product.md`, section 6).
- One example story across the site: the same client, item and numbers wherever an example appears.
- The page says each thing once; details live on a detail page, in the product or in the terms.

**Phrases that read as AI-written.** Rewrite them, do not polish them:

- two halves joined with a dash ("All your team's work, on one screen" written with a dash in the middle); a dash is for a real pause in speech, rarely more than once a page;
- things in threes ("fast, simple and reliable"), and every list of exactly three;
- "not just X, but Y", "more than X", "X, not Y" as a slogan;
- a promise that fits any competitor ("the future of work", "everything in one place", "a new level"), superlatives without a number;
- a closing clause that tells the reader what to feel ("and sees what they paid for");
- arrows and emoji in text, an exclamation mark in a heading, "seamless", "effortless", "powerful", "unlock", "elevate".

 A person writes it plainer: who, what, how much, how fast, in the product's own words. Read the copy aloud: what nobody would say in a call is rewritten.

## 5. A site of several pages

When the story does not fit a short home page, do not lengthen it: split it.

- Home: short blocks, each a heading, two sentences, one thing shown and one link to the page that tells it in full.
- Detail pages: one subject each (how it works, pricing, download, help). They keep the header, the big thing in a smaller form and the same look.
- Questions live on the help page; the home page keeps at most the three or four that stop a visitor.
- Every page has the main action; the header shows where the visitor is.
- A shop (many goods to choose from) is its own kind of site, with its own first screen and pages: `shop.md`.

## 6. Rhythm and surfaces

- One idea per section; on a desktop a section fits about one screen.
- Alternate dense and calm sections: a statement and the final call are calm screens and work between dense ones. Two calm screens in a row read as emptiness, so plans and questions share one screen instead of standing as two screens of text. No scroll-snap, no slide-by-slide scrolling.
- One grid per section: columns do not change halfway.
- **No hard seams.** A picture that fills a section, or half of the screen, never ends in a straight edge against the canvas: it fades into the page colour on its bottom and inner edges (`.pic--mask-*`), or the next section starts over its faded edge, or it sits framed inside the margins with rounded corners; below it the plain canvas takes over. In review a picture ending in a straight edge against the page was called an abrupt break.
- **The footer is opaque**: its own surface (`--bg-1`) from edge to edge with a hairline on top; nothing shows through it (`.site-foot` does this itself). A footer over the backdrop was rejected in review, twice.
- **The footer holds only what exists, and its kind follows from that.** Real links only: the sections of this page, the contact, the documents; never invented ones (a blog, careers, resources of a product that has none), never a dead `#`, never a subscription form nobody asked for.
  - **Six links or more: columns** (`.site-foot`): the logo with one line, then the links in columns under short titles.
  - **Five or fewer: one row** (`.site-foot--line`): the logo, the links, one small line with the year. Three columns of two links each are the builder's skeleton (`finish.md`, section 2).
  - **The name large** (`.site-foot__name`, with either kind): the product's name across the whole width as the page's last picture, when the name is short (about ten letters at most). It stands in the text colour; in a grey (`--quiet`) when the final call's headline stands right above it on the same screen, so that one thing stays the loudest there. Never so faint that it reads as an empty screen, never a slogan, never a second headline.
  When the footer itself misses twice, look at real footers together before the third try: a gallery of them sorted by kind (footer.design) answers faster than words.
- **The final call returns to the start**: the hero's world or the backdrop opens again around the last headline and the action, so the page ends where it began. A card holding a photo of a stranger is not a final.
- **Sections are set apart by their surfaces.** One canvas from top to bottom makes the sections run together. Alternate three surfaces so that no two neighbours stand on the same one: the page colour; a raised rounded block inside the margins (`.block`, `.block--lift` for the one that matters most); a tinted strip across the full width (`.strip`). About every second section stands on a block or a strip. Never a coloured gradient to fill emptiness. In review a page on one canvas from top to bottom was felt to lack separation; the strong sites of its category all change the surface from section to section.
- **Small made details** give a section its finish: numbers on the steps, a chip with a fact, a date and a place on a result, stars beside a real rating, all in the brand colour or the greys. Bare text and bare pictures read as unfinished.
- **Labels over a picture** (a reading on a photo, a tag, a pointer) live in one wrapper with the picture, sized exactly to the picture, and are placed in per cent of that wrapper. Placed against a larger box (the figure with its caption), they slide onto the words as the width changes.

## 7. Charts and drawings

- The heading above a chart is its takeaway, in the reader's words and numbers: "On time with the queue screen: 96 orders of 100. Without it, 71." A label such as "Checks per day" says nothing; a small grey caption under the chart is not read.
- Rows are named in the reader's terms ("You, by hand", not "Manual"); the one comparison that matters is marked; an axis needs only its ends.
- A chart may fill once as it comes into view.

## 8. Evidence before claims

- Show the proof first (a real photo, a real number with its source), then the claim that explains it.
- A machine finding is worded as a possibility and says what to check ("possibly a duplicate invoice: compare it with the one of 3 March"), never as a verdict.
- Examples that could pass for real data are labelled ("Example").

## 9. Questions and pricing

- Questions: those a buyer actually asks, answers of one or two sentences, one open at a time (`<details name="faq">` inside `.faq`).
- Plans named by situation ("one client to try", "several clients", "a team"), shown as one table: labels once on the left, one column per plan headed by its price and situation. The trial and "no automatic renewal" sit next to the price; the full terms behind a link.

## 10. On a phone

A phone page is not the desktop page squeezed into one column: a section is rebuilt wherever a plain stack would lose what it shows. These forms were chosen in a blind review of three pairs.

- **The first screen: the text leads.** Headline, sentence, action; the big thing stays inside the first screen, a picture as a band below them or behind them. A picture placed on top, pushing the headline down, lost the comparison.
- **A big figure is never alone on a line.** There it reads as a stray number. It makes one phrase with its caption on one row: the figure large, the words beside it ("9 days until tomatoes can go out").
- **A chart or a comparison keeps its labels.** A row of 21 cells becomes a calendar, three weeks of seven, dates and icons kept; it does not become 21 thin strips with the labels hidden. Hiding labels to make a thing fit is the sign to rebuild it.
- **A wide object is recomposed into the column** (a plan, a board, a table): fewer columns, the same parts at a readable size. Never a strip that scrolls sideways: half of it is off the screen and nobody looks for the rest.
- Nothing scrolls sideways; text is 13px or larger; whatever is tapped is at least 44px high.
- The plan's "Phone" column names the form for every section where a stack would lose something; "stack" for the rest.

## 11. Check

`verify.mjs --landing` walks the page screen by screen in real time, at 1440 and at 390.

- It fails: a nearly empty screen; two sparse screens in a row, or more than a third of the screens thin (detail on under a fifth of them); a first screen where nothing moves after its entrance; a block still marked `data-example`; a script error; at 390 or 360, a page that scrolls sideways; a walk that did not run (a page that was not checked has not passed).
- It counts the words a visitor can see, by the section (a `<section>` or a second-level heading), and warns above about 110 a section on a page of over 600 words (a warning, never a failure: no measurement sets a limit on words, so the cold reader decides). What the code holds but does not show (another tab's panel, a closed answer, a caption that waits its turn) is not counted, and a builder's note on a sketch is marked `data-note`. There is no limit on the whole page.
- It shoots the first screen in three more desktop windows: a wide monitor, a common laptop and a small low one (`first-1920x940.png`, `first-1536x730.png`, `first-1366x650.png`). There it warns when the picture is cropped to less than about 60 % of itself, the headline breaks into four lines, or words lie on other words (what is placed from the bottom of a low window climbs onto what stands above it).
- It warns about what reads as AI: no big thing on the first screen (no picture over a third of it and no headline of 110 px or more); a row or grid of six or more small things of one kind on the first screen; headings, leads and buttons with a dash joining two halves, and "not just ... but"; an arrow or an emoji in a heading, a button or a link.
- It warns about: one sparse screen, a stretch with no words, words lying on other words, a label placed over a picture lying on other words, media cut by an edge (a picture meant to run off the edge is marked `data-bleed`), stretched images, a small fixed element over text, questions that can stay open together; at 390, text that runs off the side or is cut short, text under 13px, a button too small for a finger; and it reads the page once more at 360 for what runs off a narrow phone.
- `page-1440-long.png` and `page-390-long.png` show the whole page in one picture as the walk left it: its screens one under another, with what is pinned to the window (a header, a bottom bar) on the first screen only.
- A site of several pages: check each page into its own folder (`--out verify/<page>`), or the next page's shots replace the last one's.
- A shop's pages are checked as their own kinds (`--landing --shop home`, `--shop list`, `--shop product`): `shop.md`, section 9. Product tiles are not counted as small things of one kind, and a shop's home is not asked for a big thing or a living first screen: its goods hold it.
- Then the critic's landing pass (`agents/design-critic.md`).
