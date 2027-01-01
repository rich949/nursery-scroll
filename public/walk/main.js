// The Walk: wander, meet something, read about it, wander on. There are no points and nothing to finish. It gets dark and you go home.
import { finds, byId, feelings, windows, seasonNow } from './finds.js';
import { pic } from './art.js';
import { world, plan, GATE, WIDE, DEEP } from './world.js';
import { looks, child } from './child.js';
import { closer } from './closer.js';
import { tone } from './palette.js';
import { wake, setOn, say, again, hush, canSpeak, step, stride, air, leaves, call, calls } from './sound.js';

const $ = s => document.querySelector(s), KEY = 'the-walk-1', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const MINUTES = 10; // how long it takes to get dark
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// Saved on this device only. found: { robin: { n: times met, real: [{ day, felt }] } }
let save = { look: 0, sound: true, music: true, voice: true, found: {}, walk: null, last: '', season: '' };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (save.walk?.v !== 2) save.walk = null; // walks from the first version don't fit this park
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const season = () => save.season || seasonNow(), look = () => looks[save.look] || looks[0], night = () => save.last === day(), going = () => save.walk && save.walk.day === day() && save.walk.season === season();
const real = id => !!save.found[id]?.real?.length, met = () => finds.filter(f => save.found[f.id]), where = f => (f.look + (f.lookBy ? ' ' + f.lookBy[season()] : '')).trim();

const W = world($('#land')); let mode = 'title', walk = null, t = 0, game = null, helpT, hintT, lift = .56;
const me = { ...GATE, dir: 1, phase: 0, swing: 0, sitting: false }, keys = new Set(), cam = { x: 0, y: 0 }; let aim = null, finger = null, still = 0, strolled = 0;

// ---- panels ----
const PANELS = ['close', 'page', 'card', 'book', 'adult'], X = '<svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20"/></svg>';
const show = id => { for (const s of PANELS) $('#' + s).hidden = s !== id; $('main').inert = !!id; aim = finger = null; keys.clear(); if (id) { const e = $('#' + id); e.scrollTop = 0; (id === 'close' ? $('#stage') : id === 'page' ? e.querySelector('h2') : e.querySelector('.main') || e.querySelector('button'))?.focus({ preventScroll: true }); } };
const hint = (words, ms = 7000) => { clearTimeout(hintT); $('#hint').textContent = words; if (words) { say(words); hintT = setTimeout(() => { $('#hint').textContent = ''; }, ms); } };
const speaker = '<button class="round again" aria-label="Say it again"><svg viewBox="0 0 24 24"><path d="M4 9.5V14.5H8L13 19V5L8 9.5ZM16 9Q18 12 16 15M18.5 6.5Q22 12 18.5 17.5"/></svg></button>';
document.addEventListener('click', e => { if (e.target.closest('.again')) again(); });
document.addEventListener('pointerdown', () => wake(), true); document.addEventListener('keydown', e => { wake(); if (e.key === 'Tab') document.body.classList.add('kb'); }, true);

// ---- the front page ----
function title() {
  mode = 'title'; hush(); show(''); walk = null; const dark = night(); $('#hud').hidden = $('#homeb').hidden = true; $('#title').hidden = false; $('#title').classList.toggle('night', dark); $('#who').hidden = dark; air(.3, 0);
  Object.assign(me, GATE, { dir: 1, swing: 0, sitting: false }); t = dark ? 1 : going() ? save.walk.t : 0; W.start([]);
  $('#today').textContent = dark ? 'It\'s night in the park. The owls are up, and everyone else is asleep.' : { winter: 'It\'s a cold, quiet day.', spring: 'It\'s spring. Things are waking up.', summer: 'It\'s a warm summer\'s day.', autumn: 'The leaves are coming down.' }[season()];
  $('#go').textContent = dark ? 'My notebook' : going() ? 'Carry on' : 'Go for a walk'; stand();
}
const stand = () => { lift = ($(night() ? '#go' : '#who').getBoundingClientRect().top - 26) / innerHeight; };
$('#who').innerHTML = looks.map((_, i) => `<button role="radio" aria-label="Child ${i + 1}"><canvas width="162" height="186"></canvas></button>`).join('');
function faces() { [...$('#who').children].forEach((b, i) => { b.setAttribute('aria-checked', i === save.look); const c = b.firstChild.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 162, 186); c.setTransform(2.94, 0, 0, 2.94, 79, 420); child(c, looks[i], { cold: ['winter', 'autumn'].includes(season()) }); }); }
$('#who').addEventListener('click', e => { const i = [...$('#who').children].indexOf(e.target.closest('button')); if (i >= 0) { save.look = i; keep(); faces(); } });
$('#go').onclick = () => { if (night()) return book(); if (!going() && met().some(f => !real(f.id))) book(true); else setOff(); };
function setOff() {
  const back = going(); if (!back) { save.walk = { v: 2, day: day(), season: season(), seed: Math.floor(Math.random() * 1e6), ...GATE, t: 0, met: [], told: {} }; save.last = ''; }
  walk = save.walk; keep(); W.start(plan(walk.season, walk.seed)); me.x = walk.x; me.y = walk.y; t = walk.t; still = 0; mode = 'walk'; lift = .56; show(''); $('#title').hidden = true; $('#hud').hidden = $('#homeb').hidden = false; $('#look').hidden = true;
  hint(back ? 'Off we go again.' : 'Touch the ground to walk. Your feet play the music.');
}
const once = (name, words) => { if (walk.told[name]) return false; walk.told[name] = 1; hint(words); return true; };

// ---- meeting something: it fills the screen ----
const BACK = { robin: '#c3d3cf', blackbird: '#d6d2bb', greattit: '#c6d6dd', parakeet: '#cbdbd9', owl: '#a9afc4', mallard: '#b7d0d4', heron: '#c9d8d6', frog: '#c9d6ba', squirrel: '#d9d3bf', fox: '#cfcfbd', hedgehog: '#d6cbb4', woodlouse: '#d5cabb', worm: '#dccdb9', snail: '#d3d9c2', ladybird: '#cddcc0', bumblebee: '#dad6ea', plane: '#d3dcd6', chestnut: '#dde0c6' };
const button = () => { const a = mode === 'walk' && !aim && !finger && W.closest(me.x, me.y, 190, calm ? 0 : performance.now() / 1000); return a || null; };
$('#look').onclick = () => { const a = button(); if (a) meet(a.id); };
function meet(id) { const got = save.found[id] ||= { n: 0, real: [] }; got.n++; if (!walk.met.includes(id)) walk.met.push(id); walk.x = me.x; walk.y = me.y; keep(); page(byId[id], 'park'); }
function page(f, from, quiet) {
  mode = 'page'; $('#hint').textContent = ''; const el = $('#page'), r = save.found[f.id]?.real?.at(-1), sub = 'living'; el.style.setProperty('--back', tone(BACK[f.id], sub));
  const seenLine = r ? `You saw one on ${new Date(r.day + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.${r.felt ? ` You said it was ${r.felt.toLowerCase()}.` : ''}` : '';
  el.innerHTML = `<button class="round back" aria-label="${from === 'park' ? 'Back to the park' : 'Back to my notebook'}">${X}</button><div class="big">${pic(f.id)}</div><div class="words"><div class="name"><h2 tabindex="-1">${f.name}</h2>${speaker}</div><div class="row">${from === 'park' && f.closer ? `<button class="main" id="pc">${f.closer}</button>` : ''}${f.call ? '<button class="soft" id="ph">Hear it</button>' : ''}${from === 'book' ? r ? '<button class="plain" id="pu">I haven\'t really seen it</button>' : '<button class="main" id="ps">I saw a real one</button>' : ''}</div>
    ${f.facts.map(([a, b]) => `<button class="fact"><b>${a}</b><span>${b}</span></button>`).join('')}<button class="fact outside"><b>To find a real one</b><span>${where(f)}</span></button>${seenLine ? `<p class="saw">${seenLine}</p>` : ''}</div>`;
  const leave = () => { hush(); if (from === 'park') { mode = 'walk'; show(''); still = 0; } else book(); }, all = `${f.name}. ${f.facts.map(([a, b]) => `${a}${/\?$/.test(a) || /^Its? /.test(a) ? '' : ':'} ${b}`).join(' ')}`;
  el.querySelector('.back').onclick = leave; el.querySelectorAll('.fact').forEach(b => { b.onclick = () => say(b.querySelector('b').textContent + ': ' + b.querySelector('span').textContent); });
  if ($('#pc')) $('#pc').onclick = () => closerLook(f); if ($('#ph')) $('#ph').onclick = () => { hush(); call(f.call, 1); };
  if ($('#ps')) $('#ps').onclick = () => saw(f); if ($('#pu')) $('#pu').onclick = () => { save.found[f.id].real = []; keep(); page(f, from, true); };
  show('page'); page.leave = leave; if (!quiet) say(all);
}
function closerLook(f) {
  mode = 'close'; show('close'); $('#help').hidden = true; clearTimeout(helpT); helpT = setTimeout(() => { $('#help').hidden = false; }, 14000);
  const back = () => { clearTimeout(helpT); game = null; page(f, 'park', true); };
  game = closer($('#stage'), f.id, { season: season(), calm, tell: w => { $('#task').textContent = w; say(w); }, done: back }); closerLook.leave = () => { game?.clean(); hush(); back(); };
}
$('#help').onclick = () => game?.help(); $('#leave').onclick = () => closerLook.leave();
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (mode === 'page') page.leave(); else if (mode === 'close') closerLook.leave(); });

// ---- home ----
function home() {
  const got = walk.met.map(id => byId[id]), want = got.find(f => !real(f.id)) || got[0]; mode = 'home'; $('#hint').textContent = ''; save.last = day(); save.walk = null; keep(); W.start([]); air(.2, 0);
  const h = t > .8 ? 'Home, just as it gets dark' : 'Home again', line = want ? `Next time you're outside, can you find ${want.id === 'mallard' || want.tree ? want.a : want.a.replace(/^an? /, 'a real ')}?` : 'The park will be there another day.', out = windows[new Date().getDate() % windows.length];
  const el = $('#card'); el.innerHTML = `<div class="sheet">${want ? `<div class="pic">${pic(want.id, real(want.id) ? '' : 'pencil')}</div>` : ''}<h2>${h}</h2><p>${line}</p><div class="out"><p>${want ? where(want) : 'Look up, look down, and go slowly.'}</p></div><p>${out}</p><div class="row">${speaker}<button class="main">The end</button></div></div>`;
  el.querySelector('.main').onclick = title; show('card'); say(`${h}. ${line} ${want ? where(want) : ''} ${out}`);
}
let sure = 0; $('#homeb').onclick = () => { if (mode !== 'walk') return; if (performance.now() - sure < 7000) return home(); sure = performance.now(); hint('Ready to go home? Press the house again.'); };

// ---- the notebook: only ever what they've met, with no gaps to fill ----
function book(asking = false) {
  if (walk && !asking) book.from = 'walk'; else if (!walk) book.from = 'title'; mode = 'book'; const list = asking ? met().filter(f => !real(f.id)) : met(), el = $('#book'), ask = 'Have you seen any of these outside? Touch the ones you have.';
  el.innerHTML = `<div class="top"><h2>${asking ? 'Before we go' : 'My notebook'}</h2><button class="plain">${asking ? 'Not yet' : 'Close'}</button></div><p class="ask">${asking ? ask : list.length ? 'These are pencil sketches. When you see the real thing outside, come back and colour it in.' : 'Nothing here yet. Whatever you meet in the park gets drawn in here.'}</p><div class="pages">${list.map(f => `<button data-id="${f.id}">${pic(f.id, real(f.id) ? '' : 'pencil')}<span>${f.name}</span></button>`).join('')}</div>`;
  el.querySelector('.top button').onclick = () => { hush(); if (asking) return setOff(); if (book.from === 'walk') { mode = 'walk'; show(''); } else title(); };
  el.querySelector('.pages').onclick = e => { const id = e.target.closest('[data-id]')?.dataset.id; if (id) asking ? saw(byId[id], () => met().some(f => !real(f.id)) ? book(true) : setOff()) : page(byId[id], 'book'); };
  show('book'); if (asking) say(ask);
}
function saw(f, next = () => page(f, 'book', true)) { // colour comes from outside
  const got = save.found[f.id]; got.real.push({ day: day(), felt: '' }); keep(); mode = 'card'; const el = $('#card');
  el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, 'pencil')}<div class="flood">${pic(f.id)}</div></div><h2>What was it like?</h2><div class="feel">${feelings.map(w => `<button>${w}</button>`).join('')}</div><div class="row">${speaker}<button class="plain" id="no">Oh, I haven't seen one</button></div></div>`;
  el.querySelector('.feel').onclick = e => { const b = e.target.closest('button'); if (!b) return; got.real.at(-1).felt = b.textContent; keep(); next(); }; $('#no').onclick = () => { got.real.pop(); keep(); book(); }; show('card'); say(`What was it like? ${feelings.join('? ')}?`);
}
$('#bookb').onclick = () => { if (mode === 'walk' || mode === 'title') { $('#hint').textContent = ''; book(); } };
const sounds = () => { setOn({ sound: save.sound, music: save.music, voice: save.voice }); $('#soundb').setAttribute('aria-pressed', save.sound); };
$('#soundb').onclick = () => { save.sound = !save.sound; keep(); sounds(); };

// ---- for grown-ups ----
function adult() {
  mode = 'adult'; const el = $('#adult');
  el.innerHTML = `<div class="top"><h2>For grown-ups</h2><button class="plain" id="ax">Close</button></div><div class="sheet text">
    <p>The Walk is for children of about 5 to 7. It has one aim: to help your child notice more when they're really outside.</p>
    <p>They wander round a park wherever they like. Touch an animal and it fills the screen, with its name and a few facts read aloud. Some have something to do up close, like lifting a log slowly. Some are shy, and only come out if your child stands still.</p>
    <h3>What we left out</h3>
    <p>There are no points, prizes, streaks or timers, and nothing to complete. The colours are soft and very little moves. It gets dark after about ${MINUTES} minutes, everyone goes home, and that's it for the day.</p>
    <h3>The music</h3>
    <p>Your child's footsteps play it. It's a prelude by Bach in the daytime and the opening of a piece by Satie in the evening. When they stop, the music stops too, and they can hear the park.</p>
    <p><label class="tickbox"><input type="checkbox" id="m1"> Music</label><label class="tickbox"><input type="checkbox" id="m2"> Reading aloud</label></p>
    <h3>Getting the most out of it</h3>
    <p>Sit with them if you can, and ask what they think is under the log. Then look for one of the animals next time you're out, even if it's only on the way to school. Sketches in the notebook turn to colour once they've seen a real one. We take their word for it.</p>
    <p>It works best in the daytime. Keep the hour before bed free of screens, and try not to use it to stop a meltdown. A cuddle and a quiet spot do that job better.</p>
    <h3>When you're outside</h3>
    <p>Look closely, put logs back how you found them, stay beside your child near water, and wash hands afterwards. Don't eat anything you find. Conkers and plenty of berries can make a child ill.</p>
    <h3>Another walk today</h3>
    <form id="gate"><label for="sum">What is 7 times 8?</label><input id="sum" inputmode="numeric" autocomplete="off"><button class="plain">Start again</button></form><p id="gatemsg" role="status"></p>
    <h3>Season</h3>
    <p><label for="season">The park follows the time of year. You can change it here.</label></p>
    <select id="season"><option value="">Match today</option>${['winter', 'spring', 'summer', 'autumn'].map(s => `<option value="${s}">${s[0].toUpperCase() + s.slice(1)}</option>`).join('')}</select>
    <h3>What it keeps</h3>
    <p>There are no accounts or adverts, and nothing to buy. The notebook is saved in this browser on this device and isn't sent anywhere.</p>
    <p id="voice"></p>
    <button class="plain" id="wipe">Empty the notebook</button></div>`;
  $('#season').value = save.season; $('#voice').textContent = canSpeak() ? 'The words are read out by the voice built into this device, so they\'ll sound different on other phones.' : 'This device doesn\'t have a built-in English voice, so you\'ll need to read the words out.';
  for (const [id, n] of [['m1', 'music'], ['m2', 'voice']]) { $('#' + id).checked = save[n]; $('#' + id).onchange = e => { save[n] = e.target.checked; keep(); sounds(); }; }
  $('#ax').onclick = title; $('#season').onchange = e => { save.season = e.target.value; save.walk = null; keep(); W.size(season()); faces(); };
  $('#gate').onsubmit = e => { e.preventDefault(); if ($('#sum').value.trim() === '56') { save.last = ''; save.walk = null; keep(); title(); } else $('#gatemsg').textContent = 'That\'s not it. Have another go.'; };
  let certain = false; $('#wipe').onclick = e => { if (!certain) { certain = true; e.target.textContent = 'Tap again to empty it for good'; return; } save.found = {}; save.walk = null; save.last = ''; keep(); title(); };
  show('adult');
}
$('#grown').onclick = adult;

// ---- wandering: touch where you want to go, hold to keep going, or use the arrow keys ----
const land = $('#land'), spot = p => { const v = W.view(); return { x: cam.x + p.x / v.u, y: cam.y + p.y / v.u }; }; let tapped = null;
land.addEventListener('pointerdown', e => { if (mode !== 'walk' || finger || !e.isPrimary) return; const a = W.hit(e.clientX, e.clientY, cam, calm ? 0 : performance.now() / 1000); tapped = a?.id || null; if (a) return; finger = { x: e.clientX, y: e.clientY }; aim = spot(finger); });
addEventListener('pointermove', e => { if (finger && e.isPrimary) finger = { x: e.clientX, y: e.clientY }; }); addEventListener('pointerup', () => { finger = null; }); addEventListener('pointercancel', () => { finger = null; tapped = null; });
land.addEventListener('click', () => { if (mode === 'walk' && tapped) { const id = tapped; tapped = null; meet(id); } }); land.addEventListener('contextmenu', e => e.preventDefault());
const MOVE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] };
addEventListener('keydown', e => { if (mode !== 'walk') return; if (MOVE[e.key]) { e.preventDefault(); keys.add(e.key); aim = null; } if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button') && !$('#look').hidden) { e.preventDefault(); $('#look').click(); } });
addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => { keys.clear(); finger = null; });

let then = 0, foot = 0, beat = 0, chirp = 0, stuck = 0, kept = 0, drawn = false;
function wander(dt, now) {
  if (finger) aim = spot(finger); let dx = 0, dy = 0; for (const q of keys) { dx += MOVE[q][0]; dy += MOVE[q][1]; } if (!dx && !dy && aim) { dx = aim.x - me.x; dy = aim.y - me.y; if (Math.hypot(dx, dy) < 9) { aim = null; dx = dy = 0; } }
  const far = Math.hypot(dx, dy); let moved = 0;
  if (far) { const go = Math.min(165 * dt, aim ? far : 1e9), [x, y] = W.bump(me.x + dx / far * go, me.y + dy / far * go * .86); moved = Math.hypot(x - me.x, y - me.y); stuck = moved < go * .25 ? stuck + dt : 0; if (stuck > .5) { aim = null; stuck = 0; } if (Math.abs(dx) > 6) me.dir = Math.sign(dx); me.x = x; me.y = y; }
  if (moved > .05) { still = 0; me.sitting = false; strolled += dt; me.phase += dt * 8.6; me.swing += (1 - me.swing) * Math.min(1, dt * 10); foot -= dt; if (foot <= 0) { foot = .365; step(); } beat -= dt; if (beat <= 0) beat = stride(t); }
  else { still += dt; me.swing *= 1 - Math.min(1, dt * 9); beat = Math.min(beat, .12); if (still > 9 && !me.sitting) me.sitting = true; }
  // standing still is when the park speaks up
  chirp -= dt; if (still > 2 && chirp <= 0) { chirp = 5 + Math.random() * 5; const near = W.day.filter(a => W.seen(a) && byId[a.id].call).map(a => [Math.hypot(a.x - me.x, a.y - me.y), a]).filter(q => q[0] < 1000); if (near.length) { const [d, a] = near[Math.floor(Math.random() * near.length)]; call(byId[a.id].call, Math.max(.12, .7 - d / 1400)); } else if (t < .8) { const c = Math.random() < .5 ? 'pigeon' : 'sparrow'; call(c, calls[c] ? .2 : 0); } }
  W.settle(me, t, dt, still);
  const hidden = W.day.find(a => a.shy && a.shown < .1 && t >= a.from && Math.hypot(a.x - me.x, a.y - me.y) < 300); if (hidden && strolled > 6 && !walk.told[hidden.id]) { walk.told[hidden.id] = 1; leaves(); if (!once('shy', 'Something rustled. Stop, and keep really still.')) hint('Something rustled.', 4000); }
  if (strolled > 9) once('touch', 'If you see an animal, touch it.'); if (t > .5) once('dusk', 'The light is changing. The evening animals are waking up.'); if (t > .93) once('late', 'It\'s nearly dark. We\'ll head home soon.');
  const a = button(), word = a && still > .25 ? byId[a.id].tree ? 'What\'s this tree?' : 'Who\'s this?' : ''; if ($('#look').textContent !== word) { $('#look').textContent = word; $('#look').hidden = !word; }
  if (now - kept > 2000) { kept = now; walk.x = Math.round(me.x); walk.y = Math.round(me.y); walk.t = t; keep(); air(.5 + t * .3, W.nearPond(me.x, me.y)); }
  if (t >= 1) home();
}
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - then) / 1000 || 0); then = now; const v = W.view();
  if (walk && ['walk', 'page', 'close', 'book'].includes(mode)) t = Math.min(1, t + dt / (MINUTES * 60)); if (mode === 'walk') wander(dt, now);
  const wx = Math.max(-40, Math.min(WIDE + 40 - v.W, me.x - v.W / 2)), wy = Math.min(DEEP + 70 - v.H, me.y - v.H * lift), jump = mode === 'title' || Math.hypot(wx - cam.x, wy - cam.y) > v.H; cam.x = v.W > WIDE ? (WIDE - v.W) / 2 : jump ? wx : cam.x + (wx - cam.x) * Math.min(1, dt * 3); cam.y = jump ? wy : cam.y + (wy - cam.y) * Math.min(1, dt * 3);
  if (mode === 'title' || mode === 'walk' || !drawn) { drawn = true; W.draw({ cam, t, me, look: look(), calm, hide: mode === 'title' && night() }, now); }
}
addEventListener('resize', () => { W.size(); if (!$('#title').hidden) stand(); drawn = false; }); document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); keys.clear(); finger = null; } });
W.size(season()); faces(); sounds(); title(); document.fonts?.ready.then(() => mode === 'title' && stand()); requestAnimationFrame(frame);
