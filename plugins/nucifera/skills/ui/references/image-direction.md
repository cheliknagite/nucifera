# Image direction: when to use images, how to brief a generator, how to check the result

Use when a screen needs imagery the project does not have (a landing hero object, onboarding, empty states, share images). This skill does not generate images itself; it writes the brief, and generation runs only after the user says yes and sees the cost (about 0.2 to 0.4 USD per screen: four drafts, a blind pick, one or two finals).

## What premium products actually show

Almost no stock or generated photos. The hero is the real product working, plus at most one object from the brand's or subject's world, lit (a logo turned into an object, a product on a seamless stage). Makers of physical products show renders of the exact configuration from fixed angles; marketplaces show only real photos in a fixed order. The wow comes from precision, real data and one object, not from many images. Avoided everywhere: purple blobs, people pointing at screens, 3D mascots, fake dashboards.

Still, a landing needs images: in review, a page of text and one product window read as empty. Plan them with the page: the hero object, and at most one image per major section (a real photo of the subject, a crafted object, a schematic illustration), all in one look; propose them with the cost before generating.

## Trust first

A product that sells, inspects or compares real things lives on trust. Marketplaces have had to pull items whose photos were AI-altered (garbled lettering, mismatched details); buyers caught it by comparing photos. The EU AI Act (Art. 50, from August 2026) requires disclosing realistic fakes of existing objects, not only people.

Generated images are allowed for: landing and onboarding heroes, paywall, empty states, share and OG images, an avatar and a cover, abstract objects, and schematic vector diagrams (an outline of the item to mark measurements or damage).

Never: cards or pages of items on sale; an "example" of a real make or model; condition, damage or before-and-after; anything next to a price or a comparison; faces and testimonials; generative retouching of real photos of an item (crop and exposure only).

- An item without photos gets a line-art silhouette, never a photoreal picture.
- A photoreal product outside the catalogue is generic and unbranded (no logo, no serial) and carries an "Illustration" caption, in the interface language, wherever it could pass for a real item.
- Match the market: plugs, signs, road sides and units as they are in the buyer's country.
- Keep the originals with their provenance data (C2PA, SynthID) in an archive.

## The brief

Order: scene, subject, light, camera, materials and imperfection, composition, use. Write in positive terms (some models ignore negatives). Use photography language: a real lens, a real light setup. No "8k, hyperrealistic, masterpiece".

```
Studio product photograph for a dark app landing page.
Subject: <the object: a generic, unbranded espresso machine in matte graphite>, front three-quarter view,
portafilter locked in, plain front panel, smooth unmarked body, no badge.
Light: one large softbox high on the left drawing a long soft highlight along the top edge,
low fill, soft contact shadow under the feet, the background falls off into darkness.
Camera: full-frame, 50mm, f/8, lens at the object's mid height, level horizon.
Materials: real powder coat with a faint texture, brushed steel, light dust on the tray.
Composition: subject in the left 55% of the frame, empty dark space on the right. 3:2.
Natural, true-to-life colour; plain seamless charcoal cove.
```

- Generate on a transparent background (where the model supports it) or on plain charcoal, and blend the edges into the page with CSS. Do not ask for an exact hex background or a glossy floor reflection: models miss the hex, and a wrong reflection is a classic AI tell.
- The light theme "Dusk" gets its pair by editing the same image ("keep everything, change the background to pale lilac-grey, softer shadow"), not by a new generation.
- Never ask the generator for text or interface; render real UI instead.

## Brief for each image

Before generating or choosing an image, write its brief in the section plan:

| Field | Decide |
|---|---|
| Role | the hero object, a scene that gives context, a step of a process, evidence, the final accent |
| Subject | what exactly is shown |
| Composition | where the subject sits and where the free area for text is |
| Aspect and crop | one ratio per role; the focal point that must survive the phone crop (`object-position`) |
| Light and palette | how it sits in the theme: the canvas tone in the shadows, no foreign hue |
| Treatment | a mask toward the text side, never a flat darkening of the whole image |
| Set | how it matches the other images (the style block below) |

- Vary brightness across the set: when every image is equally dark the page turns into one dark mass.
- Text over a photo only after a contrast check at every width; otherwise put the text beside it.
- Before generating a new image, try cropping or masking one you already have.
- If generation fails or is not approved, show the real product UI or a line drawing from the subject; never an empty gradient.

## One look for the whole set

1. Write one style block (light, lens, stage, palette, grain) in `.design/DESIGN.md` under "Images" and append it word for word to every prompt.
2. The user picks one anchor image blind from four drafts; every later image passes the anchor as a style reference.
3. Fix the aspect ratio, camera height and subject scale per image type.
4. Log model, version, seed, prompt and references in `.design/images.json`.

Models that suit this (late 2026): Gemini image models (cheap drafts, strong edits, style references), FLUX 3 or Gemini Pro image for finals, Recraft for vector illustrations and diagrams with a saved style. Use official APIs or official MCP servers only, installed for the project; keep keys out of the repository.

## Check every image (100 % and 200 %, mirrored, in greyscale)

- Repeated parts: the same count and shape on both sides (wheels, buttons, legs), round things round, a contact shadow under each.
- Badges, plates, text: no glyph soup, pseudo-logos or mirrored letters.
- Symmetry: matching lamps and handles, pairs of one size, seams that continue, sane proportions.
- Light: reflections match the studio; highlights and shadows agree; no floor reflection that fails to mirror the object.
- Surfaces: no waxy sheen, banded gradients, halos, everything equally sharp, uniform fake grain, a teal-and-orange grade, or a too-clean world.
- People: avoid; if unavoidable, check hands, teeth, ears and glasses.

## Delivery

AVIF with a WebP fallback in `<picture>`; `srcset` widths 480, 800 and 1200 for a hero, 160, 320 and 480 for thumbnails; always `width` and `height`; `decoding="async"`. The hero that is the largest element gets `fetchpriority="high"` and never `loading="lazy"`; lazy only below the fold. Budgets: hero 150 KB or less, cards 30 KB or less.

## Avoid

Neon, lens flares, bokeh blobs, holograms, floating UI fragments, glowing particles, "futuristic" cityscapes, purple gradients and auroras, glossy 3D blobs, uncanny people, text in images, mixed styles between screens.
