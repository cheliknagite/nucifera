# The product: its passport and its hooks

Read in Step 1. A landing sells one product to one kind of buyer, so before any look the skill has to know what it is selling. The pages that won in review said at once, in large type, what the product is and why one needs it, and built everything else around one strong point of the product. In review a first screen won over a richer one because its large headline said at once what the product is and why.

## 1. Read the project

Read in this order and stop when the passport is full (about fifteen files; reading a codebase is not understanding a product):

1. The brief and the user's words in this conversation.
2. The project's own descriptions: `README`, `CLAUDE.md` or `AGENTS.md`, `docs/`, a product or business plan, notes on what is built and what is planned.
3. What the buyer and the user see: the texts of the bot or the app (messages, buttons, the first run), real screens and screenshots, prices and plans, existing pages and posts.
4. `.design/DESIGN.md` and `.design/calibration.md`, when they exist.

From the code take only what names the product's abilities (a bot's commands, routes, a list of features). Never open files whose names hold key, token, secret, credential or `.env`.

When the folder says little (one sentence of an idea, code without descriptions, a product not built yet), read section 7 before you write the passport.

## 2. The passport

Write it at the top of `.design/DESIGN.md`, in the user's language (so is the rest of DESIGN.md):

- **Stage**: an idea, being built, or working with real users.
- **What it is**, one sentence a buyer would understand: the kind of thing, for whom, what it does.
- **Who buys and who uses**: they may differ (the owner buys, the staff use).
- **The pain**: what the buyer does today and what it costs them in time, money or nerves, in their words.
- **What it does**: three to six functions, each written as an outcome for the buyer, not as a feature's name.
- **What only it does**: what the alternatives (spreadsheets, chats, competitors, doing nothing) do not; name the alternatives you looked at.
- **Proof**: real numbers, real screens, real cases; say plainly what is missing (no clients yet, no screens yet).
- **The moment of value**: when the buyer feels that it works, with its time or number.
- **What stops them**: the objections (the price, switching, trust, "we already have chats") and the answer the product has to each.
- **The action**: what the page asks for and what the buyer gets by doing it.
- **The kind of site**: how many things are sold, the price from and to, where the visitors come from, how long they take to decide; from these, a landing, a landing with a page or two, or a shop (`shop.md`, section 1). A shop is planned and checked by `shop.md`.
- **Unknown**: what the folder did not say.

Show the passport to the user before the concepts, in the user's language, short and in plain words. About the passport ask facts only: is this right, is anything missing? Add at most three questions for the unknown lines (five when the project says little, section 7). A wrong fact here costs a whole round of sketches later.

Then two choices that are the user's to make, each with ready answers and "your own" (with a tool for questions with options, through it; otherwise numbered, so the user can reply "1b, 2c"):

1. **What matters most to the buyer?** Three or four candidates from section 3, each one plain line. The user knows their buyers; a hook derived from the list of functions has led a whole page the wrong way. In review a page led with its main function; its owner turned it round to what the buyers gain in the eyes of their own clients.
2. **What will this page's signature be?** Five short ideas from section 4, each one line. When the user has pages they love, ask which and show what the signature of each is.

The user may answer "you choose": then choose, say what you chose in one line, and go on.

## 3. Hooks: the one point a concept sells

A hook is one true point of the product strong enough to carry the page by itself. Find four or five, keep the three or four that differ most, write them into `.design/DESIGN.md` under the passport, and put them to the user as the first choice of the passport stop (section 2). The one the user picks is the page's hook. A good hook is:

- true and specific: it would not fit a competitor word for word;
- felt in the pain written in the passport;
- showable as one big thing on the first screen: a picture, a moment, a number, the product at work;
- provable lower on the page.

Where hooks hide: what the buyer gains in the eyes of their own clients (their name, their look, trust in them); the main function done for the buyer; the moment of value with its time or number; the control the buyer gets; what changes for them; the pain that goes away. A buyer often values what they will look like and keep over what the product automates.

Example, a garden forecast app: (a) "know the night of the frost two days ahead", the moment of value; (b) "water only when the rain will not", the time and money saved; (c) "what to plant this week, for your region", the main function.

## 4. The signature: the one invention a page is remembered by

Rules remove what is bad; they do not make a page loved. The pages that were loved each had one invention of their own, tied to their product, and it was the user's idea or the user's pick. In review a page built without its owner's idea came out correct and ordinary. So the skill offers ideas and the user chooses or brings their own.

A signature is:

- one thing, not a set: a character who does the product's work, a place the page lives in, a mechanic the visitor sets in motion, an object that changes as the page goes on;
- about this product: moved to another product it would mean nothing;
- alive: it does something on the first screen and returns lower on the page (in the sections, in the final call);
- buildable with what there is: say in its line what it needs (pictures, a short film, code).

Offer five that differ in kind, one line each, none of them a look ("dark with a glow" is not a signature) and none taken from another product's page. The big thing of the first screen (`hooks.md`, section 2) usually is the signature or carries it.

## 5. From the hook and the signature to three concepts

The three concepts show the **same** chosen hook with the chosen signature in three different ways, so the user compares how it is shown, not what is said:

- **The headline sells the hook** in the buyer's words and, with the line under it, says at once what the product is. A headline a visitor cannot connect to a product fails, however beautiful. The three may word it differently.
- **The big thing carries the signature** (`hooks.md`, section 2).
- **The arrangement and the motion differ across the three** (`hooks.md`, section 3); the look is the house look for all three (`finish.md`, section 3).

When the user answered "you choose" to both questions, the three concepts may stand on three different hooks and signatures, and each sketch's neutral line names its own.

## 6. The page sells the chosen hook

After the choice, the hook leads the whole page:

- the first screen promises it;
- the next sections prove it: how it works, the moment of value, real numbers;
- the other functions follow as support, then the objections of the passport, answered, then the action;
- in the "Sections" table every row does one part of that sale, and none is there only because landings usually have one;
- the words are the buyer's: outcomes and their own nouns; no names of technologies, no talk of costs the buyer did not ask about; who makes it and who leads them to the start is said plainly. 
- **Automation is a helper.** When the people who will use the product are the buyer's own staff, a bot or a robot is shown helping them, never replacing them: a page that seems to replace a buyer's people loses the buyer. 
- **"No price" means no talk of price**: no figure, no "ask for the price" button, no sentence about how the price is set. The selling rules about prices (`convert.md`, section 4) apply only when the brief wants prices on the page.
- **The maker as they present themselves elsewhere.** Before asking for a name or a photo, look at the maker's earlier pages and follow them; when those say nothing about the maker, neither does this one.
- **A stand-in looks like a stand-in**: "Your name", "your-company.com", "@your_bot". Never a plausible invented company or person: it reads as a real client.

## 7. When the project says little

An empty folder and one sentence of an idea, code without descriptions, a product that does not exist yet. Do not leave the passport half empty and do not ask open questions ("who is your buyer and what is their pain?"): a user corrects a draft far faster than they fill a blank.

1. **A draft with guesses.** Fill every line of the passport from what there is: the user's words, the code's commands and texts, the name, the market (point 2). Mark each line you guessed with "(guess)", in the passport's language. The user answers a draft with "yes", "no, it is…" or "remove it".
2. **A short look at the market**: three to five real sites of competitors, or of what the buyer uses instead, found by web search. Take from them what the category promises (the default to set aside), the buyer's own words (their questions, the complaints in reviews and forums), and what none of them does (a candidate for "what only it does"). Write them into the passport under "What only it does", with the addresses. Not their look: the look comes later. Without a web search, say so and mark those lines as guesses.
3. **At most five questions, each with two or three ready answers and "your own"**, only about what changes the page most: who buys, the main thing it does for them, what the visitor should do, whether the product exists, what is real (screens, numbers, clients). With a tool for questions with options, send the passport as text first and ask through the tool right after it; without one, number the answers below the passport in the same message, so the user can reply "1b, 2a". Never ask what the folder or the market already told you.
4. **A product that does not exist yet** sells a promise, honestly: no invented numbers, clients, reviews or screens. Its hooks are promises with "how it will work" in plain steps; its proof is the maker (who builds it and why they can) and the first real thing there is (a working bot to try, a prototype, a count of people waiting once there is one); its action is to write, to join the first users or to try a test version.
