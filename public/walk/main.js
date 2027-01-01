// The Walk: pick a hunting list, wander between five places, and get your hands on things. There are no points. It gets dark and you go home.
import { finds, byId, feelings, windows, seasonNow } from './finds.js';
import { HINT, LINE, LIST, PLACE, aboutLines, factLines, whereLines, findLine } from './words.js';
import { pic } from './art.js';
import { world, plan } from './world.js';
import { places, START, arrive, leaving } from './places.js';
import { lists, item, whereNow } from './lists.js';
import { looks, child } from './child.js';
import { closer } from './closer.js';
import { tone } from './palette.js';
import { wake, setOn, say, again, hush, ready, step, stride, air, leaves, call, calls, place as tune, plop, squelch, patter, rainfall, tick } from './sound.js';

const $ = s => document.querySelector(s), KEY = 'the-walk-1', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const MINUTES = 15; // how long it takes to get dark
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// Saved on this device only. found: { robin: { n: times met, real: [{ day, felt }] } }
let save = { look: 0, sound: true, music: true, voice: true, found: {}, walk: null, last: '', season: '' };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (save.walk?.v !== 3) save.walk = null; // walks from before there were five places
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const season = () => save.season || seasonNow(), look = () => looks[save.look] || looks[0], night = () => save.last === day(), going = () => save.walk && save.walk.day === day() && save.walk.season === season();
const real = id => !!save.found[id]?.real?.length, met = () => finds.filter(f => save.found[f.id]), where = f => whereLines(f, season()).join(' ');

const W = world($('#land')); let mode = 'title', walk = null, t = 0, game = null, helpT, hintT, lift = .56;
const me = { ...START, want: START.face, phase: 0, swing: 0, sitting: false, mud: 0, tread: 0, air: 0, hold: '', hood: false }, keys = new Set(), cam = { x: 0, y: 0 }; let aim = null, finger = null, still = 0, strolled = 0, toy = null, leap = null, wet = 0, going_ = false;
const clockNow = () => calm ? 0 : performance.now() / 1000, here = () => places[walk?.place || START.place];

// ---- panels ----
const PANELS = ['close', 'page', 'card', 'book', 'adult', 'kit', 'list'], X = '<svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20"/></svg>';
const show = id => { for (const s of PANELS) $('#' + s).hidden = s !== id; $('main').inert = !!id; aim = finger = null; keys.clear(); if (id) { const e = $('#' + id); e.scrollTop = 0; (id === 'close' ? $('#stage') : id === 'page' ? e.querySelector('h2') : e.querySelector('.main') || e.querySelector('button'))?.focus({ preventScroll: true }); } };
const hint = (words, ms = 7000) => { clearTimeout(hintT); $('#hint').textContent = words; if (words) { say(words); hintT = setTimeout(() => { $('#hint').textContent = ''; }, ms); } };
const speaker = '<button class="round again" aria-label="Say it again"><svg viewBox="0 0 24 24"><path d="M4 9.5V14.5H8L13 19V5L8 9.5ZM16 9Q18 12 16 15M18.5 6.5Q22 12 18.5 17.5"/></svg></button>';
document.addEventListener('click', e => { if (e.target.closest('.again')) again(); });
document.addEventListener('pointerdown', () => wake(), true); document.addEventListener('keydown', e => { wake(); if (e.key === 'Tab') document.body.classList.add('kb'); }, true);

// ---- the front page ----
function title() {
  mode = 'title'; hush(); show(''); walk = null; const dark = night(); $('#hud').hidden = $('#homeb').hidden = true; $('#title').hidden = false; $('#title').classList.toggle('night', dark); $('#who').hidden = dark; air(.3, 0); rainfall(0); toy = leap = null; wet = 0;
  Object.assign(me, START, { want: START.face, swing: 0, sitting: false, mud: 0, air: 0, hold: '', hood: false }); t = dark ? 1 : going() ? save.walk.t : 0; W.go(START.place, []);
  $('#today').textContent = dark ? 'It\'s night outside. The owls are up, and everyone else is asleep.' : { winter: 'It\'s a cold, quiet day.', spring: 'It\'s spring. Things are waking up.', summer: 'It\'s a warm summer\'s day.', autumn: 'The leaves are coming down.' }[season()];
  $('#go').textContent = dark ? 'My notebook' : going() ? 'Carry on' : 'Go for a walk'; stand();
}
const stand = () => { lift = ($(night() ? '#go' : '#who').getBoundingClientRect().top - 26) / innerHeight; };
$('#who').innerHTML = looks.map((_, i) => `<button role="radio" aria-label="Child ${i + 1}"><canvas width="162" height="186"></canvas></button>`).join('');
function faces() { [...$('#who').children].forEach((b, i) => { b.setAttribute('aria-checked', i === save.look); const c = b.firstChild.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 162, 186); c.setTransform(2.94, 0, 0, 2.94, 79, 420); child(c, looks[i], { face: 1.1, cold: ['winter', 'autumn'].includes(season()) }); }); }
$('#who').addEventListener('click', e => { const i = [...$('#who').children].indexOf(e.target.closest('button')); if (i >= 0) { save.look = i; keep(); faces(); } });
$('#go').onclick = () => { if (night()) return book(); if (!going() && met().some(f => !real(f.id))) book(true); else if (going()) setOff(); else kit(); };
// ---- getting ready: pick a list ----
const fresh = () => ({ v: 3, day: day(), season: season(), seed: Math.floor(Math.random() * 1e6), ...START, t: 0, met: [], did: {}, ticks: [], been: [], told: {}, mud: 0, den: false, list: '' });
const allLists = w => lists(w.season, w.seed), mine = () => walk?.list && allLists(walk).find(l => l.id === walk.list) || null, got = it => it.does ? !!walk.did[it.id] : walk.met.includes(it.id), toTick = () => (mine()?.items || []).filter(i => got(i) && !walk.ticks.includes(i.id));
const KIT = { lens: '<svg viewBox="0 0 100 100"><path d="M64 64L90 90" stroke="#a06a38" stroke-width="13" stroke-linecap="round"/><circle cx="42" cy="42" r="30" fill="#dcebee" stroke="#4a4a52" stroke-width="8"/><path d="M26 38Q30 24 44 24" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>', eyes: '<svg viewBox="0 0 100 100"><path d="M20 26H42V44H58V26H80L92 72A16 16 0 0 1 60 76L58 58H42L40 76A16 16 0 0 1 8 72Z" fill="#4a4a52"/><circle cx="24" cy="74" r="11" fill="#c9e0e6"/><circle cx="76" cy="74" r="11" fill="#c9e0e6"/></svg>', clip: '<svg viewBox="0 0 100 100"><rect x="16" y="12" width="68" height="80" rx="8" fill="#a06a38"/><rect x="24" y="24" width="52" height="60" fill="#fbf9f2"/><rect x="36" y="6" width="28" height="16" rx="5" fill="#8a929a"/><path d="M32 40L37 45L45 35M32 60L37 65L45 55M52 41H68M52 61H68" stroke="#56705f" stroke-width="5" fill="none" stroke-linecap="round"/></svg>' };
function kit() {
  mode = 'kit'; const next = fresh(), el = $('#kit');
  el.innerHTML = `<div class="sheet"><div class="tools">${KIT.lens}${KIT.eyes}${KIT.clip}</div><h2>${LIST.pick}</h2><div class="choose">${allLists(next).map(l => `<button data-id="${l.id}"><span>${l.items.slice(0, 3).map(i => pic(i.pic)).join('')}</span><b>${l.name}</b></button>`).join('')}</div><div class="row">${speaker}<button class="plain" id="nolist">No list, just a wander</button></div></div>`;
  const off = id => { next.list = id; save.walk = next; save.last = ''; setOff(true); }; el.querySelector('.choose').onclick = e => { const b = e.target.closest('button'); if (b) off(b.dataset.id); }; $('#nolist').onclick = () => off(''); show('kit'); say(LIST.pick);
}
function setOff(isNew) {
  walk = save.walk; keep(); me.x = walk.x; me.y = walk.y; me.face = me.want = walk.face ?? START.face; me.mud = walk.mud || 0; t = walk.t; still = 0; mode = 'walk'; show(''); $('#title').hidden = true; $('#hud').hidden = $('#homeb').hidden = false; $('#look').hidden = $('#play').hidden = true; enter(walk.place);
  if (isNew && walk.list) { $('#hint').textContent = HINT.first; say([LIST.kit, HINT.first]); clearTimeout(hintT); hintT = setTimeout(() => { $('#hint').textContent = ''; }, 11000); } else hint(isNew ? HINT.first : HINT.back); ready([HINT.shy, HINT.touch, HINT.puddle]); clip();
}
const once = (name, words) => { if (walk.told[name]) return false; walk.told[name] = 1; hint(words); return true; };
// ---- going from one place to another ----
function enter(name) { walk.place = name; W.go(name, plan(name, walk.season, walk.seed)); tune(places[name].tune); lift = places[name].lift; if (!walk.been.includes(name)) walk.been.push(name); aim = finger = null; toy = leap = null; me.air = 0; drawn = false; }
function travel(to) {
  const from = walk.place; going_ = true; hush(); $('#look').hidden = $('#play').hidden = true; $('#look').textContent = $('#play').textContent = ''; $('#hint').textContent = ''; const v = $('#veil'); v.textContent = places[to].name; v.classList.add('on');
  setTimeout(() => { if (!walk) return; const q = arrive(to, from), first = !walk.been.includes(to); enter(to); Object.assign(me, { x: q.x, y: q.y, face: q.face, want: q.face, swing: 0 }); Object.assign(walk, { x: q.x, y: q.y, face: q.face }); keep(); cam.x = -1e6; if (first) say(PLACE[to]); setTimeout(() => { v.classList.remove('on'); going_ = false; if (first) { $('#hint').textContent = PLACE[to]; clearTimeout(hintT); hintT = setTimeout(() => { $('#hint').textContent = ''; }, 7000); } }, calm ? 300 : 900); }, calm ? 50 : 650);
}

// ---- meeting something: it fills the screen ----
const BACK = { robin: '#c3d3cf', blackbird: '#d6d2bb', greattit: '#c6d6dd', parakeet: '#cbdbd9', owl: '#a9afc4', mallard: '#b7d0d4', heron: '#c9d8d6', frog: '#c9d6ba', squirrel: '#d9d3bf', fox: '#cfcfbd', hedgehog: '#d6cbb4', woodlouse: '#d5cabb', worm: '#dccdb9', snail: '#d3d9c2', ladybird: '#cddcc0', bumblebee: '#dad6ea', plane: '#d3dcd6', chestnut: '#dde0c6', pigeon: '#d6d3cc', sparrow: '#ccd6c3', magpie: '#ccd8c8', coot: '#c6d9dd', kingfisher: '#d3ddcb', woodpecker: '#cfdac0', spider: '#a9b8b2', ants: '#dccfb8', masonbee: '#d9dccb', dragonfly: '#cbdcd2', pondskater: '#c6dbe0', stagbeetle: '#d9cfae', butterfly: '#cfdcc2', bat: '#aab0c6', dandelion: '#c4d6dd', daisy: '#c9dcd6', bluebell: '#d3dfc4', moss: '#d9d6cc', oak: '#d6deca', sycamore: '#d2dfe2', rowan: '#d3dfe0', bramble: '#dadfcb', holly: '#dcdcd2', willow: '#cbdde0', flyagaric: '#cfd9bf', puffball: '#c6cca8', turkeytail: '#cdd4b8', puddle: '#cfd6d2', mud: '#cfd8b8', rain: '#dfe4e6' };
const button = () => { if (mode !== 'walk' || going_ || toy || leap || aim || finger) return null; return W.closest(me.x, me.y, 190, clockNow()) || (wet > .6 && still > 1.2 ? { id: 'rain' } : null); };
$('#look').onclick = () => { const a = button(); if (a) meet(a.id); };
function meet(id) { const got = save.found[id] ||= { n: 0, real: [] }; got.n++; if (!walk.met.includes(id)) walk.met.push(id); walk.x = me.x; walk.y = me.y; keep(); clip(); page(byId[id], 'park'); }
function page(f, from, quiet) {
  mode = 'page'; $('#hint').textContent = ''; const el = $('#page'), r = save.found[f.id]?.real?.at(-1), sub = 'living'; el.style.setProperty('--back', tone(BACK[f.id], sub));
  const seenLine = r ? `You saw one on ${new Date(r.day + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.${r.felt ? ` You said it was ${r.felt.toLowerCase()}.` : ''}` : '';
  el.innerHTML = `<button class="round back" aria-label="${from === 'park' ? 'Back to the walk' : 'Back to my notebook'}">${X}</button><div class="big">${pic(f.id)}</div><div class="words"><div class="name"><h2 tabindex="-1">${f.name}</h2>${speaker}</div><div class="row">${from === 'park' && toTick().some(i => i.id === f.id) ? '<button class="main tickit" id="pt"><svg viewBox="0 0 24 24"><path d="M4 13L10 19L20 5"/></svg>Tick it off</button>' : ''}${from === 'park' && f.closer ? `<button class="main" id="pc">${f.closer}</button>` : ''}${f.call ? '<button class="soft" id="ph">Hear it</button>' : ''}${from === 'book' ? r ? '<button class="plain" id="pu">I haven\'t really seen it</button>' : '<button class="main" id="ps">I saw a real one</button>' : ''}</div>
    ${f.facts.map(([a, b]) => `<button class="fact"><b>${a}</b><span>${b}</span></button>`).join('')}<button class="fact outside"><b>To find a real one</b><span>${where(f)}</span></button>${seenLine ? `<p class="saw">${seenLine}</p>` : ''}</div>`;
  const leave = () => { hush(); if (from === 'park') { mode = 'walk'; show(''); still = 0; } else book(); };
  el.querySelector('.back').onclick = leave; el.querySelectorAll('.fact').forEach((b, i) => { b.onclick = () => say(f.facts[i] ? factLines(f.facts[i]) : [LINE.find, ...whereLines(f, season())]); });
  if ($('#pt')) $('#pt').onclick = () => clipboard(() => page(f, from, true), f.id);
  if ($('#pc')) $('#pc').onclick = () => closerLook(f); if ($('#ph')) $('#ph').onclick = () => { hush(); call(f.call, 1); };
  if ($('#ps')) $('#ps').onclick = () => saw(f); if ($('#pu')) $('#pu').onclick = () => { save.found[f.id].real = []; keep(); page(f, from, true); };
  show('page'); page.leave = leave; if (!quiet) say(aboutLines(f));
}
function closerLook(f, after = () => page(f, 'park', true)) {
  mode = 'close'; show('close'); $('#help').hidden = true; clearTimeout(helpT); helpT = setTimeout(() => { $('#help').hidden = false; }, 14000);
  const back = () => { clearTimeout(helpT); game = null; after(); };
  game = closer($('#stage'), f.id, { season: season(), calm, tell: w => { $('#task').textContent = w; say(w); }, done: () => { if (f.made) f.made(); back(); } }); closerLook.leave = () => { game?.clean(); hush(); back(); };
}
$('#help').onclick = () => game?.help(); $('#leave').onclick = () => closerLook.leave();
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (mode === 'page') page.leave(); else if (mode === 'close') closerLook.leave(); else if (mode === 'list') clipboard.leave(); });

// ---- the clipboard ----
const clip = () => { const l = walk && mine(); $('#listb').hidden = !l; $('#listb').classList.toggle('ready', !!l && toTick().length > 0); };
function did(what) { if (walk.did[what]) return; walk.did[what] = 1; keep(); clip(); if (mine()?.items.some(i => i.id === what)) setTimeout(() => mode === 'walk' && once('ticked', HINT.ticked), 1600); }
const TICK = '<svg viewBox="0 0 60 60"><path class="t" d="M12 32L26 47L52 10"/></svg>';
function clipboard(leave, fresh_) {
  const l = mine(); if (!l) return leave(); mode = 'list'; $('#hint').textContent = ''; const el = $('#list'); clipboard.leave = () => { hush(); leave(); }; clearTimeout(clipboard.t);
  el.innerHTML = `<div class="board"><div class="clamp"></div><div class="paper"><h2>${l.name}</h2><p id="lw" role="status"></p><ol>${l.items.map(i => `<li><button data-id="${i.id}" class="${walk.ticks.includes(i.id) ? 'done' : got(i) ? 'ready' : ''}" aria-pressed="${walk.ticks.includes(i.id)}"><span class="boxy">${TICK}</span><span class="nm">${i.name}</span>${pic(i.pic, walk.ticks.includes(i.id) ? '' : 'pencil')}</button></li>`).join('')}</ol><div class="row"><button class="main" id="lback">Back to the walk</button></div></div></div>`;
  const tell = w => { $('#lw').textContent = w; say(w); }; $('#lback').onclick = clipboard.leave;
  el.querySelector('ol').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = l.items.find(q => q.id === b.dataset.id); if (walk.ticks.includes(i.id)) return;
    if (got(i)) { walk.ticks.push(i.id); keep(); clip(); tick(); b.className = 'done fresh'; b.setAttribute('aria-pressed', true); b.querySelector('svg.pencil')?.classList.remove('pencil'); $('#lw').textContent = ''; if (l.items.every(q => walk.ticks.includes(q.id))) setTimeout(() => mode === 'list' && tell(LIST.all), 900); return; }
    if (i.id === 'rain') return tell(LIST.wet); const f = byId[i.id], w = whereNow(i, walk.season, walk.seed); if (f?.from && t < f.from) return tell(LIST.dark); if (w.length) tell(LIST[w.includes(walk.place) ? walk.place : w[0]]); };
  show('list'); if (fresh_ || toTick().length) tell(LIST.tick);
}
$('#listb').onclick = () => { if (mode === 'walk' && !going_) clipboard(() => { mode = 'walk'; show(''); still = 0; }); };

// ---- home ----
function print(l, seasonIs) { // a real hunting list, on real paper
  $('#print').innerHTML = `<h1>${l.name}</h1><p>A hunting list for outside. Take a pencil, go slowly, and tick what you see.</p><ol>${l.items.map(i => `<li><i></i>${pic(i.pic, 'pencil')}<div><b>${i.name}</b><span>${i.does ? '' : whereLines(byId[i.id], seasonIs).join(' ')}</span></div></li>`).join('')}</ol><p>Something that isn't on the list:</p><p class="line"></p><p class="small">Look closely and be gentle. Put logs back how you found them. Leave mushrooms and berries where they are. Stay near your grown-up, and wash your hands after.</p>`; window.print();
}
function home() {
  const listed = mine(), got = walk.met.map(id => byId[id]), want = got.find(f => !real(f.id)) || got[0]; mode = 'home'; $('#hint').textContent = ''; save.last = day(); save.walk = null; keep(); W.go(START.place, []); air(.2, 0); rainfall(0); $('#listb').hidden = true;
  const h = t > .8 ? LINE.dark : LINE.home, line = want ? findLine(want) : LINE.none, out = windows[new Date().getDate() % windows.length];
  const el = $('#card'); el.innerHTML = `<div class="sheet">${want ? `<div class="pic">${pic(want.id, real(want.id) ? '' : 'pencil')}</div>` : ''}<h2>${h}</h2><p>${line}</p><div class="out"><p>${want ? where(want) : LINE.look}</p></div><p>${out}</p><div class="row">${speaker}<button class="main">The end</button>${listed && self === top ? '<button class="plain" id="pr">Print my list, for outside</button>' : ''}</div></div>`; if ($('#pr')) $('#pr').onclick = () => print(listed, walk.season);
  el.querySelector('.main').onclick = title; show('card'); say([h, line, ...(want ? whereLines(want, season()) : [LINE.look]), out]);
}
let sure = 0; $('#homeb').onclick = () => { if (mode !== 'walk') return; if (performance.now() - sure < 7000) return home(); sure = performance.now(); hint(HINT.home); };

// ---- the notebook: only ever what they've met, with no gaps to fill ----
function book(asking = false) {
  if (walk && !asking) book.from = 'walk'; else if (!walk) book.from = 'title'; mode = 'book'; const list = asking ? met().filter(f => !real(f.id)) : met(), el = $('#book'), ask = LINE.ask;
  el.innerHTML = `<div class="top"><h2>${asking ? 'Before we go' : 'My notebook'}</h2><button class="plain">${asking ? 'Not yet' : 'Close'}</button></div><p class="ask">${asking ? ask : list.length ? 'These are pencil sketches. When you see the real thing outside, come back and colour it in.' : 'Nothing here yet. Whatever you meet on a walk gets drawn in here.'}</p><div class="pages">${list.map(f => `<button data-id="${f.id}">${pic(f.id, real(f.id) ? '' : 'pencil')}<span>${f.name}</span></button>`).join('')}</div>`;
  el.querySelector('.top button').onclick = () => { hush(); if (asking) return kit(); if (book.from === 'walk') { mode = 'walk'; show(''); } else title(); };
  el.querySelector('.pages').onclick = e => { const id = e.target.closest('[data-id]')?.dataset.id; if (id) asking ? saw(byId[id], () => met().some(f => !real(f.id)) ? book(true) : kit()) : page(byId[id], 'book'); };
  show('book'); if (asking) say(ask);
}
function saw(f, next = () => page(f, 'book', true)) { // colour comes from outside
  const got = save.found[f.id]; got.real.push({ day: day(), felt: '' }); keep(); mode = 'card'; const el = $('#card');
  el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, 'pencil')}<div class="flood">${pic(f.id)}</div></div><h2>What was it like?</h2><div class="feel">${feelings.map(w => `<button>${w}</button>`).join('')}</div><div class="row">${speaker}<button class="plain" id="no">Oh, I haven't seen one</button></div></div>`;
  el.querySelector('.feel').onclick = e => { const b = e.target.closest('button'); if (!b) return; got.real.at(-1).felt = b.textContent; keep(); next(); }; $('#no').onclick = () => { got.real.pop(); keep(); book(); }; show('card'); say(LINE.like);
}
$('#bookb').onclick = () => { if (mode === 'walk' || mode === 'title') { $('#hint').textContent = ''; book(); } };
const sounds = () => { setOn({ sound: save.sound, music: save.music, voice: save.voice }); $('#soundb').setAttribute('aria-pressed', save.sound); };
$('#soundb').onclick = () => { save.sound = !save.sound; keep(); sounds(); };

// ---- for grown-ups ----
function adult() {
  mode = 'adult'; const el = $('#adult');
  el.innerHTML = `<div class="top"><h2>For grown-ups</h2><button class="plain" id="ax">Close</button></div><div class="sheet text">
    <p>The Walk is for children of about 5 to 7. It has one aim: to help your child notice more when they're really outside.</p>
    <p>They pick a hunting list, pack a magnifying glass and binoculars, and set off. There are five places to walk between: a street, a park, a playground, a canal and some woods. Touch something and it fills the screen, with its name and a few facts read aloud. Everything also has something to do: lift the log, bury the acorn, drum like a woodpecker, find out what floats.</p>
    <p>It rains on most walks, and that's the good bit. There are puddles to jump in and mud to squelch through, and worms come up to the top.</p>
    <h3>Will it hook them?</h3>
    <p>We've tried hard to make sure it doesn't. Games get moreish through surprise rewards, points, streaks and a next level that never ends. There are none of those here. Your child ticks their own list, and a list with gaps is fine. The colours are soft and very little moves. It gets dark after about ${MINUTES} minutes, everyone goes home, and that's it for the day.</p>
    <h3>Take the list outside</h3>
    <p>This is the part that matters most. Print a list, find a pencil, and do it for real.</p>
    <div class="row" id="prints">${lists(season(), 1).map(l => `<button class="plain" data-id="${l.id}">${l.name}</button>`).join('')}</div>
    <h3>The music</h3>
    <p>Your child's footsteps play it. It's Bach in the street, the park and the woods, Pachelbel by the canal, and Satie in the evening. When they stop, the music stops too, and they can hear what's around them.</p>
    <p><label class="tickbox"><input type="checkbox" id="m1"> Music</label><label class="tickbox"><input type="checkbox" id="m2"> Reading aloud</label></p>
    <h3>Getting the most out of it</h3>
    <p>Sit with them if you can, and ask what they think is under the log. Then look for one of the things next time you're out, even if it's only on the way to school. Sketches in the notebook turn to colour once they've seen a real one. We take their word for it.</p>
    <p>It works best in the daytime. Keep the hour before bed free of screens, and try not to use it to stop a meltdown. A cuddle and a quiet spot do that job better.</p>
    <h3>When you're outside</h3>
    <p>Look closely, put logs back how you found them, stay beside your child near water, and wash hands afterwards. Look at mushrooms and berries, and leave them where they are. Some are poisonous. Holly berries and conkers can make a child ill too.</p>
    <h3>Another walk today</h3>
    <form id="gate"><label for="sum">What is 7 times 8?</label><input id="sum" inputmode="numeric" autocomplete="off"><button class="plain">Start again</button></form><p id="gatemsg" role="status"></p>
    <h3>Season</h3>
    <p><label for="season">The walk follows the time of year. You can change it here.</label></p>
    <select id="season"><option value="">Match today</option>${['winter', 'spring', 'summer', 'autumn'].map(s => `<option value="${s}">${s[0].toUpperCase() + s.slice(1)}</option>`).join('')}</select>
    <h3>What it keeps</h3>
    <p>There are no accounts or adverts, and nothing to buy. The notebook is saved in this browser on this device and isn't sent anywhere.</p>
    <p>The voice is a computer one, recorded in advance. The music and the bird calls are made on the device.</p>
    <button class="plain" id="wipe">Empty the notebook</button></div>`;
  $('#season').value = save.season;
  for (const [id, n] of [['m1', 'music'], ['m2', 'voice']]) { $('#' + id).checked = save[n]; $('#' + id).onchange = e => { save[n] = e.target.checked; keep(); sounds(); }; }
  $('#ax').onclick = title; if (self !== top) $('#prints').outerHTML = '<p>Printing works once the game is on a web page of its own.</p>'; else $('#prints').onclick = e => { const l = lists(season(), Math.floor(Math.random() * 1e6)).find(q => q.id === e.target.dataset.id); if (l) print(l, season()); }; $('#season').onchange = e => { save.season = e.target.value; save.walk = null; keep(); W.size(season()); W.go(START.place, []); faces(); };
  $('#gate').onsubmit = e => { e.preventDefault(); if ($('#sum').value.trim() === '56') { save.last = ''; save.walk = null; keep(); title(); } else $('#gatemsg').textContent = 'That\'s not it. Have another go.'; };
  let certain = false; $('#wipe').onclick = e => { if (!certain) { certain = true; e.target.textContent = 'Tap again to empty it for good'; return; } save.found = {}; save.walk = null; save.last = ''; keep(); title(); };
  show('adult');
}
$('#grown').onclick = adult;

// ---- wandering: touch where you want to go, hold to keep going, or use the arrow keys ----
const land = $('#land'), spot = p => { const v = W.view(); return { x: cam.x + p.x / v.u, y: cam.y + p.y / v.u }; }; let tapped = null;
land.addEventListener('pointerdown', e => { if (mode !== 'walk' || finger || !e.isPrimary || going_) return; if (toy) { getOff(); return; } const a = W.hit(e.clientX, e.clientY, cam, calm ? 0 : performance.now() / 1000); tapped = a?.id || null; if (a) return; finger = { x: e.clientX, y: e.clientY }; aim = spot(finger); });
addEventListener('pointermove', e => { if (finger && e.isPrimary) finger = { x: e.clientX, y: e.clientY }; }); addEventListener('pointerup', () => { finger = null; }); addEventListener('pointercancel', () => { finger = null; tapped = null; });
land.addEventListener('click', () => { if (mode === 'walk' && tapped) { const id = tapped; tapped = null; meet(id); } }); land.addEventListener('contextmenu', e => e.preventDefault());
const MOVE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] };
addEventListener('keydown', e => { if (mode !== 'walk') return; if (MOVE[e.key]) { e.preventDefault(); keys.add(e.key); aim = null; } if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { const b = e.key === ' ' && !$('#play').hidden ? $('#play') : !$('#look').hidden ? $('#look') : !$('#play').hidden ? $('#play') : null; if (b) { e.preventDefault(); b.click(); } } });
addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => { keys.clear(); finger = null; });

// ---- puddles, mud, leaves, the swing and the slide ----
function jump() { if (leap || toy || mode !== 'walk') return; leap = { at: 0, on: W.under(me.x, me.y) }; aim = null; me.sitting = false; still = 0; }
function land_() {
  const on = leap.on; leap = null; me.air = 0; W.splash(me.x, me.y, 1, on === 'sand' ? 'sand' : on || 'leaves', calm); if (on === 'puddle') { plop(1.5); const was = me.mud; me.mud = Math.max(0, me.mud - .34); did('jump'); if (was > .1 && me.mud < .06) { did('wash'); once('wash', HINT.wash); } } if (on === 'mud') { squelch(); me.mud = Math.min(1, me.mud + .3); me.tread = 1; did('squelch'); if (me.mud > .6) once('muddy', HINT.muddy); } if (on === 'leaves') { leaves(); did('kick'); } walk.mud = me.mud;
}
function play(what) { const o = W.toy(me.x, me.y); if (what) return jump(); if (!o) return; if (o.kind === 'den' && !walk.den) return closerLook({ id: 'den', made: () => { walk.den = true; keep(); } }, () => { mode = 'walk'; show(''); still = 0; }); if (o.kind === 'den') { Object.assign(me, { x: o.x + 14, y: o.y + 62, face: Math.PI / 2, want: Math.PI / 2, sitting: true }); still = 20; return; } toy = { kind: o.kind, o, at: 0, face: 0, a: 0, x: o.x, y: o.y, pose: {} }; aim = null; }
function getOff() { if (!toy) return; const o = toy.o; if (toy.kind === 'slide' && toy.at < 4.6) return; const [x, y] = W.bump(o.x + (toy.kind === 'slide' ? 215 : 0), o.y + (toy.kind === 'slide' ? 20 : 74)); Object.assign(me, { x, y, sitting: false, want: toy.kind === 'slide' ? 0 : Math.PI / 2 }); toy = null; still = 0; }
function toying(dt) { toy.at += dt; const o = toy.o, a = toy.at;
  if (toy.kind === 'swing') { const big = Math.min(.55, a * .11), was = toy.a; toy.a = Math.sin(a * 2.1) * big; toy.face = .25; if (was * toy.a < 0 || a - (toy.beat || 0) > .5) { toy.beat = a; stride(t); } if (keys.size || aim) getOff(); return; }
  if (a < 1.9) { const q = a / 1.9; toy.x = o.x - 88 + q * 10; toy.y = o.y - q * 146; toy.face = -Math.PI / 2; toy.pose = { swing: .7, phase: a * 9 }; } else if (a < 2.6) { toy.x = o.x - 62; toy.y = o.y - 148; toy.face = 0; toy.pose = { sit: true }; } else if (a < 4.1) { const q = ((a - 2.6) / 1.5) ** 1.5, P = [[-62, -148], [-20, -150], [118, -28], [176, -18]], j = Math.min(2, q * 3 | 0), f = q * 3 - j; toy.x = o.x + P[j][0] + (P[j + 1][0] - P[j][0]) * f; toy.y = o.y + P[j][1] + (P[j + 1][1] - P[j][1]) * f; toy.face = 0; toy.pose = { sit: true }; } else if (a > 4.6) getOff(); }
$('#play').onclick = () => toy ? getOff() : play($('#play').dataset.on);

// It rains on most walks: a couple of minutes, somewhere in the middle. Always, if they're hunting for mud and rain.
function weather(dt) { const s = walk.seed % 100, on = walk.rainAt ?? (walk.list === 'mud' ? .12 : s < 72 ? .2 + (s % 23) / 100 : 9), q = (t - on) / .16, want = q > 0 && q < 1 ? 1 : 0, was = wet; wet += Math.sign(want - wet) * Math.min(Math.abs(want - wet), dt * .22); if (was < .05 && wet >= .05 && want) once('rain', HINT.rain); if (was > .1 && wet <= .1 && !want) once('dry', HINT.dry); me.hood = wet > .25; }

let then = 0, foot = 0, beat = 0, chirp = 0, stuck = 0, kept = 0, drawn = false, side = 1, on = '';
function wander(dt, now) {
  weather(dt); if (going_) { me.swing *= .8; return; } if (toy) { toying(dt); still = 0; } if (leap) { leap.at += dt; me.air = Math.max(0, Math.sin(Math.min(1, leap.at / .56) * Math.PI)) * 50; if (leap.at >= .56) land_(); }
  if (finger) aim = spot(finger); let dx = 0, dy = 0; if (!toy && !leap) { for (const q of keys) { dx += MOVE[q][0]; dy += MOVE[q][1]; } if (!dx && !dy && aim) { dx = aim.x - me.x; dy = aim.y - me.y; if (Math.hypot(dx, dy) < 9) { aim = null; dx = dy = 0; } } }
  const far = Math.hypot(dx, dy); let moved = 0;
  if (far) { const go = Math.min(185 * dt, aim ? far : 1e9), [x, y] = W.bump(me.x + dx / far * go, me.y + dy / far * go * .86); moved = Math.hypot(x - me.x, y - me.y); stuck = moved < go * .25 ? stuck + dt : 0; if (stuck > .5) { aim = null; stuck = 0; } if (far > 6 || keys.size) me.want = Math.atan2(dy, dx); me.x = x; me.y = y; }
  // turn round smoothly, the short way
  let turn = (me.want - me.face) % (Math.PI * 2); if (turn > Math.PI) turn -= Math.PI * 2; if (turn < -Math.PI) turn += Math.PI * 2; me.face += turn * Math.min(1, dt * (calm ? 30 : 9)); const was = on; on = toy ? '' : W.under(me.x, me.y);
  if (moved > .05) { still = 0; me.sitting = false; me.hold = ''; strolled += dt; me.phase += dt * 9.2; me.swing += (1 - me.swing) * Math.min(1, dt * 10); foot -= dt; beat -= dt; if (beat <= 0) beat = stride(t);
    if (foot <= 0) { foot = .34; side = -side; if (on === 'puddle') { plop(.45); W.splash(me.x, me.y, .25, 'puddle', calm); me.mud = Math.max(0, me.mud - .05); } else if (on === 'mud') { squelch(); me.mud = Math.min(1, me.mud + .07); me.tread = 1; if (!calm) W.splash(me.x, me.y, .1, 'mud', calm); } else if (on === 'leaves') { leaves(); W.splash(me.x, me.y, .25, 'leaves', calm); did('kick'); } else step(); if (on === 'puddle') me.tread = Math.max(me.tread, .35); if (!on && me.tread > .08) { W.print(me.x, me.y, me.face, side, me.tread); me.tread *= .93; } walk.mud = me.mud; } }
  else if (!toy) { still += dt; me.swing *= 1 - Math.min(1, dt * 9); beat = Math.min(beat, .12); if (still > 11 && !me.sitting && !on && wet < .2) me.sitting = true; }
  if (on !== was && on && strolled > 1) once(on, { puddle: HINT.puddle, mud: HINT.mud, leaves: HINT.leaves }[on] || ''); if (on === 'sand') walk.told.sand = 1;
  // standing still is when everything else speaks up
  chirp -= dt; if (still > 2 && chirp <= 0) { chirp = 5 + Math.random() * 5; const near = W.day.filter(a => W.seen(a) && byId[a.id].call).map(a => [Math.hypot(a.x - me.x, a.y - me.y), a]).filter(q => q[0] < 1000); if (near.length) { const [d, a] = near[Math.floor(Math.random() * near.length)]; call(byId[a.id].call, Math.max(.12, .7 - d / 1400)); } else if (t < .8 && wet < .3) { const c = Math.random() < .5 ? 'pigeon' : 'sparrow'; call(c, calls[c] ? .2 : 0); } }
  W.settle(me, t, dt, still, wet);
  const hidden = W.day.find(a => a.shy && a.shown < .1 && t >= a.from && Math.hypot(a.x - me.x, a.y - me.y) < 300); if (hidden && strolled > 6 && !walk.told[hidden.id]) { walk.told[hidden.id] = 1; leaves(); if (!once('shy', HINT.shy)) hint(HINT.rustle, 4000); }
  if (strolled > 9) once('touch', HINT.touch); if (strolled > 45) once('signs', HINT.signs); if (t > .5) once('dusk', HINT.dusk); if (t > .93) once('late', HINT.late);
  const a = button(), word = a && still > .25 ? a.id === 'rain' ? 'Listen to the rain' : /Birds|Animals|Bugs/.test(byId[a.id].group) ? 'Who\'s this?' : 'What\'s this?' : ''; if ($('#look').textContent !== word) { $('#look').textContent = word; $('#look').hidden = !word; }
  if (a && word && a.id !== 'rain' && !me.sitting) { me.want = Math.atan2(a.y - me.y, a.x - me.x); me.hold = on ? '' : byId[a.id].group === 'Birds' ? 'eyes' : /Bugs|Plants|Mushrooms|Berries/.test(byId[a.id].group) ? 'lens' : ''; } else if (!word) me.hold = '';
  const o = !toy && !going_ && W.toy(me.x, me.y), fun = toy ? toy.kind === 'swing' ? 'Hop off' : '' : on === 'puddle' ? 'Jump!' : on === 'mud' ? 'Squelch!' : on === 'leaves' ? 'Kick!' : o ? o.kind === 'den' && walk.den ? 'Sit in the den' : o.toy : ''; if ($('#play').textContent !== fun) { $('#play').textContent = fun; $('#play').hidden = !fun; $('#play').dataset.on = toy ? '' : on === 'sand' ? '' : on; }
  if (now - kept > 2000) { kept = now; Object.assign(walk, { x: Math.round(me.x), y: Math.round(me.y), face: +me.want.toFixed(2), t }); keep(); air(.5 + t * .3, W.wetness(me.x, me.y)); rainfall(wet); }
  const exit = !toy && !leap && leaving(walk.place, me.x, me.y); if (exit && moved > .05) { const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[exit.side]; if (Math.cos(me.want) * d[0] + Math.sin(me.want) * d[1] > .3) travel(exit.to); }
  if (t >= 1 && !going_) home();
}
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - then) / 1000 || 0); then = now; const v = W.view();
  if (walk && ['walk', 'page', 'close', 'book', 'list'].includes(mode)) t = Math.min(1, t + dt / (MINUTES * 60)); if (mode === 'walk') wander(dt, now);
  const p = W.place, WIDE = p.wide, px = toy?.kind === 'slide' ? toy.x : me.x, wx = Math.max(-40, Math.min(WIDE + 40 - v.W, px - v.W / 2)), wy = Math.min(p.deep + 70 - v.H, me.y - v.H * lift), jump = mode === 'title' || Math.hypot(wx - cam.x, wy - cam.y) > v.H; cam.x = v.W > WIDE ? (WIDE - v.W) / 2 : jump ? wx : cam.x + (wx - cam.x) * Math.min(1, dt * 3); cam.y = jump ? wy : cam.y + (wy - cam.y) * Math.min(1, dt * 3);
  if (mode === 'title' || mode === 'walk' || !drawn) { drawn = true; W.draw({ cam, t, me, look: look(), calm, hide: mode === 'title' && night(), rain: wet, toy, den: walk?.den }, now); }
}
addEventListener('resize', () => { W.size(); if (!$('#title').hidden) stand(); drawn = false; }); document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); keys.clear(); finger = null; } });
W.size(season()); W.go(START.place, []); faces(); sounds(); title(); document.fonts?.ready.then(() => mode === 'title' && stand()); requestAnimationFrame(frame);
