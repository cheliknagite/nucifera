# The product: its passport and its hooks

Read in Step 1. A landing sells one product to one kind of buyer, so before any look the skill has to know what it is selling. The pages that won in review said at once, in large type, what the product is and why one needs it, and built everything else around one strong point of the product. In review a first screen won over a richer one because its large headline said at once what the product is and why.

## 1. Read the project

Read in this order and stop when the passport is full (about fifteen files; reading a codebase is not understanding a product):

1. The brief and the user's words in this conversation.
2. The project's own descriptions: `README`, `CLAUDE.md` or `AGENTS.md`, `docs/`, a product or business plan, notes on what is built and what is planned.
3. What the buyer and the user see: the texts of the bot or the app (messages, buttons, the first run), real screens and screenshots, prices and plans, existing pages and posts.
4. `.design/DESIGN.md` and `.design/calibration.md`, when they exist.

From the code take only what names the product's abilities (a bot's commands, routes, a list of features). Never open files whose names hold key, token, secret, credential or `.env`.

When the folder says little (one sentence of an idea, code without descriptions, a product not built yet), read section 6 before you write the passport.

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
- **Unknown**: what the folder did not say.

Show the passport to the user before the concepts, in the user's language, short and in plain words. Ask about facts only: is this right, is anything missing? Add at most three questions for the unknown lines (five when the project says little, section 6). A wrong fact here costs a whole round of sketches later; a taste question here is answered better by the sketches.

## 3. Hooks: the one point a concept sells

A hook is one true point of the product strong enough to carry the page by itself. Find four or five, then keep the three that differ most, and write them into `.design/DESIGN.md` under the passport. They are not put to the user in Step 1: the user meets them in the sketches and chooses there. A good hook is:

- true and specific: it would not fit a competitor word for word;
- felt in the pain written in the passport;
- showable as one big thing on the first screen: a picture, a moment, a number, the product at work;
- provable lower on the page.

Where hooks hide: the main function done for the buyer; the moment of value with its time or number; the control the buyer gets; what changes for them; the pain that goes away.

Example, a garden forecast app: (a) "know the night of the frost two days ahead", the moment of value; (b) "water only when the rain will not", the time and money saved; (c) "what to plant this week, for your region", the main function.

## 4. From a hook to a concept

Each of the three concepts stands on a different hook:

- **The headline sells the hook** in the buyer's words and, with the line under it, says at once what the product is. A headline a visitor cannot connect to a product fails, however beautiful.
- **The big thing shows the hook** (`hooks.md`, section 2).
- **The arrangement follows from the hook** and differs across the three (`hooks.md`, section 3); the look is the house look for all three (`finish.md`, section 3).

The sketch's neutral line names its hook first.

## 5. The page sells the chosen hook

After the choice, the hook leads the whole page:

- the first screen promises it;
- the next sections prove it: how it works, the moment of value, real numbers;
- the other functions follow as support, then the objections of the passport, answered, then the action;
- in the "Sections" table every row does one part of that sale, and none is there only because landings usually have one;
- the words are the buyer's: outcomes and their own nouns; no names of technologies, no talk of costs the buyer did not ask about; who makes it and who leads them to the start is said plainly. 

## 6. When the project says little

An empty folder and one sentence of an idea, code without descriptions, a product that does not exist yet. Do not leave the passport half empty and do not ask open questions ("who is your buyer and what is their pain?"): a user corrects a draft far faster than they fill a blank.

1. **A draft with guesses.** Fill every line of the passport from what there is: the user's words, the code's commands and texts, the name, the market (point 2). Mark each line you guessed with "(guess)", in the passport's language. The user answers a draft with "yes", "no, it is…" or "remove it".
2. **A short look at the market**: three to five real sites of competitors, or of what the buyer uses instead, found by web search. Take from them what the category promises (the default to set aside), the buyer's own words (their questions, the complaints in reviews and forums), and what none of them does (a candidate for "what only it does"). Write them into the passport under "What only it does", with the addresses. Not their look: the look comes later. Without a web search, say so and mark those lines as guesses.
3. **At most five questions, each with two or three ready answers and "your own"**, only about what changes the page most: who buys, the main thing it does for them, what the visitor should do, whether the product exists, what is real (screens, numbers, clients). With a tool for questions with options, send the passport as text first and ask through the tool right after it; without one, number the answers below the passport in the same message, so the user can reply "1b, 2a". Never ask what the folder or the market already told you.
4. **A product that does not exist yet** sells a promise, honestly: no invented numbers, clients, reviews or screens. Its hooks are promises with "how it will work" in plain steps; its proof is the maker (who builds it and why they can) and the first real thing there is (a working bot to try, a prototype, a count of people waiting once there is one); its action is to write, to join the first users or to try a test version.
