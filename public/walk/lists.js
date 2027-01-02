// Hunting lists. The child picks one before setting off, and ticks things off with their own finger.
// A list only ever holds things that are really out today, in this season and this weather. Nothing that waits for dusk goes on one, so nobody has to keep playing to finish it.
// The walk only goes forwards, so a list is spread out along it: two to find where they are now if there are two to be had, and then one or so in each place after that.
import { finds, byId } from './finds.js';
import { about, loves } from './out.js';
import { sky, ground } from './sky.js';
import { KINDS, DO, DAYS, STREET } from './kinds.js';
import { places, order, leg, START } from './places.js';
import { plan, homes } from './world.js';
import { rng } from './scenery.js';
export const item = id => DO[id] ? { ...DO[id], does: true } : { id, name: byId[id].name, pic: id, at: order.filter(p => places[p].finds[id] || places[p].roam?.[id]) };
// Is there a puddle, or some mud, or some leaves, in this place today?
const there = (id, p, season) => { const g = ground(p, season, sky.is); return id === 'squelch' ? sky.is !== 'frosty' && g.mud.length : id === 'kick' ? g.leaves.length : sky.is !== 'frosty' && g.puddles.length; };
export const can = (id, season, from = START.place) => DO[id].any || order.some(p => leg(p) >= leg(from) && there(id, p, season));
// from: where they are when they choose. If they change their mind later on, nothing they've already walked past goes on the new one.
export function lists(season, seed, from = START.place) {
  const live = homes(season, seed), ahead = order.slice(leg(from)), near = id => live[id] === from, out = finds.filter(f => !f.from && about(f, season) && (f.id === 'rain' || ahead.includes(live[f.id]))), along = q => q.sort((a, b) => leg(live[a]) - leg(live[b])), some = (a, n, s) => { const r = rng(seed + s), b = [...a]; while (b.length > n) b.splice(Math.floor(r() * b.length), 1); return b; };
  const pick = (a, n, s) => { const by = ahead.map(p => a.filter(f => live[f.id] === p)), r = rng(seed + s + 5), got = [], take = b => b.length && got.length < n && got.push(...b.splice(Math.floor(r() * b.length), 1)); take(by[0]); while (got.length < n && by.some(b => b.length)) by.forEach(take); return got; };
  return KINDS.map(([id, name, groups], i) => { const all = out.filter(f => groups.includes(f.group)); let ids;
    if (id === 'street') ids = from !== START.place ? [] : some(STREET.filter(q => near(q) && out.some(f => f.id === q)), 6, 3);
    else if (id === 'day') { // first the things to do, then whoever likes this weather best, then things that don't mind it
      const [title, always] = DAYS[sky.is]; name = title; ids = always.filter(q => DO[q] ? can(q, season, from) : out.some(f => f.id === q)); const ok = out.filter(f => !ids.includes(f.id) && f.id !== 'rain' && f.id !== 'mud' && !(sky.is === 'windy' && f.group === 'Trees')), best = ok.filter(f => loves(f)); ids.push(...pick(best, Math.max(0, 6 - ids.length), 411).map(f => f.id)); if (ids.length < 5) ids.push(...pick(ok.filter(f => !ids.includes(f.id) && f.group !== 'Mushrooms'), 5 - ids.length, 433).map(f => f.id)); }
    else if (id === 'mix') ids = groups.map((g, j) => { const a = all.filter(f => f.group === g && f.id !== 'rain'), b = /Birds|Plants/.test(g) ? a.filter(f => near(f.id)) : []; return some(b.length ? b : a, 1, j * 31 + 7)[0]?.id; }).filter(Boolean).slice(0, 7), along(ids);
    else ids = along(pick(all, 6, i * 97).map(f => f.id));
    return { id, name, items: ids.map(q => ({ ...item(q), ...(id === 'day' && q === 'mud' ? { name: DO.pie.name } : {}) })) }; }).filter(l => l.items.length > 2);
}
// Where to send a child who's stuck. Uses today's layout, so it's always true.
export const whereNow = (it, season, seed) => it.at?.filter(p => it.does ? there(it.id, p, season) : homes(season, seed)[it.id] === p && plan(p, season, seed).some(a => a.id === it.id)) || [];
