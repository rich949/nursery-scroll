// Serves the app, keeps the team's picks and refreshes the feed once a day. Start with: node server.mjs
// STAFF_CODE  the code staff type to add a clip. Without it, adding is switched off.
// DATA_DIR    where the team's picks are kept (default: ./data). On a host, point it at a disk that survives restarts.
import { createServer } from 'node:http';
import { timingSafeEqual, createHash } from 'node:crypto';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, openLink, refresh, tidy } from './refresh.mjs';

const root = fileURLToPath(new URL('public', import.meta.url));
const PORT = process.env.PORT || 4321, DAY = 864e5;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

const CODE = process.env.STAFF_CODE || '', DATA = process.env.DATA_DIR || fileURLToPath(new URL('data', import.meta.url)), PICKS = join(DATA, 'picks.json');
const TOPICS = Object.keys(JSON.parse(await readFile(new URL('sources.json', import.meta.url), 'utf8')).topics);
const picks = await readFile(PICKS, 'utf8').then(JSON.parse, e => { if (e.code === 'ENOENT') return []; throw e; });
let saving = Promise.resolve();
const save = () => saving = saving.catch(() => {}).then(async () => { await mkdir(DATA, { recursive: true }); await writeFile(PICKS + '.tmp', JSON.stringify(picks, null, 1)); await rename(PICKS + '.tmp', PICKS); });

const hash = s => createHash('sha256').update(String(s)).digest();
let misses = [];
function allowed(code) {
  misses = misses.filter(t => Date.now() - t < 36e5);
  if (!CODE) return 'Adding clips is switched off. Whoever runs the app needs to set a staff code.';
  if (misses.length >= 30) return 'Too many wrong codes. Try again in an hour.';
  if (timingSafeEqual(hash(code), hash(CODE))) return '';
  misses.push(Date.now()); return "That staff code isn't right.";
}
async function body(req) {
  let s = ''; for await (const part of req) { s += part; if (s.length > 4000) throw new Error('too long'); }
  return JSON.parse(s);
}
async function add(d) {
  const no = allowed(d.code); if (no) return [403, no];
  const link = await openLink(String(d.link || '')).catch(() => null);
  if (!link) return [400, "That doesn't look like a TikTok, Reel or Short. Use Share, then Copy link."];
  if (picks.some(p => p.id === link.id)) return [409, "Somebody's already added that one."];
  if (picks.length >= 2000) return [400, 'The list is full.'];
  const own = String(d.title || '').trim().slice(0, 150);
  if (link.site !== 'youtube' && !own) return [400, "Give this one a title. TikTok and Instagram don't pass it on."];
  const found = await check({ ...link, title: '', channel: '' }).catch(() => null);
  if (!found) return [502, "Couldn't check that clip just now. Try again in a minute."];
  if (found.dead) return [400, "That clip is private, deleted, sideways or can't be shown in other apps."];
  const clip = { ...link, title: own || tidy(found.title) || 'Untitled clip', channel: found.channel, topic: TOPICS.includes(d.topic) ? d.topic : 'teaching', date: new Date().toISOString().slice(0, 10), pick: true };
  picks.unshift(clip); await save(); return [200, clip];
}
async function remove(d) {
  const no = allowed(d.code); if (no) return [403, no];
  const i = picks.findIndex(p => p.id === d.id); if (i >= 0) { picks.splice(i, 1); await save(); }
  return [200, { ok: true }];
}

createServer(async (req, res) => {
  const send = (status, d) => { res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(typeof d === 'string' ? { error: d } : d)); };
  if (req.url === '/api/picks' && req.method === 'GET') return send(200, picks);
  if (req.method === 'POST') {
    const act = { '/api/add': add, '/api/remove': remove }[req.url];
    if (!act) return send(404, 'Not found');
    let d; try { d = await body(req); if (!d || typeof d !== 'object') throw 0; } catch { return send(400, "That didn't come through properly."); }
    try { return send(...await act(d)); } catch (e) { console.log(e); return send(500, "That didn't save. Try again."); }
  }
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(root + sep)) throw 0;
    const body = await readFile(file);
    // YouTube's player refuses to run (error 153) if the page hides where it is.
    res.writeHead(200, { 'content-type': `${types[extname(file)] || 'application/octet-stream'}; charset=utf-8`,
      'cache-control': 'no-cache', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' });
    res.end(body);
  } catch { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found'); }
}).listen(PORT, () => console.log(`Greenwood Clips is at http://localhost:${PORT}`));

async function daily() {
  const age = await stat(join(root, 'feed.json')).then(s => Date.now() - s.mtimeMs, () => Infinity);
  if (age > DAY) await refresh().catch(e => console.log(`Feed not refreshed: ${e.message}`));
}
if (!process.env.NO_REFRESH) { daily(); setInterval(daily, DAY / 24); }
