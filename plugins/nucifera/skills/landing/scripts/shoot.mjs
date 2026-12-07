// Real examples for a blind look (references/hooks.md, "When the rounds miss"): the first screen of each site at 1440 by 900,
// numbered in a shuffled order, and one contact sheet with big numbers and no names. The key goes to a separate file.
//
//   node shoot.mjs <out dir> <url> <url> ...        6 to 9 sites
//   node shoot.mjs --screens 3 <out dir> <url> ...  each site three screens tall, to see how the page goes on below its hero
//
// One browser at a time, at low priority: the user may be working on the same machine. Cookie walls, sign-up popups,
// chat bubbles and "shopping from another country?" windows are hidden before the shot (with Node 22 or newer; an older
// Node shoots the page as it opens). Nothing is clicked: no consent is given on anyone's behalf. A site that blocks
// headless browsers, or still comes out covered, is marked in the log: look at every shot, drop that site and shoot another.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir, platform, setPriority, constants } from 'node:os';
import { pathToFileURL } from 'node:url';

try { setPriority(constants.priority.PRIORITY_BELOW_NORMAL); } catch { /* not allowed: normal priority */ }

function findBrowser() {
  const env = process.env.UI_BROWSER || process.env.CHROME_PATH;
  if (env && existsSync(env)) return env;
  const win = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe')];
  const mac = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium'];
  const nix = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge', '/snap/bin/chromium'];
  return (platform() === 'win32' ? win : platform() === 'darwin' ? mac : nix).find(p => p && existsSync(p));
}

const argv = process.argv.slice(2), si = argv.indexOf('--screens'), screens = si >= 0 ? Math.max(1, Math.min(4, +argv[si + 1] || 1)) : 1;
if (si >= 0) argv.splice(si, 2);
const [outArg, ...urls] = argv;
if (!outArg || !urls.length) { console.error('usage: node shoot.mjs <out dir> <url> <url> ...'); process.exit(2); }
const browser = findBrowser();
if (!browser) { console.error('No Chrome, Edge or Chromium found; set UI_BROWSER.'); process.exit(3); }
const out = resolve(outArg); mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let runs = 0;
const clean = dir => { try { rmSync(dir, { recursive: true, force: true, maxRetries: 6, retryDelay: 500 }); } catch { /* still held: the system cleans temp later */ } };
function killOurs(prof) {   /* only browsers started with this profile; never the user's own */
  if (platform() !== 'win32') return;
  const needle = prof.replace(/'/g, "''");
  try { execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command',
    `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -and $_.CommandLine.Contains('${needle}') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`],
    { stdio: 'ignore', timeout: 30000 }); } catch { /* none left */ }
}

/* runs in the shot page: hide what lies over a site when a stranger opens it. A header pinned to the top stays: it is the site's own. */
const TIDY = `(() => {
  const vw = innerWidth, vh = innerHeight; let n = 0;
  const vendor = /onetrust|cookiebot|usercentrics|didomi|osano|cookieyes|cky-|cc-window|cookie-?(banner|consent|notice|bar|law|popup)|consent-?(banner|manager|popup)|klaviyo|privy|justuno|attentive|shopify-pc__banner|termly|iubenda|trustarc|truste|qc-cmp|sp_message|fc-consent|intercom|crisp-client|tidio|drift-|hubspot-messages/i;
  const named = /cookie|consent|gdpr|newsletter|subscribe|sign-?up|popup|pop-up|modal|overlay|backdrop|drawer|toast|chat/i;
  const label = el => el.id + ' ' + (typeof el.className === 'string' ? el.className : '') + ' ' + (el.getAttribute('aria-label') || '');
  const hide = el => { if (el.style.display !== 'none') { el.style.setProperty('display', 'none', 'important'); n++; } };
  for (const el of document.querySelectorAll('dialog[open], [role="dialog"], [role="alertdialog"], [aria-modal="true"]')) hide(el);
  for (const el of document.querySelectorAll('body *')) {
    if (vendor.test(label(el))) { hide(el); continue; }
    const cs = getComputedStyle(el); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect(), area = r.width * r.height; if (r.width < 40 || r.height < 30) continue;
    const z = parseInt(cs.zIndex, 10) || 0, header = r.top <= 4 && r.height < vh * .3 && r.width > vw * .6;
    if (header && !/cookie|consent|gdpr/i.test(label(el))) continue;
    const m = cs.backgroundColor.match(/rgba\\(([^)]+)\\)/), alpha = m ? parseFloat(m[1].split(',')[3]) : 1;
    const veil = area > vw * vh * .5 && z >= 10 && alpha > .05 && alpha < .95;                    /* the dimming sheet behind a popup */
    const box = z >= 100 && area > vw * vh * .01 && area < vw * vh * .6 && (r.bottom >= vh - 4 || r.top > vh * .25);   /* a bar at the bottom, a box in a corner or in the middle */
    if (named.test(label(el)) || veil || box) hide(el);
  }
  for (const el of [document.documentElement, document.body]) if (el && getComputedStyle(el).overflow !== 'visible') el.style.setProperty('overflow', 'visible', 'important');   /* a popup locks the scroll: unlock it */
  return n;
})()`;

async function shotTidy(url, file, w, h, wait) {
  const prof = join(tmpdir(), `nucifera-verify-profile-shoot-${process.pid}-${++runs}`), port = 9900 + Math.floor(Math.random() * 90);
  clean(prof);
  const child = spawn(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--mute-audio', `--user-data-dir=${prof}`,
    `--window-size=${w},${h}`, '--force-device-scale-factor=1', `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' });
  if (platform() === 'win32') try { execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Process -Id ${child.pid}).PriorityClass = 'BelowNormal'`], { stdio: 'ignore', timeout: 20000 }); } catch { /* ignore */ }
  let hidden = 0, ws;
  try {
    let list = null;
    for (let i = 0; i < 80 && !list; i++) { await sleep(250); try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { /* not up yet */ } }
    if (!list) throw new Error('no debugging port');
    ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', () => rej(new Error('no socket'))); });
    let id = 0; const waits = new Map();
    ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && waits.has(m.id)) { waits.get(m.id)(m.result || {}); waits.delete(m.id); } });
    const send = (method, params = {}) => Promise.race([new Promise(res => { waits.set(++id, res); ws.send(JSON.stringify({ id, method, params })); }), sleep(20000).then(() => ({}))]);
    const tidy = async () => { const r = await send('Runtime.evaluate', { expression: TIDY, returnByValue: true }); return (r.result && r.result.value) || 0; };
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url }); await sleep(wait);
    hidden += await tidy(); await sleep(1500); hidden += await tidy(); await sleep(400);   /* a popup that opens a moment later is caught by the second pass */
    const png = (await send('Page.captureScreenshot', { format: 'png' })).data;
    if (png) writeFileSync(file, Buffer.from(png, 'base64'));
  } catch { /* no shot: the caller marks the site */ }
  try { if (ws) ws.close(); } catch { /* closed */ }
  try { if (platform() === 'win32') execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); else child.kill('SIGKILL'); } catch { /* gone */ }
  killOurs(prof); await sleep(500); clean(prof);
  return { ok: existsSync(file), hidden };
}

async function shot(url, file, w, h, wait = 9000) {
  if (typeof WebSocket === 'function') return shotTidy(url, file, w, h, Math.min(wait, 7000));
  const prof = join(tmpdir(), `nucifera-verify-profile-shoot-${process.pid}-${++runs}`);   /* "nucifera-verify-profile" marks our own browsers */
  clean(prof);
  const child = spawn(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--mute-audio', `--user-data-dir=${prof}`,
    `--window-size=${w},${h}`, `--virtual-time-budget=${wait}`, '--force-device-scale-factor=1', `--screenshot=${file}`, url], { stdio: 'ignore' });
  if (platform() === 'win32') try { execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Process -Id ${child.pid}).PriorityClass = 'BelowNormal'`], { stdio: 'ignore', timeout: 20000 }); } catch { /* ignore */ }
  const t0 = Date.now();
  while (Date.now() - t0 < 45000 && !existsSync(file)) await sleep(500);
  await sleep(800);
  try { if (platform() === 'win32') execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); else child.kill('SIGKILL'); } catch { /* gone */ }
  killOurs(prof); await sleep(500); clean(prof);
  return { ok: existsSync(file), hidden: 0 };
}

const order = urls.map((u, i) => [Math.random(), u]).sort((a, b) => a[0] - b[0]).map(x => x[1]);   /* shuffled: the numbers say nothing */
const key = [];
for (let i = 0; i < order.length; i++) {
  const n = String(i + 1), { ok, hidden } = await shot(order[i], join(out, n + '.png'), 1440, 900 * screens);
  key.push(`${n}  ${order[i]}${ok ? '' : '  (no shot)'}`); console.log(ok ? 'ok  ' : 'MISS', n, order[i], hidden ? `(${hidden} overlays hidden: look at the shot)` : '');
}
writeFileSync(join(out, 'key.txt'), key.join('\n') + '\n');

const done = key.filter(k => !k.includes('(no shot)')).map(k => k.split(' ')[0]);
const rows = Math.ceil(done.length / 2), H = rows * (450 * screens + 70) + 24;
writeFileSync(join(out, 'sheet.html'), `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#eeece8;font:700 40px/1 Arial,sans-serif;color:#141414;display:grid;grid-template-columns:720px 720px;gap:24px 24px;padding:24px}
figure{margin:0}figcaption{height:46px}img{display:block;width:720px;height:${450 * screens}px;object-fit:cover;object-position:top;outline:1px solid #999}</style>
${done.map(n => `<figure><figcaption>${n}</figcaption><img src="${n}.png"></figure>`).join('')}`);
await shot(pathToFileURL(join(out, 'sheet.html')).href, join(out, 'sheet.png'), 1512, H, 2000);
console.log(`sheet: ${join(out, 'sheet.png')}; the key is in key.txt: do not show it before the user has answered`);
