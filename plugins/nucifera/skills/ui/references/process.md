# The process for app screens: understand, ask, show, narrow

Read for a new product, a new kind of screen, a task of several screens or a full redo of an existing screen, before the scene of `SKILL.md`, section 1. A small change to an existing screen (one block, the copy, a colour, spacing) skips it. The rules of the style remove what is bad; what made screens accepted in review was this order of work: understand the product, let the user choose what matters and what the screen is remembered by, show variants on real data, change one thing at a time, keep the user's words. 

## 1. Read the project

Stop when the passport is full (about fifteen files):

1. The brief and the user's words in this conversation.
2. The project's own descriptions: `README`, `CLAUDE.md` or `AGENTS.md`, `docs/`.
3. What the user of the product sees and reads: the texts of the bot or the app (messages, buttons, statuses, errors), the screens that exist, the shape of the data (the fields of a record, their real values).
4. `.design/DESIGN.md` and `.design/calibration.md` (what this user liked and rejected before), when they exist.

From the code take only what names the product's data and actions. Never open files whose names hold key, token, secret, credential or `.env`.

## 2. The screen's passport

Write it at the top of the screen's part of `.design/DESIGN.md`, in the user's language:

- **Who opens it**, from where, how often (many times a day, once a week, once in a lifetime) and in what state (in a hurry, on the go, at a desk).
- **What they come for**: the one question the screen answers.
- **What must be seen first**, without scrolling.
- **The main action**, and what happens right after it.
- **The real data**: the fields there are, with their real names and one real example each; the longest value, the zero, the missing photo.
- **The states**: empty, loading, error, one item, very many.
- **Unknown**: what the project did not say.

Show it to the user, short and in plain words, and ask about facts only: is this right, is anything missing? At most three questions for the unknown lines, each with two or three ready answers. A fact that decides what the screen is (which screen is meant, for whom) is asked first and alone, in a turn of its own: the passport and both choices depend on it.

Prices, dates and names keep the product's own format when it has one; the house format is for a product that has none yet.

In the same message, two choices that are the user's, each with ready answers and "your own" (through the question tool when there is one; otherwise numbered in one list with the questions of fact, so the user can reply "1a, 2b, 3c"):

1. **What do people do here most often?** Three or four candidates from the passport, one plain line each, without a recommendation: the user knows how the product is used; the list of functions does not say it.
2. **What will the screen be remembered by?** Its signature (`references/signature-moves.md`): first "keep the current one" when the screen has one, then five ideas of different kinds, one of the options marked as the one you would choose (it may be the current one). An idea that needs data or work the product may not have says so in its line. When the user has screens they love, ask which and name the signature of each.

The user's answers to the choices go into `.design/DESIGN.md`; their verdicts on what you show go, quoted, into `.design/calibration.md`.

**Nothing is known of the user's taste in app screens** (no `.design/calibration.md`, no screens they picked, no look of the product's own): the blind sheet of real apps (section 3, point 5) goes out in the same message, before the first design. Three rounds were once spent finding out what one sheet showed at once. Without a browser, skip it and say so.

End your turn there and wait: one stop for the passport and both choices. The user may answer "you choose": then choose, say what in one line, and go on. For several screens the passport covers the product once and each screen in one line of the map (section 4); the signature is chosen once for the product.

## 3. The idea first, then the key screen, then narrowing

**A screen needs an idea of its own before it needs variants.** Three careful arrangements of the same parts all read as "correct and ordinary"; one design with an invention of its own was the first to be called better. In review nine careful variants of one screen were all rejected, and one design with an idea of its own was the first called better. The idea is the signature taken seriously: not a figure placed on top of a form, but a change in what the screen is. A booking written as the sentence a guest would say instead of a list of fields; a dial that fills as the order comes closer to ready. Find it before the layout:

- What would this screen be if it had no fields, cards and lists: an object, a sentence, a view, an instrument?
- What in the product's own world shows the state the user cares about?
- Would a person describe the screen in one line an hour later?

**A redo starts from the facts, not from the old picture.** An existing design description that fixes sizes, surfaces and components is a picture, and rebuilding from it gives the same picture. For a redo take from it only the facts of the product and the user's decisions about content (what the screen holds, in what words); decisions about the look do not carry over. The look starts again from the general traits of the user's taste (their calibration, the screens they picked) and your own idea. Do not open the old mockups; when you have already read them in this session, hand the first design to a fresh subagent that gets the facts and the traits and nothing else.

A full redo opens with one question, with ready answers: is the look tired, or the content, or both? When the look is tired, make the blind sheet of real apps (point 5) **before** the first design, not after two misses. 

For a new product or a new kind of screen, do not build the whole set at once.

1. Pick the **key screen**: the one where the thing people do most often happens (the user's answer to the first choice).
2. Read the two exemplar cards for this kind of screen and write the transfer note first (`SKILL.md`, section 1). Then build the key screen as one committed design with its idea, or two or three designs that differ in the **idea** (what the screen is), never three placements of the same parts. On the same real data; the kit gives the mechanics (touch sizes, the frame, the native controls), not the composition. Label several A, B, C and show them without saying which you prefer; with one design, show two or three screens of it so the idea can be judged as a system. Show pictures, not a file to open: run verify once, so that nothing broken is shown, and send its shots. One theme is enough for a choice (the product's main one); the other theme, when the product has two, is made after the choice. A face made of a picture is shown on the real picture (the product's own photo, or one made before the design: `../landing/references/pictures.md`), never on a placeholder. What is shown for a choice may stand still and is not sent to the critic; after the choice come the hard data for the chosen design (section 5), its motion, and the critic before hand-over.
3. End your turn and wait. The user picks, mixes, or rejects all. Write the choice into `.design/DESIGN.md` and the user's words into `.design/calibration.md` (one dated line per verdict, quoted).
4. **Something liked**: keep everything that was liked and change one thing at a time, two or three variants of only that thing. `.design/DESIGN.md` names the best version so far; a note on one fault removes that fault and nothing else.
5. **Two misses in a row**, the user cannot put it into words, or the look itself no longer appeals: stop building and look at real screens together. Shoot the store pages of ten to twelve real apps of different characters (their screenshot strips; `../landing/scripts/shoot.mjs` takes any address), cut the strips onto one numbered sheet, and ask which are close and what in them. Then write what the picked ones share and what the unpicked ones share into `.design/calibration.md`: that is the brief for the next design.
6. An unusual navigation or gesture liked at first sight gets a second look in the next session before every screen is built on it.

The other screens follow the chosen key screen: one face for the product, not a new one per screen.

## 4. Several screens: the map and the one story

For a task of more than one screen add a table to `.design/DESIGN.md` and build from it:

| Screen | The user's question | Seen first | Main action | States | Leads to |
|---|---|---|---|---|---|

- Every row has one main thing and one main action; a screen with two is two screens or one with a secondary action.
- **One sample story** across all the screens: the same person, the same order, the same figures, so the mockup reads as one product in use.
- A stand-in looks like a stand-in ("Your name", "@your_bot"); samples of data that does not exist yet carry an "Example" label in the interface language. Never a plausible invented company or person.

## 5. Hard data

A screen that works only with tidy sample data fails in use. Build each screen once with the hardest real values and keep at least the long and the empty case in the mockup:

- the longest real name and the longest word of the interface language in a button;
- zero, one, and a hundred items;
- a missing photo, a missing optional field;
- the largest number with its unit and the smallest.

Long content folds, it does not grow: what does not fit becomes one counted line ("12 more conditions") that opens the full list, and the large line keeps its size by saying less ("3 body types" instead of their names).

## 6. The cold user

Before hand-over, and again by the critic: look at each screen as someone who has never seen the product.

- What is this screen, in one line, from its own words?
- What can I do here, and which is the main thing?
- What happens after the main button?
- What does every number and every status mean without a legend?
- In a flow: why did I arrive here, and where do I go next?

A question that cannot be answered from the screen is a fault of the screen, not of the user.
