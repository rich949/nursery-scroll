// Hunting lists. The child picks one before setting off, and ticks things off with their own finger.
// A list only ever holds things that are really out today, in this season. At least two of them are on the street, close to the start, wherever there are two to be had.
import { finds, byId, about } from './finds.js';
import { KINDS, DO, STREET } from './kinds.js';
import { places, order, START } from './places.js';
import { plan } from './world.js';
import { rng } from './scenery.js';
export const item = id => DO[id] ? { ...DO[id], does: true } : { id, name: byId[id].name, pic: id, at: order.filter(p => places[p].finds[id]) };
const near = id => !!places[START.place].finds[id];
export function lists(season, seed) {
  const out = finds.filter(f => about(f, season) && (f.id === 'rain' || order.some(p => places[p].finds[f.id]))), some = (a, n, s) => { const r = rng(seed + s), b = [...a]; while (b.length > n) b.splice(Math.floor(r() * b.length), 1); return b; };
  const pick = (a, n, s) => { const first = some(a.filter(f => near(f.id)), 2, s + 5); return [...first, ...some(a.filter(f => !first.includes(f)), n - first.length, s)]; };
  return KINDS.map(([id, name, groups], i) => { const all = out.filter(f => groups.includes(f.group)); let ids;
    if (id === 'street') ids = some(STREET.filter(q => out.some(f => f.id === q)), 6, 3);
    else if (id === 'mud') ids = ['jump', 'squelch', season === 'autumn' || season === 'winter' ? 'kick' : 'wash', 'rain', 'worm', 'mud'].filter(q => DO[q] || out.some(f => f.id === q));
    else if (id === 'mix') ids = groups.map((g, j) => some(all.filter(f => f.group === g && f.id !== 'rain' && (!/Birds|Plants/.test(g) || near(f.id))), 1, j * 31 + 7)[0]?.id).filter(Boolean).slice(0, 7);
    else ids = pick(all, 6, i * 97).map(f => f.id);
    return { id, name, items: ids.map(q => ({ ...item(q), ...(id === 'mud' && q === 'mud' ? { name: DO.pie.name } : {}) })) }; }).filter(l => l.items.length > 2);
}
// Where to send a child who's stuck. Uses today's layout, so it's always true.
export const whereNow = (it, season, seed) => it.at?.filter(p => it.does || plan(p, season, seed).some(a => a.id === it.id)) || [];
