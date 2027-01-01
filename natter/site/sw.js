// Keeps a copy of Natter on the phone. build.mjs fills in FILES: every file and a fingerprint of what's in it.
const FILES = {}, CACHE = 'natter', BASE = new URL('./', self.location).href;
const key = p => `${BASE}${p}?h=${FILES[p]}`;
async function get(p) {
  const c = await caches.open(CACHE), had = await c.match(key(p)); if (had) return had;
  const r = await fetch(key(p)); if (r.ok) await c.put(key(p), r.clone()); return r;
}
async function keep(list) {
  const todo = [...list]; let bad = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (todo.length) { try { if (!(await get(todo.pop())).ok) bad++; } catch { bad++; } } })); return bad;
}
const voice = p => p.startsWith('voices/');
self.addEventListener('install', e => e.waitUntil(keep(Object.keys(FILES).filter(p => !voice(p))).then(bad => { if (bad) throw new Error('Not everything arrived'); return self.skipWaiting(); })));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), now = new Set(Object.keys(FILES).map(key));
  for (const r of await c.keys()) if (!now.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { const l = e.data?.pack; if (l) e.waitUntil(keep(Object.keys(FILES).filter(p => p === `voices/${l}.js` || p.startsWith(`voices/${l}/`)))); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(BASE)) return;
  const p = decodeURIComponent(u.pathname.slice(new URL(BASE).pathname.length)) || 'index.html'; if (FILES[p]) e.respondWith(get(p));
});
