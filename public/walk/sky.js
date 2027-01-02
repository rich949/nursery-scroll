// Today's weather. One of seven kinds, and the whole walk follows it: what's out, where it is, what's on the lists and what everyone wears.
// Where it comes from, in order:
//   1. weather.json, which our own site makes a few times a day from a real forecast for places all over the UK (tools/walk-weather). Once a grown-up has switched
//      location on, the device picks the nearest place by itself. We never receive or save where the child is. Without it, it's the commonest weather across the UK.
//   2. If there's no forecast to be had, the game doesn't claim to know. It asks the child what it's like outside, and they choose.
// Either way, the child can choose a different sort of day before they set off.
// A warning is always about the real day, whatever season or weather they're playing in.
import { seasonNow } from './finds.js';
import { rng } from './scenery.js';
import { places } from './places.js';
export const SKIES = ['sunny', 'cloudy', 'rainy', 'windy', 'frosty', 'snowy', 'foggy'];
export const sky = { is: 'cloudy', warn: '' }; // what the walk is using at the moment
export const setSky = (is, warn = '') => { sky.is = SKIES.includes(is) ? is : 'cloudy'; sky.warn = warn || ''; };
export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// Days out of 30, month by month, January first. Rain follows the Met Office's averages for England, 1991 to 2020. The rest is our own sensible guess at what's left.
export const USUAL = {
  rainy: [13, 11, 10, 10, 10, 10, 10, 11, 10, 13, 14, 14], sunny: [3, 4, 6, 9, 11, 11, 11, 10, 9, 5, 3, 2], frosty: [6, 6, 3, 1, 0, 0, 0, 0, 0, 0, 2, 6],
  windy: [3, 3, 3, 2, 1, 1, 1, 1, 2, 3, 3, 3], snowy: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], foggy: [1, 1, 1, 0, 0, 0, 0, 0, 1, 2, 2, 1],
};
const MID = { winter: 0, spring: 4, summer: 6, autumn: 9 };
// The month to go by. If a grown-up has picked another season, it's the middle of that one.
export const monthOf = (season, d = new Date()) => season === seasonNow(d) ? d.getMonth() + 1 : MID[season] + 1;
// The sorts of day to choose from. Nobody gets snow in July.
export const choices = (season, d = new Date()) => { const ms = season === seasonNow(d) ? [d.getMonth()] : { winter: [11, 0, 1], spring: [2, 3, 4], summer: [5, 6, 7], autumn: [8, 9, 10] }[season]; return SKIES.filter(k => k === 'cloudy' || ms.some(q => USUAL[k][q] > 0)); };
// What's lying about: puddles after rain, mud when it's been wet, leaves from autumn on. Frost turns puddles to ice, and snow covers the lot.
export function ground(name, season, is) {
  const p = places[name], snow = is === 'snowy', wet = is === 'rainy' || is === 'frosty', dry = is === 'sunny';
  return { puddles: snow || dry ? [] : (p.puddles || []).filter((_, i) => wet || i % 2 === 0), mud: snow || (dry && season === 'summer') ? [] : p.mud || [], leaves: !snow && (season === 'autumn' || season === 'winter') ? p.leaves || [] : [] };
}
export function usual(season, d = new Date()) {
  const m = season === seasonNow(d) ? d.getMonth() : MID[season], r = rng(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()); r(); let q = r() * 30;
  for (const k of ['rainy', 'sunny', 'frosty', 'windy', 'snowy', 'foggy']) { q -= USUAL[k][m]; if (q < 0) return k; } return 'cloudy';
}
// ---- the real forecast ----
let data = null, near = null; // near: the closest place in the list. Only the place is kept, and only until the page is closed.
export const loaded = fetch('weather.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(j => { if (Array.isArray(j?.places) && j.places.length) data = j; }).catch(() => {});
const km = (a, b, c, d) => Math.hypot((a - c) * 111, (b - d) * 111 * Math.cos((a + c) / 2 * Math.PI / 180));
// ask: true only when a grown-up has just switched it on, so the browser's question is for them. After that it's only used if the browser says it already has a yes.
export async function locate(ask) {
  near = null; await loaded; if (!data) return 'none'; if (!navigator.geolocation) return 'no';
  if (!ask) { try { if ((await navigator.permissions.query({ name: 'geolocation' })).state !== 'granted') return 'no'; } catch { return 'no'; } }
  return new Promise(done => navigator.geolocation.getCurrentPosition(({ coords: { latitude: a, longitude: b } }) => { const best = data.places.map(p => [km(a, b, p.at[0], p.at[1]), p]).sort((x, y) => x[0] - y[0])[0]; near = best[0] < 90 ? best[1] : null; done(near ? 'yes' : 'far'); }, e => done(e.code === 1 ? 'no' : 'lost'), { enableHighAccuracy: false, maximumAge: 36e5, timeout: 8000 }));
}
// Today's weather, and how we know. how: near, uk or usual.
// near and uk come from a forecast. usual is only a guess, so it's never called today's weather. pretend is when a grown-up has picked another season.
// warn: storm, gale or hot if we know it's that way here. maybe or maybehot if it is somewhere in the UK and we don't know where they are. ask if there's no forecast at all.
export function todaySky(season, d = new Date()) {
  const day = iso(d), all = (data?.places || []).map(p => p.days[day]).filter(Boolean), mine = near?.days[day], some = (...k) => all.some(q => k.includes(q[1]));
  const warn = mine ? mine[1] || '' : !all.length ? 'ask' : some('storm', 'gale') ? 'maybe' : some('hot') ? 'maybehot' : ''; if (season !== seasonNow(d)) return { is: usual(season, d), warn, how: 'pretend' };
  if (mine) return { is: mine[0], warn, how: 'near' }; const n = {}; for (const [k] of all) n[k] = (n[k] || 0) + 1;
  const top = Object.entries(n).sort((a, b) => b[1] - a[1] || SKIES.indexOf(a[0]) - SKIES.indexOf(b[0]))[0]; return top ? { is: top[0], warn, how: 'uk' } : { is: usual(season, d), warn, how: 'usual' };
}
export const forget = () => { near = null; };
export const credit = () => data?.from || '';
