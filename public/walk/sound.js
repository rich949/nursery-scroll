// Reading aloud, the music and the sounds of the park. The voice is recordings in voice/. Everything else is made on the device, and nothing is sent anywhere.
import { clip } from './words.js';
import { packs } from './voice.js';
let rainbed, ctx, out, music, wild, wind, water, talk, on = { sound: true, music: true, voice: true };

const noise = (sec, f) => { const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * f(i / d.length); return b; };
const glide = (g, v, s = .4) => { if (!g) return; g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(v, ctx.currentTime, s); };
function build() {
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }; out = gain(on.sound ? .8 : 0, ctx.destination);
  const room = ctx.createConvolver(), wet = gain(.28, out), warm = ctx.createBiquadFilter(); room.buffer = noise(2.6, q => (1 - q) ** 3.2); room.connect(wet); warm.type = 'lowpass'; warm.frequency.value = 1900; music = gain(on.music ? 1 : 0, warm); warm.connect(out); warm.connect(room); talk = gain(1, out); wild = gain(1, out); wild.connect(room);
  const bed = (type, f) => { const n = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = gain(0, out); n.buffer = noise(5, () => 1); n.loop = true; q.type = type; q.frequency.value = f; n.connect(q).connect(g); n.start(); return g; }; wind = bed('lowpass', 320); water = bed('bandpass', 760);
}
export function wake() { try { ctx ||= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); if (!out) build(); } catch { ctx = null; } } // phones only allow sound after a tap
export function setOn(next) { on = { ...on, ...next }; if (out) { glide(out, on.sound ? .8 : 0, .05); glide(music, on.music ? 1 : 0, .2); } if (!on.sound || !on.voice) hush(); }
export function air(windy, pond) { if (!out) return; glide(wind, windy * .05, 1); glide(water, pond * .02, 1); }

// ---- reading aloud: the music drops right down while somebody is talking ----
const tapes = new Map(); let last = [], turn = 0, playing = null;
const files = new Map(), load = u => { if (!files.has(u)) files.set(u, fetch(u).then(r => r.ok ? r.arrayBuffer() : Promise.reject(u)).catch(e => { files.delete(u); throw e; })); return files.get(u); };
const tape = text => { const u = clip(text), [f, from, size] = packs[u] || [u, 0]; if (!tapes.has(u)) tapes.set(u, load(f).then(b => ctx.decodeAudioData(b.slice(from, size ? from + size : undefined))).catch(() => { tapes.delete(u); return null; })); return tapes.get(u); };
export const ready = lines => { if (ctx) lines.forEach(tape); }; // fetch ahead, so there's no wait
export const hush = () => { turn++; if (playing) { const { n, g } = playing; playing = null; g.gain.setTargetAtTime(0, ctx.currentTime, .05); n.stop(ctx.currentTime + .3); } if (out) glide(music, on.music ? 1 : 0, .8); };
async function speak(lines, force) {
  hush(); if (!ctx || !out || !(force || (on.sound && on.voice))) return; const mine = turn, all = lines.map(tape); glide(music, on.music ? .22 : 0, .25);
  for (const t of all) { const b = await t; if (mine !== turn) return; if (!b) continue; await new Promise(next => { const n = ctx.createBufferSource(), g = ctx.createGain(); n.buffer = b; n.connect(g).connect(force ? ctx.destination : talk); n.onended = next; playing = { n, g }; n.start(ctx.currentTime + .05); }); if (mine !== turn) return; playing = null; await new Promise(r => setTimeout(r, 520)); if (mine !== turn) return; }
  glide(music, on.music ? 1 : 0, 1.2);
}
export const say = words => { last = [words].flat(); speak(last); };
export const again = () => speak(last, true);

// ---- a soft piano ----
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => { const [, l, a, o] = n.match(/([A-G])([#b]?)(\d)/); return 440 * 2 ** ((N[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0) + (o - 4) * 12 - 9) / 12); };
function key(name, vol = .1, len = 2.6) { if (!ctx || !on.sound || !on.music || !music) return; const f = hz(name), t = ctx.currentTime, hold = len * Math.min(1.5, Math.max(.6, (330 / f) ** .4)), g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .018); g.gain.exponentialRampToValueAtTime(vol * .32, t + hold * .3); g.gain.exponentialRampToValueAtTime(.0002, t + hold); g.connect(music);
  for (const [m, v] of [[1, 1], [2.001, .3], [3.003, .1], [4.01, .035]]) { const o = ctx.createOscillator(), q = ctx.createGain(); o.frequency.value = f * m; q.gain.value = v; o.connect(q).connect(g); o.start(t); o.stop(t + hold + .05); } }

// In the street, the park and the playground: Bach's Prelude in C (1722). Five notes make each bar, played in the order he wrote them, twice over.
const BACH = `C4 E4 G4 C5 E5|C4 D4 A4 D5 F5|B3 D4 G4 D5 F5|C4 E4 G4 C5 E5|C4 E4 A4 E5 A5|C4 D4 F#4 A4 D5|B3 D4 G4 D5 G5|B3 C4 E4 G4 C5|A3 C4 E4 G4 C5|D3 A3 D4 F#4 C5|G3 B3 D4 G4 B4|G3 Bb3 E4 G4 C#5|F3 A3 D4 A4 D5|F3 Ab3 D4 F4 B4|E3 G3 C4 G4 C5|E3 F3 A3 C4 F4|D3 F3 A3 C4 F4|G2 D3 G3 B3 F4|C3 E3 G3 C4 E4|C3 G3 Bb3 C4 E4|F2 F3 A3 C4 E4|F#2 C3 A3 C4 Eb4|Ab2 F3 B3 C4 D4|G2 F3 G3 B3 D4|G2 E3 G3 C4 E4|G2 D3 G3 C4 F4|G2 D3 G3 B3 F4|G2 Eb3 A3 C4 F#4|G2 E3 G3 C4 G4|G2 D3 G3 C4 F4|G2 D3 G3 B3 F4|C2 C3 G3 Bb3 E4`.split('|').flatMap(b => { const n = b.split(' '), half = [0, 1, 2, 3, 4, 2, 3, 4].map(i => [n[i]]); return [...half, ...half]; })
  .concat('C2 C3 F3 A3 C4 F4 C4 A3 C4 A3 F3 A3 F3 D3 F3 D3 C2 B2 G4 B4 D5 F5 D5 B4 D5 B4 G4 B4 D4 F4 E4 D4'.split(' ').map(n => [n]), [['C2', 'C3', 'E4', 'G4', 'C5']], Array(15).fill([]));
// By the canal: Pachelbel's Canon (about 1690). Four notes to each of his eight chords, with the tune on top.
const CANON = (() => { const ch = ['D3 A3 D4 F#4', 'A2 E3 A3 C#4', 'B2 F#3 B3 D4', 'F#2 C#3 F#3 A3', 'G2 D3 G3 B3', 'D3 A3 D4 F#4', 'G2 D3 G3 B3', 'A2 E3 A3 C#4'].map(q => q.split(' ')), top = ['', 'F#5 E5 D5 C#5 B4 A4 B4 C#5', 'D5 C#5 B4 A4 G4 F#4 G4 E4', 'D5/F#5 A5/G5 F#5/D5 F#5/E5 D5/B4 D5/A4 G4/B4 A4/G4']; return top.flatMap(t => ch.flatMap((c, i) => { const [a, b] = (t.split(' ')[i] || '').split('/'); return c.map((n, j) => [n, ...(j === 0 && a ? ['*' + a] : j === 2 && b ? ['*' + b] : [])]); })); })();
// In the woods: the opening of Bach's first Cello Suite (about 1720), an octave up so small speakers can play it.
const CELLO = 'G3 D4 B4 A4 B4 D4 B4 D4 G3 D4 B4 A4 B4 D4 B4 D4 G3 E4 C5 B4 C5 E4 C5 E4 G3 E4 C5 B4 C5 E4 C5 E4 G3 F#4 C5 B4 C5 F#4 C5 F#4 G3 F#4 C5 B4 C5 F#4 C5 F#4 G3 G4 B4 A4 B4 G4 B4 G4 G3 G4 B4 A4 B4 G4 B4 F#4 G3 E4 B4 A4 B4 G4 F#4 G4 E4 G4 F#4 G4 B3 D4 C#4 B3 C#4 G4 A4 G4 A4 G4 A4 G4 C#4 G4 A4 G4 A4 G4 A4 G4 F#4 A4 D5 C#5 D5 A4 G4 A4 F#4 A4 G4 A4 D4 F#4 E4 D4 E3 B3 G4 F#4 G4 B3 G4 B3 E3 B3 G4 F#4 G4 B3 G4 B3 E3 C#4 D4 E4 D4 C#4 B3 A3 G4 F#4 E4 D5 C#5 B4 A4 G4 F#4 E4 D4 D5 A4 D5 F#4 A4 D4 E4 F#4 A4 G4 F#4 E4 D4'.split(' ').map(n => [n]);
const TUNES = { bach: BACH, canon: CANON, cello: CELLO }; let tune = BACH;
export const place = name => { const next = TUNES[name] || BACH; if (next !== tune) { tune = next; if (!evening) at = 0; } };
// As it gets dark: the opening of Satie's first Gymnopedie (1888). One entry a beat, three beats a bar.
const SATIE = (() => { const tune = [, , , , [, 'F#5', 'A5'], ['G5', 'F#5', 'C#5'], ['B4', 'C#5', 'D5'], ['A4'], ['F#4'], , , , [, 'F#5', 'A5'], ['G5', 'F#5', 'C#5'], ['B4', 'C#5', 'D5'], ['A4']], o = []; for (let i = 0; i < 16; i++) for (let b = 0; b < 3; b++) o.push([...(b === 0 ? [i % 2 ? 'D2' : 'G2'] : b === 1 ? (i % 2 ? ['A3', 'C#4', 'F#4'] : ['B3', 'D4', 'F#4']) : []), ...(tune[i]?.[b] ? ['*' + tune[i][b]] : [])]); return o; })();
let at = 0, evening = false;
// Called while the child is walking. Their feet carry the tune along; when they stop, the last notes ring and it goes quiet.
export function stride(t) { if (!evening && t > .6 && at % 16 === 0) { evening = true; at = 0; } if (evening && t < .5) { evening = false; at = 0; }
  const list = evening ? SATIE : tune, now = list[at % list.length]; now.forEach(n => n[0] === '*' ? key(n.slice(1), evening ? .13 : .1, 3.6) : key(n, evening ? .05 : at % 8 === 0 ? .11 : .075, evening ? 3.4 : 2.4)); at++; return evening ? .8 + Math.max(0, t - .6) * .6 : .31 + t * .08; }

// ---- small sounds ----
let level = 1; const note = (f, at, len, vol = .2, to = f, type = 'sine') => { if (!ctx || !on.sound || !wild) return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol * level * .5, t + Math.min(.03, len / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(wild); o.start(t); o.stop(t + len + .05); };
const rustle = (at, len, vol, f) => { if (!ctx || !on.sound || !wild) return; const t = ctx.currentTime + at, n = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noise(len, p => (1 - p) ** 2); q.type = 'bandpass'; q.frequency.value = f; g.gain.value = vol * .5; n.connect(q).connect(g).connect(wild); n.start(t); };
export const step = () => rustle(0, .12, .12, 700 + Math.random() * 500);
export const leaves = () => { rustle(0, .25, .5, 2000); rustle(.12, .2, .35, 1400); };
// Rain, water and mud.
export const rainfall = v => { if (!out) return; if (!rainbed) { const n = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); g.gain.value = 0; n.buffer = noise(4, () => Math.random() < .5 ? 1 : .35); n.loop = true; q.type = 'highpass'; q.frequency.value = 1500; n.connect(q).connect(g).connect(out); n.start(); rainbed = g; } glide(rainbed, v * .035, 1.2); };
export const plop = (v = 1) => { note(360 + Math.random() * 120, 0, .13, .22 * v, 880); rustle(.02, .22 * Math.min(1.6, .6 + v), .32 * v, 1100); };
export const squelch = () => { note(150, 0, .16, .3, 82, 'triangle'); rustle(.02, .2, .5, 420); note(190, .14, .09, .12, 330); };
export const patter = (v = 1) => { rustle(0, .06, .5 * v, 1800 + Math.random() * 900); note(240, 0, .05, .1 * v, 150); };
export const knock = (f = 620) => { note(f, 0, f > 1500 ? .5 : .07, .2, f * (f > 1500 ? .99 : .7), 'triangle'); rustle(0, .04, .4, f * 1.6); };
export const tick = () => note(523, 0, .3, .1);
export const nope = () => note(262, 0, .35, .1);
// Rough copies of real calls, good enough to tell apart. Swap in recordings one day.
export const calls = {
  greattit: () => { for (let i = 0; i < 4; i++) { note(4300, i * .42, .17, .2); note(3200, i * .42 + .19, .19, .2); } },
  pigeon: () => { [[0, .22], [.3, .5], [.9, .42], [1.45, .18], [1.72, .3]].forEach(([a, l], i) => note(i === 1 ? 480 : 430, a, l, .3, i === 1 ? 440 : 410)); },
  sparrow: () => { for (let i = 0; i < 7; i++) note(3300 + (i % 2) * 500, i * .26, .09, .2, 4700 - (i % 3) * 300); },
  parakeet: () => { for (let i = 0; i < 3; i++) note(2500, i * .24, .15, .05, 3100, 'sawtooth'); },
  robin: () => { [5200, 4300, 6000, 3900, 4800, 5600, 3600, 4400].forEach((f, i) => note(f, i * .13 + (i > 3 ? .15 : 0), .11, .12, f * (i % 2 ? 1.15 : .85))); },
  blackbird: () => { [[1900, 2200], [2300, 2000], [1700, 1750], [2100, 2500], [1800, 1600]].forEach(([a, b], i) => note(a, i * .24, .22, .2, b)); note(4600, 1.3, .1, .05, 5600); note(5200, 1.42, .1, .05, 4300); },
  owl: () => { note(760, 0, .55, .22, 720); note(700, 1.5, .18, .14, 680); for (let i = 0; i < 9; i++) note(740, 1.85 + i * .11, .13, .1 + i * .012, 735); },
  mallard: () => { for (let i = 0; i < 4; i++) note(420 - i * 18, i * .3, .2, .07 - i * .01, 300, 'sawtooth'); },
  coo: () => { [[0, .5], [.62, .18], [.84, .6]].forEach(([a, l]) => note(330, a, l, .3, 300)); [[1.9, .5], [2.52, .18], [2.74, .6]].forEach(([a, l]) => note(335, a, l, .26, 300)); },
  magpie: () => { for (let i = 0; i < 9; i++) { rustle(i * .085, .06, .5, 2100); note(1500, i * .085, .05, .05, 1150, 'sawtooth'); } },
  coot: () => { note(950, 0, .12, .1, 720, 'sawtooth'); note(980, .7, .12, .09, 740, 'sawtooth'); },
  kingfisher: () => { note(5600, 0, .22, .16, 4900); note(5500, .42, .2, .14, 4800); note(5600, .7, .2, .1, 4900); },
  woodpecker: () => { for (let i = 0; i < 13; i++) { note(520, i * .052, .05, .3 * (1 - i * .05), 380, 'triangle'); rustle(i * .052, .03, .6 * (1 - i * .05), 1100); } },
  bumblebee: () => { for (let i = 0; i < 3; i++) note(165, i * .8, .9, .09, 150 + i * 12, 'triangle'); },
};
export const call = (id, vol = 1) => { level = vol; calls[id]?.(); level = 1; };
