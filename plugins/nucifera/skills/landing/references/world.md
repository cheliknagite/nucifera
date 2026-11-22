# Motion and life: what may move, and what stays calm

A landing has two layers.

- **The world**: the big picture, characters, a drawn scene, a film. It may live all the time, slowly.
- **The interface**: navigation, text, buttons, tables, the controls inside demos. It follows `../ui/references/motion.md`: quick, on an event, nothing in a loop.

Keeping them apart is what lets a page feel alive without looking generated: the life has one source and a reason, and everything a visitor reads or presses stays calm.

## 1. What the world may do

- Breathe: a picture zooms slowly (`.pic--breathe`, about 6 % over 24 seconds, there and back), layers drift or lean after the mouse (`nuScene.layers`), a character idles.
- Hold small lives that belong to the subject: steam over a cup, a light in a window, a tram passing.
- Loop slowly: a scene's cycle 6 to 20 seconds, drift a minute or two. Nothing flashes, pulses or bounces.
- Follow the scroll, when the concept asks for it (section 6).

## 2. The contract every scene keeps

`nuScene.canvas` and `nuScene.layers` (`assets/scene.js`, `parts.md`) keep the mechanical part: one canvas at a pixel ratio of 2 at most, a loop that runs only while the scene is on screen in a visible tab, one frame under reduced motion and on weak devices (`data-perf="low"`), a redraw on resize. What stays with you:

1. **A telling still frame.** The `still` second shows the scene at its most telling moment, never its empty start.
2. **A pure function of time.** `draw(ctx, t, w, h)` depends only on `t`; randomness comes from `nuScene.rand(seed)`.
3. **A poster** under layered artwork and a film.
4. **Phones**: the same life made simpler, and the big thing still inside the first screen.
5. **Light**: no library for 2D; layered artwork within 1 to 2 MB, a film within about 2 MB.

## 3. Drawn scenes: where they belong

A scene drawn in canvas is good at a demo, a chart that fills, a route or a timetable that works, lower on the page. On the first screen it leads only as **one big bold object** (one large character, one large object of the subject, with the weight of a picture); fine lines, rows of columns, stars and small labels there read as AI-made, whatever they show. Backdrops drawn this way were called barely visible and pointless in review.

## 4. Behind the text

The world lives on the first screen, may return in the final call, and otherwise lives inside panels (a rounded stage holding a picture or the product). The sections between stand on the plain canvas of the house look, given structure by their surfaces and their objects. That is how the strongest dark product sites are built: a page-wide world is a studio showpiece, heavy on a phone and hard to read over. In review a page-wide backdrop of small drawn objects was rejected, and real dark product sites, which keep their world on the first screen, were all liked.

- **A world on the first screen fills the whole screen behind the headline**, edge to edge, as on the strong dark sites (a landscape behind the words, a glow behind the title, a scene the text stands in); the headline and the action stand on its calm area. A world in a half of the screen beside text on black reads as a picture, not as a background. In review a first screen with the text on a plain colour and the world in one half was read as having no background at all.
- **A world as the big thing** is a real picture, or drawn layers set in depth and kept alive by code (section 5). Never dim it to make the text readable: a world dimmed to two thirds turns to mud. The text stands on its calm area (the sky, a wall, the ground) or on an opaque panel, with a soft mask only on that side.
- **A quiet backdrop behind the whole page, only when the user asks for one**: light only, no small objects (small figures, lamps or houses make the eye decode them), seen from far away with depth and haze at the edges, quieter behind the reading column than in the hero; a rich scene of the product's world drawn by code at about a quarter of its brightness (the lights of a harbour seen from above, a night sky with slow satellites, rain running down a window). It is recognisable without a caption, has depth and light (haze far away, soft halos), lives slowly, sleeps in a hidden tab, and leaves a plain colour where it cannot run (plain WebGL or canvas, no library). Text over it is checked for contrast over its brightest part. In review a backdrop of light alone, drawn by a shader at a quarter of its brightness, was liked; the same subject drawn in blocks was called low-quality and in the way of the text.
- No drawn backdrop of faint lines, no glow blobs, no vignette, no gradient. A world drawn by code in flat blocks reads as unfinished, whether it leads or stays behind. Content is separated from a world by light and darkness (the world fades into the canvas), never by drawn rails or frames.
- **Ready effects**, when the first screen has no picture: crafted shaders run in plain WebGL. Paper Shaders (`@paper-design/shaders`, Apache 2.0: Dithering, Grain Gradient, Noise, Water, God Rays, or its image filters over a real photo of the product's world) or a fragment shader of your own. Never the generic ones: dot or line grids, aurora glows, particle fields, meteors, beams, nets (Vanta Net, Magic UI and Aceternity backgrounds). Shadertoy code is non-commercial unless its header says otherwise.

A picture may stand behind several sections lower on the page (a `.backdrop` holding a `.pic`, or a band); each return shows another picture of the same world, never the same one again. `nuScene.backdrop` with a drawn `draw` and `.first--backdrop` are kept for older pages; a new page does not draw its backdrop.

## 5. A living world: drawn pieces, put together by code

A world drawn by code alone (trees as triangles, houses as boxes, stars as dots) reads as a cheap sketch; one still picture with weather laid over it reads as a flat poster. Behind the same character, both were rejected in review. The worlds that were liked are both at once: drawn material, and code that sets it in depth and keeps it alive. A liked example was built this way: the product's own approved map and sprites, set in depth by code, with many small lives around the main place.

- **The material is drawn**: the world in layers, each its own picture without characters: the sky, the far plane (a skyline, hills, the sea), the middle (a street, a building, a harbour), the near props (a lamp post, a fence, a sign), each on a transparent background (`references/pictures.md`, section 6). Characters and things that move are sprites of their own.
- **Code sets it in depth and keeps it alive**: the layers stand one behind another (`.world` with `.world__layer`, `nuScene.layers`; the far ones move least as the mouse moves or the page scrolls), and the world gets its lives: windows that light up, a tram passing, snow or rain on the world's own grid, smoke, a sign that changes, the hour passing with the scroll. The lives are many and different (a dog, a gull, a flag, a cyclist), never a row of the same one.
- **The character lives in the world**: on its ground, at the world's pixel scale, with a shadow under it and the world's light on it (the lit side towards the lamp). A figure pasted in front of a world without a shadow reads as a sticker.
- **Bright and clear**: the world in its own colours with clear depth (the near darker and sharper, the far lighter or bluer).
- **A sketch is not the world.** A world on the level of a finished product (a whole town with dozens of lives) is a build of its own: approved artwork for every layer and sprite, then code, over several sessions. In a sketch show its direction with two or three layers and one or two lives, say so in the sketch's line, and say what the full world will need. Never set a one-pass world beside a finished one as if they were the same thing.

## 6. Pixel art

- **Exact or fake.** A pixel world that is the big thing keeps an exact grid (the points below). A pixel character or pixel details on a page of another style may be fake pixels (frames of a film, a picture not snapped) as long as they look good: one size everywhere on the page, one clean palette without a fringe of the background colour, a dark outline. 
- **One pixel size on a screen.** Every pixel picture, sprite and drawn layer of one screen shows its art pixels at the same size (x3 at 1440 is usual, x2 on a phone), so the grid is one. A character at x4 in front of a world at x3 looks glued together.
- **Whole scales, no smoothing**: `.px` (`image-rendering: pixelated`) with `width` and `height` set to the art size times the scale; a pixel world is `.world.world--px` with `data-px` and `--px`, and its layers lean in whole art pixels; a canvas draws at the art size, is scaled up by CSS and has `imageSmoothingEnabled = false`.
- **Pictures from a generator are snapped first** (`scripts/pixels.py`, `references/pictures.md`, section 6), and the whole set takes one palette.
- **Pixels drawn by code** follow the same grid and palette as the artwork and are as detailed; a code layer of big flat blocks next to detailed artwork reads as unfinished.
- **The pixel font** only for small labels (a sign, a time, a tag); headings and text in the text face.

## 7. Text over a picture or a scene

- Text has its own zone (the picture's calm side, with a soft mask only there) or sits on an opaque panel. Never straight over busy detail.
- Contrast for text stays at 4.5:1 at every moment of the motion and at both widths.
- Fixed elements (a header, a bottom bar) never cover text. Check it at each stop.

## 8. Demos: the interface, alive

A demo is the product's real interface replaying a short scenario; it needs a real product.

- Three to five steps with real data: a message arrives, a row drops in, a number settles.
- It plays while in view, pauses two to four seconds on the result, then starts again; off screen it stops.
- Live markup at a readable size, so it stays sharp on a phone. A screenshot only when the screen cannot be rebuilt, cropped close.
- Under reduced motion it shows the final state. Depicted controls are flat and inert.

`nuScene.play(box, { reset, steps, pause })` replays a scenario while it is on screen and shows its result otherwise. A step that carries words stays long enough to read them.

## 9. Scroll stops, when the concept is a journey

Rare. Four to seven stops, each with one panel; `nuScene.stops(panels, onMove)` gives the camera its value. Never take the scroll away and never snap: a stop only slows the page and lets go. No camera that slides sideways across pictures set side by side: the seams show. Under reduced motion the camera jumps.

## 10. What never moves

Body text and headings after their entrance, prices and results, navigation. No floating decoration, no pulsing indicators.

**Motion only adds.** What matters most on a screen (the headline, a conclusion, a price, the action) is whole and readable before, during and after any motion. Nothing important pales, hides or waits for an animation to finish: a visitor who glances, and a screenshot taken at any moment, see a finished screen. A conclusion that faded while figures counted up was taken for a broken page. 

## 11. Check

`verify.mjs --landing` fails a first screen where nothing moves once its entrance is over; a still concept says so with `data-hook="still"` (on its `<section>` in a sketch, on `<html>` on a page) and finds its life lower on the page. It warns about pixel art at a fractional scale or at different scales on one screen. By eye: motion resumes when you come back to the tab and stops off screen; under reduced motion one still frame and all content.
