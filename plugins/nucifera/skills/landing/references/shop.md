# A shop: pages that sell many goods

Read in Step 1 when the site sells many goods a visitor chooses from. A landing leads to one decision; a shop's home is a fork: what is sold here, how this shop differs, where to start. In review a small shop built as a landing, with a selector on its first screen, was rejected by its owner: nothing on that screen said that goods were sold there or that a catalogue existed. The rules below come from usability tests of shops (Baymard, Nielsen Norman Group, 2022 to 2026) and from consumer law. None of them promises more sales: they stop a shop from losing the buyers it has.

## 1. Which kind of site

Four facts of the passport decide it: how many things are sold, the price from and to, where the visitors come from, how long they take to decide.

| The product | The site | Its pages |
|---|---|---|
| One inexpensive offer, visitors from an ad or a messenger, decided in one visit | A landing | One page; the terms, delivery and returns in the footer |
| One expensive or complex product, decided over days | A landing and one or two pages | The landing; prices or specifications; delivery and returns |
| One to three services | A landing, or a home and a page for each service | `page.md`, section 5 |
| A small shop: up to about a hundred goods, many buyers new to them | Three to five flat pages | The home, one catalogue with named groups, the product page, cart and checkout, delivery and returns, who sells |
| A shop of a hundred goods or more | A full site | The home, categories, lists with filters, product pages, the cart, service pages |

More than three to five things that buyers compare make a shop, whatever the brief calls the page. Say which kind this is in one line at the passport stop and let the user confirm; when the folder does not answer the four facts, ask.

## 2. The home: a shop at first sight

The first window (1440 by 900, and the first screen of a phone) answers "is this a shop, and what does it sell?" before a word is read. Three signals, all three:

1. **A shop's header.** Its first links are the kinds of goods ("Coffee", "Sets", "Brewers"), and the cart stands at its end, where a landing has its action. Mark the links `data-catalog` and the cart's icon or link in the header `data-cart`. On a phone, where the links fold into a menu, the menu's button carries `data-catalog`, or a visible link to the catalogue stands in the first screen.
2. **The big thing is the goods.** A real photograph of what is sold, large, or one product shown large with its price; when no single photograph can lead, the first row itself made large (three big tiles under the headline). Not a scene with the goods somewhere in it, not a mascot, not a game.
3. **The catalogue has begun.** The first row of goods (photo, name, price), three or four tiles wide, stands in the first window, at least 120 px of it; on a phone it begins no lower than the second screen. Aim higher than the minimum: the photo, the name and the price of the first row all inside the window. Photos cropped 4:3 leave room for that; square ones push the price under the edge. Each tile is marked `data-tile`.

The headline names the goods and the starting price in plain words ("Fresh-roasted coffee in bags and sets, from $9 a bag"), and the action leads to the catalogue. The starting price is that of a product the page shows, not of one left out for want of a photo. So the hero is short, about half the window (400 to 480 px of the 900, the header not counted), and the landing's rule of one big thing holds inside it: one photograph, one headline, one action, and right under them the goods.

What the first screen of a shop does not carry:

- a choice by a game, a quiz or a slider in place of the goods: it belongs lower, as a helper (section 3);
- a carousel: on a phone it never turns by itself, and a still block does better than a turning one;
- a promotion that pushes the goods out of the window.

Below the first window, in the order of a newcomer's questions: where to start (three or four starter sets, each with its contents, for whom it is, why these, whom it will not suit, and the saving as a number when the real prices give one), the pick by one question, delivery and payment with their prices, who sells, and the real reviews or what stands in for them (section 6).

## 3. The catalogue

- **The goods start in the first window.** A title, one line, the filters, then tiles. A catalogue has no hero.
- A grid for goods chosen by eye (food, clothes, things for the home); a list with specifications for goods chosen by numbers.
- Up to about twenty-five goods: one page with named groups and no category pages between. Up to about a hundred: still one catalogue, shown whole. Beyond that: categories of about ten subcategories with at least ten goods in the lowest, and on one page 50 to 150 goods on a desktop, 15 to 30 on a phone, then a "Show more" button with "shown N of M". Endless scroll hides the footer, where delivery and returns live.
- A property shared by many goods (a colour, a taste, an effect) is a filter, never a category. A small shop needs two or three filters by how people really choose (the labels the project's own goods already carry) and a sort by price (`data-sort`). "By rating" and "popular" only when the reviews and the sales are real.
- **A tile**: the photo, the name with the main property, the price, the price per unit when the packs differ, and one line saying for whom and when ("For a slow evening"). The variants of one product are one tile. Stars only with the number of reviews beside them; no reviews, no stars. In a mock-up where a product has no page of its own yet, its tile does not look like a link: only its button works, and a note says so.
- **Helping a newcomer**: a pick by one question with three to five answers, its result with the reason in the buyer's own words ("because you chose a quiet evening"). A quiz only when the user asks for one: four questions at most and a way out to "show everything". A set shows its saving as a number, and its parts are sold separately too.

## 4. The product page

In the order of a buyer's questions:

1. **Photos**: several, large, with zoom, one of them in scale (in a hand, beside a cup); it is plain to see that there is more than one. The main photo shows as much as is sold: a photo of a larger lot says so under it. With one or two real photos and none in scale, show those and leave a note to the owner; a generated photo never fills the gap.
2. **The name and for whom it is**, one line.
3. **The price**, and the price per unit when the packs differ.
4. **Variants** as buttons, not a dropdown. A product with nothing to choose shows the quantity there.
5. **Beside the buy button** (`data-buy`), in one block marked `data-terms`: the price of delivery or the threshold, the date it is sent or arrives, the ways to pay by name, and the return in one line with its term as a number. About six buyers in ten look for delivery and returns right there, and nearly half of shops hide them elsewhere.
6. **The description**: what is in it and how to use it; a new brand says where it comes from.
7. **Reviews** (section 6).
8. **"Instead of this" and "goes with this"**: two different blocks, each with its reason. Random goods there read as a hard sell.
9. **Who sells**: a link to the page about the seller.

On a phone the price and the buy button stand on the first screen. A bar pinned to the bottom is for a long page only, and it appears after the button has scrolled away, never together with the button it repeats.

## 5. Cart and checkout

- The cart opens from its icon at once. Every line has the photo, the variant, the price, a link back to the product, the quantity and a "Remove" button. It survives between visits without an account.
- The total with delivery is shown before the buyer types anything: surprise charges at the last step are the first reason for leaving, and in most countries the law asks for the full price before the order.
- Count fields, not steps: about eight are enough. One field for the full name; the second address line and the promo code folded away; the right keyboard for every field.
- The order as a guest is the first button and says "without registration"; an account is offered after the order.
- In the cart, only goods that belong with what is in it.
- The last button says that the order is paid for.

## 6. Trust, promotions and the law

**A new shop without reviews** does not invent them and never shows an empty block or "0 reviews". In this order it puts: who sells and where the goods come from, in the first person; the return in one line beside the button; real photographs and the contents; links to its outside profiles; then real reviews from the very first one, with their number and average shown large only once there are more of them. Reviews written about other goods or another shop are never shown as this shop's own, and a sample review is an invented one even under the word "sample": until a real one comes, the page says who sells instead.

**Promotions**:

- A discount carries its end date beside it, in a `<time>` in the same tile or block, and the old price is the lowest of the last thirty days. Without the project's own price history no old price is shown at all. No timers, no "only N left", no "today only" unless true and dated.
- "Free" carries its condition in the same line: always, or from what sum.
- A gift is drawn smaller than the product, with its threshold and its date; "as a gift", never "for one cent".
- A discount for the first order goes to new buyers only.
- A wheel of prizes is not built unless the user asks.

**The footer of every page** names who sells (the company or the person, the registration number, the address, the mail, the phone) and links "Delivery and payment" and "Returns". Mark them `data-legal="seller"`, `data-legal="delivery"`, `data-legal="returns"`. When the real details are not in the project, leave a visible note to the owner in that place, marked the same way and with `data-note`; never invent them.

The legal return term is never dressed up as the shop's own kindness: "14 days to return, by law", and when the shop gives more, "30 days with us".

## 7. The look

A shop wears the house look like every landing (`finish.md`, sections 3 and 4): one theme, one brand colour, Geist and one display face. Three things differ:

- **The goods are photographed, and the photographs lead.** Real photos of the real goods on every tile and in the hero; a drawn world may stand around them, never instead of them.
- **Tiles are not "many small things of one kind"** when they are large: three or four in a row on a desktop, one or two on a phone, each with its photo. What stays banned is the grid of icon cards.
- **The theme is chosen on the goods.** Daylight photographs carry a shop, so show the theme choice of `finish.md`, section 3: the same first window once dark and once light. In a blind review every shop of food and drink that was liked stood on a light or coloured canvas; the dark screens that were liked sold software and devices. When the user picks a canvas the kit does not have (a warm paper under food), its `--bg-*`, `--fg-*` and `--line-*` values go into `brand.css` under `:root[data-theme="light"]`. This is the one case where `brand.css` changes the canvas; contrast still holds at 4.5:1.

The signature of a shop lives in its details (how the goods are shot, the helper's voice, the reason line on a tile, the mascot beside the pick), never in place of the goods on the first screen.

## 8. How the steps change

- **Step 1.** The passport adds the kind of site and the list of goods with their real prices and photos. The two choices stay the user's. Ask for the missing product photos before the sketches: a tile never carries a placeholder or a generated product, and a sketch is built from the goods that have photos.
- **Steps 2 and 3.** The three concepts are three first windows of the home, each with the three signals of section 2, built on the real photos and prices. They differ first in what is shown first (the whole shop, one product with its price, the goods by purpose), then in the photograph and the headline. A hero 400 px high leaves little room for three skeletons, so for a shop "the three never share one skeleton" (`hooks.md`, section 3) reads as "the three never show the same thing first". When tiles hold the bottom edge of the window, the sketch's neutral line stands under the window.
- **Step 4.** The plan starts with a table of pages (page, the visitor's question, what is shown, the blocks in order), then the home's sections as usual.
- **Step 5.** Build the home, the catalogue and one product page as the pattern for the rest, then the cart.
- **Step 6.** Check every page as its own kind (section 9), and ask the critic the shop questions.

Where the ten rules of the mode bend for a shop:

- **Rules 1 and 2**: the home's first screen is a short hero with goods under it, and rows of product tiles are the shop's content, not "small things of one kind".
- **Rule 5**: the header's links are the kinds of goods and its last item is the cart; the main action is the hero's button to the catalogue.
- **Rule 6**: the first screen belongs to a photograph of the goods; a drawn world may frame it or live lower on the page.
- **Rule 9**: the catalogue and the product page are one calm surface each; the home still changes surface between its sections, and it may end with the way to the catalogue instead of a final call.
- **The signature** returns in the details of section 7, not in two more sections of the home.

## 9. Check

`verify.mjs` takes the kind of page, each into its own folder:

```
node <ui skill>/scripts/verify.mjs index.html --landing --shop home --light none --out .design/verify/home
node <ui skill>/scripts/verify.mjs catalogue.html --shop list --light none --out .design/verify/list
node <ui skill>/scripts/verify.mjs product.html --shop product --light none --out .design/verify/product
```

A catalogue and a product page are not landings, so they run without `--landing`: one big thing and a living first screen are not asked of them. The home keeps the landing's walk (empty screens, words, the phone), but its goods hold the first screen: no big thing and no motion are asked there either.

The marks it reads: `data-tile` on every product tile; `data-catalog` on links to the catalogue (and on a phone's menu button); `data-cart` on the cart's icon or link in the header; `data-buy` on the product page's buy button; `data-terms` on the block of delivery, payment and returns beside it; `data-sort` on the catalogue's sorting; `data-legal` in the footer; `data-price` on a price whose currency sign it may not know; `data-offer` on a block with a discount that is not a tile; a `<time>` with the discount's end; `data-bleed` on a picture cut by its frame on purpose; `data-note` on a builder's note to the owner.

These names are the check's own. A script that needs its own data on a tile (a price as a number, a label for the cart) keeps it under other names, such as `data-cost` and `data-label`: words inside `data-note` are not read as the page's text, and a whole tile under `data-price` is read as one price. The check warns when it sees either.

The cart has no kind of its own yet. Run it as `--shop product` with goods in it; the one warning to expect is the buy button below a phone's first screen, which is where a cart's last button stands. On the file of sketches (`--each`), the footer and "no big thing" are not asked.

It warns when:

- the home's first window shows no goods (fewer than two tiles reach 120 px into it at 1440 by 900; on a phone the first tile starts below the second screen) or no link to the catalogue; any page of the shop has no cart in its first window;
- the catalogue's goods start below the first window, or it holds more than twelve goods and no sort;
- a product page has no marked buy button, no price in the first window, a buy button below the first screen of a phone, nothing about delivery, payment and returns within a glance of the button, or, on a phone, a pinned bar showing together with that button;
- a tile lacks a photo or a price; an old price is struck through with no `<time>` of the discount's end in its tile or block; the footer does not mark the seller, delivery and returns.

It fails a shop's page only for what is broken: a page that scrolls sideways on a phone, a script error.

The critic's shop questions (`agents/design-critic.md`): is this a shop and what does it sell, judging by the first window alone; does a newcomer see where to start without reading the whole catalogue; does every recommendation give a real reason; are the terms of a promotion and of free delivery plain without an asterisk; is anything invented or pressing (a timer, a scarcity, reviews that could pass for real).
