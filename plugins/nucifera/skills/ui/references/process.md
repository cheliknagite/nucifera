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

End your turn there and wait: one stop for the passport and both choices. The user may answer "you choose": then choose, say what in one line, and go on. For several screens the passport covers the product once and each screen in one line of the map (section 4); the signature is chosen once for the product.

## 3. Variants of the key screen, then narrowing

For a new product or a new kind of screen, do not build the whole set at once.

1. Pick the **key screen**: the one where the thing people do most often happens (the user's answer to the first choice).
2. Read the two exemplar cards for this kind of screen and write the transfer note first (`SKILL.md`, section 1). Then build two or three variants of the key screen in one file, on the same real data and from the same kit, different only in the face: what is set largest, how the signature shows the data (an object, a typographic statement, the way the data is laid out), the density. Label them A, B, C and show them without saying which you prefer.
3. End your turn and wait. The user picks, mixes, or rejects all. Write the choice into `.design/DESIGN.md` and the user's words into `.design/calibration.md` (one dated line per verdict, quoted).
4. **Something liked**: keep everything that was liked and change one thing at a time, two or three variants of only that thing. `.design/DESIGN.md` names the best version so far; a note on one fault removes that fault and nothing else.
5. **Two misses in a row**, or the user cannot put it into words: stop building and look at real screens together. Show the reference pictures of `references/exemplars/` for this kind of screen (the `.webp` files) and two or three screens of real products of the user's category, numbered, without names; ask which are close and what in them.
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

## 6. The cold user

Before hand-over, and again by the critic: look at each screen as someone who has never seen the product.

- What is this screen, in one line, from its own words?
- What can I do here, and which is the main thing?
- What happens after the main button?
- What does every number and every status mean without a legend?
- In a flow: why did I arrive here, and where do I go next?

A question that cannot be answered from the screen is a fault of the screen, not of the user.
