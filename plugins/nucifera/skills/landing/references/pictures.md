# Pictures: where they come from and how they sit on the page

Read before the concepts (`SKILL.md`, Step 2). A landing's big thing is most often a picture, and a picture cannot be drawn in markup: a canvas of faint lines, rounded boxes standing for an interface and a shiny figure with a shadow were all rejected as AI-looking in its place. The trust rules and the image checks of `../ui/references/image-direction.md` still hold here; its caution against mascots and generated heroes does not, because on a landing characters and made pictures were among the screens liked most.

## 1. Where pictures come from, best first

1. **Real photographs** of the product, the team, the clients, the place and the work. Ask for them first: one real photo beats any made one.
2. **Made pictures** of the product's world: a scene, an object, characters, an illustration. Describe them (section 3); the user makes them or has them made.
3. **Licensed stock** for places and objects only (Unsplash and Pexels are free to use). Never stock people at laptops, handshakes or smiling teams: that is the first thing a visitor recognises as filler.
4. **An illustrator**, when the product needs its own characters for years.

## 2. Which pictures a landing needs

- **The hero**: one strong subject, one light, a calm area where the text will stand (say which side). A picture that fills the screen is wide: 16:9 at least, and every layer of a world the same. A square or tall picture filling a wide window is cropped to half and reads as zoomed in. Its subject sits in the middle band, so that a 1920 by 940 window, a 1536 by 730 laptop, a low 1366 by 650 one and 1440 by 900 all show the same scene, and its crop survives a phone (the subject's centre named, for `object-position`).
- **One per section** that has no product to show: the place, the work in progress, the moment of use, the result.
- **One look for the set**: the same light, palette and technique for every picture of the page, written once as a style line and repeated in every description. One picture language per page: a painted first screen, phone snapshots, a made photograph and another made photograph in a different style on one page read as four hands. Real photographs and one kind of made picture at most.
- **Real snapshots get one treatment**: the same aspect and the same rounded frame for the whole set, the subject cropped to the same size, plates blurred; on the dark theme one calm grade (`.ph`: a little darker and less saturated), so daylight photos do not glare. When most of the page is such photos, offer the light theme (`finish.md`, section 3).
- Vary brightness across the set: when every picture is equally dark the page turns into one dark mass.

## 3. Describing a picture

Describe each picture in `.design/pictures.md` under its file name, so the user can find, shoot, commission or make it:

- what it shows, in one line;
- the aspect, the side where the text will stand, and the subject's centre;
- the place and the time (a real place, season and hour), the light (one source, its side and colour), and for an illustration its technique and three to five colours;
- the style line of the set, the same for every picture.

What to look for when a picture is chosen or made, so it does not look made by AI:

- a real place, ordinary light and weather, dust and wear; a too-clean world is the first tell;
- one subject and one light; not everything in focus;
- no text, logos or interface inside the picture: real words and screens go on the page;
- an illustration in a named technique (flat gouache, a two-ink print, paper cut-out, clay figures photographed on a table), not a glossy 3D render;
- one character drawn the same way in every picture;
- people only when the product is about people, and never a face that could pass for a real client.

## 4. Placing a picture

- Full bleed behind the first screen (`.pic` inside `.first--picture`): the text stands on the picture's calm side; a soft mask (`.pic--mask-left`, `-right`, `-bottom`) darkens only that side, never the whole picture.
- Half of the screen (`.split`), or framed inside the margins (`.frame`), or as a band across the content width (`.band`).
- The picture breathes on the first screen: `.pic--breathe` zooms it slowly (about 6 % over 24 seconds, there and back); a layered picture leans after the mouse (`nuScene.layers`). Under reduced motion it stands still.
- Text on a picture is checked for contrast (4.5:1) at both widths; where it fails, the text moves beside the picture.
- Files: WebP, the hero 2400 px wide and under about 400 KB, the others 1600 px; `width`, `height` and `alt` set; the hero not lazy-loaded, the rest lazy.

## 5. Checking a picture

Before the build, not after: is there a colour in it that the brand does not have? Generators pull night and dusk into violet and purple. `python <this skill's folder>/scripts/pixels.py hue <file>` says how much of a picture lies in a band of hues (violet by default) and, given an output file, turns that band toward a hue of the brand; look at reds and skin afterwards, they must stay. In every description of a picture say which colours are not wanted.

At full size, at 200 % and mirrored: hands and faces, text and logos (none should appear), symmetry of objects, light and shadows that agree, surfaces that are not waxy, details not all equally sharp, no teal-and-orange grade, no glossy floor reflection. A picture that fails is made again, not hidden by a mask. The full list for real objects is in `../ui/references/image-direction.md`.

## 6. Pixel art from a generator

Generators draw pixel art on a grid of their own, often fractional (5.73 screen pixels to an art pixel), with soft edges, and every picture on a grid of a different size. Shown as it comes, it looks glued together next to sprites and code. Before use, with `scripts/pixels.py` (Python with Pillow and numpy):

1. `python <this skill's folder>/scripts/pixels.py grid <file>`: the step and the art size, and half of that step: when fine detail (hair, thin lines) is lost after snapping, snap at the half step and compare the two by eye. A weak fit, or a step under 3, means the file was resized or saved small: get the full-size original, never snap a thumbnail.
2. `pixels.py snap <in> <out.png>`: one file pixel per art pixel, one colour per cell. `--key auto` makes a flat background transparent; `--palette <file or hex list>` maps the picture onto the set's palette, so pictures made on different days still belong together.
3. A sheet of poses: `pixels.py cut <sheet.png> <dir> --cells 3x2` for a sheet laid out in cells (without `--cells`, by the empty space between figures). Look at every sprite at x4: a beam, a glow or a bit of a neighbour left in it is cleaned by hand, or the pose is made again.

- Layers and sprites are made on a flat key colour that appears nowhere in the art (pure magenta, #FF00FF), one figure to a cell with empty space around it, with no beam or glow reaching beyond the figure.
- A character comes from a clean sprite made at full size, never cut out of a small or compressed picture: a soft-edged cut-out on a sharp world looks pasted on.
- Every pose the page needs (standing, talking, pointing, walking, waving) is made as one sheet, with the character's reference sheet as the source, so the character stays the same.
- Show it at a whole scale (`references/world.md`, section 6): `<img class="px" src="…" width="(art width x 3)" height="(art height x 3)">`.
