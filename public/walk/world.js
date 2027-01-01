// The park. Two canvases: the sky, and everything in front of it, which is tinted as it gets dark.
import { props, svg } from './art.js';
export const HOME = 7200, START = 330, SPOTS = [1250, 2450, 4600, 5800], SIT = 3520;
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const TAU = Math.PI * 2;
const SEASON = {
  winter: { leaf: null, bush: ['#3f5a3c', '#57784a', '#7a9a5c'], bank: '#8f9468', bank2: '#a8a777', path: '#b79a7c', path2: '#a3866a', litter: ['#a8642f', '#8a4f2a', '#c58745'], fall: '#ffffff', far: '#8b86ad' },
  spring: { leaf: ['#6fa33c', '#8fc24b', '#b7dd70'], bush: ['#4f7f38', '#6fa145', '#97c35c'], bank: '#7cae4a', bank2: '#9bc75d', path: '#c4a884', path2: '#ae906e', litter: ['#fbe3ee', '#ffffff', '#f7c7da'], fall: '#fbd3e2', far: '#7d9db0' },
  summer: { leaf: ['#3c7a35', '#559a42', '#82bd58'], bush: ['#2f6634', '#45823f', '#69a550'], bank: '#6ba04a', bank2: '#8bb95b', path: '#ceb28a', path2: '#b89a74', litter: ['#ffffff', '#f6d743', '#ffffff'], fall: '#fff8d8', far: '#6e9a9e' },
  autumn: { leaf: ['#a8451d', '#d9702a', '#f3a63a'], bush: ['#4b5f33', '#6b7c3e', '#96994d'], bank: '#a08a4c', bank2: '#bda35c', path: '#bd9a76', path2: '#a88462', litter: ['#d9702a', '#a8451d', '#f3b23e'], fall: '#ec8a2e', far: '#a88a9c' },
};
const SKY = [[0, '#86bde2', '#fbead0'], [.4, '#7ba6d8', '#ffdca3'], [.68, '#6a5da0', '#ff9e6b'], [.86, '#312f66', '#c06c86'], [1, '#131a3d', '#3d4578']];
const TINT = [[0, 60, 30, 80, 0], [.4, 190, 90, 30, .1], [.68, 120, 45, 80, .3], [.86, 42, 32, 84, .56], [1, 16, 20, 56, .7]];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const at = (stops, t, f) => { let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++; const a = stops[i], b = stops[i + 1]; return f(a, b, Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])))); };
const mix = (a, b, k) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`; };

// ---- the child ----
export const looks = [
  { skin: '#8a5a3c', hair: '#211512', style: 'puffs', coat: '#ffc62e', dark: '#dd9a14', hat: '#e0483e', boots: '#e0483e', bag: '#2f7a78' },
  { skin: '#f3c9a5', hair: '#a3502a', style: 'short', coat: '#e0483e', dark: '#b52f2c', hat: '#2f6fae', boots: '#ffc62e', bag: '#37506f' },
  { skin: '#c98f63', hair: '#1f1716', style: 'long', coat: '#3c86c8', dark: '#2865a0', hat: '#ffc62e', boots: '#e0483e', bag: '#8b4a8f' },
  { skin: '#5d3a28', hair: '#171010', style: 'short', coat: '#f0802c', dark: '#c85e17', hat: '#3a9a8a', boots: '#2f6fae', bag: '#4a3a6a' },
  { skin: '#f5d3b8', hair: '#e2b457', style: 'long', coat: '#8f5bb0', dark: '#6f4190', hat: '#f0802c', boots: '#3a9a8a', bag: '#2f6fae' },
  { skin: '#e0ad84', hair: '#3a2419', style: 'bob', coat: '#35a08c', dark: '#21796a', hat: '#f3a6b8', boots: '#8f5bb0', bag: '#c84f3c' },
];
export function child(c, L, { phase = 0, swing = 0, sit = false, still = false, cold = true } = {}) { // feet at 0,0 and facing right
  const bob = sit ? 0 : Math.abs(Math.sin(phase)) * 3 * swing, line = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); };
  const leg = (a, x, back) => { const kx = x + Math.sin(a) * 20, ky = -22 - Math.cos(a) * 1, fx = sit ? x + 34 : x + Math.sin(a) * 30, fy = sit ? -4 : -9 - Math.max(0, -Math.sin(a + .6)) * 7 * swing;
    line(sit ? [[x, -32], [x + 26, -32], [fx, fy - 8]] : [[x, -42], [kx * .5 + x * .5, ky - 8], [fx, fy]], 12, back ? '#2c3550' : '#3b4668');
    c.save(); c.translate(fx, fy); c.rotate(sit ? 0 : -Math.sin(a) * .35 * swing); c.fillStyle = L.boots; c.beginPath(); c.moveTo(-8, -12); c.lineTo(7, -12); c.lineTo(8, -2); c.quadraticCurveTo(18, -1, 18, 9); c.lineTo(-8, 9); c.closePath(); c.fill(); if (back) { c.fillStyle = 'rgba(30,10,50,.25)'; c.fill(); } c.fillStyle = 'rgba(30,10,50,.3)'; c.fillRect(-8, 6, 26, 3); c.restore(); };
  const s = Math.sin(phase) * .85 * swing; leg(-s, -5, true); leg(s, 5, false);
  c.save(); c.translate(0, sit ? 9 : -bob);
  c.fillStyle = L.bag; c.beginPath(); c.roundRect(-31, -82, 22, 40, 8); c.fill(); c.fillStyle = 'rgba(20,10,40,.22)'; c.fillRect(-31, -60, 20, 4);
  line([[3, -76], [3 - s * 18, -50]], 11, L.dark);
  c.fillStyle = L.coat; c.beginPath(); c.moveTo(-13, -84); c.quadraticCurveTo(0, -90, 13, -84); c.quadraticCurveTo(19, -60, 23, -36); c.quadraticCurveTo(0, -30, -22, -36); c.quadraticCurveTo(-18, -62, -13, -84); c.fill();
  c.save(); c.clip(); c.fillStyle = L.dark; c.beginPath(); c.moveTo(-30, -44); c.quadraticCurveTo(0, -37, 30, -47); c.lineTo(30, -20); c.lineTo(-30, -20); c.fill(); c.restore();
  line([[11, -80], [17, -42]], 2, L.dark); c.fillStyle = '#fff'; for (const y of [-72, -60, -48]) { c.beginPath(); c.arc(9 + (y + 80) * .12, y, 1.9, 0, TAU); c.fill(); }
  const hx = 3, hy = -103;
  c.fillStyle = L.hair; if (L.style === 'long') { c.beginPath(); c.roundRect(-20, -112, 22, 40, 10); c.fill(); } if (L.style === 'bob') { c.beginPath(); c.roundRect(-20, -112, 26, 28, 11); c.fill(); } if (L.style === 'puffs') { c.beginPath(); c.arc(-17, -101, 11, 0, TAU); c.fill(); }
  c.fillStyle = L.skin; c.beginPath(); c.arc(hx, hy, 20, 0, TAU); c.fill(); c.beginPath(); c.arc(hx + 20, hy + 3, 4, 0, TAU); c.fill();
  c.fillStyle = L.hair; c.beginPath(); c.arc(hx, hy, 20.5, Math.PI * .86, Math.PI * 1.78); c.quadraticCurveTo(hx + 2, hy - 8, hx - 10, hy - 2); c.quadraticCurveTo(hx - 12, hy + 6, hx - 18, hy + 9); c.fill();
  c.fillStyle = L.skin; c.beginPath(); c.arc(hx - 7, hy + 3, 4.5, 0, TAU); c.fill();
  c.fillStyle = '#1d1420'; c.beginPath(); still ? c.ellipse(hx + 11, hy - 1, 2.6, 3.6, 0, 0, TAU) : c.arc(hx + 11, hy - 1, 2.7, 0, TAU); c.fill();
  c.fillStyle = 'rgba(235,90,80,.34)'; c.beginPath(); c.arc(hx + 8, hy + 7, 4.2, 0, TAU); c.fill(); line([[hx + 11, hy + 10], [hx + 14.5, hy + 10.5], [hx + 17, hy + 8.5]], 1.8, '#5a2420');
  if (cold) { c.fillStyle = L.hat; c.beginPath(); c.moveTo(-18, -109); c.bezierCurveTo(-20, -134, 24, -136, 23, -111); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-20, -115, 45, 9, 4.5); c.fill(); c.beginPath(); c.arc(1, -132, 7.5, 0, TAU); c.fill();
    line([[-11, -84], [15, -83]], 8, L.hat); line([[-10, -82], [-17 - swing * 4, -66 + s * 3]], 7, L.hat); }
  line([[-1, -76], [sit ? 14 : 2 + s * 19, -50 + Math.abs(s) * 4]], 12, L.coat); line([[-4, -72], [sit ? 8 : -3 + s * 17, -52]], 2, L.dark); c.fillStyle = L.skin; c.beginPath(); c.arc(sit ? 17 : 3 + s * 23, -44 + Math.abs(s) * 4, 5.6, 0, TAU); c.fill();
  c.restore();
}

// ---- sprites, drawn once ----
function sheet(w, h, k, f) { const e = document.createElement('canvas'); e.width = Math.ceil(w * k); e.height = Math.ceil(h * k); const c = e.getContext('2d'); c.scale(k, k); f(c); return { e, w, h }; }
function tree(seed, h, k, col, light, leaf) {
  const r = rng(seed), W = h * 1.7, segs = [], tips = [];
  (function grow(x, y, a, l, w, d) { const b = a + (r() - .5) * .25, x1 = x + Math.cos(b) * l, y1 = y + Math.sin(b) * l, cx = x + Math.cos(a) * l * .5, cy = y + Math.sin(a) * l * .5; segs.push([x, y, cx, cy, x1, y1, w]); if (d >= 4) tips.push([x1, y1]); if (d >= 7 || w < .7) return;
    const n = d === 0 ? 3 : r() < .3 ? 3 : 2; for (let i = 0; i < n; i++) grow(x1, y1, b + ((i - (n - 1) / 2) * (.62 + r() * .3)) + (-Math.PI / 2 - b) * .1, l * (.66 + r() * .18), w * (.56 + r() * .12), d + 1); })(W / 2, h, -Math.PI / 2, h * .27, h * .052, 0);
  const over = Math.max(0, -Math.min(...tips.map(p => p[1]))) + (leaf ? h * .1 : 4); // room for twigs above
  return sheet(W, h + over, k, c => { c.translate(0, over); c.lineCap = 'round'; const draw = (colr, dx, f, min) => { c.strokeStyle = colr; for (const [x, y, cx, cy, a, b, w] of segs) { if (w < min) continue; c.lineWidth = w * f; c.beginPath(); c.moveTo(x + w * dx, y); c.quadraticCurveTo(cx + w * dx, cy, a + w * dx * .6, b); c.stroke(); } };
    const blobs = (colr, R, dx, dy, keep) => { c.fillStyle = colr; for (const [x, y] of tips) { if (r() > keep) continue; c.beginPath(); c.arc(x + dx * R + (r() - .5) * R, y + dy * R + (r() - .5) * R, R * (.6 + r() * .5), 0, TAU); c.fill(); } };
    if (leaf) blobs(leaf[0], h * .06, .25, .35, .8); draw(col, 0, 1, 0); draw(light, -.26, .3, 5);
    c.fillStyle = col; c.beginPath(); c.moveTo(W / 2 - h * .026, h * .9); c.quadraticCurveTo(W / 2 - h * .03, h * .98, W / 2 - h * .06, h); c.lineTo(W / 2 + h * .06, h); c.quadraticCurveTo(W / 2 + h * .03, h * .98, W / 2 + h * .026, h * .9); c.fill();
    if (leaf) { blobs(leaf[1], h * .048, 0, 0, .6); blobs(leaf[2], h * .032, -.7, -.9, .4); } });
}
const bush = (seed, w, h, k, cs) => { const r = rng(seed); return sheet(w, h, k, c => cs.forEach((col, j) => { c.fillStyle = col; for (let i = 0; i < 16 - j * 3; i++) { const u = r(), R = h * (.36 - j * .08) * (.7 + r() * .5); c.beginPath(); c.arc(w * (.16 + u * .68) - j * w * .03, h - Math.sin(u * Math.PI) * h * .42 * (.5 + r() * .5) - j * h * .1 + h * .05, R, 0, TAU); c.fill(); } })); };
const house = (x, door, lit) => { const B = '#b5624a', D = '#8f4838', win = (a, b, w, h) => `<rect x="${a - 7}" y="${b - 12}" width="${w + 14}" height="${h + 22}" rx="2" fill="#efe6da"/><rect x="${a}" y="${b}" width="${w}" height="${h}" fill="${lit ? '#ffd873' : '#5d7288'}"/><path d="M${a + w / 2} ${b}V${b + h}M${a} ${b + h / 2}H${a + w}" stroke="#efe6da" stroke-width="5"/>`;
  return `<g transform="translate(${x} 0)"><path d="M150 26H190V90H150Z" fill="${D}"/><path d="M156 12H166V28H156ZM174 12H184V28H174Z" fill="#c98a5a"/><path d="M0 96L20 44H220L240 96Z" fill="#5a5a72"/><rect y="94" width="240" height="346" fill="${B}"/><rect x="212" y="94" width="28" height="346" fill="${D}"/><rect y="90" width="240" height="12" fill="#efe6da"/>${[130, 170, 210, 250, 290, 330, 370, 410].map((y, i) => `<path d="M${10 + i % 2 * 24} ${y}h22M${190 - i % 2 * 30} ${y + 14}h22" stroke="${D}" stroke-width="4" opacity=".6"/>`).join('')}${win(34, 146, 62, 78)}${win(146, 146, 54, 78)}<path d="M12 286H122V440H12Z" fill="#efe6da"/><path d="M6 274H128L120 290H14Z" fill="#5a5a72"/>${win(28, 306, 78, 84)}<path d="M146 290Q176 262 206 290V440H146Z" fill="#efe6da"/><rect x="154" y="298" width="44" height="142" fill="${door}"/><path d="M154 298Q176 278 198 298Z" fill="${lit ? '#ffd873' : '#5d7288'}"/><rect x="162" y="312" width="28" height="44" fill="#0002"/><rect x="162" y="368" width="28" height="44" fill="#0002"/><circle cx="191" cy="366" r="3.5" fill="#f4d27a"/></g>`; };
const terrace = lit => house(0, '#2f6f8f', lit) + house(240, '#e0483e', lit) + house(480, '#2f7a5a', lit) + house(720, '#e8a72e', lit);
const load = (s, w, h, k) => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(svg(s, w, h, `width="${Math.round(w * k)}" height="${Math.round(h * k)}"`)); return { e: i, w, h }; };

export function world(skyEl, landEl) {
  const sc = skyEl.getContext('2d'), c = landEl.getContext('2d'); let k, W, H, G, S, season, floor = 0, sprites = {}, sky = -1, kit = '';
  const gy = x => G + Math.sin(x / 310) * 7 + Math.sin(x / 131) * 4;
  const r = rng(77), list = (n, span, f) => Array.from({ length: n }, (_, i) => f((i + .15 + r() * .7) * span / n, i));
  const nearT = list(17, HOME + 200, (x, i) => ({ x, v: i % 4, s: .8 + r() * .4 })), midT = list(26, 6000, (x, i) => ({ x, v: i % 3, s: .75 + r() * .5 })), farT = list(30, 3600, (x, i) => ({ x, v: i % 3, s: .7 + r() * .6 })),
    bushes = list(22, HOME + 100, (x, i) => ({ x, v: i % 3, s: .6 + r() * .7 })), lamps = [620, 1850, 3050, 4150, 5250, 6500], litter = list(900, HOME + 900, x => ({ x, y: r() ** 1.3, v: Math.floor(r() * 3), a: r() * 3, s: 2.5 + r() * 3.5 })),
    tufts = list(190, HOME + 900, x => ({ x, y: r(), s: .6 + r() * .9 })), fg = list(46, 10600, x => ({ x, s: .7 + r() * .9 })), bits = Array.from({ length: 16 }, () => ({ x: r(), y: r(), s: 2 + r() * 3, v: .5 + r() }));
  const clear = (x, spots, d) => x > 380 && x < HOME - 260 && spots.every(s => Math.abs(s - x) > d);

  // stand(px): how far up the screen the ground sits, so nothing on the title page covers the child
  function stand(px) { floor = px; size(); }
  function size(next) {
    const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1); season = next || season; S = SEASON[season];
    const u = Math.min(h / 600, w / 400); W = w / u; H = h / u; G = H - (floor ? floor / u : Math.max(150, Math.min(H * .25, 215))); k = u * d;
    for (const e of [skyEl, landEl]) { e.width = Math.round(w * d); e.height = Math.round(h * d); } sky = -1;
    const key = season + k.toFixed(2); if (key === kit) return; kit = key; const q = Math.min(k, 2);
    sprites = { near: [1, 2, 3, 4].map(i => tree(i * 31, 560 + i * 45, q, '#57424a', '#8a6b66', S.leaf)), mid: [5, 6, 7].map(i => tree(i * 17, 430, q, '#7a6478', '#94809a', S.leaf)), far: [8, 9, 10].map(i => tree(i * 13, 300, q * .8, S.far, S.far, S.leaf)),
      bush: [1, 2, 3].map(i => bush(i * 7, 190, 110, q, S.bush)), props: Object.fromEntries(Object.entries(props).map(([n, p]) => [n, load(p.s, p.w, p.h, q)])), home: load(terrace(false), 960, 440, q), lit: load(terrace(true), 960, 440, q) };
  }
  const put = (s, x, y, f = 1, ctx = c) => { const w = s.w * f, h = s.h * f; if (x + w / 2 < 0 || x - w / 2 > W) return; if (s.e.complete === false) return; ctx.drawImage(s.e, x - w / 2, y - h, w, h); };

  function paintSky(t) {
    sky = t; sc.setTransform(k, 0, 0, k, 0, 0); const g = sc.createLinearGradient(0, 0, 0, G); at(SKY, t, (a, b, q) => { g.addColorStop(0, mix(a[1], b[1], q)); g.addColorStop(1, mix(a[2], b[2], q)); }); sc.fillStyle = g; sc.fillRect(0, 0, W, H);
    const q = rng(5); if (t > .7) { sc.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { sc.globalAlpha = Math.min(1, (t - .7) * 4) * (.3 + q() * .7); sc.beginPath(); sc.arc(q() * W, q() * G * .75, .6 + q() * 1.1, 0, TAU); sc.fill(); } sc.globalAlpha = 1; }
    const sun = t < .8, x = sun ? W * .76 : W * .74, y = sun ? G * (.32 + t * .72) : G * (.62 - (t - .8) * 1.9), R = sun ? 34 : 24, h = sc.createRadialGradient(x, y, R * .6, x, y, R * 5); h.addColorStop(0, sun ? 'rgba(255,240,190,.75)' : 'rgba(215,225,255,.35)'); h.addColorStop(1, 'rgba(255,240,200,0)'); sc.fillStyle = h; sc.fillRect(0, 0, W, H);
    sc.fillStyle = sun ? '#fff6d8' : '#f4f2e2'; sc.beginPath(); sc.arc(x, y, R, 0, TAU); sc.fill(); if (!sun) { sc.fillStyle = '#d9d7c6'; for (const [a, b, d] of [[-8, -5, 5], [6, 6, 7], [7, -10, 3]]) { sc.beginPath(); sc.arc(x + a, y + b, d, 0, TAU); sc.fill(); } }
    sc.fillStyle = `rgba(255,255,255,${.5 - t * .36})`; for (const [a, b, m] of [[.2, .2, 1], [.52, .11, .7], [.93, .3, .8]]) for (const [dx, dy, R] of [[-38, 4, 15], [-16, -6, 22], [12, -2, 26], [38, 5, 15]]) { sc.beginPath(); sc.ellipse(W * a + dx * m, G * b + dy * m, R * m * 1.25, R * m * .72, 0, 0, TAU); sc.fill(); }
  }
  function skyline(o) { c.fillStyle = S.far; c.globalAlpha = .42; const q = rng(21); for (let i = 0, x = 0; i < 46; i++) { const w = 34 + q() * 60, h = 50 + q() * 70, X = x - o; x += w; if (X > W || X + w < 0) continue; const top = G - 40 - h; c.fillRect(X, top, w + 1, h + 60);
      if (i % 9 === 4) { c.beginPath(); c.moveTo(X + 4, top); c.lineTo(X + w / 2, top - 120); c.lineTo(X + w - 4, top); c.fill(); } else if (i % 9 === 7) { c.fillRect(X + w * .25, top - 90, w * .5, 92); } else if (i % 9 === 1) { c.beginPath(); c.arc(X + w / 2, top, w * .36, Math.PI, 0); c.fill(); c.fillRect(X + w / 2 - 2, top - w * .36 - 22, 4, 24); } else if (i % 2) { c.beginPath(); c.moveTo(X, top); c.lineTo(X + w / 2, top - 20); c.lineTo(X + w, top); c.fill(); } } c.globalAlpha = 1; }

  function draw(st, now) { // st: cam, t, x, dir, phase, swing, look, spots[{id,x,done}], sitting, hide, calm
    const { cam, t } = st; if (Math.abs(t - sky) > .004 || sky < 0) paintSky(t);
    c.setTransform(k, 0, 0, k, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); const time = st.calm ? 0 : now / 1000, busy = [...SPOTS, SIT];
    skyline(cam * .08); c.globalAlpha = .5; for (const a of farT) put(sprites.far[a.v], a.x - cam * .2, G - 18, a.s);
    c.globalAlpha = 1; c.fillStyle = mix(S.bank, '#9a97b8', .42); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, G - 46 + Math.sin((x + cam * .45) / 190) * 13); c.lineTo(W + 20, H); c.fill();
    c.globalAlpha = .82; for (const a of midT) put(sprites.mid[a.v], a.x - cam * .45, G - 34 + Math.sin(a.x / 190) * 13, a.s); c.globalAlpha = 1;
    c.fillStyle = S.bank; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, gy(x + cam) - 26 + Math.sin((x + cam) / 83) * 4); c.lineTo(W + 20, H); c.fill();
    c.fillStyle = S.bank2; for (const a of tufts) { const x = a.x - cam; if (x < -20 || x > W + 20) continue; const y = gy(a.x) - 18 + a.y * 12; c.beginPath(); for (let i = -2; i < 3; i++) { c.moveTo(x + i * 3 - 1.6, y); c.lineTo(x + i * 6 * a.s, y - (15 - Math.abs(i) * 3) * a.s); c.lineTo(x + i * 3 + 1.6, y); } c.fill(); }
    // railings and the way in
    for (let x = -260; x < 250; x += 20) { const X = x - cam; if (X < -10 || X > W) continue; c.fillStyle = '#2b4a44'; c.fillRect(X, gy(x) - 108, 5, 92); c.beginPath(); c.moveTo(X - 3, gy(x) - 106); c.lineTo(X + 2.5, gy(x) - 120); c.lineTo(X + 8, gy(x) - 106); c.fill(); }
    c.fillStyle = '#2b4a44'; c.fillRect(-270 - cam, G - 96, 510, 6); c.fillRect(-270 - cam, G - 38, 510, 6); for (const x of [-270, 236]) { c.fillStyle = '#cdbfae'; c.fillRect(x - cam, G - 142, 32, 130); c.fillStyle = '#a89886'; c.fillRect(x - cam + 22, G - 142, 10, 130); c.fillStyle = '#e2d6c6'; c.fillRect(x - cam - 5, G - 150, 42, 12); c.beginPath(); c.arc(x - cam + 16, G - 162, 13, 0, TAU); c.fill(); }
    for (const a of bushes) if (clear(a.x, busy, 210)) put(sprites.bush[a.v], a.x - cam, gy(a.x) - 8, a.s);
    for (const a of nearT) if (clear(a.x, busy, 250)) put(sprites.near[a.v], a.x - cam, gy(a.x) - 12, a.s * 1.05);
    for (const x of lamps) { const X = x - cam, y = gy(x); if (X < -40 || X > W + 40) continue; c.fillStyle = '#26333c'; c.fillRect(X - 3, y - 186, 6, 176); c.fillRect(X - 9, y - 26, 18, 16); c.fillRect(X - 12, y - 186, 24, 4); c.fillStyle = t > .5 ? '#ffe9a3' : '#dfe9ee'; c.beginPath(); c.moveTo(X - 9, y - 187); c.lineTo(X - 13, y - 214); c.lineTo(X + 13, y - 214); c.lineTo(X + 9, y - 187); c.fill(); c.fillStyle = '#26333c'; c.beginPath(); c.moveTo(X - 17, y - 213); c.lineTo(X, y - 232); c.lineTo(X + 17, y - 213); c.fill(); }
    put(t > .55 ? sprites.lit : sprites.home, HOME + 360 - cam, gy(HOME) - 6);
    for (const s of st.spots) { if (s.id === 'fox') continue; const p = sprites.props[s.id], tall = p.h > 300; put(p, s.x - cam, gy(s.x) - 10 + (['robin', 'squirrel'].includes(s.id) && !s.done ? Math.max(0, Math.sin(time * 5)) * -2 : 0), tall ? 1.15 : 1); }
    put(sprites.props.sit, SIT - cam, gy(SIT) - 8, .62);
    // path
    c.fillStyle = S.path; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, gy(x + cam) - 9); c.lineTo(W + 20, H); c.fill(); c.fillStyle = S.path2; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, gy(x + cam) + 34 + Math.sin((x + cam) / 60) * 4); c.lineTo(W + 20, H); c.fill();
    c.fillStyle = S.bank; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, gy(x + cam) + 66 + Math.sin((x + cam) / 97) * 7); c.lineTo(W + 20, H); c.fill();
    for (const a of litter) { const x = a.x - cam; if (x < -8 || x > W + 8) continue; c.fillStyle = S.litter[a.v]; c.beginPath(); c.ellipse(x, gy(a.x) - 2 + a.y * (H - G), a.s * 1.3, a.s * .6, a.a, 0, TAU); c.fill(); }
    for (const s of st.spots) if (s.id === 'fox') put(sprites.props.fox, s.x - cam, gy(s.x) + 40); // mud lies on the path
    if (!st.hide) { const X = st.x - cam, y = gy(st.x) + 14; c.fillStyle = 'rgba(40,20,50,.24)'; c.beginPath(); c.ellipse(X, y + 1, 30, 6, 0, 0, TAU); c.fill(); c.save(); c.translate(X, st.sitting ? y - 14 : y); c.scale(st.dir, 1); child(c, st.look, { phase: st.phase, swing: st.swing, sit: st.sitting, cold: season === 'winter' || season === 'autumn' }); c.restore(); }
    // leaves, petals or a few flakes in the air, then grass close to us
    if (!st.calm) { c.fillStyle = S.fall; for (const b of bits) { const y = (b.y + time * .035 * b.v) % 1 * (H + 20), x = ((b.x * W * 1.4 + Math.sin(time * b.v + b.y * 9) * 22 - cam * .9 - time * 9) % (W * 1.2) + W * 1.2) % (W * 1.2); c.globalAlpha = season === 'autumn' ? .95 : .7; c.beginPath(); c.ellipse(x, y, b.s * (season === 'winter' ? .6 : 1.4), b.s * .6, time * b.v + b.x * 6, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    c.fillStyle = mix(S.bush[0], '#1c2430', .35); for (const a of fg) { const x = a.x - cam * 1.3; if (x < -60 || x > W + 60) continue; c.beginPath(); for (let i = -4; i < 5; i++) { const sway = Math.sin(time * 1.1 + a.x) * 2.5; c.moveTo(x + i * 6 - 4, H + 4); c.quadraticCurveTo(x + i * 8, H - 26 * a.s, x + i * 13 * a.s + sway, H - (62 - Math.abs(i) * 8) * a.s); c.quadraticCurveTo(x + i * 9 + 4, H - 20 * a.s, x + i * 6 + 4, H + 4); } c.fill(); }
    // dusk
    const [R, g, b, A] = at(TINT, t, (a, z, q) => a.slice(1).map((v, i) => v + (z[i + 1] - v) * q)); if (A > .01) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(${R | 0},${g | 0},${b | 0},${A})`; c.fillRect(0, 0, W, H); }
    const glow = (x, y, rad, a) => { if (x < -rad || x > W + rad) return; const q = c.createRadialGradient(x, y, 0, x, y, rad); q.addColorStop(0, `rgba(255,214,120,${a})`); q.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = q; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); };
    if (t > .5) { c.globalCompositeOperation = 'lighter'; const a = Math.min(1, (t - .5) * 2.6); for (const x of lamps) glow(x - cam, gy(x) - 200, 130, a * .6); for (let i = 0; i < 4; i++) { const hx = HOME - 120 + i * 240 - cam, y = gy(HOME) - 446; glow(hx + 67, y + 348, 90, a * .42); glow(hx + 65, y + 186, 62, a * .34); glow(hx + 173, y + 186, 60, a * .34); } }
    c.globalCompositeOperation = 'source-over';
  }
  return { size, stand, draw, view: () => ({ W, H, G, u: k / Math.min(2, devicePixelRatio || 1) }), get season() { return season; } };
}
