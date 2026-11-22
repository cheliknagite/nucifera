"""Pixel art from an image generator, made clean: one art pixel per file pixel, then shown at a whole scale.

Generators draw "pixel art" on a grid of their own (often a fractional step such as 5.73 screen pixels per art pixel),
with soft JPEG edges. Shown as is, it looks glued together next to sprites and code on another grid. This tool finds
the grid, takes one colour per cell, and can cut a sheet into sprites.

  python pixels.py grid  <in>                       the art grid: step and size in art pixels
  python pixels.py snap  <in> <out.png> [options]   one file pixel per art pixel
  python pixels.py hue   <in> [<out>] [--from 248 --to 322 --toward 222 --sat 0.35]
                        a colour the brand does not have (generators pull night scenes into violet): without <out>,
                        says how much of the picture lies in that band of hues; with it, turns that band toward
                        another hue and takes most of its colour away, leaving the rest as it is
  python pixels.py cut   <in.png> <out dir> [--cells 3x2] [--min 40] [--gap 1]   a snapped sheet on a transparent background, cut into sprites
                        (--cells: a sheet laid out as equal cells; without it, by the empty space between figures)

snap options:
  --step 5.73           the grid step, when the guess is wrong (see "grid")
  --key auto|#ff00ff    a flat background colour to make transparent (auto: the colour of the corners)
  --tol 110             how far from the key a colour may be and still count as background
  --palette a.png|#hex,#hex,...   map every cell to the nearest colour of this palette (one palette for the whole page)

Needs Pillow and numpy (pip install pillow numpy). Show the result with a whole scale and no smoothing:
<img class="px" src="hero.png" width="(width x 3)" height="(height x 3)">; landing.css gives .px image-rendering: pixelated.
"""
import sys, os
import numpy as np
from PIL import Image


def load(path):
    im = Image.open(path)
    return np.asarray(im.convert('RGBA')).astype(np.float32)


def period(profile, lo=2.0, hi=40.0):
    """The grid step along one axis from the edge profile: the largest period whose comb fits the edges well."""
    g = profile - profile.mean()
    x = np.arange(len(g)) + 0.5   # an edge between columns x and x+1 sits at x + 0.5
    steps = np.arange(lo, hi, 0.005)
    score = np.empty(len(steps)); phase = np.empty(len(steps))
    for i, s in enumerate(steps):
        z = (g * np.exp(-2j * np.pi * x / s)).sum()
        score[i] = abs(z); phase[i] = np.angle(z)
    score /= np.abs(g).sum() + 1e-9
    # A real grid of step s gives a series of peaks at s, s/2, s/3...: sharp edges carry every harmonic. A period of the
    # content (a row of windows, a repeated pattern) gives one peak without that series. So take the largest strong peak
    # whose half also stands out.
    near = lambda s: score[max(0, np.searchsorted(steps, s * 0.99)):np.searchsorted(steps, s * 1.01) + 1].max(initial=0)
    best = score.max(); pick = int(score.argmax())
    for i in range(1, len(steps) - 1):
        if score[i] >= score[i - 1] and score[i] >= score[i + 1] and score[i] >= 0.45 * best:
            if steps[i] < 2 * lo or near(steps[i] / 2) >= 0.5 * score[i]:
                pick = i
    s = steps[pick]
    off = (-phase[pick] / (2 * np.pi) * s) % s   # the first cell edge
    return float(s), float(off), float(score[pick])


def grid(a):
    rgb = a[..., :3]
    gx = np.abs(np.diff(rgb, axis=1)).sum(axis=(0, 2))   # edges between columns
    gy = np.abs(np.diff(rgb, axis=0)).sum(axis=(1, 2))   # edges between rows
    sx, ox, qx = period(gx); sy, oy, qy = period(gy)
    if abs(sx - sy) / max(sx, sy) < 0.03:   # square art pixels: one step for both axes, from the stronger axis
        s = sx if qx >= qy else sy; sx = sy = s
    return sx, ox, sy, oy, min(qx, qy)


def edges(n, s, o):
    """Cell edges along an axis of n pixels: whole cells, and an edge cell when at least half of it is inside."""
    e = list(np.arange(o - s, n + s, s))
    e = [v for v in e if v > -s / 2 and v < n + s / 2]
    return [min(max(v, 0), n) for v in e]


def snap(a, sx, ox, sy, oy):
    h, w = a.shape[:2]
    xs, ys = edges(w, sx, ox), edges(h, sy, oy)
    out = np.zeros((len(ys) - 1, len(xs) - 1, 4), np.float32)
    for j in range(len(ys) - 1):
        y0, y1 = ys[j], ys[j + 1]; m = (y1 - y0) * 0.25
        for i in range(len(xs) - 1):
            x0, x1 = xs[i], xs[i + 1]; k = (x1 - x0) * 0.25
            cell = a[int(round(y0 + m)):max(int(round(y1 - m)), int(round(y0 + m)) + 1), int(round(x0 + k)):max(int(round(x1 - k)), int(round(x0 + k)) + 1)]
            out[j, i] = np.median(cell.reshape(-1, 4), axis=0)   # the inner part of the cell: its edges are blurred
    return out


def doubts(s, q):
    w = []
    if q < 0.25: w.append(f'weak fit ({q:.2f}): this may not be pixel art on a grid, or the file was resized or saved as a small JPEG')
    if s < 3: w.append(f'step {s:.2f} px is too fine to read: the file was saved too small; take the 2K original from Flow')
    return w


def components(solid, gap):
    """Figures on a transparent sheet: pixels joined across at most `gap` empty pixels share a label."""
    lab = np.zeros(solid.shape, np.int32); n = 0
    for y, x in zip(*np.nonzero(solid)):
        if lab[y, x]: continue
        n += 1; stack = [(y, x)]; lab[y, x] = n
        while stack:
            cy, cx = stack.pop()
            for dy in range(-gap, gap + 1):
                for dx in range(-gap, gap + 1):
                    yy, xx = cy + dy, cx + dx
                    if 0 <= yy < solid.shape[0] and 0 <= xx < solid.shape[1] and solid[yy, xx] and not lab[yy, xx]:
                        lab[yy, xx] = n; stack.append((yy, xx))
    return lab, n


def hexes(s):
    return [tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in s.split(',')]


def palette_of(arg):
    if arg.startswith('#'): return np.array(hexes(arg), np.float32)
    p = load(arg); p = p[p[..., 3] > 0][:, :3]
    return np.unique(p.round(), axis=0).astype(np.float32)


def main(argv):
    if len(argv) < 2 or argv[0] not in ('grid', 'snap', 'cut', 'hue'):
        print(__doc__); return 2
    cmd, src = argv[0], argv[1]
    opt = lambda name, d=None: argv[argv.index('--' + name) + 1] if '--' + name in argv else d
    if cmd == 'hue':
        im = Image.open(src); alpha = im.getchannel('A') if im.mode in ('RGBA', 'LA') else None
        hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(np.float32) / 255
        h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
        lo, hi, to, sat = float(opt('from', 248)) / 360, float(opt('to', 322)) / 360, float(opt('toward', 222)) / 360, float(opt('sat', 0.35))
        edge = 12 / 360
        w = np.clip(np.minimum((h - lo) / edge, (hi - h) / edge), 0, 1) * np.clip((s - .12) / .1, 0, 1) * np.clip((v - .08) / .08, 0, 1)
        out = argv[2] if len(argv) > 2 and not argv[2].startswith('--') else None
        share = float((w > .5).mean()) * 100
        print(f'{share:.1f} % of the picture lies between {lo * 360:.0f} and {hi * 360:.0f} degrees of hue' + ('' if share < 3 or out else ': a foreign colour if the brand does not have it'))
        if not out: return 0
        hsv2 = np.stack([h * (1 - w) + to * w, s * (1 - w * (1 - sat)), v], -1)
        res = Image.fromarray((hsv2 * 255).round().astype(np.uint8), 'HSV').convert('RGB')
        if alpha is not None: res.putalpha(alpha)
        res.save(out); print(f'{out}: that band turned toward {to * 360:.0f} degrees; look at reds and skin, which must stay as they were')
        return 0

    a = load(src)

    if cmd == 'grid':
        sx, ox, sy, oy, q = grid(a)
        nx, ny = len(edges(a.shape[1], sx, ox)) - 1, len(edges(a.shape[0], sy, oy)) - 1
        print(f'step {sx:.3f} x {sy:.3f} px, first edge at {ox:.2f}, {oy:.2f}; art size {nx} x {ny}; fit {q:.2f}')
        print(f'  half of it: step {sx / 2:.3f} px, art size {nx * 2} x {ny * 2}. If fine detail (hair, thin lines) is lost after "snap", snap again with --step {sx / 2:.3f} and compare the two by eye')
        for w in doubts(sx, q): print('  ' + w)
        return 0

    if cmd == 'snap':
        out = argv[2]
        sx, ox, sy, oy, q = grid(a)
        if opt('step'):
            sx = sy = float(opt('step'))
            rgb = a[..., :3]
            _, ox, _ = period_at(np.abs(np.diff(rgb, axis=1)).sum(axis=(0, 2)), sx)
            _, oy, _ = period_at(np.abs(np.diff(rgb, axis=0)).sum(axis=(1, 2)), sy)
        if not opt('step') and doubts(sx, q):
            for w in doubts(sx, q): print(w)
            print('not snapped; pass --step to force it'); return 1
        px = snap(a, sx, ox, sy, oy)
        key = opt('key')
        if key:
            if key == 'auto':
                c = np.stack([px[0, 0], px[0, -1], px[-1, 0], px[-1, -1]])[:, :3]; k = np.median(c, axis=0)
            else:
                k = np.array(hexes(key)[0], np.float32)
            far = np.sqrt(((px[..., :3] - k) ** 2).sum(-1)) > float(opt('tol', 110))
            px[..., 3] = np.where(far, 255, 0)
        if opt('palette'):
            pal = palette_of(opt('palette'))
            d = ((px[..., None, :3] - pal[None, None]) ** 2).sum(-1)
            px[..., :3] = pal[d.argmin(-1)]
        px[..., 3] = np.where(px[..., 3] > 127, 255, 0)   # no half-transparent pixels in pixel art
        Image.fromarray(px.round().clip(0, 255).astype(np.uint8), 'RGBA').save(out)
        print(f'{out}: {px.shape[1]} x {px.shape[0]} art pixels (step {sx:.3f}); show at a whole scale with .px')
        return 0

    if cmd == 'cut':
        outdir = argv[2]; os.makedirs(outdir, exist_ok=True)
        mn, gap = int(opt('min', 40)), int(opt('gap', 1))
        solid = a[..., 3] > 127
        base = os.path.splitext(os.path.basename(src))[0]
        if opt('cells'):
            c, r = (int(v) for v in opt('cells').lower().split('x')); h, w = solid.shape; k = 0
            for j in range(r):
                for i in range(c):
                    y0, y1, x0, x1 = h * j // r, h * (j + 1) // r, w * i // c, w * (i + 1) // c
                    cell = a[y0:y1, x0:x1].copy(); lab, n = components(cell[..., 3] > 127, gap)
                    if not n: continue
                    size = np.bincount(lab.ravel())[1:]; keep = 1 + np.nonzero(size >= max(mn, size.max() * .15))[0]
                    cell[~np.isin(lab, keep)] = 0   # bits of the neighbouring cells and stray specks go
                    ys, xs = np.nonzero(cell[..., 3] > 127)
                    if len(ys) < mn: continue
                    part = np.pad(cell[ys.min():ys.max() + 1, xs.min():xs.max() + 1], ((1, 1), (1, 1), (0, 0)))
                    k += 1; f = os.path.join(outdir, f'{base}-{k}.png')
                    Image.fromarray(part.astype(np.uint8), 'RGBA').save(f); print(f'{f}: {part.shape[1]} x {part.shape[0]}')
            return 0
        lab, n = components(solid, gap)
        boxes = []
        for i in range(1, n + 1):
            ys, xs = np.nonzero(lab == i)
            if len(ys) >= mn: boxes.append((ys.min(), xs.min(), ys.max(), xs.max(), i))
        rowh = np.median([b[2] - b[0] for b in boxes]) if boxes else 1
        boxes.sort(key=lambda b: (round(b[0] / rowh), b[1]))   # reading order: rows, then left to right
        for k, (y0, x0, y1, x1, i) in enumerate(boxes, 1):
            part = a[y0:y1 + 1, x0:x1 + 1].copy(); part[lab[y0:y1 + 1, x0:x1 + 1] != i] = 0
            part = np.pad(part, ((1, 1), (1, 1), (0, 0)))
            f = os.path.join(outdir, f'{base}-{k}.png')
            Image.fromarray(part.astype(np.uint8), 'RGBA').save(f)
            print(f'{f}: {part.shape[1]} x {part.shape[0]}')
        return 0


def period_at(profile, s):
    g = profile - profile.mean(); x = np.arange(len(g)) + 0.5
    z = (g * np.exp(-2j * np.pi * x / s)).sum()
    return s, (-np.angle(z) / (2 * np.pi) * s) % s, abs(z)


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
