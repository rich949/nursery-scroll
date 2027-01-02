// Reading aloud, the music and the sounds of the park. The voice is recordings in voice/. Everything else is made on the device.
import { clip } from './words.js';
import { packs } from './voice.js';
let rainbed, ctx, out, music, wild, wind, water, road, talk, on = { sound: true, music: false, voice: true, effects: true };

const noise = (sec, f) => { const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * f(i / d.length); return b; };
const glide = (g, v, s = .4) => { if (!g) return; g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(v, ctx.currentTime, s); };
function build() {
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }; out = gain(on.sound ? .8 : 0, ctx.destination);
  const room = ctx.createConvolver(), wet = gain(.28, out), warm = ctx.createBiquadFilter(); room.buffer = noise(2.6, q => (1 - q) ** 3.2); room.connect(wet); warm.type = 'lowpass'; warm.frequency.value = 1900; music = gain(on.music ? 1 : 0, warm); warm.connect(out); warm.connect(room); talk = gain(1, out); wild = gain(on.effects ? 1 : 0, out); wild.connect(room);
  const bed = (type, f) => { const n = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = gain(0, out); n.buffer = noise(5, () => 1); n.loop = true; q.type = type; q.frequency.value = f; n.connect(q).connect(g); n.start(); return g; }; wind = bed('lowpass', 320); water = bed('bandpass', 760); road = bed('bandpass', 260);
}
// Phones only allow sound after a tap. An iPhone's silent switch also mutes a web page's sound, unless the page says it's for listening to, the way a video is. So it says so, and our own button is the only switch that matters.
// Before iOS 16.4 there was no way to say it. There, a silent recording playing on a loop does the same job.
let quiet; function aloud() {
  try { if (navigator.audioSession) { navigator.audioSession.type = on.sound ? 'playback' : 'auto'; return; } } catch { /* the old way, then */ }
  if (!/iP(hone|ad|od)/.test(navigator.userAgent) && !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return;
  if (!quiet) { const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), s = (at, w) => [...w].forEach((q, i) => b.setUint8(at + i, q.charCodeAt(0))); s(0, 'RIFF'); b.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); s(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); quiet = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); quiet.loop = true; quiet.setAttribute('playsinline', ''); quiet.setAttribute('x-webkit-airplay', 'deny'); }
  if (on.sound && !document.hidden) quiet.play()?.catch(() => {}); else quiet.pause();
}
export function wake() { try { aloud(); ctx ||= new AudioContext(); if (ctx.state !== 'running' && on.sound) ctx.resume(); if (!out) build(); } catch { ctx = null; } }
// Nothing carries on playing once the page is out of sight.
document.addEventListener('visibilitychange', () => { aloud(); if (!ctx) return; if (document.hidden) ctx.suspend(); else if (on.sound) ctx.resume(); });
export function setOn(next) { on = { ...on, ...next }; if (out) { glide(out, on.sound ? .8 : 0, .05); glide(music, on.music ? 1 : 0, .2); glide(wild, on.effects ? 1 : 0, .05); if (!on.effects) { air(0, 0); rainfall(0); engines(0); } } if (!on.sound || !on.voice) hush(); aloud(); if (ctx && !document.hidden) { if (on.sound) ctx.resume(); else setTimeout(() => !on.sound && ctx.suspend(), 250); } }
export function air(windy, pond) { if (!out) return; if (!on.effects) windy = pond = 0; glide(wind, windy * .05, 1); glide(water, pond * .02, 1); }

// Cars going past. It fades away as they stop, so there's something to listen for at the kerb.
export const engines = v => { if (out) glide(road, on.effects ? v * v * .16 : 0, .25); };

// ---- reading aloud: the music drops right down while somebody is talking ----
const tapes = new Map(); let last = [], turn = 0, playing = null, talking = 0;
export const busy = () => talking === turn && !!talking; // is somebody in the middle of saying something?
const files = new Map(), load = u => { if (!files.has(u)) files.set(u, fetch(u).then(r => r.ok ? r.arrayBuffer() : Promise.reject(u)).catch(e => { files.delete(u); throw e; })); return files.get(u); };
const tape = text => { const u = clip(text), [f, from, size] = packs[u] || [u, 0]; if (!tapes.has(u)) tapes.set(u, load(f).then(b => ctx.decodeAudioData(b.slice(from, size ? from + size : undefined))).catch(() => { tapes.delete(u); return null; })); return tapes.get(u); };
export const ready = lines => { if (ctx) lines.forEach(tape); }; // fetch ahead, so there's no wait
export const hush = () => { turn++; lastEach?.(-1); if (playing) { const { n, g } = playing; playing = null; g.gain.setTargetAtTime(0, ctx.currentTime, .05); n.stop(ctx.currentTime + .3); } if (out) glide(music, on.music ? 1 : 0, .8); };
async function speak(lines, force, each, gap = 520) { // each: told which line it's on, as it starts
  hush(); if (!ctx || !out || !on.sound || !(force || on.voice)) return; const mine = talking = turn, all = lines.map(tape); glide(music, on.music ? .22 : 0, .25);
  for (const [i, t] of all.entries()) { const b = await t; if (mine !== turn) return; if (!b) continue; each?.(i); await new Promise(next => { const n = ctx.createBufferSource(), g = ctx.createGain(); n.buffer = b; n.connect(g).connect(talk); n.onended = next; playing = { n, g }; n.start(ctx.currentTime + .05); }); if (mine !== turn) return; playing = null; await new Promise(r => setTimeout(r, gap)); if (mine !== turn) return; }
  talking = 0; each?.(-1); glide(music, on.music ? 1 : 0, 1.2);
}
let lastEach, lastGap; export const say = (words, each, gap) => { last = [words].flat(); lastEach = each; lastGap = gap; speak(last, false, each, gap); }; // gap: how long to rest between lines
export const cue = (words, each, gap) => { last = words; lastEach = each; lastGap = gap; }; // ready for when somebody asks to hear it, but not said yet
export const again = () => speak(last, true, lastEach, lastGap);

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
export const rainfall = v => { if (!out) return; if (!rainbed) { const n = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); g.gain.value = 0; n.buffer = noise(4, () => Math.random() < .5 ? 1 : .35); n.loop = true; q.type = 'highpass'; q.frequency.value = 1500; n.connect(q).connect(g).connect(out); n.start(); rainbed = g; } glide(rainbed, on.effects ? v * .035 : 0, 1.2); };
export const plop = (v = 1) => { note(360 + Math.random() * 120, 0, .13, .22 * v, 880); rustle(.02, .22 * Math.min(1.6, .6 + v), .32 * v, 1100); };
export const squelch = () => { note(150, 0, .16, .3, 82, 'triangle'); rustle(.02, .2, .5, 420); note(190, .14, .09, .12, 330); };
export const patter = (v = 1) => { rustle(0, .06, .5 * v, 1800 + Math.random() * 900); note(240, 0, .05, .1 * v, 150); };
export const knock = (f = 620) => { note(f, 0, f > 1500 ? .5 : .07, .2, f * (f > 1500 ? .99 : .7), 'triangle'); rustle(0, .04, .4, f * 1.6); };
export const tick = () => note(523, 0, .3, .1);
export const nope = () => note(262, 0, .35, .1);
export const buzz = () => { for (let i = 0; i < 3; i++) note(165, i * .8, .9, .09, 150 + i * 12, 'triangle'); };
// A tune to match a row of dots: the higher the dot, the higher the note.
export const hum = dots => dots.forEach(([, y], i) => note(980 - y * 11, i * .22, .2, .16));
// Bird calls are only ever real recordings. There's no point teaching a child to listen for a made-up one. There aren't any yet. To add one, put it here under its bird, and say who recorded it at the end of the For grown-ups page in main.js.
export const calls = {};
export const call = (id, vol = 1) => { level = vol; calls[id]?.(); level = 1; };
