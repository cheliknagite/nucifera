#!/usr/bin/env node
// nucifera verify: screenshots + measurements for HTML mockups, with no npm dependencies.
// Uses an installed Chrome, Edge or Chromium in headless mode.
//
//   node verify.mjs <page.html | http://url> [--out <dir>] [--widths 360,390,430] [--light 390 | none] [--landing] [--shop home | list | product] [--each <selector>] [--walk off] [--browser <path>]
//
// Pages built from assets/frame.html: every screen is shot at each width in the dark theme and at --light widths
// in the light theme, and probe.js measures each screen. Other pages (landings) and URLs: still shots (the first
// screen and a long view per width, the light theme through ?theme=light) and a walk in real time, screen by screen,
// at 1440 and 390: detail on each screen, motion on the first one, layout faults, script errors. The first screen is
// also seen in three other desktop windows (1920 by 940, 1536 by 730, 1366 by 650) and the page once more on a 360 phone.
// --landing fails a nearly empty screen, a stretch of sparse ones, a still first screen, a page that scrolls sideways
// on a phone, a walk that did not run and blocks still marked data-example from the starter page. Words are counted
// as a visitor sees them (not the ones hidden in the code); a heavy section is a warning, never a failure. --each "[data-concept]" is for a file of several sketches: every matching block is also seen on
// its own, three frames in real time and one still frame (each-<n>-*.png). A site of several pages: give each page
// its own folder with --out, or the next page's shots replace this one's.
// --shop says which page of a shop this is (landing skill, references/shop.md): home (with --landing) must show goods, the way
// to the catalogue and the cart in its first window, and its goods hold that window (no "one big thing", no "living first
// screen" asked of it); list is a catalogue and product a product page, and neither is judged as a landing at all. Shop findings are warnings; a shop's page fails only for
// what is broken (a sideways scroll on a phone, a script error).
// With --landing or --shop the page's head is read once (landing skill, references/live.md): one warning lists what a search
// engine or a link's preview would miss, what waits for the site's address, and a missing robots.txt or sitemap.xml beside index.html.
// Marks a page may carry: data-bleed on a picture meant to run off the screen edge, data-note on a builder's note
// that is not page copy, <html data-hook="still"> on a concept of still art; on a shop's pages data-tile on each product
// tile, data-catalog on links to the catalogue, data-cart on the cart, data-buy on the buy button, data-terms on the lines
// about delivery, payment and returns beside it, data-sort on the catalogue's sorting, data-legal="seller | delivery | returns"
// in the footer, data-price on a price whose currency sign is not known here, data-offer on a discount block that is not a tile.
// Writes <out>/report.md and <out>/report.json. Exit code 1 when anything FAILs.

import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir, platform, cpus, setPriority, constants as osConstants } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/* A quiet neighbour: the check and its browsers run at low priority and on a few cores (4 by default; the environment
   variable NUCIFERA_VERIFY_JOBS changes it), so the person can keep working on the same machine. Child processes inherit both. */
try { setPriority(osConstants.priority.PRIORITY_BELOW_NORMAL); } catch { /* not allowed here: run as it is */ }
if (platform() === 'win32') {
  const jobs = Math.max(1, Math.min(cpus().length, Number(process.env.NUCIFERA_VERIFY_JOBS) || 4));
  try { execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Process -Id ${process.pid}).ProcessorAffinity = ${2 ** jobs - 1}`], { stdio: 'ignore', timeout: 20000 }); } catch { /* no PowerShell: low priority alone */ }
}

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const FLAGS = ['--landing'];   /* options without a value */
const target = args.find((a, i) => !a.startsWith('--') && !(args[i - 1]?.startsWith('--') && !FLAGS.includes(args[i - 1])));
if (!target) { console.error('usage: node verify.mjs <page.html | url> [--out dir] [--widths 360,390,430] [--light 390] [--landing] [--shop home|list|product] [--browser path]'); process.exit(2); }
const SHOP = opt('shop');   /* a shop's page is judged as its kind: home, list (a catalogue) or product */
if (args.includes('--shop') && !['home', 'list', 'product'].includes(SHOP)) { console.error('--shop takes home, list or product'); process.exit(2); }
const LANDING = args.includes('--landing') && !['list', 'product'].includes(SHOP);   /* a catalogue and a product page are not landings */

const isUrl = /^https?:\/\//.test(target);
const base = isUrl ? target : pathToFileURL(resolve(target)).href;
/* robots.txt and sitemap.xml live beside the home page */
const BESIDE = !isUrl && target && /(^|[\\/])index\.html?$/i.test(target) ? ['robots.txt', 'sitemap.xml'].filter(f => !existsSync(join(resolve(target), '..', f))) : [];
const out = resolve(opt('out', isUrl ? 'verify' : join(dirname(resolve(target)), 'verify')));
const widths = opt('widths', '360,390,430').split(',').map(Number);
const pageWidths = opt('widths', '360,390,430,1440').split(',').map(Number);   /* plain pages also get a desktop view */
const lightWidths = opt('light', '390') === 'none' ? [] : opt('light', '390').split(',').filter(Boolean).map(Number);   /* --light none: a dark-only page */
const HEIGHT = { 360: 780, 390: 844, 430: 932, 1440: 900 };
const LONG = Number(opt('long', '9000'));   /* the long view of a plain page; raise it for very long pages */
/* the desktop windows a first screen must hold in, beside the walk's 1440 by 900: a 1920 monitor, a 1536 laptop and a 1366 one,
   each less the browser's own bars. Together with 1440 they are over half of desktop screens in use */
const WINDOWS = [[1920, 940], [1536, 730], [1366, 650]];
mkdirSync(out, { recursive: true });

function findBrowser() {
  const env = opt('browser') || process.env.UI_BROWSER || process.env.CHROME_PATH;
  if (env && existsSync(env)) return env;
  const win = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe')];
  const mac = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium'];
  const nix = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge', '/snap/bin/chromium'];
  const list = platform() === 'win32' ? win : platform() === 'darwin' ? mac : nix;
  return list.find(p => p && existsSync(p));
}
const browser = findBrowser();
if (!browser) { console.error('No Chrome, Edge or Chromium found. Pass --browser <path> or set UI_BROWSER. Hand over with "PIXELS UNVERIFIED".'); process.exit(3); }

const profile = join(tmpdir(), 'nucifera-verify-profile');
const common = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--disable-lcd-text', '--force-device-scale-factor=1',
  '--no-first-run', '--no-default-browser-check', `--user-data-dir=${profile}`, '--virtual-time-budget=10000',
  '--force-prefers-reduced-motion'];   /* shots show every moment in its end state, the way a still review needs it */
const url = q => base + (base.includes('?') ? '&' : '?') + new URLSearchParams(q).toString();
const launch = extra => execFileSync(browser, [...common, ...extra], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 90000, stdio: ['ignore', 'pipe', 'ignore'] });
const run = extra => { try { return launch(extra); } catch { return launch(extra); } };   /* the first launch with a fresh profile can fail: once more */
/* Some browsers hand the launch to a background process and return at once (Edge with an update pending does):
   the screenshot then arrives a moment later, and --dump-dom prints nothing. So a shot waits for its file, and an
   empty dump is read again through the debugging port. A check that could not look says so; it never passes silently. */
const nap = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const take = (extra, file) => {
  rmSync(file, { force: true });
  for (let attempt = 0; attempt < 2; attempt++) {
    run([...extra, `--screenshot=${file}`]);
    for (let i = 0; i < 80 && !existsSync(file); i++) nap(250);
    if (existsSync(file)) { nap(300); return file; }
  }
  throw new Error(`the browser did not write ${file}`);
};
const shot = (q, w, h, file) => take([`--window-size=${w},${h}`, url(q)], file);
async function dump(q) {
  const html = run(['--window-size=1400,1000', '--dump-dom', url(q)]);
  if (html && html.includes('</html>')) return html;
  if (typeof WebSocket !== 'function') throw new Error('the browser returned no page (its launcher exits early here): run with Node 22 or newer, or pass --browser with another browser');
  const port = 9900 + Math.floor(Math.random() * 90), dir = `${profile}-dump-${process.pid}`;
  const child = spawn(browser, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-device-scale-factor=1', '--force-prefers-reduced-motion',
    `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--window-size=1400,1000', 'about:blank'], { stdio: 'ignore' });
  let page;
  try {
    let list = null;
    for (let i = 0; i < 100 && !list; i++) { await sleep(250); try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { /* not up yet */ } }
    if (!list) throw new Error('the browser did not open its debugging port');
    page = await cdp(list.find(x => x.type === 'page').webSocketDebuggerUrl);
    await page.send('Page.enable'); await page.send('Runtime.enable'); await page.send('Page.navigate', { url: url(q) });
    let out = '';
    for (let i = 0; i < 24; i++) { await sleep(500); out = await page.evaluate('document.documentElement.outerHTML'); if (/<pre id="ui-(screens|probe)"/.test(out)) break; }
    return out;
  } finally {
    try { if (page) await Promise.race([page.send('Browser.close'), sleep(1500)]); } catch { /* already gone */ }
    if (page) page.close();
    if (platform() === 'win32') { try { execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore', timeout: 10000 }); } catch { /* it has closed by itself */ } }
    child.kill();
    try { rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }); } catch { /* cleared by a later run */ }
  }
}
/* headless browsers do not lay a page out narrower than about 500px, so a local plain page is shot inside an iframe
   of exactly the asked width (frame.js pages size their own phone and need no wrapper) */
const frameShot = (q, w, h, file) => {
  if (isUrl) return shot(q, w, h, file);
  const wrap = join(out, `.wrap-${w}-${h}.html`);
  writeFileSync(wrap, `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden;background:#000}` +
    `iframe{display:block;width:${w}px;height:${h}px;border:0}</style><iframe src="${url(q)}"></iframe>`, 'utf8');
  try { return take([`--window-size=${w},${h}`, pathToFileURL(wrap).href], file); } finally { rmSync(wrap, { force: true }); }
};
const pre = (html, id) => { const m = html.match(new RegExp(`<pre id="${id}"[^>]*>([\\s\\S]*?)</pre>`)); return m ? m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') : null; };

/* ---------- the walk: a plain page (a landing) seen screen by screen in real time, through the browser's debugging port.
   It catches holes a still long shot hides: nearly empty screens, a first screen where nothing moves, screens with no
   words, media cut by the screen edge, stretched images, small fixed elements lying over text, script errors.
   Needs Node 22 or newer (the built-in WebSocket). It does not judge beauty: that stays with the critic and the user. ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', () => rej(new Error('no debugging socket'))); });
  let id = 0; const wait = new Map(), errors = [];
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && wait.has(m.id)) { const [res, rej] = wait.get(m.id); wait.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errors.push(((d.exception && d.exception.description) || d.text || 'script error').split('\n')[0].slice(0, 200)); }
  });
  /* no call waits for ever: a browser that stops answering ends the step, not the whole check */
  const send = (method, params = {}, ms = 45000) => new Promise((res, rej) => { const n = ++id;
    const t = setTimeout(() => { if (wait.delete(n)) rej(new Error(`${method} did not answer in ${ms / 1000} s`)); }, ms);
    wait.set(n, [v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }]); ws.send(JSON.stringify({ id: n, method, params })); });
  const evaluate = async expression => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };
  return { send, evaluate, errors, close: () => { try { ws.close(); } catch { /* already closed */ } } };
}
/* runs in a blank helper page: how much of a screenshot holds detail, and how much changed since the previous one */
const PIX = `window.nuPix = async (b64, key) => {
  const bmp = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
  const W = Math.max(60, Math.round(bmp.width / 4)), H = Math.max(40, Math.round(bmp.height / 4));
  const c = new OffscreenCanvas(W, H), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data, lum = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) lum[i] = (d[i * 4] * 3 + d[i * 4 + 1] * 6 + d[i * 4 + 2]) / 10;
  let busy = 0, n = 0;
  for (let by = 0; by < H; by += 9) for (let bx = 0; bx < W; bx += 9) { let lo = 255, hi = 0;
    for (let y = by; y < Math.min(by + 9, H); y++) for (let x = bx; x < Math.min(bx + 9, W); x++) { const l = lum[y * W + x]; if (l < lo) lo = l; if (l > hi) hi = l; }
    n++; if (hi - lo > 28) busy++; }
  window.nuPrev = window.nuPrev || {}; const prev = window.nuPrev[key]; let moved = null;
  if (prev && prev.length === lum.length) { let m = 0; for (let i = 0; i < lum.length; i++) if (Math.abs(lum[i] - prev[i]) > 14) m++; moved = Math.round(1000 * m / lum.length) / 10; }
  window.nuPrev[key] = lum; return { busy: Math.round(100 * busy / n), moved };
};
/* a canvas kept in memory, not on the graphics card: a headless browser's card stops at about 8000px, and a page is taller */
window.nuLongStart = (w, h) => { const c = new OffscreenCanvas(w, h); window.nuLong = { c, g: c.getContext('2d', { willReadFrequently: true }) }; return 0; };
window.nuLongTile = async (b64, y) => { const bmp = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob()); window.nuLong.g.drawImage(bmp, 0, y); bmp.close(); return 0; };
/* the picture of a long page runs to ten megabytes and more: one answer of that size breaks the debugging socket, so it leaves in parts */
window.nuLongEnd = async () => { const buf = new Uint8Array(await (await window.nuLong.c.convertToBlob({ type: 'image/png' })).arrayBuffer()); window.nuLong = null;
  let s = ''; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode.apply(null, buf.subarray(i, i + 32768)); window.nuLongOut = btoa(s); return window.nuLongOut.length; };
window.nuLongPart = (a, b) => window.nuLongOut.slice(a, b);
0`;
/* for the long view: what is pinned to the window (a fixed header, a bottom bar, a chat bubble) would repeat on every screen,
   so below the first screen it is hidden for the shot. A backdrop that fills the window stays. */
const PINHIDE = `(() => { const vw = innerWidth, vh = innerHeight; let n = 0;
  for (const el of document.body.querySelectorAll('*')) { const cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
    if (cs.display === 'none' || cs.visibility === 'hidden') continue; const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const bar = cs.position === 'sticky' && r.height <= 140 && r.width >= vw * .6 && r.top <= 8 && r.top >= -2;
    if (!bar && !(cs.position === 'fixed' && r.width * r.height < vw * vh * .5)) continue;
    el.dataset.nuPin = el.style.getPropertyValue('visibility') || '-'; el.style.setProperty('visibility', 'hidden', 'important'); n++; }
  return n; })()`;
const PINSHOW = `(() => { for (const el of document.querySelectorAll('[data-nu-pin]')) { const v = el.dataset.nuPin; v === '-' ? el.style.removeProperty('visibility') : el.style.setProperty('visibility', v); delete el.dataset.nuPin; } return 0; })()`;
/* runs in the page at each stop: words on screen, things to look at, and the three layout faults */
const DOMPROBE = `(() => {
  /* a phone zooms out to fit a page wider than itself, and innerWidth grows with it: the layout width is the phone's real one */
  const root = document.documentElement, phone = root.clientWidth < 700, vw = phone ? root.clientWidth : innerWidth, vh = phone ? root.clientHeight : innerHeight;
  const o = { words: 0, objects: 0, cut: [], stretched: [], floating: [], labels: [], over: [], wide: 0, off: [], small: [], taps: [] };
  const add = (list, s) => { if (list.length < 4 && !list.includes(s)) list.push(s); };
  /* seen by a visitor: not hidden by itself or by anything it stands in (display, visibility, opacity 0, the hidden attribute) */
  const shown = el => !el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true });
  const lines = [];   /* every line of text on the screen, to find words lying on other words */
  /* a bar or a header that stays in place covers the page under it by design: its words are compared only with each other */
  const pins = new Map(), pinned = el => { if (!pins.has(el)) { let f = null; for (let e = el; e && e !== document.body; e = e.parentElement) { const ps = getComputedStyle(e).position; if (ps === 'fixed' || ps === 'sticky') { f = e; break; } } pins.set(el, f); } return pins.get(el); };
  if (phone) { const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth); if (sw > vw + 2) o.wide = sw; }
  const vis = r => r.width > 0 && r.height > 0 && r.bottom > 4 && r.top < vh - 4 && r.right > 0 && r.left < vw;
  const sel = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList && el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '');
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let node;
  while ((node = tw.nextNode())) { const t = node.nodeValue.trim(); if (!t) continue; const p = node.parentElement;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(p.tagName)) continue;
    if (!shown(p) || p.closest('[aria-hidden="true"], [data-note]')) continue;
    const cs = getComputedStyle(p);
    const rg = document.createRange(); rg.selectNodeContents(node); const r = rg.getBoundingClientRect();
    if (!vis(r)) continue;
    o.words += (t.match(/[\\p{L}\\p{N}]+/gu) || []).length;
    if (/[\\p{L}\\p{N}]{2}/u.test(t) && lines.length < 400) for (const lr of rg.getClientRects()) if (lr.width > 10 && lr.height > 6 && vis(lr)) lines.push({ p, r: lr, pin: pinned(p) });
    if (!phone || !/[\\p{L}\\p{N}]{2}/u.test(t)) continue;
    /* a phone's own faults: words that run off the side or are cut short, and type too small to read */
    if (r.right > vw + 4 || r.left < -4) add(o.off, sel(p) + ' runs off the side');
    else if (cs.textOverflow === 'ellipsis' && cs.overflowX !== 'visible' && p.scrollWidth > p.clientWidth + 1) add(o.off, sel(p) + ' is cut short');
    if (parseFloat(cs.fontSize) < 12.5) add(o.small, sel(p) + ' (' + parseFloat(cs.fontSize) + 'px)'); }
  /* words lying on other words: two lines of different elements that share at least two fifths of the lower line's height */
  for (let i = 0; i < lines.length && o.over.length < 4; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j];
    if (a.p === b.p || a.pin !== b.pin || a.p.contains(b.p) || b.p.contains(a.p)) continue;
    const ix = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), iy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (ix >= 12 && iy >= Math.max(6, Math.min(a.r.height, b.r.height) * .4)) { add(o.over, sel(a.p) + ' and ' + sel(b.p)); break; } }
  if (phone) for (const el of document.querySelectorAll('button, a.btn, summary, [role="button"], select, input:not([type="hidden"])')) { const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!vis(r) || cs.visibility === 'hidden' || +cs.opacity === 0 || el.disabled) continue;
    if (r.height < 40 || r.width < 40) add(o.taps, sel(el) + ' (' + Math.round(r.width) + ' × ' + Math.round(r.height) + 'px)'); }
  for (const el of document.querySelectorAll('img, video, canvas, svg')) { const r = el.getBoundingClientRect();
    if (!vis(r) || r.width < 64 || r.height < 48) continue;
    if (el.tagName.toLowerCase() === 'svg' && el.closest('button, a')) continue;
    o.objects++;
    if (el.tagName.toLowerCase() !== 'svg' && r.width < vw * .98 && (r.right > vw + 6 || r.left < -6) && !el.closest('[data-bleed]')) o.cut.push(sel(el));
    if (el.tagName === 'IMG' && el.naturalWidth && el.naturalWidth < r.width * .9 && !/pixelated|crisp-edges/.test(getComputedStyle(el).imageRendering)) o.stretched.push(sel(el) + ' (' + el.naturalWidth + 'px wide, shown at ' + Math.round(r.width) + 'px)'); }
  /* the product's name set large in the footer (landing.css, .site-foot__name): wider than the footer, its end is cut off silently */
  for (const el of document.querySelectorAll('.site-foot__name')) { const c = el.firstElementChild;
    if (c && vis(el.getBoundingClientRect()) && c.scrollWidth > el.clientWidth + 2) add(o.cut, sel(el) + ' (the name is wider than the footer and loses its end: raise --wide)'); }
  const hasText = el => [...el.childNodes].some(n => n.nodeType === 3 && /[\\p{L}\\p{N}]{2}/u.test(n.nodeValue));
  /* are the element's own words under this point? Its box alone is not enough: a link stretched over a whole card has its words elsewhere */
  const textAt = (el, x, y) => [...el.childNodes].some(n => { if (n.nodeType !== 3 || !/[\\p{L}\\p{N}]{2}/u.test(n.nodeValue)) return false;
    const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()].some(q => x >= q.left - 2 && x <= q.right + 2 && y >= q.top - 2 && y <= q.bottom + 2); });
  for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el);
    if (cs.position !== 'fixed' || cs.visibility === 'hidden' || +cs.opacity < .3 || cs.display === 'none') continue;
    const r = el.getBoundingClientRect(); const area = r.width * r.height;
    if (!vis(r) || area < 600 || area > vw * vh * .4) continue;
    if (r.top <= 1 || r.bottom >= vh - 1) continue;
    for (const fx of [.2, .5, .8]) { const px = r.left + r.width * fx, py = r.top + r.height / 2, under = document.elementsFromPoint(px, py).find(u => u !== el && !el.contains(u) && !u.contains(el) && textAt(u, px, py));
      if (under) { o.floating.push(sel(el) + ' lies over ' + sel(under)); break; } } }
  /* a label set over a picture by position (a reading on a photo, a tag) that has slid onto other words */
  for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el);
    if (cs.position !== 'absolute' || cs.visibility === 'hidden' || +cs.opacity < .3 || cs.display === 'none' || !hasText(el)) continue;
    const r = el.getBoundingClientRect(); if (!vis(r) || r.width * r.height > vw * vh * .08) continue;
    for (const [fx, fy] of [[.15, .5], [.5, .5], [.85, .5]]) { const px = r.left + r.width * fx, py = r.top + r.height * fy, under = document.elementsFromPoint(px, py).find(u => u !== el && !el.contains(u) && !u.contains(el) && textAt(u, px, py) && getComputedStyle(u).position !== 'absolute');
      if (under) { o.labels.push(sel(el) + ' lies over the words of ' + sel(under)); break; } } }
  o.labels = [...new Set(o.labels)].slice(0, 4);
  return o;
})()`;
/* runs in the page once the walk has reached its end: the words a visitor can see on the whole page. What the code holds
   but does not show (another tab's panel, a closed answer, a caption that waits for its turn, a builder's note marked
   data-note) is not counted: cutting copy a visitor needs to make room for hidden words was the wrong fix */
const PAGEWORDS = `(() => {
  const shown = el => !el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true });
  let words = 0; const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let node;
  while ((node = tw.nextNode())) { const t = node.nodeValue.trim(); if (!t) continue; const p = node.parentElement;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(p.tagName) || p.closest('svg, [aria-hidden="true"], [data-note]') || !shown(p)) continue;
    const g = document.createRange(); g.selectNodeContents(node); const r = g.getBoundingClientRect(); if (!r.width || !r.height) continue;
    words += (t.match(/[\\p{L}\\p{N}][\\p{L}\\p{N}'’-]*/gu) || []).length; }
  const count = q => [...document.querySelectorAll(q)].filter(shown).length;
  return { words, nsec: Math.max(1, count('section'), count('h2') + 1) };
})()`;
/* the first screen of a landing: how big its biggest picture and its biggest headline are, and runs of small things of one kind */
const FIRSTPROBE = `(() => {
  const vw = innerWidth, vh = innerHeight, area = vw * vh, o = { big: 0, type: 0, grids: [], figure: false, px: [], lines: 0, crop: [] };
  const seen = r => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  const cut = r => Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
  const sel = el => el.tagName.toLowerCase() + (el.classList && el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '');
  for (const el of document.querySelectorAll('img, video, canvas, picture, svg, [style*="background-image"], .pic, .world, .scene')) {
    const r = el.getBoundingClientRect(); if (!seen(r)) continue;
    if (el.tagName.toLowerCase() === 'svg' && el.closest('button, a')) continue;
    if (el.closest('.backdrop__scene')) continue;   /* a drawn backdrop is not a picture: faint lines behind the text read as AI-made */
    const drawn = el.tagName === 'CANVAS' || el.matches('.scene') || !!el.closest('.scene');   /* a drawn scene counts half: it leads only as one large bold object */
    o.big = Math.max(o.big, Math.round(cut(r) / area * 100 * (drawn ? .5 : 1)));
    if (!drawn && r.height >= vh * .5 && cut(r) >= area * .12) o.figure = true;
    if ((el.tagName === 'IMG' || el.tagName === 'VIDEO') && cut(r) >= area * .3) {   /* a picture that fills the screen: how much of it is left after the crop? */
      const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight, fit = getComputedStyle(el).objectFit;
      if (nw && nh && fit === 'cover') { const s = Math.max(r.width / nw, r.height / nh), share = Math.round(r.width * r.height / (nw * nh * s * s) * 100); if (share < 62) o.crop.push(sel(el) + ' shows ' + share + ' % of itself'); } }   /* a character or an object standing half the screen high is a big thing, though it covers less of it */
    const art = el.tagName === 'IMG' ? el.naturalWidth : el.tagName === 'CANVAS' ? el.width : 0;
    if (art && r.width >= 32 && /pixelated|crisp-edges/.test(getComputedStyle(el).imageRendering)) o.px.push({ s: Math.round(r.width / art * 100) / 100, el: sel(el) }); }
  for (const el of document.querySelectorAll('h1, h2, .t-hero, [class*="hero"], [data-words]')) {
    const r = el.getBoundingClientRect(); if (!seen(r) || !el.textContent.trim()) continue;
    const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || fs * 1.2;
    o.type = Math.max(o.type, Math.round(fs));
    if (fs >= 56) o.lines = Math.max(o.lines, Math.round(r.height / lh)); }   /* a huge headline broken into many short lines reads as squeezed */
  for (const box of document.querySelectorAll('body *')) {
    const kids = [...box.children].filter(k => { const r = k.getBoundingClientRect(); return seen(r) && r.width > 8 && r.height > 8; });
    if (kids.length < 6) continue;
    const tag = kids[0].tagName, rs = kids.map(k => k.getBoundingClientRect());
    if (kids.some(k => k.tagName !== tag)) continue;
    if (kids[0].matches('[data-tile]') || kids[0].querySelector('[data-tile]')) continue;   /* product tiles are a shop's content, not decoration */
    const mw = rs.map(r => r.width).sort((a, b) => a - b)[rs.length >> 1], mh = rs.map(r => r.height).sort((a, b) => a - b)[rs.length >> 1];
    const alike = rs.filter(r => Math.abs(r.width - mw) < mw * .2 && Math.abs(r.height - mh) < mh * .2).length;
    if (alike >= 6 && mw * mh < area * .03 && !box.closest('nav, header, footer, .site-head, .site-foot')) {
      if (o.grids.some(g => g.el.contains(box) || box.contains(g.el))) continue;
      o.grids.push({ el: box, text: alike + ' alike items in ' + sel(box) }); } }
  o.grids = o.grids.slice(0, 3).map(g => g.text);
  return o;
})()`;

/* a shop's page at the top of its scroll: the goods in sight, the way to the catalogue and the cart, the buy button and what
   stands beside it. The page marks its parts itself (landing skill, references/shop.md): data-tile, data-catalog, data-cart,
   data-buy, data-terms, data-sort, and in the footer data-legal="seller", "delivery", "returns" */
const SHOPPROBE = `(() => {
  const root = document.documentElement, phone = root.clientWidth < 700, vw = phone ? root.clientWidth : innerWidth, vh = phone ? root.clientHeight : innerHeight;
  const shown = el => !el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true });
  const sel = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList && el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '');
  /* laid out on the page, though it may still wait for its entrance (a block that fades in as it is reached counts as there) */
  const laid = el => !el.checkVisibility || el.checkVisibility();
  const inWin = r => r.width > 0 && r.height > 0 && r.top < vh - 4 && r.bottom > 4 && r.left < vw && r.right > 0;
  const PRICE = /[$€£₴¥₹₩₪]\\s?\\d|\\d[\\d\\s.,]*\\s?(?:[$€£₴¥₹₩₪]|USD|EUR|GBP|UAH|PLN|CZK|SEK|NOK|DKK|zł|Kč|kr(?![a-z]))/u;
  const o = { tiles: 0, tops: [], bare: [], catalog: 0, cart: 0, buy: null, price: false, terms: null, bar: '', old: [], legal: [], sort: 0 };
  const tiles = [...document.querySelectorAll('[data-tile]')].filter(laid);
  o.tiles = tiles.length; o.tops = tiles.map(t => Math.round(t.getBoundingClientRect().top + scrollY)).sort((a, b) => a - b).slice(0, 6);
  for (const t of tiles) { const miss = [];
    if (!t.querySelector('img, picture, video, [style*="background-image"]') && ![t, ...t.querySelectorAll('*')].slice(0, 40).some(e => getComputedStyle(e).backgroundImage.includes('url('))) miss.push('photo');
    if (!t.querySelector('[data-price]') && !PRICE.test(t.textContent)) miss.push('price');
    if (miss.length) o.bare.push(sel(t) + ' (no ' + miss.join(', no ') + ')'); }
  const seen = q => [...document.querySelectorAll(q)].filter(el => shown(el) && inWin(el.getBoundingClientRect())).length;
  o.catalog = seen('[data-catalog]'); o.cart = seen('[data-cart]'); o.sort = document.querySelectorAll('[data-sort]').length;
  /* the prices a visitor can see: short runs of text that hold a sum with its currency */
  const priced = new Set(), tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let node;
  while ((node = tw.nextNode())) { const p = node.parentElement; if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(p.tagName) || !shown(p) || p.closest('[data-note]')) continue;
    if (p.textContent.length <= 60 && PRICE.test(p.textContent)) priced.add(p); }
  for (const p of document.querySelectorAll('[data-price]')) if (shown(p)) priced.add(p);
  const full = p => { const r = p.getBoundingClientRect(); return inWin(r) && r.bottom <= vh; };
  o.price = [...priced].some(full);
  /* an old price struck through, with no date of the discount's end in the same tile or block */
  for (const p of priced) { let struck = !!p.closest('s, del, strike');
    for (let e = p, k = 0; e && k < 4 && !struck; e = e.parentElement, k++) struck = /line-through/.test(getComputedStyle(e).textDecorationLine);
    if (!struck) continue; const box = p.closest('[data-tile], [data-offer]') || (p.parentElement && p.parentElement.parentElement) || document.body;
    if (!box.querySelector('time') && o.old.length < 3) o.old.push(sel(p) + ' "' + p.textContent.trim().slice(0, 16) + '"'); }
  const buy = [...document.querySelectorAll('[data-buy]')].filter(laid)[0];
  if (buy) { const r = buy.getBoundingClientRect(); o.buy = { top: Math.round(r.top + scrollY), seen: inWin(r) && r.bottom <= vh + 4 };
    const gaps = [...document.querySelectorAll('[data-terms]')].filter(laid).map(t => { const q = t.getBoundingClientRect(); return Math.round(Math.max(0, q.top - r.bottom, r.top - q.bottom)); });
    if (gaps.length) o.terms = Math.min(...gaps);
    /* the product's own price is the one beside its button, not a sum in the header's strip */
    for (let e = buy.parentElement, k = 0; e && k < 5; e = e.parentElement, k++) { const own = [...priced].filter(q => e.contains(q)); if (own.length) { o.price = own.some(full); break; } }
    /* a bar pinned to the bottom that shows together with the button it repeats */
    if (o.buy.seen) for (const el of document.body.querySelectorAll('*')) { const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .3 || el.contains(buy) || /cookie|consent/i.test(el.id + ' ' + el.className)) continue;
      const q = el.getBoundingClientRect(); if (!inWin(q) || q.bottom < vh - 4 || q.height > vh * .3 || q.width < vw * .5) continue;
      if (el.matches('a, button') || el.querySelector('a, button')) { o.bar = sel(el); break; } } }
  const have = new Set(); for (const el of document.querySelectorAll('[data-legal]')) if (laid(el)) el.dataset.legal.split(/[\\s,]+/).forEach(v => have.add(v));
  o.legal = ['seller', 'delivery', 'returns'].filter(k => !have.has(k));
  /* the check's own marks used for a page's data: words inside [data-note] are not read as the page's text, and
     [data-price] marks the price itself, not the block around it */
  let all = 0, noted = 0; const tw2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while ((node = tw2.nextNode())) { const p = node.parentElement; if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(p.tagName) || !shown(p)) continue;
    const n = node.nodeValue.trim().length; all += n; if (p.closest('[data-note]')) noted += n; }
  o.noted = all ? Math.round(noted / all * 100) : 0;
  o.blockprice = [...document.querySelectorAll('[data-price]')].filter(p => shown(p) && p.textContent.trim().length > 40).length;
  return o;
})()`;
/* the part of a page nobody sees: what a search engine and a messenger's link preview read (landing skill, references/live.md) */
const HEADPROBE = `(() => {
  const q = s => document.head.querySelector(s), c = s => { const e = q(s); return e ? (e.getAttribute('content') || e.getAttribute('href') || '').trim() : ''; };
  const title = (document.title || '').trim(), desc = c('meta[name="description"]'), miss = [], addr = [];
  if (!document.documentElement.getAttribute('lang')) miss.push('the lang attribute on <html>');
  if (!title || /^(document|untitled|home|index|page|title)$/i.test(title)) miss.push('a real <title> (it is "' + title + '")');
  if (desc.length < 50) miss.push(desc ? 'a fuller meta description (it has ' + desc.length + ' characters)' : 'a meta description');
  if (!q('link[rel~="icon"]')) miss.push('a favicon');
  for (const p of ['og:title', 'og:description', 'og:image']) if (!c('meta[property="' + p + '"]')) miss.push(p);
  const img = c('meta[property="og:image"]'); if (img && !/^https?:/i.test(img)) addr.push('og:image as a full address (it is "' + img.slice(0, 40) + '")');
  if (!c('link[rel="canonical"]')) addr.push('a canonical link');
  if (!c('meta[property="og:url"]')) addr.push('og:url');
  let ld = 0, bad = 0; for (const s of document.querySelectorAll('script[type="application/ld+json"]')) { try { JSON.parse(s.textContent); ld++; } catch (e) { bad++; } }
  if (!ld && !bad) miss.push('structured data (a JSON-LD block)');
  const h1 = document.querySelectorAll('h1').length; if (h1 !== 1) miss.push('a single <h1> (there are ' + h1 + ')');
  return { miss, addr, bad, noindex: /noindex/i.test(c('meta[name="robots"]')) };
})()`;
function headChecks(s, beside) {
  const m = [], ref = '(landing skill, references/live.md)', parts = [];
  if (s.miss.length) parts.push('the head lacks ' + s.miss.join(', '));
  if (s.addr.length) parts.push('waiting for the site\'s address: ' + s.addr.join(', '));
  if (beside.length) parts.push('the folder lacks ' + beside.join(' and '));
  if (parts.length) m.push(`not ready to go live: ${parts.join('; ')} ${ref}. Take every value from the page and the passport, ask the user for the address, and leave out what the page does not show: nothing here is invented`);
  if (s.noindex) m.push(`the head says noindex: a search engine will not show this page ${ref}`);
  if (s.bad) m.push(`${s.bad} block${s.bad > 1 ? 's' : ''} of structured data (application/ld+json) do${s.bad > 1 ? '' : 'es'} not parse as JSON ${ref}`);
  return m;
}

/* what a shop's page owes a buyer, by its kind (landing skill, references/shop.md). All of it warns: the rules come from
   usability tests and from the law's reading, and neither is a measurement this script can make */
function shopChecks(s, kind, w, h, once) {
  const m = [], desk = w >= 1000, first = s.tops[0], near = s.tops.filter(y => y < h - 120).length, ref = '(landing skill, references/shop.md)';
  if (kind !== 'product' && !s.tiles && once) m.push(`no product tiles are marked on this page (data-tile on each): a shop shows what it sells ${ref}`);
  if (kind === 'home' && s.tiles) {
    if (desk && near < 2) m.push(`the first window at ${w}x${h} shows no goods: the first product tiles start at ${first}px, ${(first / h).toFixed(1)} screens down. A visitor must see at once that this is a shop: shorten the hero and bring the first row of goods (photo, name, price) into the first window ${ref}`);
    if (!desk && first > h * 2) m.push(`on a ${w}px phone the first goods start ${(first / h).toFixed(1)} screens down: bring them within the second screen ${ref}`);
  }
  if (kind === 'home' && desk && !s.catalog) m.push(`no link to the catalogue in the first window at ${w}px (data-catalog): the first links of a shop's header are its kinds of goods ${ref}`);
  if (kind === 'home' && !desk && !s.catalog && !(s.tiles && first < h - 80)) m.push(`on a ${w}px phone the first screen shows neither goods nor a way to the catalogue (data-catalog on a visible link, or on the menu's button)`);
  if (kind === 'list' && s.tiles) {
    if (first > (desk ? h - 120 : h * 1.3)) m.push(`the catalogue's goods start ${desk ? 'below the first window' : 'low'} at ${w}px (at ${first}px): its title, filters and helper take the screen. A catalogue has no hero ${ref}`);
    if (once && s.tiles > 12 && !s.sort) m.push(`${s.tiles} goods and no sorting (data-sort): a buyer sorts by price first`);
  }
  if (!s.cart) m.push(`no cart in the first window at ${w}px (data-cart): a visitor looks for it at the end of the header`);
  if (kind === 'product') {
    if (!s.buy) { if (once) m.push('no buy button is marked on this product page (data-buy)'); }
    else {
      if (!desk && !s.buy.seen) m.push(`on a ${w}px phone the buy button is not on the first screen (it stands at ${s.buy.top}px)`);
      if (s.terms == null) { if (once) m.push(`nothing about delivery, payment and returns is marked beside the buy button (data-terms): about six buyers in ten look for them right there ${ref}`); }
      else if (s.terms > 600) m.push(`at ${w}px delivery, payment and returns stand ${s.terms}px away from the buy button: keep them within a glance of it`);
      if (!desk && s.bar) m.push(`on a ${w}px phone a bar pinned to the bottom (${s.bar}) shows together with the buy button it repeats: show it only after that button has scrolled away`);
    }
    if (!s.price) m.push(`no price in the first window at ${w}px`);
  }
  if (once && s.bare.length) m.push(`${s.bare.length} product tile(s) lack a photo or a price: ${s.bare.slice(0, 3).join(', ')}`);
  if (once && s.old.length) m.push(`an old price is struck through with no end date of the discount beside it: ${s.old.join(', ')}. A discount is shown with its dates (put the end date in a <time> in the same tile, or in a block marked data-offer), and the old price is the lowest of the last thirty days`);
  if (once && s.noted > 30) m.push(`${s.noted} % of this page's words stand inside [data-note], which marks a builder's note and is not read as the page's text, so the checks of words and prices here mean little. The marks of ${ref}, section 9, are the check's own names: keep a script's own data under other names (data-label, data-cost)`);
  if (once && s.blockprice) m.push(`data-price stands on ${s.blockprice} block${s.blockprice > 1 ? 's' : ''} holding more than a price: it marks the price itself, so a whole tile under it is read as one price that never fits the window. Keep a script's own data under another name (data-cost)`);
  if (once && s.legal.length) m.push(`the footer does not mark ${s.legal.join(', ')} (data-legal="seller", "delivery", "returns"): a shop names who sells and links its delivery and returns terms. While the real details are missing, leave a visible note to the owner there, marked the same way`);
  return m;
}

/* pixel art on one screen: whole scales only, and one scale for all of it (landing skill, references/world.md, Pixel art) */
function pxScales(list, where) {
  const m = [], whole = [...new Set(list.filter(p => p.s >= .94).map(p => Math.round(p.s)))];
  list.filter(p => p.s < .94).forEach(p => m.push(`pixel art shown smaller than its file ${where}: ${p.el} at x${p.s}; the file is not one pixel per art pixel: snap it (landing skill, scripts/pixels.py) and show it at a whole scale`));
  list.filter(p => p.s >= .94 && Math.abs(p.s - Math.round(p.s)) > .06).forEach(p => m.push(`pixel art at a fractional scale ${where}: ${p.el} at x${p.s}; its pixels come out uneven; show it at a whole scale if the pixels are meant to be exact`));
  if (whole.length > 1) m.push(`pixel art at different scales ${where} (x${whole.sort((a, b) => a - b).join(', x')}): when the pixels are meant to be exact, one pixel size per screen, or the pieces look glued together`);
  return m;
}

/* runs in the page: wait until entrances (finite animations and transitions) have finished, three and a half seconds at most */
const SETTLE = `(async () => { const t0 = performance.now();
  while (performance.now() - t0 < 3500) {
    const busy = document.getAnimations().some(a => { if (a.playState !== 'running' || !a.effect) return false; const t = a.effect.getComputedTiming(); return t.iterations !== Infinity && t.endTime < 6000; });
    if (!busy && performance.now() - t0 > 450) break;
    await new Promise(r => setTimeout(r, 120)); }
  return 0; })()`;

async function walkPage(pageUrl, walkWidths, landing, each) {
  const port = 9400 + Math.floor(Math.random() * 500), walkProfile = `${profile}-walk-${process.pid}`;   /* its own profile: a browser left from another run cannot swallow this one */
  /* a browser can hold its profile for a moment after it has closed: folders left by earlier runs are cleared here */
  try { for (const d of readdirSync(tmpdir())) if (/^nucifera-verify-profile-(walk|dump)-/.test(d) && join(tmpdir(), d) !== walkProfile) { try { rmSync(join(tmpdir(), d), { recursive: true, force: true }); } catch { /* still in use by another run */ } } } catch { /* no access to the temp folder */ }
  const child = spawn(browser, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', `--remote-debugging-port=${port}`, `--user-data-dir=${walkProfile}`, '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
  let page, helper; const results = [];
  try {
    let list = null;
    for (let i = 0; i < 100 && !list; i++) { await sleep(250); try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { /* not up yet */ } }
    if (!list) throw new Error('the browser did not open its debugging port');
    const first = list.find(t => t.type === 'page');
    const second = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
    page = await cdp(first.webSocketDebuggerUrl); helper = await cdp(second.webSocketDebuggerUrl);
    await page.send('Page.enable'); await page.send('Runtime.enable'); await helper.evaluate(PIX);
    /* the helper tab opened in front: bring the page back, or it runs as a hidden tab and its animations stand still */
    await page.send('Page.bringToFront'); await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    const grab = async () => (await page.send('Page.captureScreenshot', { format: 'png' })).data;
    const pix = (b64, key) => helper.evaluate(`nuPix(${JSON.stringify(b64)}, ${JSON.stringify(key)})`);
    for (const w of walkWidths) {
      const h = HEIGHT[w] || 900, res = { width: w, height: h, screens: [], warn: [], fail: [], motion: null }, seen = new Set();
      const warn = m => { if (!seen.has(m)) { seen.add(m); res.warn.push(m); } };
      await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
      page.errors.length = 0;
      await page.send('Page.navigate', { url: pageUrl }); await sleep(1500); await page.evaluate(SETTLE); await sleep(600);
      /* the first screen, three frames a second and a half apart: is anything alive once the entrance is over? */
      const frames = []; for (let k = 0; k < 3; k++) { if (k) await sleep(1500); frames.push(await grab()); }
      let moved = 0, busy0 = 0;
      for (let k = 0; k < 3; k++) { const m = await pix(frames[k], 'motion' + w); if (k === 0) busy0 = m.busy; if (m.moved != null) moved = Math.max(moved, m.moved); }
      res.motion = moved;
      if (w >= 1000) frames.forEach((f, k) => { const file = join(out, `walk-${w}-motion-${k + 1}.png`); writeFileSync(file, Buffer.from(f, 'base64')); report.shots.push(file); });
      const total = await page.evaluate('Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0)');
      const stops = []; for (let y = 0; y < Math.max(1, total - 8) && stops.length < 24; y += h) stops.push(Math.min(y, Math.max(0, total - h)));
      for (let i = 0; i < stops.length; i++) {
        if (i && stops[i] === stops[i - 1]) continue;
        let b64 = frames[2], busy = busy0;
        if (i) { await page.evaluate(`scrollTo(0, ${stops[i]}); 0`); await sleep(350); await page.evaluate(SETTLE); b64 = await grab(); busy = (await pix(b64, 'screen' + w + '-' + i)).busy; }
        const file = join(out, `walk-${w}-${String(i + 1).padStart(2, '0')}.png`); writeFileSync(file, Buffer.from(b64, 'base64')); report.shots.push(file);
        const dom = await page.evaluate(DOMPROBE);
        if ((landing || SHOP) && !each && i === 0 && w === walkWidths[0]) headChecks(await page.evaluate(HEADPROBE), BESIDE).forEach(warn);
        if (SHOP && i === 0) { res.shop = await page.evaluate(SHOPPROBE); if (each) res.shop.legal = [];   /* a file of sketches has no footer */
          shopChecks(res.shop, SHOP, w, h, w === walkWidths[0]).forEach(warn); }
        /* a screen held by one big thing (a picture over a fifth of it, or a headline of 110px or more) is not empty, however much air or flat colour it has */
        const f = landing ? await page.evaluate(FIRSTPROBE) : null, held = !!f && (f.big >= 20 || f.type >= 110 || f.figure);
        if (held && busy < 24) busy = 24;
        res.screens.push({ n: i + 1, y: stops[i], busy, words: dom.words, objects: dom.objects, held });
        const where = `screen ${i + 1} at ${w}px`;
        if (busy < 15) (landing ? res.fail : res.warn).push(`${where} is nearly empty (detail on ${busy} % of it): show something there or merge the section`);
        else if (busy < 24) warn(`${where} is sparse (detail on ${busy} % of it): little to look at`);
        if (i && dom.words === 0) warn(`${where} has no words: a stretch of the scroll with nothing to read`);
        dom.cut.forEach(c => warn(`cut by the screen edge at ${w}px: ${c}`));
        dom.stretched.forEach(c => warn(`stretched image: ${c}`));
        if (f) pxScales(f.px, `at ${w}px`).forEach(warn);
        dom.floating.forEach(c => warn(`at ${w}px a fixed element covers text: ${c}`));
        dom.labels.forEach(c => warn(`at ${w}px a label placed over a picture covers text: ${c}; keep the picture and its labels in one wrapper sized to the picture`));
        dom.over.forEach(c => warn(`at ${w}px words lie on other words on ${where.split(' at ')[0]}: ${c}`));
        /* the phone's own faults (references/page.md, On a phone) */
        if (dom.wide && !res.wide) { res.wide = dom.wide; (landing || SHOP ? res.fail : res.warn).push(`the page scrolls sideways at ${w}px (it is ${dom.wide}px wide): something is wider than the phone; recompose it into the column`); }
        dom.off.forEach(c => warn(`text does not fit at ${w}px: ${c}`));
        dom.small.forEach(c => warn(`text too small for a phone at ${w}px: ${c}; 13px is the floor`));
        dom.taps.forEach(c => warn(`too small for a finger at ${w}px: ${c}; a tap target is at least 44px`));
        if (landing && i === 0 && w >= 1000) {   /* what reads as AI on a first screen (landing skill, references/finish.md) */
          if (SHOP !== 'home' && f.big < 33 && f.type < 110 && !f.figure) warn(`no big thing on the first screen at ${w}px: the largest picture covers ${f.big} % of it (a drawn scene counts half) and the largest headline is ${f.type}px; show one picture, characters or the product large, or set the headline huge`);
          f.grids.forEach(g => warn(`the first screen at ${w}px shows ${g}: many small things of one kind read as AI-made; show one of them large or vary the sizes`));
          if (f.lines >= 4) warn(`the headline breaks into ${f.lines} lines at ${w}px: it reads as squeezed; widen its column (about half the screen or more) or shorten it`);
          f.crop.forEach(c => warn(`the first screen's picture is cropped hard at ${w}x${h}: ${c}; it reads as zoomed in`));
          /* people open the page in other windows: a wide and low one, a small laptop. The first screen must hold in each. */
          for (const [ww, hh] of WINDOWS) {
            await page.send('Emulation.setDeviceMetricsOverride', { width: ww, height: hh, deviceScaleFactor: 1, mobile: false }); await sleep(700);
            const g = await page.evaluate(FIRSTPROBE), d = await page.evaluate(DOMPROBE), shot = join(out, `first-${ww}x${hh}.png`);
            writeFileSync(shot, Buffer.from(await grab(), 'base64')); report.shots.push(shot);
            d.over.forEach(c => warn(`in a ${ww}x${hh} window words lie on other words on the first screen: ${c}; what is placed from the bottom of a low window climbs onto what stands above it`));
            d.floating.forEach(c => warn(`in a ${ww}x${hh} window a fixed element covers text: ${c}`));
            d.labels.forEach(c => warn(`in a ${ww}x${hh} window a label placed over a picture covers text: ${c}`));
            if (g.lines >= 4) warn(`the headline breaks into ${g.lines} lines in a ${ww}x${hh} window: set its size and its column so it holds two or three lines in every desktop window`);
            g.crop.forEach(c => warn(`in a ${ww}x${hh} window the first screen's picture is cropped hard: ${c}; it reads as zoomed in. Use a wider picture (16:9 or wider), keep its subject in the middle band, or size it by height`));
            if (SHOP !== 'home' && g.big < 33 && g.type < 110 && !g.figure) warn(`no big thing on the first screen in a ${ww}x${hh} window`);
          }
          await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await sleep(500);
        }
      }
      if (w === walkWidths[0]) { try { res.page = await page.evaluate(PAGEWORDS); } catch { /* the count from the code stays */ } }
      /* the whole page in one picture, as the walk left it: its screens shot again and put one under another. The window keeps
         its height, so blocks sized by the window keep their shape. (One capture of the whole page stalls the browser on
         pages with large pictures, so the page is never captured in one piece.) */
      try {
        await helper.evaluate(`nuLongStart(${w}, ${Math.max(h, Math.min(total, stops.length * h))})`);
        for (let i = 0; i < stops.length; i++) {
          if (i && stops[i] === stops[i - 1]) continue;
          await page.evaluate(`scrollTo(0, ${stops[i]}); 0`); await sleep(250);
          if (i) { await page.evaluate(PINHIDE); await sleep(60); }
          const tile = await grab(); if (i) await page.evaluate(PINSHOW);
          await helper.evaluate(`nuLongTile(${JSON.stringify(tile)}, ${stops[i]})`);
        }
        const size = await helper.evaluate('nuLongEnd()'); let long = '';
        for (let a = 0; a < size; a += 3000000) long += await helper.evaluate(`nuLongPart(${a}, ${a + 3000000})`);
        await helper.evaluate('window.nuLongOut = null; 0');
        const file = join(out, `page-${w}-long.png`); writeFileSync(file, Buffer.from(long, 'base64')); if (!report.shots.includes(file)) report.shots.push(file);
      } catch { try { await page.evaluate(PINSHOW); } catch { /* the page is gone */ } /* no long view at this width */ }
      if (w < 700 && w > 360) {   /* the narrowest common phone: what fits at 390 can run off the side at 360 */
        await page.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 780, deviceScaleFactor: 1, mobile: true });
        await page.send('Page.navigate', { url: pageUrl }); await sleep(1500); await page.evaluate(SETTLE);
        const tall = await page.evaluate('Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0)');
        for (let y = 0, k = 0; y < Math.max(1, tall - 8) && k < 24; y += 780, k++) {
          await page.evaluate(`scrollTo(0, ${y}); 0`); await sleep(250); const d = await page.evaluate(DOMPROBE);
          if (d.wide && !res.wide360) { res.wide360 = d.wide; (landing || SHOP ? res.fail : res.warn).push(`the page scrolls sideways at 360px (it is ${d.wide}px wide): something is wider than a narrow phone`); }
          d.off.forEach(c => warn(`text does not fit at 360px: ${c}`));
          d.over.forEach(c => warn(`at 360px words lie on other words: ${c}`));
          d.taps.forEach(c => warn(`too small for a finger at 360px: ${c}; a tap target is at least 44px`)); }
      }
      /* a calm screen between dense ones is rhythm (a statement, the final call); a stretch of them, or too many, is an empty page */
      const thin = res.screens.filter(s => s.busy < 24), row = thin.find(s => thin.some(o => o.n === s.n + 1 && o.y - s.y > h * .6));   /* the last stop overlaps the one before it: that pair is one place */
      if (landing && row) res.fail.push(`screens ${row.n} and ${row.n + 1} at ${w}px are both sparse: a stretch of the scroll with little to look at`);
      const bare = res.screens.filter(s => s.busy < 20);   /* clearly thin: the warning line (24 %) is for the eye, a FAIL needs a clear case */
      if (landing && !row && bare.length >= 2 && bare.length * 3 > res.screens.length) res.fail.push(`${bare.length} of ${res.screens.length} screens at ${w}px show detail on under a fifth of their area: the page is mostly empty canvas between its texts`);
      if (landing && !SHOP && moved < 0.3) {   /* a concept of still art says so: <html data-hook="still">; a shop's home is held by its goods and need not move */
        const still = await page.evaluate(`document.documentElement.dataset.hook === 'still'`);
        if (!still) res.fail.push(`nothing moves on the first screen at ${w}px once its entrance is over (${moved} % of it changed in three seconds): a landing needs a living scene or a demo there`);
      }
      [...new Set(page.errors)].forEach(e => res.fail.push(`script error at ${w}px: ${e}`));
      results.push(res);
    }
    if (each && results.length) {   /* a file of several sketches: each block on its own, moving and then still */
      const w = walkWidths[0], h = HEIGHT[w] || 900, res = results[0], q = `document.querySelectorAll(${JSON.stringify(each)})`;
      const go = i => page.evaluate(`${q}[${i}].scrollIntoView({ block: 'start' }); 0`);
      const save = (name, b64) => { const file = join(out, name); writeFileSync(file, Buffer.from(b64, 'base64')); report.shots.push(file); };
      await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      await page.send('Page.navigate', { url: pageUrl }); await sleep(2000);
      const count = Math.min(6, await page.evaluate(`${q}.length`)), still = await page.evaluate(`document.documentElement.dataset.hook === 'still'`);
      res.each = [];
      if (!count) res.warn.push(`--each: nothing on the page matches ${each}`);
      for (let i = 0; i < count; i++) {
        await go(i); await sleep(2200);
        let moved = 0;
        for (let k = 0; k < 3; k++) { if (k) await sleep(1500); const f = await grab(), m = await pix(f, 'each' + i); if (m.moved != null) moved = Math.max(moved, m.moved); save(`each-${i + 1}-motion-${k + 1}.png`, f); }
        res.each.push({ n: i + 1, motion: moved });
        if (landing) { const f = await page.evaluate(FIRSTPROBE);
          pxScales(f.px, `in block ${i + 1} of ${each}`).forEach(m => res.warn.push(m));
          if (SHOP !== 'home' && f.big < 33 && f.type < 110 && !f.figure) res.warn.push(`block ${i + 1} of ${each}: no big thing (the largest picture covers ${f.big} % of the screen, the largest headline is ${f.type}px)`);
          f.grids.forEach(g => res.warn.push(`block ${i + 1} of ${each} shows ${g}: many small things of one kind read as AI-made`));
          if (f.lines >= 4) res.warn.push(`block ${i + 1} of ${each}: the headline breaks into ${f.lines} lines; widen its column or shorten it`); }
        if (landing && moved < 0.3 && !still && !(await page.evaluate(`${q}[${i}].dataset.hook === "still"`))) res.fail.push(`block ${i + 1} of ${each}: nothing moves on it (${moved} % of it changed in three seconds)`);
      }
      await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      await page.send('Page.navigate', { url: pageUrl }); await sleep(1800);
      for (let i = 0; i < count; i++) { await go(i); await sleep(500); save(`each-${i + 1}-still.png`, await grab()); }
      await page.send('Emulation.setEmulatedMedia', { features: [] });
    }
  } finally {
    /* close the whole browser: asking it first, then ending its process tree. Ending only the first process leaves
       its renderers running, hidden, after every check */
    try { if (page) await Promise.race([page.send('Browser.close'), sleep(1500)]); } catch { /* already gone */ }
    if (page) page.close(); if (helper) helper.close();
    if (platform() === 'win32') { try { execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore', timeout: 10000 }); } catch { /* it has closed by itself */ } }
    child.kill();
    await new Promise(r => { if (child.exitCode !== null || child.signalCode) return r(); child.once('exit', r); setTimeout(r, 3000); });
    try { rmSync(walkProfile, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }); } catch { /* the browser may still hold it; the system clears the temp folder */ }
  }
  return results;
}

const report = { target, browser, when: new Date().toISOString(), shots: [], probe: [], pageWarn: [], pageFail: [], fail: 0, warn: 0, mode: 'frame' };
let screens = [];
if (!isUrl) { const listed = pre(await dump({ list: 1 }), 'ui-screens'); try { screens = JSON.parse(listed || '[]'); } catch { screens = []; } }

if (!screens.length) {
  report.mode = 'page';
  const walkOn = opt('walk', 'on') !== 'off' && typeof WebSocket === 'function', walked = walkOn ? [1440, 390].filter(w => pageWidths.includes(w)) : [];
  for (const w of pageWidths) {
    report.shots.push(frameShot({}, w, HEIGHT[w] || 900, join(out, `page-${w}.png`)));
    if (!walked.includes(w)) report.shots.push(frameShot({}, w, LONG, join(out, `page-${w}-long.png`)));   /* the walk makes a truer long view at its widths */
  }
  for (const w of lightWidths) {
    report.shots.push(frameShot({ theme: 'light' }, w, HEIGHT[w] || 900, join(out, `page-${w}-light.png`)));
    report.shots.push(frameShot({ theme: 'light' }, w, LONG, join(out, `page-${w}-light-long.png`)));
  }
  if (!isUrl) {   /* landings: count the visible words and look for questions that can stay open together */
    const src = readFileSync(resolve(target), 'utf8');
    const text = src.replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
    const words = (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
    const details = (src.match(/<details\b/gi) || []).length, named = (src.match(/<details\b[^>]*\bname\s*=/gi) || []).length;
    const landing = LANDING;
    /* a section is a <section> or a second-level heading; the budget is judged after the walk, by the words a visitor can see */
    report.page = { words, nsec: Math.max(1, (src.match(/<section\b/gi) || []).length, (src.match(/<h2\b/gi) || []).length + 1), details, namedDetails: named };
    const examples = [...src.replace(/<!--[\s\S]*?-->/g, ' ').matchAll(/<[a-z][^>]*\sdata-example(?:="([^"]*)")?/gi)].map(m => m[1] || 'block');
    if (landing && examples.length) report.pageFail.push(`${examples.length} blocks still show the starter's example product (data-example: ${[...new Set(examples)].slice(0, 6).join(', ')}): fill them with the real product and remove the attribute, or delete them`);
    if (details >= 3 && named < details) report.pageWarn.push('the questions can stay open together: give their <details> one shared name, one answer at a time');
    if (landing) {   /* copy that reads as AI-written (landing skill, references/page.md, section 4): headings, leads and buttons */
      const plain = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
      const clean = src.replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
      const lines = [...clean.matchAll(/<(h[1-3]|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => plain(m[2]))
        .concat([...clean.matchAll(/<(p|a|span|div)\b[^>]*class="[^"]*\b(t-lead|btn)\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => plain(m[3]))).filter(Boolean);
      const links = [...clean.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map(m => plain(m[1])).filter(Boolean)
        .map(l => l.length < 80 ? l : /[→✅✨\u{1F680}]\s*$/u.test(l) ? '...' + l.slice(-50) : '').filter(Boolean);   /* "See the set →": the arrow reads the same in a plain link, and at the end of a card that is one link */
      const dashed = lines.filter(l => /\S\s[—–-]\s\S/.test(l)), notJust = lines.filter(l => /\bnot (just|only)\b[^.]*\bbut\b/i.test(l)), marks = [...new Set(lines.concat(links))].filter(l => /[→✅✨\u{1F680}]/u.test(l));
      const cite = list => list.slice(0, 3).map(l => `"${l.length > 70 ? l.slice(0, 67) + '...' : l}"`).join(', ');
      if (dashed.length) report.pageWarn.push(`${dashed.length} heading, lead or button line joins two halves with a dash, which reads as AI-written: ${cite(dashed)}; say it as one plain sentence`);
      if (notJust.length) report.pageWarn.push(`"not just ... but" reads as AI-written: ${cite(notJust)}`);
      if (marks.length) report.pageWarn.push(`arrows or emoji inside headings, buttons and links read as AI-written: ${cite(marks)}`);
    }
  }
  if (opt('walk', 'on') !== 'off') {
    if (typeof WebSocket !== 'function') report.walkNote = 'The walk needs Node 22 or newer: only still screenshots were taken.';
    else try {
      const ww = [1440, 390].filter(w => pageWidths.includes(w));
      report.walk = await walkPage(base, ww.length ? ww : [pageWidths[0]], LANDING, opt('each'));
      for (const r of report.walk) { report.fail += r.fail.length; report.warn += r.warn.length; }
    } catch (e) { report.walkNote = 'The walk did not run: ' + e.message; }
    /* a landing that was not walked is not checked: that is never a pass */
    if (report.walkNote && (LANDING || SHOP)) { report.fail++; report.walkNote = 'FAIL ' + report.walkNote + ' The landing checks (empty screens, motion, layout faults) did not run, so the page is not checked: run it again, and with Node 22 or newer.'; }
  }
  if (report.page) {   /* the word budget, by the section (landing skill, references/page.md, Words): a page of many sections may be long when each explains itself */
    const seen = ((report.walk || [])[0] || {}).page, p = report.page, landing = LANDING;
    if (seen) { p.inCode = p.words; p.words = seen.words; p.nsec = seen.nsec; }
    const per = Math.round(p.words / p.nsec);
    /* a warning, never a failure: no measurement sets a limit on words, so the cold reader decides */
    if (per > 110 && p.words > 600) report.pageWarn.push(`${p.words} words in ${p.nsec} sections, about ${per} a section: keep a section to 40 to 90 words (landing skill, references/page.md)`);
    report.warn += report.pageWarn.length; report.fail += report.pageFail.length;
  }
  report.note = (SHOP ? `Checked as a shop's ${SHOP} page (landing skill, references/shop.md): the shop findings are warnings. ` : '') + (LANDING
    ? 'page-<width>.png is the first screen with motion reduced; first-<window>.png is the first screen in three more desktop windows (a wide monitor, a common laptop, a small low laptop); walk-<width>-NN.png are the screens in real time, so a counting figure or a drawing chart may be caught midway; each-<n>-*.png (with --each) are the blocks one by one; page-1440-long.png and page-390-long.png are the whole page as the walk left it, its screens put one under another (what is pinned to the window, a header or a bottom bar, shows on the first screen only; the other -long.png are a tall window where blocks sized in vh look stretched). The page was also read once at 360px for what runs off a narrow phone. ' +
      'Thresholds: a screen with detail on under 15 % of it is nearly empty, under 24 % sparse, under 20 % thin; a first screen (or a block) where under 0.3 % changes in three seconds stands still.'
    : 'No frame.js screens found: no layout measurements. page-<width>.png is the first screen; walk-<width>-NN.png are the screens in real time; ' +
      '-long.png is the page in a tall view (--long, 9000px by default) (sections sized in vh look stretched there, blank space after the footer is outside the page). ' +
      'The light shots need the page to read ?theme=light. Build app mockups from assets/frame.html to get measurements.');
} else {
  for (const id of screens) {
    for (const w of widths) report.shots.push(shot({ shot: id, w, theme: 'dark' }, w, HEIGHT[w] || 844, join(out, `${id}-${w}-dark.png`)));
    for (const w of lightWidths) report.shots.push(shot({ shot: id, w, theme: 'light' }, w, HEIGHT[w] || 844, join(out, `${id}-${w}-light.png`)));
  }
  for (const theme of ['dark', 'light']) {
    const raw = pre(await dump({ probe: 1, theme }), 'ui-probe');
    if (!raw) { report.probe.push({ theme, error: 'probe did not finish (is probe.js next to frame.js?)' }); report.fail++; continue; }
    const p = JSON.parse(raw);
    for (const s of p.screens) { report.fail += s.fail.length; report.warn += s.warn.length; report.probe.push({ theme, ...s }); }
  }
}

const md = [`# Verify: ${target}`, '', `${report.when} · ${browser}`, ''];
if (report.note) md.push(report.note, '');
md.push(`**${report.fail} FAIL · ${report.warn} WARN**`, '');
if (report.page) md.push(`Page text: ${report.page.words} words` + (report.page.inCode != null ? ` a visitor can see (${report.page.inCode} in the code, with what is hidden: other tabs, closed answers, captions that wait)` : ' in the code (the walk did not run, so hidden words are counted too)'), ...report.pageFail.map(w => `- FAIL ${w}`), ...report.pageWarn.map(w => `- WARN ${w}`), '');
if (report.walkNote) md.push(report.walkNote, '');
for (const r of report.walk || []) md.push(`## Walk · ${r.width}x${r.height} · first screen: ${r.motion} % of it moves`,
  ...r.screens.map(s => `- screen ${s.n}: detail on ${s.busy} %, ${s.words} words, ${s.objects} media (img, video, canvas, svg)`), ...(r.each || []).map(e => `- block ${e.n}: ${e.motion} % of it moves (each-${e.n}-motion-1..3.png, each-${e.n}-still.png)`), ...r.fail.map(f => `- FAIL ${f}`), ...r.warn.map(w => `- WARN ${w}`), '');
for (const s of report.probe) {
  if (s.error) { md.push(`- FAIL ${s.theme}: ${s.error}`); continue; }
  md.push(`## ${s.id} · ${s.theme} · ${s.size}`, `min contrast ${s.stats.minContrast} · accent places ${s.stats.accentPlaces} · glass ${s.stats.glass} · fonts ${s.stats.fonts.join(', ')}`);
  for (const f of s.fail) md.push(`- FAIL ${f}`);
  for (const w of s.warn) md.push(`- WARN ${w}`);
  if (!s.fail.length && !s.warn.length) md.push('- ok');
  md.push('');
}
md.push('## Screenshots', ...report.shots.map(f => `- ${f}`));
writeFileSync(join(out, 'report.md'), md.join('\n'), 'utf8');
writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 1), 'utf8');
console.log(`${report.fail} FAIL, ${report.warn} WARN, ${report.shots.length} screenshots -> ${join(out, 'report.md')}`);
process.exit(report.fail ? 1 : 0);
