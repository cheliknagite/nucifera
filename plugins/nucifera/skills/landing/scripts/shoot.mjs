// Real examples for a blind look (references/hooks.md, "When the rounds miss"): the first screen of each site at 1440 by 900,
// numbered in a shuffled order, and one contact sheet with big numbers and no names. The key goes to a separate file.
//
//   node shoot.mjs <out dir> <url> <url> ...        6 to 9 sites
//   node shoot.mjs --screens 3 <out dir> <url> ...  each site three screens tall, to see how the page goes on below its hero
//
// One browser at a time, at low priority: the user may be working on the same machine. A site that blocks headless
// browsers or opens on a cookie wall comes out blank or covered: drop it and shoot another.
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

async function shot(url, file, w, h, wait = 9000) {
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
  return existsSync(file);
}

const order = urls.map((u, i) => [Math.random(), u]).sort((a, b) => a[0] - b[0]).map(x => x[1]);   /* shuffled: the numbers say nothing */
const key = [];
for (let i = 0; i < order.length; i++) {
  const n = String(i + 1), ok = await shot(order[i], join(out, n + '.png'), 1440, 900 * screens);
  key.push(`${n}  ${order[i]}${ok ? '' : '  (no shot)'}`); console.log(ok ? 'ok  ' : 'MISS', n, order[i]);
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
