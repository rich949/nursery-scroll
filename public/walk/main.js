// The Walk: title, walk, look closer, sketch, home. One walk, four finds, then it gets dark and it's over.
import { finds, byId, feelings, sitting, windows, seasonNow } from './finds.js';
import { pic } from './art.js';
import { world, child, looks, HOME, START, SPOTS, SIT } from './world.js';
import { closer } from './closer.js';
import { wake, setOn, say, again, hush, canSpeak, step, tick, found as chime, calls } from './sound.js';

const $ = s => document.querySelector(s), KEY = 'the-walk-1', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// Saved on this device only. found: { robin: { n: times sketched, real: [{ day, felt }] } }
let save = { look: 0, sound: true, found: {}, walk: null, last: '', season: '' };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const season = () => save.season || seasonNow(), look = () => looks[save.look] || looks[0];
const night = () => save.last === day(), real = id => !!save.found[id]?.real?.length, sketched = () => finds.filter(f => save.found[f.id]);
const where = f => f.look + (f.lookBy ? ' ' + f.lookBy[season()] : '');

const W = world($('#sky'), $('#land')); let mode = 'title', walk = null, t = 0, cam = 0, game = null, helpT, hintT, sitT = [];
const me = { x: START, dir: 1, phase: 0, swing: 0, sitting: false }, keys = new Set(); let held = 0, aim = null, pointer = null;
const ease = x => Math.min(1, Math.max(0, x / HOME)) * .9;

// ---- choosing what turns up ----
function plan() {
  const first = !sketched().length, can = finds.filter(f => f.seasons.includes(season())).map(f => f.id), mixUp = a => a.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  const four = first ? ['woodlouse', 'robin', 'fox', 'plane'] : mixUp(mixUp(can).sort((a, b) => (save.found[a]?.n || 0) - (save.found[b]?.n || 0)).slice(0, 4));
  return { day: day(), season: season(), x: START, far: START, spots: four.map((id, i) => ({ id, x: SPOTS[i], done: false })), sat: false };
}

// ---- panels ----
const show = id => { for (const s of ['close', 'card', 'book', 'adult']) $('#' + s).hidden = s !== id; $('main').inert = !!id; if (id) { const e = $('#' + id); e.scrollTop = 0; (id === 'close' ? $('#stage') : e.querySelector('.main') || e.querySelector('button'))?.focus({ preventScroll: true }); } };
const hint = (words, ms = 6000) => { clearTimeout(hintT); $('#hint').textContent = words; if (words) { say(words); if (ms) hintT = setTimeout(() => { $('#hint').textContent = ''; }, ms); } };
const speaker = '<button class="round again" aria-label="Say it again"><svg viewBox="0 0 24 24"><path d="M4 9.5V14.5H8L13 19V5L8 9.5ZM16 9Q18 12 16 15M18.5 6.5Q22 12 18.5 17.5"/></svg></button>';
document.addEventListener('click', e => { if (e.target.closest('.again')) { wake(); again(); } });
document.addEventListener('pointerdown', () => wake(), true); document.addEventListener('keydown', e => { wake(); if (e.key === 'Tab') document.body.classList.add('kb'); }, true);

function title() {
  mode = 'title'; hush(); show(''); walk = null; const dark = night(), going = save.walk && save.walk.day === day() && save.walk.season === season(); $('#hud').hidden = true; $('#title').hidden = false; $('#title').classList.toggle('night', dark); $('#who').hidden = dark;
  me.dir = 1; me.sitting = false; me.x = dark ? HOME : START; me.swing = 0; t = dark ? 1 : going ? ease(save.walk.far) : 0;
  $('#today').textContent = dark ? 'It\'s night in the park. Everyone is asleep, apart from the foxes.' : { winter: 'It\'s a cold, bright day. Let\'s see who\'s about.', spring: 'It\'s spring, and things are waking up.', summer: 'It\'s a warm summer\'s day. Out we go.', autumn: 'The leaves are coming down. Out we go.' }[season()];
  $('#go').textContent = dark ? 'My notebook' : going ? 'Carry on' : 'Go for a walk';
  W.stand(innerHeight - (dark ? $('#go') : $('#who')).getBoundingClientRect().top + 34);
}
$('#who').innerHTML = looks.map((_, i) => `<button role="radio" aria-label="Child ${i + 1}"><canvas width="162" height="186"></canvas></button>`).join('');
function faces() { [...$('#who').children].forEach((b, i) => { b.setAttribute('aria-checked', i === save.look); const c = b.firstChild.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 162, 186); c.setTransform(3, 0, 0, 3, 79, 420); c.scale(.98, .98); child(c, looks[i], { cold: ['winter', 'autumn'].includes(season()) }); }); }
$('#who').addEventListener('click', e => { const i = [...$('#who').children].indexOf(e.target.closest('button')); if (i >= 0) { save.look = i; keep(); faces(); tick(); } });
$('#go').onclick = () => { if (night()) return book(); const ready = save.walk && save.walk.day === day() && save.walk.season === season(); if (!ready && sketched().some(f => !real(f.id))) book(true); else set(ready); };
function set(carry) { // off we go
  walk = save.walk = carry ? save.walk : plan(); save.last = save.last === day() ? '' : save.last; keep(); mode = 'walk'; me.x = walk.x; me.dir = 1; aim = null; show(''); $('#title').hidden = true; $('#hud').hidden = false; W.stand(0); slots(); hint(carry ? 'Off we go again.' : 'Off we go. Keep your eyes and ears open.');
}
const slots = () => { $('#slots').innerHTML = walk.spots.map(() => '<li></li>').join(''); walk.spots.filter(s => s.done).forEach((s, i) => { const li = $('#slots').children[i]; li.className = 'got'; li.innerHTML = pic(s.id, 'pencil'); li.setAttribute('aria-label', byId[s.id].name); }); };

// ---- looking closer ----
function near() { if (mode !== 'walk') return null; const s = walk.spots.find(s => !s.done && Math.abs(s.x - me.x) < 130); return s || (!walk.sat && Math.abs(SIT - me.x) < 110 ? { sit: true, x: SIT } : null); }
$('#look').onclick = () => { const s = near(); if (!s) return; if (s.sit) return sit(); open(s); };
function open(s) {
  mode = 'close'; held = 0; aim = null; $('#hint').textContent = ''; show('close'); $('#help').hidden = true; clearTimeout(helpT); helpT = setTimeout(() => { $('#help').hidden = false; }, 14000);
  game = closer($('#stage'), s.id, { season: season(), calm, tell: w => { $('#task').textContent = w; say(w); }, done: () => { clearTimeout(helpT); s.done = true; sketch(byId[s.id]); } });
}
$('#help').onclick = () => game?.help();
$('#leave').onclick = () => { clearTimeout(helpT); game?.clean(); game = null; hush(); mode = 'walk'; show(''); };
function sketch(f) {
  const r = save.found[f.id] ||= { n: 0, real: [] }, fact = f.facts[r.n % f.facts.length]; r.n++; walk.x = me.x; keep(); mode = 'card'; game = null; chime();
  const el = $('#card'); el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, real(f.id) ? '' : 'pencil drawing')}</div><h2></h2><p></p><div class="row">${speaker}<button class="main">${real(f.id) ? 'Lovely' : 'Keep my sketch'}</button></div></div>`;
  el.querySelector('h2').textContent = f.id === 'fox' ? 'You found fox footprints' : 'You found ' + f.a; el.querySelector('p').textContent = fact;
  el.querySelector('.main').onclick = () => { tick(); mode = 'walk'; show(''); slots(); const left = walk.spots.filter(s => !s.done).length; hint(left ? 'It\'s in your notebook. On we go.' : 'That\'s four! Time to head home.'); };
  show('card'); setTimeout(() => { if (mode === 'card') say(el.querySelector('h2').textContent + '. ' + fact); }, 700);
}
function sit() { // a minute of doing nothing, on purpose
  mode = 'sit'; walk.sat = true; aim = null; held = 0; me.x = SIT + 8; me.dir = 1; me.sitting = true; keep(); $('#look').textContent = 'Get up'; $('#look').hidden = false; $('#look').onclick = up; document.querySelectorAll('.arrow').forEach(b => { b.hidden = true; });
  sitting.forEach((w, i) => sitT.push(setTimeout(() => hint(w, 0), i * 8500))); sitT.push(setTimeout(up, sitting.length * 8500 + 1500));
}
function up() { sitT.forEach(clearTimeout); sitT = []; mode = 'walk'; me.sitting = false; document.querySelectorAll('.arrow').forEach(b => { b.hidden = false; }); $('#look').onclick = () => { const s = near(); if (s) s.sit ? sit() : open(s); }; hint('That was nice. On we go.'); }

// ---- home ----
function home() {
  const got = walk.spots.filter(s => s.done).map(s => byId[s.id]), want = got.find(f => !real(f.id)) || got[0]; mode = 'home'; held = 0; aim = null; save.last = day(); save.walk = null; keep();
  const h = got.length ? 'Home, just as it gets dark' : 'Home already', line = want ? `Next time you're outside, can you find ${want.id === 'plane' || want.id === 'chestnut' ? want.a : 'a real ' + (want.id === 'fox' ? 'fox footprint' : want.name.toLowerCase())}?` : 'There is always more to spot another day.', out = windows[new Date().getDate() % windows.length];
  const el = $('#card'); el.innerHTML = `<div class="sheet"><div class="trio">${got.map(f => pic(f.id, real(f.id) ? '' : 'pencil')).join('')}</div><h2>${h}</h2><p></p><div class="out"><p></p></div><p></p><div class="row">${speaker}<button class="main">The end</button></div></div>`;
  const p = el.querySelectorAll('p'); p[0].textContent = line; p[1].textContent = want ? where(want) : 'Look up, look down, and go slowly.'; p[2].textContent = out; el.querySelector('.main').onclick = () => { tick(); title(); };
  show('card'); say(`${h}. ${line} ${p[1].textContent} ${out}`);
}

// ---- the notebook ----
function book(asking = false) {
  const back = mode === 'walk' ? 'walk' : 'title'; mode = 'book'; const list = asking ? finds.filter(f => save.found[f.id] && !real(f.id)) : finds, n = finds.filter(f => real(f.id)).length, el = $('#book');
  el.innerHTML = `<div class="top"><h2>${asking ? 'Before we go' : 'My notebook'}</h2><button class="plain">${asking ? 'Not yet' : 'Close'}</button></div>${asking ? '<p class="ask">Have you seen any of these for real? Tap the ones you have.</p>' : n ? `<p class="ask">You've seen ${n} for real!</p>` : sketched().length ? '<p class="ask">Your sketches turn to colour when you see the real thing outside.</p>' : ''}<div class="pages"></div>`;
  el.querySelector('.pages').innerHTML = list.map(f => save.found[f.id] ? `<button data-id="${f.id}" class="${real(f.id) ? 'real' : ''}">${pic(f.id, real(f.id) ? '' : 'pencil')}<span>${f.name}</span>${real(f.id) ? '<small>Seen for real</small>' : ''}</button>` : '<div class="empty"><b>?</b><span>Still to find</span></div>').join('');
  el.querySelector('.top button').onclick = () => { hush(); if (asking) return set(false); if (back === 'walk') { mode = 'walk'; show(''); } else title(); };
  el.querySelector('.pages').onclick = e => { const id = e.target.closest('[data-id]')?.dataset.id; if (id) page(byId[id], () => { mode = back; if (asking && !finds.some(f => save.found[f.id] && !real(f.id))) set(false); else book(asking); }); };
  show('book'); if (asking) say('Have you seen any of these for real? Tap the ones you have.'); else if (!n && sketched().length) say('Your sketches turn to colour when you see the real thing outside.');
}
function page(f, back) {
  const el = $('#card'), got = save.found[f.id], r = got.real.at(-1);
  el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, r ? '' : 'pencil')}</div><h2></h2><p></p><div class="out"><p></p></div><div class="row">${speaker}${r ? '' : '<button class="main">I saw a real one!</button>'}</div><div class="row"><button class="plain" id="pb">Back to my notebook</button>${r ? '<button class="plain" id="pu">I haven\'t really seen it</button>' : ''}</div></div>`;
  const p = el.querySelectorAll('p'); el.querySelector('h2').textContent = f.name; p[0].textContent = r ? `You saw one on ${new Date(r.day + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.${r.felt ? ` You said it was ${r.felt.toLowerCase()}.` : ''}` : f.facts[0]; p[1].textContent = where(f);
  $('#pb').onclick = () => { hush(); back(); }; if (r) $('#pu').onclick = () => { got.real = []; keep(); page(f, back); }; else el.querySelector('.main').onclick = () => saw(f, back);
  show('card'); say(`${f.name}. ${p[0].textContent} ${p[1].textContent}`); if (f.id === 'greattit' || f.id === 'robin' || f.id === 'parakeet') setTimeout(calls[f.id], 200);
}
function saw(f, back) { // the whole point: colour comes from outside
  const got = save.found[f.id]; got.real.push({ day: day(), felt: '' }); keep(); chime(); const el = $('#card');
  el.innerHTML = `<div class="sheet"><div class="pic">${pic(f.id, 'pencil')}<div class="flood" style="background:#fff">${pic(f.id)}</div></div><h2>You really saw it!</h2><p>What was it like?</p><div class="feel">${feelings.map(w => `<button>${w}</button>`).join('')}</div><div class="row">${speaker}</div></div>`;
  el.querySelector('.feel').onclick = e => { const b = e.target.closest('button'); if (!b) return; got.real.at(-1).felt = b.textContent; keep(); tick(); back(); }; show('card'); say(`You really saw it! What was it like? ${feelings.join('? ')}?`);
}
$('#bookb').onclick = () => { if (mode === 'sit') up(); if (mode === 'walk' || mode === 'title') { held = 0; aim = null; $('#hint').textContent = ''; book(); } };
$('#soundb').onclick = () => { save.sound = !save.sound; keep(); setOn(save.sound); $('#soundb').setAttribute('aria-pressed', save.sound); if (save.sound) tick(); };

// ---- for grown-ups ----
function adult() {
  mode = 'adult'; const el = $('#adult');
  el.innerHTML = `<div class="top"><h2>For grown-ups</h2><button class="plain" id="ax">Close</button></div><div class="sheet text">
    <p>The Walk is for children of about 5 to 7. Your child walks through a park, finds four things, draws them and goes home. Then it's dark, and that's it for the day.</p>
    <p>Everything they find is a pencil sketch. It only turns to colour when they've seen the real one outside and told the game. We take their word for it.</p>
    <h3>Getting the most out of it</h3>
    <p>Sit with them for a walk if you can, and ask what they think is under the log before they lift it. Then have a look for one thing from the notebook next time you're out, even if it's only on the way to school.</p>
    <p>It works best in the daytime. Keep the hour before bed free of screens, and try not to use it to stop a meltdown. A cuddle and a quiet spot do that job better.</p>
    <h3>When you're outside</h3>
    <p>Look closely, put logs back how you found them, and wash hands afterwards. Don't eat anything you find. Conkers and plenty of berries can make a child ill.</p>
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
  $('#ax').onclick = title; $('#season').onchange = e => { save.season = e.target.value; save.walk = null; keep(); W.size(season()); faces(); };
  $('#gate').onsubmit = e => { e.preventDefault(); if ($('#sum').value.trim() === '56') { save.last = ''; save.walk = null; keep(); title(); } else $('#gatemsg').textContent = 'That\'s not it. Have another go.'; };
  let sure = false; $('#wipe').onclick = e => { if (!sure) { sure = true; e.target.textContent = 'Tap again to empty it for good'; return; } save.found = {}; save.walk = null; save.last = ''; keep(); title(); };
  show('adult');
}
$('#grown').onclick = adult;

// ---- walking: hold an arrow, use the keys, or touch the path where you want to go ----
for (const [id, d] of [['left', -1], ['right', 1]]) { const b = $('#' + id); b.addEventListener('pointerdown', e => { held = d; aim = null; try { b.setPointerCapture(e.pointerId); } catch {} }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, () => { held = 0; }); b.addEventListener('contextmenu', e => e.preventDefault()); }
$('#land').addEventListener('pointerdown', e => { if (mode !== 'walk') return; pointer = e.clientX; try { $('#land').setPointerCapture(e.pointerId); } catch {} });
$('#land').addEventListener('pointermove', e => { if (pointer !== null) pointer = e.clientX; }); for (const k of ['pointerup', 'pointercancel']) $('#land').addEventListener(k, () => { pointer = null; });
addEventListener('keydown', e => { if (mode !== 'walk') return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); keys.add(e.key); aim = null; } if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button') && !$('#look').hidden) { e.preventDefault(); $('#look').click(); } });
addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => { keys.clear(); held = 0; pointer = null; });

let then = 0, pace = 0, stopped = new Set();
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - then) / 1000 || 0); then = now; const v = W.view();
  if (mode === 'walk') {
    if (pointer !== null) aim = cam + pointer / v.u; let d = held || (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0); if (!d && aim !== null) { if (Math.abs(aim - me.x) < 8) aim = null; else d = Math.sign(aim - me.x); }
    if (d) { const was = me.x; me.dir = d; me.x = Math.max(START - 40, Math.min(HOME + 10, me.x + d * 185 * dt)); me.phase += dt * 9.5; me.swing += (1 - me.swing) * Math.min(1, dt * 12); pace += dt; if (pace > .33) { pace = 0; step(); }
      for (const s of [...walk.spots.filter(s => !s.done), ...(walk.sat ? [] : [{ x: SIT, sit: true }])]) { const stop = s.x - 30; if (!stopped.has(walk.day + s.x) && was < stop && me.x >= stop) { stopped.add(walk.day + s.x); me.x = stop; held = 0; aim = null; pointer = null; keys.clear(); hint(s.sit ? 'Here\'s a good log. Shall we have a sit down?' : byId[s.id].clue, 0); } } }
    else me.swing *= 1 - Math.min(1, dt * 10);
    walk.far = Math.max(walk.far, me.x); const s = near(), b = $('#look'), word = s ? (s.sit ? 'Sit down' : 'Look closer') : ''; if (b.textContent !== word) { b.textContent = word; b.hidden = !word; if (!word && $('#hint').textContent) hintT = setTimeout(() => { $('#hint').textContent = ''; }, 600); }
    if (now - (frame.kept || 0) > 2000) { frame.kept = now; walk.x = me.x; keep(); } const goal = ease(walk.far); t += (goal - t) * Math.min(1, dt); if (me.x >= HOME) home();
  }
  const want = mode === 'title' || night() && !walk ? me.x - v.W * (night() ? .2 : .5) : me.x - v.W * .42; cam = mode === 'title' || Math.abs(want - cam) > v.W * 2 ? want : cam + (want - cam) * Math.min(1, dt * 4); cam = Math.max(-80, cam);
  if (['title', 'walk', 'sit'].includes(mode) || !frame.drawn) { frame.drawn = true; W.draw({ cam, t, x: me.x, dir: me.dir, phase: me.phase, swing: me.swing, look: look(), spots: walk?.spots || [], sitting: me.sitting, hide: mode === 'title' && night(), calm }, now); }
}
addEventListener('resize', () => { W.size(); if (!$('#title').hidden) W.stand(innerHeight - (night() ? $('#go') : $('#who')).getBoundingClientRect().top + 34); frame.drawn = false; }); document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); keys.clear(); held = 0; } });
W.size(season()); faces(); setOn(save.sound); $('#soundb').setAttribute('aria-pressed', save.sound); title(); requestAnimationFrame(frame);
