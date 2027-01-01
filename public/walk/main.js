// The Nature Walk: pick a hunting list, wander between five places, and get your hands on things. There are no points. It gets dark and you go home.
import { finds, byId, feelings, windows, seasonNow } from './finds.js';
import { HINT, LINE, LIST, PLACE, SIGN, SEASON, SKY, PRETEND, WARN, DAY, wear, aboutLines, factLines, whereLines, findLine, askLine, itemLine, kindLine, herLine } from './words.js';
import { pic, mum, dress } from './art.js';
import { world, plan, gone, dressed } from './world.js';
import { sky, setSky, todaySky, loaded, locate, forget, choices, credit } from './sky.js';
import { today, suits, about } from './out.js';
import { places, START, arrive, leaving, towards } from './places.js';
import { traffic, inRoad, KERB, HALF } from './road.js';
import { lists, item, whereNow } from './lists.js';
import { EASY } from './kinds.js';
import { looks, child } from './child.js';
import { closer } from './closer.js';
import { tone } from './palette.js';
import { wake, setOn, say, again, hush, ready, step, stride, air, leaves, call, calls, place as tune, plop, squelch, patter, rainfall, tick } from './sound.js';

const $ = s => document.querySelector(s), KEY = 'the-walk-1', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const EARLY = 5 * 60; // going home before this many seconds doesn't use up the day
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// Saved on this device only. found: { robin: { n: times met, real: [{ day, felt }] } }
const NEW = { v: 4, look: 0, sound: true, music: false, voice: true, effects: true, minutes: 15, found: {}, walk: null, last: '', season: '', ask: '', spent: null, near: '' }; let save = { ...NEW, v: 0 };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (save.v !== 4) Object.assign(save, { v: 4, music: false, walk: null }); // the music starts switched off now. Anyone who likes it can turn it back on
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const season = () => save.season || seasonNow(), look = () => looks[save.look] || looks[0], night = () => save.last === day(), going = () => save.walk && save.walk.day === day() && save.walk.season === season();
const real = id => !!save.found[id]?.real?.length, met = () => finds.filter(f => save.found[f.id]), where = f => whereLines(f, season()).join(' ');

const W = world($('#land')); let mode = 'title', walk = null, t = 0, game = null, helpT, hintT, lift = .56;
let now_ = todaySky(season()), pinned = ''; // today's real weather, and the place note if location is on
const me = { ...START, want: START.face, phase: 0, swing: 0, sitting: false, mud: 0, tread: 0, air: 0, hold: '', hood: false }, big = { x: START.x - 74, y: START.y - 26, face: START.face, phase: 0, swing: 0 }, keys = new Set(), cam = { x: 0, y: 0 }; let aim = null, finger = null, still = 0, strolled = 0, trip = null, sought = '', leap = null, wet = 0, going_ = false, doing = null;
const clockNow = () => calm ? 0 : performance.now() / 1000, here = () => places[walk?.place || START.place];

// ---- panels ----
const PANELS = ['close', 'page', 'card', 'book', 'adult', 'kit', 'list'], X = '<svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20"/></svg>';
let shownAt = 0; document.addEventListener('click', e => { if (e.detail && performance.now() - shownAt < 350) { e.stopPropagation(); e.preventDefault(); } }, true); // the second half of a double tap doesn't count
const show = (id, focus) => { shownAt = performance.now(); for (const s of PANELS) $('#' + s).hidden = s !== id; $('main').inert = !!id; aim = finger = null; if (id) trip = null; keys.clear(); if (id) { const e = $('#' + id); e.scrollTop = 0; (focus ? e.querySelector(focus) : id === 'close' ? $('#stage') : e.querySelector('h2'))?.focus({ preventScroll: true }); } else $('main').focus({ preventScroll: true }); };
const mark = (words, ms) => { clearTimeout(hintT); $('#hint').textContent = words; $('#hintbox').hidden = !words; if (words) hintT = setTimeout(() => mark(''), ms); };
const hint = (words, ms = 9000) => { mark([words].flat().join(' '), ms); if (words) say(words); };
const loud = words => { $('#live').textContent = words; };
const speaker = '<button class="round again" aria-label="Say it again"><svg viewBox="0 0 24 24"><path d="M20 12A8 8 0 1 1 17.500 6.200M17.800 2.500V6.500H13.800"/></svg></button>';
const ICON = { look: '<path d="M15.5 15.5L21 21M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10"/>', go: '<path d="M4 12H20M13 5L20 12L13 19"/>', home: '<path d="M3.500 11.500L12 4L20.500 11.500M6 10V20H18V10"/>', tick: '<path d="M4 13L10 19L20 5"/>', ear: '<path d="M4 9.500V14.500H8L13 19V5L8 9.500ZM16 9Q18 12 16 15"/>', hand: '<path d="M12 3V9M4.500 12H10M19.500 12H14M12 21V15"/>', out: '<path d="M12 21V12M12 12C5 12 5 4 12 3C19 4 19 12 12 12"/>' }, icon = id => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg>`;
document.addEventListener('click', e => { if (e.target.closest('.again')) again(); });
document.addEventListener('pointerdown', () => wake(), true); document.addEventListener('keydown', e => { wake(); if (e.key === 'Tab' || e.key.startsWith('Arrow')) document.body.classList.add('kb'); }, true);

// ---- the front page ----
// Season first, then the weather. The front page looks like the day outside.
const opening = is => [SEASON[season()], SKY[is]];
function weatherNow() {
  now_ = todaySky(season()); const mine = going() && save.walk.sky; setSky(mine || now_.is, now_.warn); W.size(season(), sky.is); W.go(START.place, []); me.hood = sky.is === 'rainy' && !night(); faces();
  $('#today').textContent = night() ? LINE.over : opening(now_.is).join(' '); $('#pin').hidden = now_.how !== 'near' || night(); $('#near').hidden = night() || !!save.near || !credit() || self !== top || !navigator.geolocation;
}
// Location is off until a grown-up says yes. Then it's asked for once each time the page is opened, used on the device to pick the nearest place, and forgotten.
const nearby = async ask => { const how = await locate(ask); save.near = ask && how === 'no' ? 'no' : 'yes'; keep(); if (mode === 'title') weatherNow(); return how; };
$('#nearyes').onclick = () => nearby(true); $('#nearno').onclick = () => { save.near = 'no'; keep(); weatherNow(); $('#go').focus({ preventScroll: true }); };
// However a walk was left, nobody is ever put back down in the road, and no crossing carries on from last time.
const onPath = y => walk?.place === 'street' && inRoad(y) ? (y < 490 ? KERB[0] - 14 : KERB[1] + 14) : y;
function stopCrossing() { zig.stage = ''; zig.i = null; zig.push = 0; W.let(null); }
function title() {
  stopCrossing(); mode = 'title'; hush(); show(''); mark(''); walk = null; dress(season()); const dark = night(); $('#hud').hidden = $('#homeb').hidden = $('#listb').hidden = true; $('#title').hidden = false; $('#title').classList.toggle('night', dark); $('#who').hidden = $('#go').hidden = dark; air(.3, 0); rainfall(0); leap = trip = null; wet = 0;
  Object.assign(me, START, { want: START.face, swing: 0, sitting: false, mud: 0, air: 0, hold: '', hood: false }); beside(); t = dark ? 1 : going() ? save.walk.t : 0; weatherNow();
  $('#go').innerHTML = icon('go') + (going() ? 'Carry on' : 'Go for a walk'); stand();
}
// Their grown-up. A few steps behind in the park and the woods. By water, and anywhere on the street, right beside them holding hands.
const beside = () => { const a = me.want; Object.assign(big, { x: me.x - Math.cos(a) * 70 - Math.sin(a) * 50 - (Math.abs(Math.cos(a)) < .5 ? 30 : 0), y: me.y - 34, face: a, swing: 0, hold: 0 }); if (here() === places.street) Object.assign(big, { x: me.x - 48, y: me.y - 3, hold: -1 }); };
function follow(dt) {
  big.near = walk?.place === 'street' || W.wetness(me.x, me.y) > (big.near ? .2 : .3);
  if (big.near) {
    const side = big.x <= me.x ? -1 : 1, tx = me.x + side * 48, ty = me.y - 3, gx = tx - big.x, gy = ty - big.y, far = Math.hypot(gx, gy), go = Math.min(far, 330 * dt); if (far > .5) { const x = big.x + gx / far * go, y = big.y + gy / far * go; [big.x, big.y] = walk?.place === 'street' ? [x, y] : W.bump(x, y); }
    const close = Math.hypot(tx - big.x, ty - big.y) < 24, walking = close ? me.swing : 1; big.hold = close && !me.air ? side : 0; big.swing += (walking - big.swing) * Math.min(1, dt * 9); if (walking > .1) big.phase += dt * (2.6 + (close ? me.v || 0 : 150) * .034);
    let q = ((close ? me.face : Math.atan2(gy, gx)) - big.face) % (Math.PI * 2); if (q > Math.PI) q -= Math.PI * 2; if (q < -Math.PI) q += Math.PI * 2; big.face += q * Math.min(1, dt * 7); return;
  } big.hold = 0;
  const dx = me.x + (big.x <= me.x ? -62 : 62) - big.x, dy = me.y - 14 - big.y, d = Math.hypot(dx, dy), want = d > (big.swing > .2 ? 14 : 46);
  if (want) { const go = Math.min(240, 60 + d * 1.7, d / dt) * dt, x = big.x + dx / d * go, y = big.y + dy / d * go * .9; [big.x, big.y] = d > 260 ? [x, y] : W.bump(x, y); big.phase += dt * (2.6 + Math.min(150, go / dt) * .034); let q = (Math.atan2(dy, dx) - big.face) % (Math.PI * 2); if (q > Math.PI) q -= Math.PI * 2; if (q < -Math.PI) q += Math.PI * 2; big.face += q * Math.min(1, dt * 7); }
  big.swing += ((want ? 1 : 0) - big.swing) * Math.min(1, dt * 9);
}
const stand = () => { lift = ($(night() ? '#grown' : '#who').getBoundingClientRect().top - 26) / innerHeight; };
$('#who').innerHTML = looks.map((_, i) => `<button role="radio" aria-label="${looks[i].name}"><canvas width="162" height="186"></canvas></button>`).join('');
function faces() { [...$('#who').children].forEach((b, i) => { b.setAttribute('aria-checked', i === save.look); b.tabIndex = i === save.look ? 0 : -1; const c = b.firstChild.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 162, 186); c.setTransform(2.94, 0, 0, 2.94, 79, 420); child(c, looks[i], { face: 1.1, ...dressed(season(), sky.is) }); }); }
$('#who').addEventListener('click', e => { const i = [...$('#who').children].indexOf(e.target.closest('button')); if (i >= 0) { save.look = i; keep(); faces(); } });
$('#who').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); save.look = (save.look + d + looks.length) % looks.length; keep(); faces(); $('#who').children[save.look].focus(); });
$('#go').onclick = () => { if (going()) return setOff(); const f = byId[save.ask]; if (f && !real(f.id)) ask(f); else sortOfDay(); };
// The only thing it ever asks about: the one thing they were sent out to find last time.
function ask(f) {
  mode = 'card'; const el = $('#card'), line = askLine(f); el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, 'pencil')}</div><h2 tabindex="-1">${line}</h2><div class="row">${speaker}<button class="main" id="yes">Yes</button><button class="soft" id="no">Not yet</button></div></div>`;
  const on = () => { save.ask = ''; keep(); sortOfDay(); }; $('#yes').onclick = () => saw(f, on); $('#no').onclick = on; show('card'); say(line);
}
// ---- getting ready: pick a list ----
const fresh = () => ({ v: 3, day: day(), season: season(), sky: now_.is, seed: Math.floor(Math.random() * 1e6), ...START, t: save.spent?.day === day() ? save.spent.t : 0, secs: 0, met: [], did: {}, ticks: [], been: [], told: {}, mud: 0, den: false, list: '' });
const allLists = w => lists(w.season, w.seed), mine = () => walk?.list && allLists(walk).find(l => l.id === walk.list) || null, got = it => it.does ? !!walk.did[it.id] : walk.met.includes(it.id), toTick = () => (mine()?.items || []).filter(i => got(i) && !walk.ticks.includes(i.id));
// First, what sort of day is it? Today's real weather is already chosen. They can have another sort, and it's called pretending.
function sortOfDay(next = fresh()) {
  mode = 'kit'; const el = $('#kit'), days = choices(season()); if (!days.includes(now_.is)) days.push(now_.is); days.sort((a, b) => (b === now_.is) - (a === now_.is)); setSky(next.sky, now_.warn); const look_ = WARN[now_.warn] || DAY.look;
  el.innerHTML = `<div class="sheet"><h2 tabindex="-1">${opening(now_.is).join(' ')}</h2><p>${look_}</p><div class="days" role="radiogroup" aria-label="What sort of day?">${days.map(k => `<button role="radio" data-sky="${k}" aria-checked="${k === next.sky}">${pic(k)}<b>${k[0].toUpperCase() + k.slice(1)}</b>${k === now_.is ? '<small>Today</small>' : ''}</button>`).join('')}</div><p id="wear" role="status">${DAY.pick}</p><div class="row">${speaker}<button class="main" id="next">${icon('go')}Next</button><button class="plain" id="kback">Back</button></div></div>`;
  el.querySelector('.days').onclick = e => { const b = e.target.closest('button'); if (!b) return; const is = b.dataset.sky, w = wear(is, season()); next.sky = is; setSky(is, now_.warn); [...b.parentNode.children].forEach(q => q.setAttribute('aria-checked', q === b)); $('#wear').textContent = w; say([is === now_.is ? SKY[is] : PRETEND[is], w]); };
  $('#next').onclick = () => kit(false, next); kit.leave = title; $('#kback').onclick = kit.leave; show('kit'); say([...opening(now_.is), look_, DAY.pick]);
}
// Then, what are they looking for? change: they're already out, and want a different list.
function kit(change, next = walk) {
  mode = 'kit'; const all = allLists(next), el = $('#kit'); let chosen = '';
  el.innerHTML = `<div class="sheet"><h2 tabindex="-1">${LIST.pick}</h2><div class="choose">${all.map(l => `<button data-id="${l.id}" aria-pressed="false"><span>${l.items.slice(0, 3).map(i => pic(i.pic)).join('')}</span><b>${l.name}</b></button>`).join('')}</div><div class="row">${speaker}<button class="main" id="off" hidden>${icon('go')}Off we go</button><button class="plain" id="nolist">${LIST.none.slice(0, -1)}</button><button class="plain" id="kback">Back</button></div></div>`;
  const out = () => { hush(); mode = 'walk'; show(''); still = 0; clip(); }, off = id => { next.list = id; if (change) { next.ticks = []; keep(); return out(); } save.walk = next; save.last = ''; setOff(true); }, choose = el.querySelector('.choose');
  choose.onclick = e => { const b = e.target.closest('button'); if (!b) return; chosen = b.dataset.id; [...choose.children].forEach(q => q.setAttribute('aria-pressed', q === b)); $('#off').hidden = false; say(kindLine(all.find(l => l.id === chosen).name)); $('#off').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); };
  $('#off').onclick = () => off(chosen); $('#nolist').onclick = () => off(''); kit.leave = change ? out : () => sortOfDay(next); $('#kback').onclick = kit.leave; show('kit'); say(LIST.pick);
}
function setOff(isNew) {
  walk = save.walk; walk.teach = !!isNew; strolled = 0; doing = null; setSky(walk.sky ||= now_.is, now_.warn); W.size(walk.season, sky.is); wet = sky.is === 'rainy' ? .6 : 0; dress(walk.season); keep(); stopCrossing(); me.x = walk.x; me.y = walk.y = onPath(walk.y); me.face = me.want = walk.face ?? START.face; me.mud = walk.mud || 0; t = walk.t; still = 0; mode = 'walk'; show(''); $('#title').hidden = true; $('#hud').hidden = $('#homeb').hidden = false; hideActs(); enter(walk.place); if (!walk.been.includes(walk.place)) walk.been.push(walk.place); beside();
  hint(walk.place === 'canal' ? [HINT.back, PLACE.canal] : walk.place !== 'street' ? HINT.back : isNew ? [PLACE.street, HINT.road, HINT.first] : [HINT.back, HINT.road], 14000); ready([HINT.shy, HINT.touch, HINT.puddle]); clip();
}
const hideActs = () => { for (const q of ['#look', '#play']) { $(q).hidden = true; $(q).dataset.w = ''; } };
const once = (name, words) => { if (walk.told[name]) return false; walk.told[name] = 1; hint(words); return true; };
// ---- going from one place to another ----
function enter(name) { walk.place = name; W.go(name, plan(name, walk.season, walk.seed)); tune(places[name].tune); lift = places[name].lift; aim = finger = null; leap = null; me.air = 0; drawn = false; paths(); }
function travel(to) {
  const from = walk.place, on = trip; going_ = true; hush(); hideActs(); mark(''); const v = $('#veil'); v.textContent = places[to].name; v.classList.add('on'); loud(places[to].name);
  setTimeout(() => { if (!walk) return; const q = arrive(to, from), first = !walk.been.includes(to); enter(to); if (first) walk.been.push(to); Object.assign(me, { x: q.x, y: q.y, face: q.face, want: q.face, swing: 0 }); beside(); Object.assign(walk, { x: q.x, y: q.y, face: q.face }); keep(); cam.x = -1e6; if (first || to === 'canal') say(PLACE[to]); setTimeout(() => { v.classList.remove('on'); going_ = false; if (first || to === 'canal') mark(PLACE[to], 9000); if (on && mode === 'walk') lead(on.to, on.item); }, calm ? 300 : 900); }, calm ? 50 : 650);
}
// ---- being shown the way. Touching the ground or pressing an arrow takes over again. ----
const spotFor = i => { const p = W.place; if (!i) return null; if (i.does) { const o = ({ squelch: W.lie.mud, kick: W.lie.leaves }[i.id] || W.lie.puddles).map(q => [Math.hypot(q[0] - me.x, q[1] - me.y), q]).sort((a, b) => a[0] - b[0])[0]?.[1]; return o && { x: o[0], y: o[1], stop: 0 }; } const a = W.day.find(q => q.id === i.id); return a && { x: a.x, y: a.y, stop: a.shy ? 150 : 110 }; };
function lead(to, it = null) { // go to a place, and then to something in it
  if (!walk) return; me.sitting = false; still = 0; if (to !== walk.place) { const { next } = towards(walk.place, to), e = places[walk.place].exits.find(q => q.to === next), b = W.place.box, x = e.side === 'left' ? b[0] : e.side === 'right' ? b[2] : e.x, y = e.side === 'up' ? b[1] : e.side === 'down' ? b[3] : e.y; trip = { to, item: it, next, way: [...W.route(me.x, me.y, x, y), [x, y]], at: 0 }; return; }
  const q = spotFor(it); trip = q ? { to, item: it, next: '', way: W.route(me.x, me.y, q.x, q.y, q.stop), at: 0 } : null; if (trip && !trip.way.length) arrived();
}
function arrived() { if (document.activeElement?.closest('#paths')) $('main').focus({ preventScroll: true }); const i = trip.item; trip = null; aim = null; if (i) { sought = i.id; const a = W.day.find(q => q.id === i.id); if (a) me.want = Math.atan2(a.y - me.y, a.x - me.x); hint(i.does ? HINT.here : HINT.near); } }
const nearest = i => { const w = whereNow(i, walk.season, walk.seed); return w.sort((a, b) => towards(walk.place, a).n - towards(walk.place, b).n)[0]; };
// The same walk by button, for anyone who can't see the picture or can't steer.
function paths() {
  $('#paths').innerHTML = `<button data-find>Find something</button>${places[walk.place].exits.map(e => `<button data-to="${e.to}">Go to ${places[e.to].the}</button>`).join('')}`;
}
$('#paths').onclick = e => { const b = e.target.closest('button'); if (!b || mode !== 'walk' || going_) return; if (b.dataset.to) { say(SIGN[b.dataset.to]); return lead(b.dataset.to); } const open = W.day.filter(a => t >= a.from && !gone(a.id, t, wet)), a = open.filter(q => !walk.met.includes(q.id)).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0] || open[Math.floor(Math.random() * open.length)]; if (a) { hint(HINT.lead); lead(walk.place, { id: a.id }); } };

// ---- meeting something: it fills the screen ----
const BACK = { robin: '#c3d3cf', blackbird: '#d6d2bb', greattit: '#c6d6dd', parakeet: '#cbdbd9', owl: '#a9afc4', mallard: '#b7d0d4', heron: '#c9d8d6', frog: '#c9d6ba', squirrel: '#d9d3bf', fox: '#cfcfbd', hedgehog: '#d6cbb4', woodlouse: '#d5cabb', worm: '#dccdb9', snail: '#d3d9c2', ladybird: '#cddcc0', bumblebee: '#dad6ea', plane: '#d3dcd6', chestnut: '#dde0c6', pigeon: '#d6d3cc', sparrow: '#ccd6c3', magpie: '#ccd8c8', coot: '#c6d9dd', kingfisher: '#d3ddcb', woodpecker: '#cfdac0', spider: '#a9b8b2', ants: '#dccfb8', masonbee: '#d9dccb', dragonfly: '#cbdcd2', pondskater: '#c6dbe0', stagbeetle: '#d9cfae', butterfly: '#cfdcc2', bat: '#aab0c6', dandelion: '#c4d6dd', daisy: '#c9dcd6', bluebell: '#d3dfc4', moss: '#d9d6cc', oak: '#d6deca', sycamore: '#d2dfe2', rowan: '#d3dfe0', bramble: '#dadfcb', holly: '#dcdcd2', willow: '#cbdde0', flyagaric: '#cfd9bf', puffball: '#c6cca8', turkeytail: '#cdd4b8', puddle: '#cfd6d2', mud: '#cfd8b8', rain: '#dfe4e6' };
const button = () => { if (mode !== 'walk' || going_ || leap || aim || finger || trip) return null; const a = sought && W.day.find(q => q.id === sought); if (a && W.seen(a) && Math.hypot(a.x - me.x, a.y - me.y) < 420) return a; if (a && !W.seen(a) && a.shy && still < 5) return null; return W.closest(me.x, me.y, 190, clockNow()) || (wet > .6 && still > 1.2 ? { id: 'rain' } : null); };
$('#look').onclick = () => { const a = button(); if (a) meet(a.id); };
function meet(id) { if (zig.stage === 'go') return; const got = save.found[id] ||= { n: 0, real: [] }; got.n++; if (!walk.met.includes(id)) walk.met.push(id); walk.x = me.x; walk.y = onPath(me.y); keep(); clip(); page(byId[id], 'park'); }
function page(f, from, quiet) {
  mode = 'page'; mark(''); const el = $('#page'), r = save.found[f.id]?.real?.at(-1), sub = 'living', heard = f.call && calls[f.call]; el.style.setProperty('--back', tone(BACK[f.id], sub)); document.body.classList.toggle('pale', /^#f/i.test(tone(BACK[f.id], sub)));
  const seenLine = r ? `You saw one on ${new Date(r.day + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.${r.felt ? ` You said it was ${r.felt.toLowerCase()}.` : ''}` : '', todo = from === 'park' && suits(f, walk.season), dayLine = today(f, season()), away = from === 'book' && !about(f, season());
  el.innerHTML = `<button class="round back" aria-label="${from === 'park' ? 'Back to the walk' : 'Back to my notebook'}">${X}</button><div class="big">${pic(f.id)}</div><div class="words"><div class="name"><h2 tabindex="-1">${f.name}</h2>${speaker}</div><div class="row">${from === 'park' && toTick().some(i => i.id === f.id) ? `<button class="main tickit" id="pt">${icon('tick')}Tick it off</button>` : ''}${todo ? `<button class="main" id="pc">${icon('hand')}${f.closer}</button>` : ''}${heard ? `<button class="soft" id="ph">${icon('ear')}Hear it</button>` : ''}${from === 'book' ? r ? '<button class="plain" id="pu">I haven\'t really seen it</button>' : `<button class="main" id="ps">${icon('out')}I saw a real one</button>` : ''}</div>
    ${dayLine && (from === 'park' || away) ? `<button class="fact" data-k="today"><b>${away ? 'Not out today' : 'On a day like this'}</b><span>${dayLine}</span></button>` : ''}<button class="fact outside" data-k="find"><b>To find a real one</b><span>${where(f)}</span></button><button class="fact" data-k="size"><b>How big?</b><span>${f.size}</span></button>${f.facts.map(([a, b], i) => `<button class="fact" data-k="${i}"><b>${a}</b><span>${b}</span></button>`).join('')}${f.her ? `<button class="fact mum" data-k="her"><b>The mothers</b><span>${f.her.replace(/^(Is|Has)/, m => ({ Is: 'She\'s', Has: 'She has' })[m])}</span>${mum(f.id)}</button>` : ''}${seenLine ? `<p class="saw">${seenLine}</p>` : ''}</div>`;
  const leave = () => { hush(); if (from === 'park') { mode = 'walk'; show(''); still = 0; } else book(); };
  el.querySelector('.back').onclick = leave; el.querySelectorAll('.fact').forEach(b => { const q = b.dataset.k; b.onclick = () => say(q === 'today' ? dayLine : q === 'find' ? [LINE.find, ...whereLines(f, season())] : q === 'size' ? f.size : q === 'her' ? herLine(f) : factLines(f.facts[q])); });
  if ($('#pt')) $('#pt').onclick = () => clipboard(() => page(f, from, true), f.id);
  if ($('#pc')) $('#pc').onclick = () => closerLook(f); if ($('#ph')) $('#ph').onclick = () => { hush(); call(f.call, 1); };
  if ($('#ps')) $('#ps').onclick = () => saw(f); if ($('#pu')) $('#pu').onclick = () => { save.found[f.id].real = []; keep(); page(f, from, true); };
  show('page'); page.leave = leave; if (!quiet) say(aboutLines(f, season(), from === 'park'));
}
function closerLook(f) {
  mode = 'close'; show('close'); const back = () => { game = null; page(f, 'park', true); };
  game = closer($('#stage'), f.id, { season: season(), calm, out: f.out, tell: w => { $('#task').textContent = w; say(w); }, done: back }); closerLook.leave = () => { game?.clean(); hush(); back(); };
}
$('#help').onclick = () => game?.help(); $('#leave').onclick = () => closerLook.leave();
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (mode === 'page') page.leave(); else if (mode === 'close') closerLook.leave(); else if (mode === 'list') clipboard.leave(); else if (mode === 'sure') $('#stay').click(); else if (mode === 'kit') kit.leave(); else if (mode === 'book') $('#book .top button').click(); else if (mode === 'adult') shut(); else if (mode === 'walk') trip = null; });

// ---- the clipboard ----
const clip = () => { $('#listb').hidden = !(walk && mine()); };
function did(what) { if (walk.did[what]) return; walk.did[what] = 1; keep(); }
const TICK = '<svg viewBox="0 0 60 60"><path class="t" d="M12 32L26 47L52 10"/></svg>';
function clipboard(leave, fresh_) {
  const l = mine(); if (!l) return leave(); mode = 'list'; mark(''); const el = $('#list'), on = i => walk.ticks.includes(i.id), label = i => `${i.name}${on(i) ? ', ticked' : got(i) ? ', found, ready to tick' : ', not found yet'}`; clipboard.leave = () => { hush(); leave(); }; let ask = null;
  el.innerHTML = `<div class="board"><div class="clamp"></div><div class="paper"><h2 tabindex="-1">${l.name}</h2><p id="lw" role="status"></p><ol>${l.items.map(i => `<li><button data-id="${i.id}" class="${on(i) ? 'done' : got(i) ? 'ready' : ''}" aria-label="${label(i)}"><span class="boxy">${TICK}</span><span class="nm">${i.name}${got(i) && !on(i) ? '<small>Ready to tick</small>' : ''}</span>${pic(i.pic, on(i) ? '' : 'pencil')}</button></li>`).join('')}</ol><div class="row"><button class="main" id="lgo" hidden></button><button class="soft" id="lback">Back to the walk</button><button class="plain" id="lother">Pick another list</button></div></div></div>`;
  const tell = w => { w = [w].flat(); $('#lw').textContent = w.at(-1); say(w); }, offer = (html, then) => { $('#lgo').innerHTML = html; $('#lgo').hidden = false; $('#lgo').onclick = then; $('#lgo').scrollIntoView({ block: 'nearest' }); }; $('#lback').onclick = clipboard.leave; $('#lother').onclick = () => { hush(); kit(true); };
  const over = () => { if (mode !== 'list' || !l.items.every(i => on(i) || (i.id === 'rain' && t > .88))) return; tell(WARN[sky.warn] || LIST.all); offer(icon('home') + 'Go home now', () => { hush(); home(); }); };
  el.querySelector('ol').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = l.items.find(q => q.id === b.dataset.id), name = itemLine(i); if (on(i)) return tell(name); [...el.querySelectorAll('li button')].forEach(q => q.classList.toggle('chosen', q === b));
    if (got(i)) { walk.ticks.push(i.id); keep(); tick(); b.className = 'done fresh'; b.setAttribute('aria-label', label(i)); b.querySelector('small')?.remove(); b.querySelector('svg.pencil')?.classList.remove('pencil'); tell(name); $('#lgo').hidden = true; setTimeout(over, 1500); return; }
    $('#lgo').hidden = true; if (i.any) return tell([name, i.id === 'tracks' ? LIST.walking : LIST.still]); const f = byId[i.id], to = nearest(i); if (i.id === 'rain') return tell([name, t > .88 ? LIST.dried : LIST.wet]); if (i.id === 'wash' && me.mud <= .1) { const mud = item('squelch'), at = nearest(mud); tell([name, LIST.boots]); if (at) offer(icon('go') + 'Take me there', () => { hush(); mode = 'walk'; show(''); hint(HINT.lead, 4000); lead(at, mud); }); return; } const off = f && !i.does && gone(i.id, t, wet); if (off) return tell([name, LIST[off]]); if (!i.does && f?.from && t < f.from) return tell([name, LIST.dark]); if (!to) return tell(name);
    tell([name, to === walk.place ? LIST.here : LIST[to]]); offer(icon('go') + 'Take me there', () => { hush(); mode = 'walk'; show(''); hint(HINT.lead, 4000); lead(to, i); }); };
  show('list'); if (fresh_ || toTick().length) tell(LIST.tick); else over();
}
$('#listb').onclick = () => { if (mode === 'walk' && !going_) clipboard(() => { mode = 'walk'; show(''); still = 0; }); };

// ---- home ----
function print(l, seasonIs) { // a real hunting list, on real paper
  $('#print').innerHTML = `<p class="small">The Nature Walk</p><h1>${l.name}</h1><p>A hunting list for outside. Take a pencil, go slowly, and tick what you see.</p><ol>${l.items.map(i => `<li><i></i>${pic(i.pic, 'pencil')}<div><b>${i.name}</b><span>${i.does ? '' : whereLines(byId[i.id], seasonIs).join(' ')}</span></div></li>`).join('')}</ol><p>Something that isn't on the list:</p><p class="line"></p><p class="small">Look closely and be gentle. Put logs back how you found them. Leave mushrooms and berries where they are. On the street, stay on the pavement and hold hands. Wash your hands after.</p>`; window.print();
}
function home() {
  stopCrossing();
  const listed = mine(), easy = walk.met.filter(id => EASY.includes(id)).map(id => byId[id]), other = walk.met.map(id => byId[id]).filter(f => !/Mushrooms|Berries/.test(f.group) && !f.from), pool = easy.length ? easy : other, want = pool.filter(f => !real(f.id)).at(-1) || pool.at(-1), its = walk.season, its_ = walk.day; mode = 'home'; mark(''); save.last = its_; save.ask = want && !real(want.id) ? want.id : ''; save.walk = null; save.spent = null; keep(); W.go(START.place, []); air(.2, 0); rainfall(0); $('#listb').hidden = true;
  const h = t > .8 ? LINE.dark : LINE.home, line = want ? findLine(want) : LINE.none, out = WARN[sky.warn] || (want ? '' : windows[new Date().getDate() % windows.length]);
  const el = $('#card'); el.innerHTML = `<div class="sheet">${want ? `<div class="pic">${pic(want.id, real(want.id) ? '' : 'pencil')}</div>` : ''}<h2 tabindex="-1">${h}</h2><p>${line}</p><div class="out"><p>${out || where(want)}</p></div><div class="row">${speaker}<button class="main">The end</button>${listed && self === top ? '<button class="soft" id="pr">Print my list, for outside</button>' : ''}</div></div>`; if ($('#pr')) $('#pr').onclick = () => print(listed, its);
  el.querySelector('.main').onclick = () => { title(); say(LINE.over); }; show('card'); say([h, line, ...(out ? [out] : whereLines(want, its))]);
}
$('#homeb').onclick = () => { // it always asks. In the first few minutes, going home keeps the walk for later
  if (mode !== 'walk' || going_) return; const early = walk.secs < EARLY, line = early ? LINE.early : LINE.sure, el = $('#card'); mode = 'sure'; mark('');
  el.innerHTML = `<div class="sheet"><h2 tabindex="-1">${line}</h2><div class="row">${speaker}<button class="${early ? 'main' : 'soft'}" id="stay">${icon('go')}Keep walking</button><button class="${early ? 'soft' : 'main'}" id="leaveit">${icon('home')}Go home</button></div><div class="row"><button class="plain" id="settings">For grown-ups</button></div></div>`; $('#settings').onclick = () => { hush(); gate(); };
  $('#stay').onclick = () => { hush(); mode = 'walk'; show(''); still = 0; }; $('#leaveit').onclick = () => { if (!early) return home(); Object.assign(walk, { x: Math.round(me.x), y: Math.round(onPath(me.y)), t }); keep(); title(); }; show('card'); say(line);
};

// ---- the notebook: only ever what they've met, with no gaps to fill ----
function book() {
  if (walk) book.from = 'walk'; else book.from = 'title'; mode = 'book'; mark(''); const list = met(), el = $('#book'), rule = list.length ? LINE.rule : LINE.empty;
  el.innerHTML = `<div class="top"><h2 tabindex="-1">My notebook</h2><button class="plain">Close</button></div><div class="ask"><p>${rule} <small>${LINE.mine}</small></p>${speaker}</div><div class="pages">${list.map(f => `<button data-id="${f.id}">${pic(f.id, real(f.id) ? '' : 'pencil')}<span>${f.name}</span>${real(f.id) ? '<small>Seen outside</small>' : ''}</button>`).join('')}</div>`;
  el.querySelector('.top button').onclick = () => { hush(); if (book.from === 'walk') { mode = 'walk'; show(''); } else title(); };
  el.querySelector('.pages').onclick = e => { const id = e.target.closest('[data-id]')?.dataset.id; if (id) page(byId[id], 'book'); };
  show('book'); say([rule, LINE.mine]);
}
function saw(f, next = () => page(f, 'book', true)) { // colour comes from outside
  const got = save.found[f.id] ||= { n: 0, real: [] }; got.real.push({ day: day(), felt: '' }); keep(); mode = 'card'; const el = $('#card');
  el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, 'pencil')}<div class="flood">${pic(f.id)}</div></div><h2 tabindex="-1">What was it like?</h2><div class="feel">${feelings.map(w => `<button>${w}</button>`).join('')}</div><div class="row">${speaker}<button class="plain" id="no">Oh, I haven't seen one</button></div></div>`;
  el.querySelector('.feel').onclick = e => { const b = e.target.closest('button'); if (!b) return; got.real.at(-1).felt = b.textContent; keep(); next(); }; $('#no').onclick = () => { got.real.pop(); keep(); next(); }; show('card'); say(LINE.like);
}
$('#bookb').onclick = () => { if (mode === 'walk' || mode === 'title') book(); };
const sounds = () => { setOn({ sound: save.sound, music: save.music, voice: save.voice, effects: save.effects }); $('#soundb').setAttribute('aria-pressed', save.sound); };
$('#soundb').onclick = () => { save.sound = !save.sound; keep(); sounds(); };

// ---- for grown-ups ----
const host = () => /github\.io$/.test(location.hostname) ? 'The page itself is stored by GitHub. Like any company that runs websites' : 'The page itself is stored by an outside company. Like any company that runs websites';
const shut = () => { if (walk) { mode = 'walk'; show(''); still = 0; } else title(); };
function gate() { // a sum first, so the settings stay with the grown-ups
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4), el = $('#adult'); mode = 'adult';
  el.innerHTML = `<div class="top"><h2 tabindex="-1">For grown-ups</h2><button class="plain" id="ax">Close</button></div><div class="sheet text"><form id="gate"><label for="sum">What is ${a} times ${b}?</label><input id="sum" inputmode="numeric" autocomplete="off"><button class="plain">Go in</button></form><p id="gatemsg" role="status"></p></div>`;
  $('#ax').onclick = shut; $('#gate').onsubmit = e => { e.preventDefault(); if ($('#sum').value.trim() === String(a * b)) adult(); else $('#gatemsg').textContent = 'That\'s not it. Have another go.'; }; show('adult', '#sum');
}
function adult() {
  mode = 'adult'; const el = $('#adult'), out = !!walk, used = !out && (night() || save.spent?.day === day() || !!going());
  el.innerHTML = `<div class="top"><h2 tabindex="-1">For grown-ups</h2><button class="plain" id="ax">Close</button></div><div class="sheet text">
    <p>The Nature Walk is for children of about 5 to 7, with a grown-up nearby. It has one aim: to help your child notice more when they're really outside. It isn't meant for under 5s to use on their own.</p>
    <p>They pick a hunting list and set off. There are five places to walk between: a street, a park, a playground, a canal and some woods. Touch something and it fills the screen, with its name, one fact, and how to find a real one. The rest of the facts are there to tap. Most things also have something to do: lift the log, bury the acorn, drum like a woodpecker, find out what floats.</p>
    <h3>Take the list outside</h3>
    <p>This is the part that matters most. Print a list, find a pencil, and do it for real.</p>
    <div class="row" id="prints">${lists(season(), 1).map(l => `<button class="plain" data-id="${l.id}">${l.name}</button>`).join('')}</div>
    <h3>How long is a walk?</h3>
    <p>It gets dark, everyone goes home, and that's it for the day. You choose how long that takes.</p>
    <p id="mins" role="radiogroup" aria-label="How long is a walk?">${[15, 20, 30].map(m => `<label class="tickbox"><input type="radio" name="mins" value="${m}"${save.minutes === m ? ' checked' : ''}> ${m} minutes</label>`).join('')}</p>
    ${used ? '<button class="plain" id="anew">Let them have another walk today</button>' : ''}
    <h3>Sound</h3>
    <p><label class="tickbox"><input type="checkbox" id="m2"> Reading aloud</label><label class="tickbox"><input type="checkbox" id="m3"> Splashes and rustles</label><label class="tickbox"><input type="checkbox" id="m1"> Music</label></p>
    <p>The music is off to start with. If you turn it on, your child's footsteps play it: Bach in the street, the park and the woods, Pachelbel by the canal, and Satie in the evening.</p>
    <h3>Will it hook them?</h3>
    <p>We've tried hard to make sure it doesn't. Games get moreish through surprise rewards, points, streaks and a next level that never ends. There are none of those here. Your child ticks their own list, and a list with gaps is fine.</p>
    <h3>Getting the most out of it</h3>
    <p>Sit with them if you can, and ask what they think is under the log. Then look for one of the things next time you're out, even if it's only on the way to school. Sketches in the notebook turn to colour once they've seen a real one. We take their word for it.</p>
    <p>It works best in the daytime. Keep the hour before bed free of screens, and try not to use it to stop a meltdown. A cuddle and a quiet spot do that job better.</p>
    <h3>When you're outside</h3>
    <p>Hold their hand near water and roads. In the game, the child walks on the pavement holding their grown-up's hand, and only crosses at the zebra once the cars have stopped, or at the lights on the green man. Look closely, put logs back how you found them, and wash hands afterwards. Look at mushrooms and berries, and leave them where they are. Some are poisonous. Keep off ice, however thick it looks, and out of flood water. If there's thunder about, or a wind warning, stay in. Bluebells, holly berries, conkers and acorns can make a child ill too. Never touch a bat.</p>
    <div${out ? ' hidden' : ''}><h3>Season</h3>
    <p><label for="season">The walk follows the time of year, and so does what's out. You can change it here.</label></p>
    <select id="season"><option value="">Match today</option>${['winter', 'spring', 'summer', 'autumn'].map(s => `<option value="${s}">${s[0].toUpperCase() + s.slice(1)}</option>`).join('')}</select></div>
    <h3>The weather</h3>
    <p>${{ near: 'Today\'s weather comes from a real forecast for near where you are.', uk: 'Today\'s weather is what most of the UK is having, from a real forecast.', usual: 'There\'s no forecast to hand, so today\'s weather is what\'s usual in the UK at this time of year.' }[now_.how]} Who comes out, and where, depends on it. Your child can choose another sort of day before they set off.</p>
    ${credit() ? `<p><label class="tickbox"><input type="checkbox" id="where"${save.near === 'yes' ? ' checked' : ''}> Use the weather where we are</label></p><p id="wheremsg" role="status"></p><p>Your browser will ask you first. This device picks the nearest place from a list of weather we keep with the game. Where you are never leaves the device, and it isn't saved.</p><p class="small">${credit()}</p>` : ''}
    <p>The weather here is only for the game. Before you go out in wind, heat, ice or a storm, check a proper forecast.</p>
    <h3>Who can play it</h3>
    <p>Everything can be done by tapping, by dragging or with a keyboard, and everything spoken is written down too. It hasn't been tried out with children yet, so we don't know how well it works. That goes double for children who use a screen reader, a switch or eye gaze. If something gets in your child's way, please tell us.</p>
    <h3>What it keeps</h3>
    <p>The Nature Walk is run by Greenwood Nursery School. There are no accounts or adverts, and nothing to buy. We don't ask for names, and we can't see what your child does in it.</p>
    <p>It saves a few things in this browser, on this device: which child they picked, what they've met, the day they saw a real one and what they said it was like, today's walk, and these settings, including whether you've said yes to location. Anyone who uses this browser shares the same notebook.</p>
    <p>${host()}, it will see the internet address of any device that opens the page.</p>
    <p>If you've got a question, ask the nursery office.</p>
    <p>The voice is a computer one, recorded in advance.<span id="credits"></span></p>
    <p>You can delete all of it here. It'll still know if today's walk has been used.</p>
    <button class="plain" id="wipe">Delete everything it has saved</button></div>`;
  $('#season').value = save.season; credits(); if ($('#where')) $('#where').onchange = async e => { if (!e.target.checked) { save.near = 'no'; keep(); forget(); now_ = todaySky(season()); $('#wheremsg').textContent = 'Location is off.'; return; } $('#wheremsg').textContent = 'Asking your browser.'; const how = await nearby(true); $('#where').checked = how !== 'no'; $('#wheremsg').textContent = { yes: 'Done. It\'s using the nearest forecast to you.', no: 'Your browser said no, so it\'s using the weather most of the UK is having.', far: 'You seem to be outside the UK, so it\'s using the weather most of the UK is having.', lost: 'We couldn\'t find where you are just now, so it\'s using the weather most of the UK is having.', none: 'There\'s no forecast to hand just now.' }[how]; };
  for (const [id, n] of [['m1', 'music'], ['m2', 'voice'], ['m3', 'effects']]) { $('#' + id).checked = save[n]; $('#' + id).onchange = e => { save[n] = e.target.checked; keep(); sounds(); }; }
  $('#mins').onchange = e => { save.minutes = +e.target.value; keep(); }; if ($('#anew')) $('#anew').onclick = () => { save.last = ''; save.walk = save.spent = null; keep(); title(); };
  $('#ax').onclick = shut; if (self !== top) $('#prints').outerHTML = '<p>Printing works once the game is on a web page of its own.</p>'; else $('#prints').onclick = e => { const l = lists(season(), Math.floor(Math.random() * 1e6)).find(q => q.id === e.target.dataset.id); if (l) print(l, season()); };
  $('#season').onchange = e => { if (save.walk?.day === day()) save.spent = { day: day(), t: save.walk.t }; save.season = e.target.value; save.walk = null; keep(); weatherNow(); }; // the time already used today still counts
  let certain = false; $('#wipe').onclick = e => { if (!certain) { certain = true; e.target.textContent = 'Tap again to delete it all for good'; return; } const last = save.last === day() ? save.last : '', spent = save.walk?.day === day() ? { day: day(), t: save.walk.t } : save.spent; save = { ...NEW, found: {}, last, spent }; keep(); sounds(); faces(); title(); };
  show('adult');
}
const credits = () => { };
$('#grown').onclick = gate;

// ---- wandering: touch where you want to go, hold to keep going, or use the arrow keys ----
const land = $('#land'), spot = p => { const v = W.view(); return { x: cam.x + p.x / v.u, y: cam.y + p.y / v.u }; }; let tapped = null;
// A quick tap on something opens it. Holding a finger there, or sliding it, just means walk this way, until they let go. A quick tap on the ground walks all the way to it.
let heldAt = 0; const walkTo = e => { tapped = null; heldAt = performance.now(); finger = { x: e.clientX, y: e.clientY }; aim = spot(finger); trip = null; };
land.addEventListener('pointerdown', e => { if (mode !== 'walk' || finger || !e.isPrimary || going_) return; const a = W.hit(e.clientX, e.clientY, cam, clockNow()), to = a ? null : W.sign(e.clientX, e.clientY, cam); if (!a && !to) return walkTo(e); tapped = { id: a?.id, to, e, timer: setTimeout(() => tapped?.e === e && walkTo(tapped.now || e), 420) }; });
addEventListener('pointermove', e => { if (!e.isPrimary) return; if (finger) finger = { x: e.clientX, y: e.clientY }; else if (tapped) { tapped.now = e; if (Math.hypot(e.clientX - tapped.e.clientX, e.clientY - tapped.e.clientY) > 14) { clearTimeout(tapped.timer); walkTo(e); } } });
addEventListener('pointerup', e => { if (!e.isPrimary) return; if (finger && !trip && performance.now() - heldAt > 300) aim = null; finger = null; const a = tapped; tapped = null; if (!a) return; clearTimeout(a.timer); if (mode !== 'walk' || going_) return; if (a.id) setTimeout(() => mode === 'walk' && meet(a.id), 0); else { hint(SIGN[a.to], 5000); lead(a.to); } });
addEventListener('pointercancel', () => { finger = null; if (tapped) clearTimeout(tapped.timer); tapped = null; }); land.addEventListener('contextmenu', e => e.preventDefault());
const MOVE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
addEventListener('keydown', e => { if (mode !== 'walk' || e.ctrlKey || e.metaKey || e.altKey) return; if (MOVE[e.key]) { e.preventDefault(); keys.add(e.key); aim = trip = null; } if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { const b = e.key === ' ' && !$('#play').hidden ? $('#play') : !$('#look').hidden ? $('#look') : !$('#play').hidden ? $('#play') : null; if (b) { e.preventDefault(); b.click(); } } });
addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => { keys.clear(); finger = null; });

// ---- puddles, mud and leaves ----
function jump() { if (leap || mode !== 'walk') return; leap = { at: 0, on: W.under(me.x, me.y) }; aim = trip = null; me.sitting = false; still = 0; }
function land_() {
  const on = leap.on; leap = null; me.air = 0; W.splash(me.x, me.y, 1, on === 'sand' ? 'sand' : on || 'leaves', calm); if (on === 'puddle') { plop(1.5); const was = me.mud; me.mud = Math.max(0, me.mud - .34); did('jump'); if (was > .1) { did('wash'); if (me.mud < .06) once('wash', HINT.wash); } } if (on === 'mud') { squelch(); me.mud = Math.min(1, me.mud + .3); me.tread = 1; did('squelch'); if (me.mud > .6) once('muddy', sky.is === 'sunny' ? HINT.caked : HINT.muddy); } if (on === 'leaves') { leaves(); did('kick'); } walk.mud = me.mud;
}
$('#play').onclick = () => { const i = atKerb(); if (zig.stage === 'ready') stepOut(); else if ($('#play').dataset.w === DOING[sky.is]?.[1]) doIt(); else if (walk.place === 'street' && i >= 0) askCars(i); else jump(); };

// On a rainy day it rains for most of the walk, with a dry spell or two to look at the puddles. On any other day it stays dry.
function weather(dt) {
  const q = (t * 3.1 + .12) % 1, want = sky.is === 'rainy' && t < .88 && q < .78 ? 1 : 0, was = wet; wet += Math.sign(want - wet) * Math.min(Math.abs(want - wet), dt * .22); me.hood = sky.is === 'rainy';
  if (was < .05 && wet >= .05 && want && strolled > 1) once('rain', HINT.rain); if (was > .1 && wet <= .1 && !want) once('dry', HINT.dry);
  for (const k of ['gust', 'peer', 'wave']) me[k] = Math.max(0, (me[k] || 0) - dt / 4);
}
// One thing to do that goes with the weather. It's offered when they've stopped, and then not again for a while.
const DOING = { sunny: ['shadow', 'Wave at your shadow'], windy: ['wind', 'Feel the wind'], frosty: ['breath', 'Breathe out'], foggy: ['peer', 'Peer through the fog'] };
function doIt() {
  const [id] = DOING[sky.is], now = performance.now(); doing = now; did(id); hint(HINT[id], 6000);
  if (id === 'shadow') me.wave = 1; if (id === 'peer') me.peer = 1; if (id === 'wind') { me.gust = 1; leaves(); air(3, 0); } if (id === 'breath') W.breathe(me.x + Math.cos(me.face) * 16, me.y - 74, Math.cos(me.face), calm);
}
const offers = () => DOING[sky.is] && still > 1.6 && t < .88 && !going_ && !leap && !zig.stage && (!doing || performance.now() - doing > 30000) && (!walk.did[DOING[sky.is][0]] || still > 5) ? DOING[sky.is][1] : '';

// ---- crossing the road ----
// stage: '' not crossing. 'wait' stood at the kerb while the cars stop. 'ready' safe to go. 'go' walking over.
const cars = traffic(places.street.crossings, places.street.wide), zig = { stage: '', i: null, side: 0, at: 0, told: 0 };
const atKerb = () => walk.place !== 'street' || zig.stage ? -1 : places.street.crossings.findIndex(q => Math.abs(q.x - me.x) < 115 && (Math.abs(me.y - KERB[0]) < 62 || Math.abs(me.y - KERB[1]) < 62));
function askCars(i, dragging) { // dragging: they got here by pulling towards the road, so let them keep hold
  const c = places.street.crossings[i]; zig.stage = 'wait'; zig.i = i; zig.at = 0; zig.side = me.y < 490 ? 0 : 1; zig.push = 0; aim = null; if (!dragging) { finger = null; keys.clear(); } me.sitting = false; me.want = zig.side ? -Math.PI / 2 : Math.PI / 2; tick(); hint(c.is === 'lights' ? HINT.red : HINT.zebra, 9000); }
// Nobody steps out until "Look both ways, and listen" has been said, whichever way they asked to cross.
const looked = () => zig.stage === 'ready' && zig.at > voiceLength(places.street.crossings[zig.i].is === 'lights' ? HINT.green : HINT.stopped);
function stepOut() { if (!looked()) return; zig.stage = 'go'; zig.at = 0; W.let(zig.i); hint(HINT.mid, 3600); }
function road(dt) { // comes back true while the crossing is doing the walking
  if (walk.place !== 'street') { if (zig.stage) { zig.stage = ''; zig.i = null; W.let(null); } return false; }
  const clear = cars.update(dt, zig.i, calm, W.view().W), c = places.street.crossings[zig.i]; zig.at += dt; zig.told -= dt;
  if (!zig.stage) { if (trip?.way.length && inRoad(trip.way[0][1])) { const i = atKerb(); if (i >= 0) askCars(i); } return false; }
  me.hold = ''; const x = c.x + (big.x <= me.x ? 24 : -24), want = finger ? spot(finger) : aim || (keys.size ? { x: me.x + (keys.has('ArrowRight') - keys.has('ArrowLeft')) * 90, y: me.y + (keys.has('ArrowDown') - keys.has('ArrowUp')) * 90 } : null); aim = null;
  // While they wait: pointing over the road means go, if it's safe. Pointing along the pavement means they've changed their mind.
  if (want && !trip && zig.stage !== 'go') { const over = zig.side ? want.y < KERB[1] - 6 : want.y > KERB[0] + 6; if (!over && Math.hypot(want.x - me.x, want.y - me.y) > 40) { zig.stage = ''; zig.i = null; aim = want; return false; } if (over) stepOut(); }
  if (zig.stage === 'wait') { if (clear && zig.at > 2.4) { zig.stage = 'ready'; zig.at = 0; hint(c.is === 'lights' ? HINT.green : HINT.stopped, 12000); } }
  if (zig.stage === 'ready') { if (trip) stepOut(); if (zig.stage === 'ready' && zig.at > 25) { zig.stage = ''; zig.i = null; } }
  const to = zig.stage === 'go' ? KERB[zig.side ? 0 : 1] + (zig.side ? -14 : 14) : KERB[zig.side], dx = x - me.x, dy = (zig.stage === 'go' && Math.abs(dx) > 6 && Math.abs(me.y - KERB[zig.side]) < 8 ? KERB[zig.side] : to) - me.y, d = Math.hypot(dx, dy), go = Math.min(d, 125 * dt);
  if (d > 1) { me.x += dx / d * go; me.y += dy / d * go; me.want = zig.stage === 'go' || d < 8 ? (zig.side ? -Math.PI / 2 : Math.PI / 2) : Math.atan2(dy, dx); me.phase += dt * 9.2; me.swing += (1 - me.swing) * Math.min(1, dt * 10); foot -= dt; if (foot <= 0) { foot = .36; step(); } } else { me.swing *= 1 - Math.min(1, dt * 9); me.want = zig.side ? -Math.PI / 2 : Math.PI / 2; }
  let turn = (me.want - me.face) % (Math.PI * 2); if (turn > Math.PI) turn -= Math.PI * 2; if (turn < -Math.PI) turn += Math.PI * 2; me.face += turn * Math.min(1, dt * (calm ? 30 : 9));
  if (zig.stage === 'go' && d < 3) { zig.stage = ''; zig.i = null; W.let(null); still = 0; zig.rest = performance.now() + 5000; if (trip) while (trip.way.length > 1 && (inRoad(trip.way[0][1]) || (trip.way[0][1] < 490) !== (me.y < 490))) trip.way.shift(); if (!walk.told.over) once('over', HINT.over); else if (!trip) $('#hintbox').hidden = true; }
  return !!zig.stage;
}
const voiceLength = s => 1.2 + s.length * .065;

let then = 0, foot = 0, beat = 0, chirp = 0, stuck = 0, kept = 0, drawn = false, side = 1, on = '';
// The second button: splashing, and the road.
function acts() {
  const i = atKerb(), c = places.street.crossings[i >= 0 ? i : zig.i ?? -1], fun = going_ ? '' : looked() ? 'Cross now' : zig.stage ? '' : walk.place === 'street' && i >= 0 && !trip && performance.now() > (zig.rest || 0) ? c.is === 'lights' ? 'Press the button' : 'Wait for the cars' : { puddle: 'Splash!', mud: 'Squelch!', leaves: 'Swish!' }[on] || ($('#look').hidden || !walk.did[DOING[sky.is]?.[0]] ? offers() : ''), P = $('#play'); if (zig.stage && !$('#look').hidden) { $('#look').hidden = true; $('#look').dataset.w = ''; }
  if ((P.dataset.w || '') !== fun) { if (!fun && document.activeElement === P) $('main').focus({ preventScroll: true }); P.dataset.w = P.textContent = fun; P.hidden = !fun; $('#acts').classList.toggle('stack', fun === 'Press the button' || fun === 'Wait for the cars'); if (fun === 'Press the button' || fun === 'Wait for the cars') once('kerb' + i, c.is === 'lights' ? HINT.press : HINT.zebra); }
}
const PACE = 118, NEAR = 42; // how far they stroll in a second, and how close a finger has to be for them to stop
function wander(dt, now) {
  weather(dt); if (going_) { me.swing *= .8; return; } follow(dt); if (road(dt)) { still = 0; acts(now); return; } if (leap) { leap.at += dt; me.air = Math.max(0, Math.sin(Math.min(1, leap.at / .56) * Math.PI)) * (look().wheels ? 16 : 50); if (leap.at >= .56) land_(); }
  if (finger) aim = spot(finger); if (trip && !leap) { const w = trip.way; while (w.length > 1 && Math.hypot(w[0][0] - me.x, w[0][1] - me.y) < 26) w.shift(); if (w.length) aim = { x: w[0][0], y: w[0][1] }; trip.at += dt; if (trip.at > 90) trip = null; } let dx = 0, dy = 0; if (!leap) { for (const q of keys) { dx += MOVE[q][0]; dy += MOVE[q][1]; } if (!dx && !dy && aim) { dx = aim.x - me.x; dy = aim.y - me.y; if (Math.hypot(dx, dy) < 9) { aim = null; dx = dy = 0; if (trip && !trip.next) arrived(); } } }
  // How fast: an easy stroll. With a finger held down, the further it is from the child the quicker they go, and close by they stop. They never set off or turn with a jerk.
  let far = Math.hypot(dx, dy); let moved = 0, pace = trip ? 150 : PACE;
  if (finger && aim) { const q = Math.max(0, Math.min(1, (far - NEAR) / 210)); pace = q ? 34 + (PACE - 34) * q : 0; if (!q) { far = dx = dy = 0; aim = null; } } else if (aim && !trip) pace = Math.min(PACE, 40 + far * 1.3);
  me.v = far ? (me.v || 0) + (pace - (me.v || 0)) * Math.min(1, dt * 5) : 0; if (far && finger && aim) { const l = me.lead && me.v > 40 ? me.lead : [dx / far, dy / far], m = Math.min(1, dt * 7), a = l[0] + (dx / far - l[0]) * m, b = l[1] + (dy / far - l[1]) * m, n = Math.hypot(a, b) || 1; me.lead = [a / n, b / n]; dx = me.lead[0] * far; dy = me.lead[1] * far; } else me.lead = null;
  if (far) { const go = Math.min(me.v * dt, aim ? far : 1e9), [x, y] = W.bump(me.x + dx / far * go, me.y + dy / far * go * .86); moved = Math.hypot(x - me.x, y - me.y); stuck = moved < go * .25 && me.v > 20 ? stuck + dt : 0; if (walk.place === 'street' && !trip && inRoad(me.y + dy / far * 16) && Math.abs(dy) > Math.abs(dx) * .4 && !leap) { const i = atKerb(); zig.push = (zig.push || 0) + dt; if (i >= 0) { if (zig.push > .7) askCars(i, true); } else if (zig.told <= 0) { zig.told = 24; hint(HINT.kerb, 9000); } } else zig.push = 0; if (stuck > .5) { aim = null; stuck = 0; if (trip) { const a = trip; if ((a.tries = (a.tries || 0) + 1) > 3) trip = null; else { lead(a.to, a.item); if (trip) trip.tries = a.tries; } } } if (far > 6 || keys.size) me.want = Math.atan2(dy, dx); me.x = x; me.y = y; }
  // turn round smoothly, the short way
  let turn = (me.want - me.face) % (Math.PI * 2); if (turn > Math.PI) turn -= Math.PI * 2; if (turn < -Math.PI) turn += Math.PI * 2; me.face += turn * Math.min(1, dt * (calm ? 30 : 9)); const was = on; on = W.under(me.x, me.y);
  const stepping = 3.4 + (me.v || 0) * .034; if (moved > .05) { still = 0; sought = ''; me.sitting = false; me.hold = ''; strolled += dt; me.phase += dt * stepping; me.swing += (1 - me.swing) * Math.min(1, dt * 10); foot -= dt; beat -= dt; if (beat <= 0) beat = stride(t);
    if (foot <= 0) { foot = 3.13 / stepping; side = -side; if (on === 'puddle') { plop(.45); W.splash(me.x, me.y, .25, 'puddle', calm); me.mud = Math.max(0, me.mud - .05); } else if (on === 'mud') { squelch(); me.mud = Math.min(1, me.mud + .07); me.tread = 1; if (!calm) W.splash(me.x, me.y, .1, 'mud', calm); } else if (on === 'leaves') { leaves(); W.splash(me.x, me.y, .25, 'leaves', calm); did('kick'); } else step(); if (on === 'puddle') me.tread = Math.max(me.tread, .35); if (sky.is === 'snowy' && !on) { W.print(me.x, me.y, me.face, side, .9); if ((walk.steps = (walk.steps || 0) + 1) > 5) { did('tracks'); once('snow', HINT.snow); } } else if (!on && me.tread > .08) { W.print(me.x, me.y, me.face, side, me.tread); me.tread *= .93; } walk.mud = me.mud; } }
  else { still += dt; me.swing *= 1 - Math.min(1, dt * 9); beat = Math.min(beat, .12); if (still > 11 && !me.sitting && !on && wet < .2) me.sitting = true; }
  if (on !== was && on && strolled > 1) once(on, { puddle: HINT.puddle, mud: HINT.mud, leaves: HINT.leaves, ice: HINT.ice }[on] || ''); if (on === 'sand') walk.told.sand = 1;
  // standing still is when everything else speaks up
  chirp -= dt; if (still > 2 && chirp <= 0) { chirp = 5 + Math.random() * 5; const near = W.day.filter(a => W.seen(a) && calls[byId[a.id].call]).map(a => [Math.hypot(a.x - me.x, a.y - me.y), a]).filter(q => q[0] < 1000); if (near.length) { const [d, a] = near[Math.floor(Math.random() * near.length)]; call(byId[a.id].call, Math.max(.12, .7 - d / 1400)); } }
  W.settle(me, t, dt, still, wet); if (strolled > 2 && walk.place === 'park' && W.wetness(me.x, me.y) > .6) once('pond', sky.is === 'frosty' || sky.is === 'snowy' ? HINT.pondice : HINT.pond); if (strolled > 12 && walk.place === 'woods' && sky.is === 'windy') once('gusts', HINT.gusts);
  const hidden = W.day.find(a => a.shy && a.shown < .1 && t >= a.from && Math.hypot(a.x - me.x, a.y - me.y) < 300); if (hidden && strolled > 6 && !walk.told[hidden.id]) { walk.told[hidden.id] = 1; leaves(); if (!once('shy', HINT.shy)) hint(HINT.rustle, 4000); }
  if (strolled > 9) once('touch', HINT.touch); if (strolled > 30) once('signs', HINT.signs); if (t > .5) once('dusk', HINT.dusk); if (t > .93) once('late', HINT.late);
  const a = button(), word = a && still > .25 ? a.id === 'rain' ? 'Listen to the rain' : /Birds|Animals|Bugs/.test(byId[a.id].group) ? 'Who\'s this?' : 'What\'s this?' : '', L = $('#look'); if ((L.dataset.w || '') !== word) { if (!word && document.activeElement === L) $('main').focus({ preventScroll: true }); L.dataset.w = word; L.innerHTML = word && icon(a.id === 'rain' ? 'ear' : 'look') + word; L.hidden = !word; if (word) loud(a.id === 'rain' ? 'It\'s raining. Press Enter to listen.' : 'You\'re next to something. Press Enter to look.'); }
  if (a && word && a.id !== 'rain' && !me.sitting) { me.want = Math.atan2(a.y - me.y, a.x - me.x); me.hold = on ? '' : byId[a.id].group === 'Birds' ? 'eyes' : /Bugs|Plants|Mushrooms|Berries/.test(byId[a.id].group) ? 'lens' : ''; } else if (!word) me.hold = '';
  acts(now);
  if (now - kept > 1900) { Object.assign(walk, { x: Math.round(me.x), y: Math.round(onPath(me.y)), face: +me.want.toFixed(2), t }); keep(); air(sky.is === 'windy' ? 1.9 + (me.gust || 0) : sky.is === 'snowy' || sky.is === 'foggy' ? .15 : .5 + t * .3, W.wetness(me.x, me.y)); rainfall(wet); }
  const exit = !leap && leaving(walk.place, me.x, me.y); if (exit && moved > .05 && (!trip || trip.next === exit.to)) { const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[exit.side]; if (Math.cos(me.want) * d[0] + Math.sin(me.want) * d[1] > .3) travel(exit.to); }
  if (t >= 1 && !going_) home();
}
function frame(now) {
  requestAnimationFrame(frame); const real_ = Math.min(5, (now - then) / 1000 || 0), dt = Math.min(.05, real_); then = now; const v = W.view();
  if (walk && ['walk', 'page', 'close', 'book', 'list', 'card', 'sure'].includes(mode)) { t = Math.min(1, t + real_ / (save.minutes * 60)); walk.secs = (walk.secs || 0) + real_; } // by the clock, even on a slow tablet
  if (mode === 'walk') wander(dt, now); if (walk && save.walk === walk && now - kept > 2000) { kept = now; walk.t = t; keep(); }
  const p = W.place, WIDE = p.wide, px = me.x, wx = Math.max(-40, Math.min(WIDE + 40 - v.W, px - v.W / 2)), wy = Math.min(p.deep + 70 - v.H, me.y - v.H * lift), jump = mode === 'title' || Math.hypot(wx - cam.x, wy - cam.y) > v.H; cam.x = v.W > WIDE ? (WIDE - v.W) / 2 : jump ? wx : cam.x + (wx - cam.x) * Math.min(1, dt * 3); cam.y = jump ? wy : cam.y + (wy - cam.y) * Math.min(1, dt * 3);
  // Where their finger is. Before the first walk, the same mark slides along by itself to show them how.
  const glide = (clockNow() * .4) % 1, spotAt = mode !== 'walk' || going_ ? null : finger ? spot(finger) : walk.teach && strolled < .6 && !trip ? { x: me.x + 50 + (calm ? .6 : glide) * 190, y: me.y + 26, a: calm ? 1 : Math.sin(glide * Math.PI) } : null;
  if (mode === 'title' || mode === 'walk' || !drawn) { drawn = true; W.draw({ cam, gust: me.gust, peer: me.peer, wave: me.wave, out: mode === 'walk' && !going_, spot: spotAt, t, me, look: look(), calm, hide: mode === 'title' && night(), rain: wet, cars: cars.all, asked: zig.i, green: zig.stage === 'ready' || zig.stage === 'go' ? zig.i : null, big: mode === 'title' && night() ? null : big }, now); }
}
addEventListener('resize', () => { W.size(); if (!$('#title').hidden) stand(); drawn = false; }); document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); keys.clear(); finger = null; if (walk && save.walk === walk) { walk.t = t; keep(); } } else newDay(); });
// A page can be left open all night. In the morning it's a new day, with a new walk.
let today_ = day(); function newDay() { if (today_ === day()) return; if (mode === 'title' || (walk && walk.day !== day() && document.visibilityState === 'visible' && mode !== 'adult')) { today_ = day(); title(); } } setInterval(() => mode === 'title' && newDay(), 60000);
sounds(); title(); loaded.then(async () => { if (save.near === 'yes') await nearby(false); else if (mode === 'title') weatherNow(); }); document.fonts?.ready.then(() => mode === 'title' && stand()); requestAnimationFrame(frame);
