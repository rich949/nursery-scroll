// Natter's web server: the app itself, a voice and an ear in every language. It holds no keys and keeps nothing anyone says or does.
import { createServer } from 'node:http'; import { readFile, readdir } from 'node:fs/promises'; import { extname, join, relative } from 'node:path'; import { fileURLToPath } from 'node:url'; import { gzipSync } from 'node:zlib'; import { createHash } from 'node:crypto';
import { LANGS, busy, hear, ready, say, warm } from './audio.mjs';
const here = fileURLToPath(new URL('.', import.meta.url)), APP = process.env.APP || join(here, 'app'), PORT = +process.env.PORT || 8080;
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.png': 'image/png' };
const SAFE = {
  'content-security-policy': "default-src 'self'; connect-src 'self' https://api.anthropic.com; img-src 'self' data: blob:; media-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  'permissions-policy': 'microphone=(self), camera=(), geolocation=()', 'referrer-policy': 'no-referrer', 'x-content-type-options': 'nosniff', 'strict-transport-security': 'max-age=31536000',
};
// Everything in the app is read once at the start, so nothing outside it can ever be asked for.
const files = new Map();
for (const d of await readdir(APP, { recursive: true, withFileTypes: true })) if (d.isFile()) {
  const p = join(d.parentPath, d.name), name = relative(APP, p), raw = await readFile(p), type = TYPE[extname(name)]; if (!type) continue;
  files.set(name, { raw, zip: /text|javascript|json/.test(type) ? gzipSync(raw) : null, type, tag: `"${createHash('sha256').update(raw).digest('hex').slice(0, 16)}"` });
}
// So one person can't tie the server up: a few requests a minute and a fair number a day, for each address.
const used = new Map(), LIMIT = { min: +process.env.PER_MINUTE || 120, day: +process.env.PER_DAY || 3000 };
setInterval(() => { const now = Date.now(); for (const [k, v] of used) if (now - v.day > 864e5) used.delete(k); }, 36e5).unref();
function tooMany(ip) { const now = Date.now(), u = used.get(ip) || { min: now, n: 0, day: now, d: 0 }; if (now - u.min > 6e4) { u.min = now; u.n = 0; } if (now - u.day > 864e5) { u.day = now; u.d = 0; } u.n++; u.d++; used.set(ip, u); return u.n > LIMIT.min || u.d > LIMIT.day; }
const who = q => String(q.headers['x-forwarded-for'] || '').split(',').at(-1).trim() || q.socket.remoteAddress; // the last one is the one the host added itself
const body = (q, max) => new Promise((yes, no) => { const all = []; let n = 0; q.on('data', b => { n += b.length; if (n > max) { no(Object.assign(new Error('Too long'), { code: 413 })); q.destroy(); } else all.push(b); }); q.on('end', () => yes(Buffer.concat(all))); q.on('error', no); });
const send = (r, code, data, type = 'application/json', more = {}) => { const b = Buffer.isBuffer(data) ? data : Buffer.from(typeof data === 'string' ? data : JSON.stringify(data)); r.writeHead(code, { ...SAFE, 'content-type': type, 'content-length': b.length, 'cache-control': 'no-store', ...more }); r.end(b); };
const fail = (code, message) => Object.assign(new Error(message), { code });

async function api(q, r, url) {
  const path = url.pathname.slice(5), lang = url.searchParams.get('lang');
  if (path === 'hello' && q.method === 'GET') { if (lang) { if (!LANGS.includes(lang)) throw fail(400, 'No such language'); warm(lang); } return send(r, 200, { ok: ready(), langs: LANGS }); }
  if (q.method !== 'POST' || !['say', 'hear'].includes(path)) throw fail(404, 'Not here');
  if (q.headers['sec-fetch-site'] && q.headers['sec-fetch-site'] !== 'same-origin') throw fail(403, 'Only for Natter itself');
  if (!LANGS.includes(lang)) throw fail(400, 'No such language'); if (tooMany(who(q))) throw fail(429, 'Slow down a little'); if (busy() > 24) throw fail(503, 'Busy');
  if (path === 'say') {
    const { text, you } = JSON.parse(await body(q, 4000)); if (typeof text !== 'string' || !text.trim() || text.length > 400) throw fail(400, 'That won\'t go');
    return send(r, 200, await say(text.trim(), lang, you === true), 'audio/mpeg');
  }
  const b = await body(q, 16000 * 2 * 62); if (b.length < 2 || b.length % 2) throw fail(400, 'That isn\'t sound'); // 16 bit, 16,000 a second, a minute at most
  const pcm = new Float32Array(b.length / 2); for (let i = 0; i < pcm.length; i++) pcm[i] = b.readInt16LE(i * 2) / 32768;
  send(r, 200, { heard: await hear(pcm, lang) });
}
const server = createServer(async (q, r) => {
  try {
    const url = new URL(q.url, 'http://x'); if (url.pathname.startsWith('/api/')) return await api(q, r, url);
    // A reminder for the phone's own calendar. Nothing about who asked for it is kept.
    if (url.pathname === '/remind.ics' && q.method === 'GET') {
      const at = /^([01]\d|2[0-3])[0-5]\d$/.exec(url.searchParams.get('at') || '')?.[0] || '1830', d = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
      const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Natter//EN', 'BEGIN:VEVENT', `UID:daily-${at}@natter`, `DTSTAMP:${d}`, `DTSTART:${d.slice(0, 8)}T${at}00`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:Natter: a few minutes', 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Natter: a few minutes', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
      r.writeHead(200, { ...SAFE, 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': 'inline; filename="natter.ics"', 'cache-control': 'no-store' }); return void r.end(body);
    }
    if (!['GET', 'HEAD'].includes(q.method)) throw fail(405, 'No');
    const name = decodeURIComponent(url.pathname.slice(1)) || 'index.html', f = files.get(name); if (!f) return send(r, 404, 'Not found', 'text/plain');
    const zip = f.zip && /\bgzip\b/.test(q.headers['accept-encoding'] || ''), head = { etag: f.tag, vary: 'accept-encoding', 'cache-control': url.searchParams.has('h') ? 'public, max-age=31536000, immutable' : 'no-cache', ...(zip ? { 'content-encoding': 'gzip' } : {}) };
    if (q.headers['if-none-match'] === f.tag) { r.writeHead(304, { ...SAFE, ...head }); return r.end(); }
    send(r, 200, zip ? f.zip : f.raw, f.type, head);
  } catch (e) {
    const code = e instanceof SyntaxError || e instanceof URIError ? 400 : Number.isInteger(e.code) ? e.code : 500; if (code === 500) console.error(e.message); // never what was said
    if (!r.headersSent) send(r, code, { error: code === 500 ? 'Something went wrong' : e.message }); else r.end();
  }
});
server.requestTimeout = 30000; server.listen(PORT, () => console.log(`Natter is on port ${PORT}: ${files.size} files, voices ${ready() ? 'ready' : 'missing'}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
