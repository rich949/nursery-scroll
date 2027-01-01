// Hunting lists. The child picks one before setting off, and ticks things off with their own finger.
// A list only ever holds things that are really out today, in this season.
import { finds, byId, GROUPS } from './finds.js';
import { places, order } from './places.js';
import { plan } from './world.js';
import { rng } from './scenery.js';
const DO = { // things to do, for the mud and rain list
  jump: { id: 'jump', name: 'Jump in a puddle', pic: 'puddle', at: ['street', 'playground', 'woods'] }, squelch: { id: 'squelch', name: 'Squelch in the mud', pic: 'mud', at: ['playground', 'woods', 'park'] },
  kick: { id: 'kick', name: 'Kick some leaves', pic: 'leafpile', at: ['woods', 'park'], seasons: 'autumn winter' }, wash: { id: 'wash', name: 'Wash your boots in a puddle', pic: 'boots', at: ['playground', 'woods', 'park'] },
};
const KINDS = [['birds', 'Birds', ['Birds']], ['bugs', 'Minibeasts', ['Bugs']], ['trees', 'Trees and flowers', ['Trees', 'Plants']], ['fungi', 'Mushrooms and berries', ['Mushrooms', 'Berries']], ['mud', 'Mud and rain', ['Mud and rain']], ['mix', 'A bit of everything', GROUPS]];
export const item = id => DO[id] ? { ...DO[id], does: true } : { id, name: byId[id].name, pic: id, at: order.filter(p => places[p].finds[id]) };
export function lists(season, seed) {
  const out = finds.filter(f => f.seasons.includes(season) && (f.id === 'rain' || order.some(p => places[p].finds[f.id]))), pick = (a, n, s) => { const r = rng(seed + s), b = [...a]; while (b.length > n) b.splice(Math.floor(r() * b.length), 1); return b; };
  return KINDS.map(([id, name, groups], i) => { const all = out.filter(f => groups.includes(f.group)); let ids;
    if (id === 'mud') ids = ['jump', 'squelch', ...(season === 'autumn' || season === 'winter' ? ['kick'] : ['wash']), 'rain', 'worm', 'mud'].filter(q => DO[q] || out.some(f => f.id === q)); else if (id === 'mix') ids = GROUPS.map((g, j) => pick(all.filter(f => f.group === g && f.id !== 'rain'), 1, j * 31 + 7)[0]?.id).filter(Boolean).slice(0, 7); else ids = pick(all, 6, i * 97).map(f => f.id);
    return { id, name, items: ids.map(q => ({ ...item(q), ...(id === 'mud' && q === 'mud' ? { name: 'Make a mud pie' } : {}) })) }; }).filter(l => l.items.length > 2);
}
// Where to send a child who's stuck. Uses today's layout, so it's always true.
export const whereNow = (it, season, seed) => it.at?.filter(p => it.does || plan(p, season, seed).some(a => a.id === it.id)) || [];
