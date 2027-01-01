// The park, seen from a little above, with room to wander in any direction.
// x runs left to right and y runs from the houses at the top down to the far hedge. Things further down are drawn in front.
import { art, props, foxWalk } from './art.js';
import { finds } from './finds.js';
import { tone, soft } from './palette.js';
import { child } from './child.js';
import { rng, sheet, tree, bush, terrace, load } from './scenery.js';
const TAU = Math.PI * 2, s = h => tone(h, 'scene');
export const WIDE = 3400, DEEP = 2500, GATE = { x: 1700, y: 120 }, POND = { x: 2550, y: 1650, a: 420, b: 225 };
const SEASON = {
  winter: { leaf: null, bush: ['#3f5a3c', '#57784a', '#7a9a5c'], grass: '#98a074', worn: '#a8a982', blade: '#7f8a5f', path: '#c2ab90', litter: ['#a8642f', '#8a4f2a', '#c58745'], flower: null, fall: '#ffffff' },
  spring: { leaf: ['#6fa33c', '#8fc24b', '#b7dd70'], bush: ['#4f7f38', '#6fa145', '#97c35c'], grass: '#8fb566', worn: '#a3c27c', blade: '#6f9a4a', path: '#cdb497', litter: ['#fbe3ee', '#ffffff', '#f7c7da'], flower: ['#fff7d0', '#e9c9dc', '#f2d268'], fall: '#fbd3e2' },
  summer: { leaf: ['#3c7a35', '#559a42', '#82bd58'], bush: ['#2f6634', '#45823f', '#69a550'], grass: '#86a960', worn: '#a0b672', blade: '#678a45', path: '#d2ba98', litter: ['#9aa565', '#b8b072', '#8b9a5c'], flower: ['#ffffff', '#b78fc4', '#e8c65a'], fall: null },
  autumn: { leaf: ['#a8451d', '#d9702a', '#f3a63a'], bush: ['#4b5f33', '#6b7c3e', '#96994d'], grass: '#a5a468', worn: '#b5ae76', blade: '#8a8a50', path: '#c6ab8b', litter: ['#d9702a', '#a8451d', '#f3b23e'], flower: null, fall: '#ec8a2e' },
};
// The light: everything is multiplied by this, so evening comes on slowly and nothing ever flashes.
const LIGHT = [[0, 255, 255, 255], [.4, 255, 244, 224], [.66, 234, 210, 204], [.86, 166, 160, 196], [1, 104, 112, 158]];
const light = t => { let i = 0; while (i < LIGHT.length - 2 && t > LIGHT[i + 1][0]) i++; const a = LIGHT[i], b = LIGHT[i + 1], q = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(j => Math.round(a[j] + (b[j] - a[j]) * q)); };

const PATHS = [[[1700, 60], [1700, 700], [1650, 1250], [1700, 1900], [1650, 2560]], [[1680, 880], [1250, 930], [780, 1150], [640, 1700], [1000, 2120], [1680, 2050]], [[1690, 760], [2200, 720], [2750, 800], [3080, 1200], [3130, 1700], [2850, 2080], [2250, 2160], [1690, 2050]]];
const LAMPS = [[1790, 420], [1580, 900], [1790, 1420], [1780, 2120], [2420, 830], [3190, 1500], [1120, 900]];
// Where each thing can turn up. One of each pair is picked for the day, so the park is the same park but never quite the same walk.
const PLACES = { robin: [[2330, 640], [2800, 650]], blackbird: [[2020, 520], [1330, 620]], greattit: [[1330, 2240], [2180, 1150]], parakeet: [[1330, 480], [2120, 2330]], owl: [[500, 1500], [820, 940]], mallard: [[2480, 1660], [2660, 1640]], heron: [[2130, 1790], [2960, 1830]], frog: [[2800, 1905], [2330, 1905]],
  squirrel: [[1130, 1240], [820, 1900]], fox: [[1210, 1680], [1000, 740]], hedgehog: [[1290, 1890], [900, 2210]], woodlouse: [[930, 1480], [470, 1080]], worm: [[2480, 520], [2640, 480]], snail: [[2960, 560], [2960, 560]], ladybird: [[1900, 1480], [1400, 2330]], bumblebee: [[1930, 1720], [1480, 1500]], plane: [[1930, 1010], [1930, 1010]], chestnut: [[1390, 1130], [1390, 1130]] };
const SIZE = { robin: 78, blackbird: 86, greattit: 76, parakeet: 104, owl: 104, mallard: 104, heron: 156, frog: 64, squirrel: 102, fox: 142, hedgehog: 84, worm: 66, bumblebee: 62 };
const UP = { greattit: 150, parakeet: 190, owl: 130, bumblebee: 62 }, DAYTIME = new Set(['bumblebee', 'ladybird', 'parakeet', 'greattit', 'squirrel', 'blackbird', 'robin']);
const far2 = (a, b, x, y) => (a - x) ** 2 + ((b - y) * 1.3) ** 2;

export function plan(season, seed) { // what's in the park today
  const r = rng(seed); return finds.filter(f => f.seasons.includes(season)).map(f => { const [x, y] = PLACES[f.id][r() < .5 ? 0 : 1]; return { id: f.id, x, y, shown: f.shy ? 0 : 1, flip: r() < .5, beat: r() * 9, from: f.from || 0, shy: !!f.shy }; });
}

export function world(canvas) {
  const c = canvas.getContext('2d'); let k = 1, W, H, S, season, sprites = {}, kit = '', day = [], trees = [], things = [];
  const r = rng(412), scatter = (n, f) => Array.from({ length: n }, () => f(r() * WIDE, 110 + r() * (DEEP - 110)));
  const tufts = scatter(900, (x, y) => ({ x, y, s: .6 + r() * .8 })), litter = scatter(900, (x, y) => ({ x, y, v: Math.floor(r() * 3), a: r() * 3, s: 3 + r() * 3 })), worn = scatter(46, (x, y) => ({ x, y, a: 90 + r() * 170, b: 34 + r() * 60 })), bits = Array.from({ length: 7 }, () => ({ x: r(), y: r(), v: .5 + r() * .6 }));
  const route = PATHS.map(p => { const o = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, d, e] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]]; for (let q = 0; q < 1; q += .05) o.push([0, 1].map(j => .5 * (2 * b[j] + (d[j] - a[j]) * q + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * q * q + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * q ** 3))); } o.push(p.at(-1)); return o; });
  const onPath = (x, y, d) => route.some(p => p.some(([a, b]) => far2(a, b, x, y) < d * d)), inPond = (x, y, m = 0) => ((x - POND.x) / (POND.a + m)) ** 2 + ((y - POND.y) / (POND.b + m)) ** 2 < 1;
  const meadow = (x, y) => (x > 1790 && x < 2080 && y > 1200 && y < 1960) || (x > 1180 && x < 1600 && y > 2150 && y < 2420) || (x > 1370 && x < 1590 && y > 1380 && y < 1700);
  const flowers = scatter(2600, (x, y) => ({ x, y, v: Math.floor(r() * 3), s: 3 + r() * 2 })).filter(f => meadow(f.x, f.y) && !onPath(f.x, f.y, 60));
  const inGarden = (x, y, m = 0) => x > 2240 - m && x < 2880 + m && y > 330 - m && y < 600 + m, spots = Object.values(PLACES).flat();
  const open = (x, y, d) => !onPath(x, y, d) && !inPond(x, y, 130) && !inGarden(x, y, 90) && spots.every(([a, b]) => far2(a, b, x, y) > 150 ** 2) && far2(GATE.x, GATE.y, x, y) > 260 ** 2;
  const place = (n, gap, box, mk) => { const got = []; for (let i = 0; i < 1400 && got.length < n; i++) { const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]); if (open(x, y, 95) && !meadow(x, y) && [...got, ...trees].every(p => far2(p.x, p.y, x, y) > gap * gap)) got.push(mk(x, y)); } return got; };
  const T = (x, y) => ({ kind: 'tree', x, y, v: Math.floor(r() * 4), s: .85 + r() * .3, seen: 1 });
  trees.push(...[...PLACES.greattit, ...PLACES.parakeet, ...PLACES.owl].map(([x, y]) => ({ ...T(x + 4, y - 4), s: 1.05 })), { ...T(1930, 1010), v: 'plane', s: 1 }, { ...T(1390, 1130), v: 'chestnut', s: 1 });
  trees.push(...place(20, 175, [130, 560, 1230, 2150], T)); trees.push(...place(16, 330, [160, 330, 3260, 2420], T));
  const shrubs = [...place(20, 210, [130, 260, 3280, 2420], (x, y) => ({ kind: 'bush', x, y, v: Math.floor(r() * 3), s: .55 + r() * .35 })), ...Array.from({ length: 27 }, (_, i) => ({ kind: 'bush', x: i * 132, y: DEEP + 40 + (i % 3) * 8, v: i % 3, s: 1.15 })), ...Array.from({ length: 22 }, (_, i) => [0, WIDE].map(x => ({ kind: 'bush', x, y: 190 + i * 108, v: (i + 1) % 3, s: 1.05 }))).flat()];
  const reeds = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * TAU + r() * .15; return { kind: 'reed', x: POND.x + Math.cos(a) * (POND.a + 6), y: POND.y + Math.sin(a) * (POND.b + 6), s: .7 + r() * .6, a }; }).filter(q => Math.sin(q.a) < .35 || Math.abs(Math.cos(q.a)) > .86).filter(q => PLACES.heron.every(([x, y]) => far2(x, y, q.x, q.y) > 110 ** 2));
  const scenery = [...trees, ...shrubs, ...reeds, ...LAMPS.map(([x, y]) => ({ kind: 'lamp', x, y }))];

  function size(next) {
    const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1), u = Math.max(.62, Math.min(h / 860, w / 500, 1.25)); season = next || season; S = Object.fromEntries(Object.entries(SEASON[season]).map(([n, v]) => [n, Array.isArray(v) ? v.map(s) : v && s(v)])); W = w / u; H = h / u; k = u * d;
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); const key = season + k.toFixed(2); if (key === kit) return; kit = key; const q = Math.min(k, 1.7), bark = [s('#57424a'), s('#8a6b66')], pale = [s('#9a9272'), s('#c9c19a')];
    const plane = tree(77, 360, q, ...pale, S.leaf), x = plane.e.getContext('2d'), p = rng(4); for (let i = 0; i < 26; i++) { x.fillStyle = [s('#7f7a58'), s('#ded7b4'), s('#8d9270')][i % 3]; x.beginPath(); x.ellipse(plane.w / 2 - 7 + p() * 14, plane.h - 8 - p() * 92, 3 + p() * 3, 5 + p() * 5, p(), 0, TAU); x.fill(); }
    sprites = { tree: [1, 2, 3, 4].map(i => tree(i * 31, 290 + i * 18, q, ...bark, S.leaf)), plane, chestnut: tree(58, 370, q, s('#4f3f3a'), s('#7c645a'), S.leaf), bush: [1, 2, 3].map(i => bush(i * 7, 190, 110, q, S.bush)), dark: load(terrace(false), 960, 440, q * .8), lit: load(terrace(true), 960, 440, q * .8), log: load(props.woodlouse.s, 246, 84, q, 'living'), nettles: load(props.ladybird.s, 240, 170, q, 'living'), wall: load(props.snail.s, 260, 130, q, 'living') };
    for (const id of Object.keys(SIZE)) sprites[id] = load((id === 'fox' ? foxWalk : art[id]).replace(/clipPath id="bb"/, 'clipPath id="bw"').replace('#bb)', '#bw)'), 200, 200, q * SIZE[id] / 200 * 1.1, 'living');
  }
  const start = list => { day = list; things = [...scenery, ...day.map(a => (a.kind = 'find', a))]; };
  const seen = a => a.shown > .5;
  const box = a => a.id === 'woodlouse' ? [150, 56, 0] : a.id === 'ladybird' ? [120, 90, 0] : a.id === 'snail' ? [170, 90, 0] : a.id === 'plane' || a.id === 'chestnut' ? [110, 190, 0] : [SIZE[a.id], SIZE[a.id], UP[a.id] || 0];
  const drift = (a, time) => a.id === 'mallard' ? [Math.sin(time * .07 + a.beat) * 150, Math.cos(time * .07 + a.beat) * 46] : a.id === 'bumblebee' ? [Math.sin(time * .31 + a.beat) * 70, Math.sin(time * .47) * 26] : [0, 0];

  // Which animal is under a finger? Small ones get a bigger target than they look.
  function hit(px, py, cam, time) { const u = k / Math.min(2, devicePixelRatio || 1), x = px / u + cam.x, y = py / u + cam.y, pad = 34 / u; let best, near = 1e9;
    for (const a of day) { if (!seen(a)) continue; const [w, h, up] = box(a), [dx, dy] = drift(a, time), cx = a.x + dx, cy = a.y + dy - up - h / 2; if (Math.abs(x - cx) < Math.max(w / 2, pad) + 6 && Math.abs(y - cy) < Math.max(h / 2, pad) + 6) { const d = (x - cx) ** 2 + (y - cy) ** 2; if (d < near) { near = d; best = a; } } } return best; }
  const closest = (x, y, d, time) => day.filter(seen).map(a => { const [dx, dy] = drift(a, time); return [Math.hypot(a.x + dx - x, a.y + dy - y), a]; }).filter(q => q[0] < (q[1].id === 'mallard' ? d + 190 : d)).sort((a, b) => a[0] - b[0])[0]?.[1];

  function bump(x, y) { // walk round trees and the pond, not through them
    x = Math.max(90, Math.min(WIDE - 90, x)); y = Math.max(100, Math.min(DEEP - 40, y));
    for (const o of trees) { const dx = x - o.x, dy = (y - o.y) * 1.5, d = Math.hypot(dx, dy); if (d < 34) { const m = d || 1; x = o.x + (dx / m || 1) * 34 + (Math.abs(dx) < 3 ? 1.5 : 0); y = o.y + dy / m * 34 / 1.5; } }
    const a = POND.a + 30, b = POND.b + 24, q = Math.hypot((x - POND.x) / a, (y - POND.y) / b); if (q < 1 && q > 0) { x = POND.x + (x - POND.x) / q; y = POND.y + (y - POND.y) / q; } return [x, y];
  }
  // Shy animals keep out of sight while you rush about near them, and come out when you stand still.
  function settle(me, t, dt, still) { for (const a of day) { const near = Math.hypot(a.x - me.x, a.y - me.y) < 330, want = t < a.from || (t > .88 && DAYTIME.has(a.id)) ? 0 : a.shy && near && still < 1.6 ? 0 : a.shy && !near ? a.shown > .5 ? 1 : .0 : 1; a.shown += Math.sign(want - a.shown) * Math.min(Math.abs(want - a.shown), dt * (want ? .7 : 1.6)); } }

  const put = (q, x, y, f = 1, flip) => { if (q.e.naturalWidth === 0) return; const w = q.w * f, h = q.h * f; if (flip) { c.save(); c.translate(x, y); c.scale(-1, 1); c.drawImage(q.e, -w / 2, -h, w, h); c.restore(); } else c.drawImage(q.e, x - w / 2, y - h, w, h); };
  const oval = (x, y, a, b, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); };
  const strip = (p, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
  const shade = 'rgba(40,40,50,.16)', col = { sky: s('#c4d9e2'), low: s('#ece3d2'), wet: s('#9dbcc4'), wet2: s('#b3cdd2'), bank: s('#a99878'), soil: s('#8a6a52'), soil2: s('#755844'), sprout: s('#7c9a5c'), post: s('#a08a6c'), lamp: s('#3b464c'), glass: s('#e6e6dc'), pave: s('#c9c3b8'), reed: s('#8a935c'), head: s('#7d5a3c'), pole: s('#c9a25a') };

  function draw(st, now) { // st: cam{x,y}, t, me, look, calm, hide
    const { cam, t, me } = st, time = st.calm ? 0 : now / 1000, L = cam.x - 20, R = cam.x + W + 20, top = cam.y - 20, low = cam.y + H + 20, on = (x, y, m = 0) => x > L - m && x < R + m && y > top && y < low + m * 1.6;
    c.setTransform(k, 0, 0, k, -cam.x * k, -cam.y * k); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = S.grass; c.fillRect(L, top, W + 40, H + 40);
    if (top < 60) { const g = c.createLinearGradient(0, -800, 0, -200); g.addColorStop(0, col.sky); g.addColorStop(1, col.low); c.fillStyle = g; c.fillRect(L, top, W + 40, 30 - top); }
    for (const a of worn) if (on(a.x, a.y, 260)) oval(a.x, a.y, a.a, a.b, S.worn);
    for (const p of route) strip(p, 92, S.path);
    // garden beds
    if (on(2560, 460, 420)) { c.fillStyle = col.soil; c.beginPath(); c.roundRect(2250, 350, 620, 240, 18); c.fill(); c.fillStyle = col.soil2; for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(2276, 378 + i * 52, 568, 16, 8); c.fill(); } if (season !== 'winter') for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) { const x = 2296 + j * 41, y = 384 + i * 52; c.fillStyle = col.sprout; c.beginPath(); c.ellipse(x - 6, y - 7, 8, 4, .6, 0, TAU); c.ellipse(x + 6, y - 7, 8, 4, -.6, 0, TAU); c.fill(); } }
    // pond
    if (on(POND.x, POND.y, 480)) { oval(POND.x, POND.y, POND.a + 16, POND.b + 13, col.bank); oval(POND.x, POND.y, POND.a, POND.b, col.wet); oval(POND.x - 50, POND.y - 24, POND.a * .7, POND.b * .6, col.wet2); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { const q = (time * .07 + i / 4) % 1; c.globalAlpha = (1 - q) * .8; c.beginPath(); c.ellipse(POND.x - 220 + i * 150, POND.y - 60 + (i % 2) * 110, 10 + q * 54, 4 + q * 22, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1; }
    c.fillStyle = S.blade; c.beginPath(); for (const a of tufts) { if (!on(a.x, a.y) || inGarden(a.x, a.y, 10) || inPond(a.x, a.y, 20)) continue; for (let i = -1; i < 2; i++) { c.moveTo(a.x + i * 4 - 1.6, a.y); c.lineTo(a.x + i * 8 * a.s, a.y - (13 - Math.abs(i) * 3) * a.s); c.lineTo(a.x + i * 4 + 1.6, a.y); } } c.fill();
    if (S.litter && season !== 'summer') for (const a of litter) if (on(a.x, a.y) && a.x < (season === 'autumn' ? WIDE : 1250) && !inPond(a.x, a.y, 10)) { c.fillStyle = S.litter[a.v]; c.beginPath(); c.ellipse(a.x, a.y, a.s * 1.3, a.s * .7, a.a, 0, TAU); c.fill(); }
    if (S.flower) for (const f of flowers) if (on(f.x, f.y)) { c.fillStyle = S.blade; c.fillRect(f.x - .8, f.y - 12, 1.6, 12); oval(f.x, f.y - 13, f.s, f.s * .8, S.flower[f.v]); }
    // houses along the top, with a pavement and railings
    if (top < 60) { c.fillStyle = col.pave; c.fillRect(L, -8, W + 40, 44); for (let i = -1; i < 5; i++) { const x = 384 + i * 768 - 220; if (x + 400 < L || x - 400 > R) continue; put(sprites.dark, x, 0, .8); if (t > .5) { c.globalAlpha = Math.min(1, (t - .5) * 6); put(sprites.lit, x, 0, .8); c.globalAlpha = 1; } } }
    const rail = () => { c.fillStyle = col.lamp; for (let x = Math.ceil(L / 22) * 22; x < R; x += 22) if (Math.abs(x - GATE.x) > 74) c.fillRect(x, 4, 4, 62); for (const y of [12, 52]) { c.fillRect(L, y, Math.max(0, Math.min(R, GATE.x - 76) - L), 4); const a = Math.max(L, GATE.x + 78); c.fillRect(a, y, Math.max(0, R - a), 4); } for (const x of [GATE.x - 90, GATE.x + 68]) { c.fillStyle = col.pave; c.fillRect(x, -28, 24, 98); oval(x + 12, -36, 13, 13, col.pave); } }; if (top < 90) rail();
    // everything that stands up, furthest first. Trees go see-through when they'd hide somebody.
    const folk = [me, ...day.filter(a => a.shown > .3 && !UP[a.id])], list = things.filter(o => on(o.x, o.y, 330)); if (!st.hide) list.push({ kind: 'me', x: me.x, y: me.y }); list.sort((a, b) => a.y - b.y);
    for (const o of list) {
      if (o.kind === 'tree') { const q = typeof o.v === 'string' ? sprites[o.v] : sprites.tree[o.v], hides = folk.some(p => p.y < o.y - 4 && p.y > o.y - q.h * o.s - 20 && Math.abs(p.x - o.x) < q.h * o.s * .5); o.seen += ((hides ? S.leaf ? .34 : .6 : 1) - o.seen) * .08; oval(o.x, o.y - 2, 60 * o.s, 17 * o.s, shade); c.globalAlpha = o.seen; put(q, o.x, o.y, o.s); c.globalAlpha = 1; }
      else if (o.kind === 'bush') { oval(o.x, o.y - 4, 84 * o.s, 16 * o.s, shade); put(sprites.bush[o.v], o.x, o.y, o.s); }
      else if (o.kind === 'reed') { const sway = Math.sin(time * .6 + o.x) * 2; for (let i = -2; i < 3; i++) { c.strokeStyle = col.reed; c.lineWidth = 3; c.beginPath(); c.moveTo(o.x + i * 6, o.y); c.quadraticCurveTo(o.x + i * 7, o.y - 30 * o.s, o.x + i * 9 + sway, o.y - (64 - Math.abs(i) * 9) * o.s); c.stroke(); } oval(o.x + sway * .8, o.y - 62 * o.s, 4, 11, col.head); }
      else if (o.kind === 'lamp') { oval(o.x, o.y, 18, 6, shade); c.fillStyle = col.lamp; c.fillRect(o.x - 3, o.y - 176, 6, 176); c.fillRect(o.x - 8, o.y - 14, 16, 14); c.fillStyle = col.glass; c.beginPath(); c.moveTo(o.x - 8, o.y - 176); c.lineTo(o.x - 12, o.y - 202); c.lineTo(o.x + 12, o.y - 202); c.lineTo(o.x + 8, o.y - 176); c.fill(); c.fillStyle = col.lamp; c.beginPath(); c.moveTo(o.x - 16, o.y - 201); c.lineTo(o.x, o.y - 218); c.lineTo(o.x + 16, o.y - 201); c.fill(); }
      else if (o.kind === 'me') { oval(me.x, me.y + 1, 26, 8, shade); c.save(); c.translate(me.x, me.sitting ? me.y - 4 : me.y); c.scale(.86 * me.dir, .86); child(c, st.look, { phase: me.phase, swing: me.swing, sit: me.sitting, still: me.sitting, cold: season === 'winter' || season === 'autumn' }); c.restore(); }
      else { const [dx, dy] = drift(o, time), up = UP[o.id] || 0, x = o.x + dx, y = o.y + dy, turn = Math.sin(time * .11 + o.beat) < 0 !== o.flip, face = o.id === 'mallard' ? Math.cos(time * .07 + o.beat) < 0 : o.id === 'bumblebee' ? Math.cos(time * .31 + o.beat) < 0 : turn; if (o.shown < .02) continue; c.globalAlpha = o.shown;
        if (!up && o.id !== 'mallard' && o.id !== 'plane' && o.id !== 'chestnut') oval(x, y + 1, box(o)[0] * .44, 9, 'rgba(255,255,246,.34)');
        if (o.id === 'woodlouse') put(sprites.log, x, y, .66); else if (o.id === 'ladybird') put(sprites.nettles, x, y, .62); else if (o.id === 'snail') put(sprites.wall, x, y, .7); else if (o.id === 'plane' || o.id === 'chestnut') oval(x, y + 4, 50, 13, 'rgba(255,255,246,.34)');
        else { const z = SIZE[o.id] / 200, peck = o.id === 'blackbird' || o.id === 'robin' ? Math.max(0, Math.sin(time * .9 + o.beat) - .9) * 30 : 0; put(sprites[o.id], x, y - up - peck + (o.id === 'mallard' ? 14 + Math.sin(time * .8) * 1.5 : SIZE[o.id] * .07) + (o.id === 'bumblebee' ? Math.sin(time * 1.9) * 7 : 0), z, face); } c.globalAlpha = 1; }
    }
    if (!st.calm && S.fall && !st.hide) { c.fillStyle = S.fall; c.globalAlpha = .75; for (const b of bits) { const y = cam.y + (b.y + time * .022 * b.v) % 1 * H, x = cam.x + (b.x * W + Math.sin(time * .5 * b.v + b.y * 9) * 30 + W) % W; c.beginPath(); c.ellipse(x, y, season === 'winter' ? 3 : 5.5, 2.8, time * .4 * b.v, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    const [lr, lg, lb] = light(t); if (lb < 254) { c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgb(${lr},${lg},${lb})`; c.fillRect(L, top, W + 40, H + 40); c.globalCompositeOperation = 'source-over'; }
    if (t > .55) { const a = Math.min(1, (t - .55) * 3); c.globalCompositeOperation = 'lighter'; for (const [x, y] of LAMPS) { if (!on(x, y - 190, 200)) continue; for (const [gy, rad, q] of [[y - 190, 150, .3], [y, 130, .16]]) { const g = c.createRadialGradient(x, gy, 0, x, gy, rad); g.addColorStop(0, `rgba(255,222,160,${a * q})`); g.addColorStop(1, 'rgba(255,210,140,0)'); c.fillStyle = g; c.fillRect(x - rad, gy - rad, rad * 2, rad * 2); } } c.globalCompositeOperation = 'source-over'; }
    if (t > .8 && top < -380) { const q = rng(5); c.fillStyle = '#f4f1e2'; for (let i = 0; i < 70; i++) { const x = q() * WIDE, y = -420 - q() * 500; c.globalAlpha = Math.min(1, (t - .8) * 4) * (.25 + q() * .5); if (x > L && x < R) { c.beginPath(); c.arc(x, y, 1 + q(), 0, TAU); c.fill(); } } c.globalAlpha = 1; oval(1862, -388, 21, 21, '#ece8d6'); }
  }
  return { size, start, draw, hit, closest, bump, settle, seen, get day() { return day; }, view: () => ({ W, H, u: k / Math.min(2, devicePixelRatio || 1) }), get season() { return season; }, nearPond: (x, y) => Math.max(0, 1 - Math.max(0, Math.hypot((x - POND.x) / 1.6, y - POND.y) - POND.b) / 420) };
}
