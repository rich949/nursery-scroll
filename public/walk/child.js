// The child, drawn in code, with eight to choose from, and the grown-up who goes along with them. Feet at 0,0.
// Every part has a place on the body: how far forward it is and how far to the side. Turning the body (face, in radians)
// moves each part round, so the child can face any way at all and turns smoothly in between.
// 0 is facing right, a quarter turn is facing you, half a turn is facing left, three quarters is walking away.
import { tone, blade } from './palette.js';
// iPads that stopped at iPadOS 15 can't draw a box with round corners by themselves.
if (globalThis.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r = 0) { r = Math.min(Math.abs(w) / 2, Math.abs(h) / 2, Array.isArray(r) ? r[0] : r); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
const TAU = Math.PI * 2, MUD = tone('#6b4a34'), METAL = tone('#3b3d46'), GLASS = tone('#c9e0e6'), WOOD = tone('#a06a38');
// The names are read out by screen readers. They don't mention hats, because those come and go with the weather.
export const looks = [
  { name: 'Yellow coat, dark hair in two puffs', skin: '#8a5a3c', hair: '#211512', style: 'puffs', coat: '#ffc62e', dark: '#dd9a14', hat: '#e0483e', boots: '#e0483e', bag: '#2f7a78' },
  { name: 'Red coat, short red hair, glasses', glasses: 1, skin: '#eebf98', hair: '#a3502a', style: 'short', coat: '#e0483e', dark: '#b52f2c', hat: '#2f6fae', boots: '#ffc62e', bag: '#37506f' },
  { name: 'Blue coat, long dark hair', skin: '#c48a5e', hair: '#1f1716', style: 'long', coat: '#3c86c8', dark: '#2865a0', hat: '#ffc62e', boots: '#e0483e', bag: '#8b4a8f' },
  { name: 'Orange coat, short dark hair, hearing aid', aid: '#8ec5e8', skin: '#5d3a28', hair: '#171010', style: 'short', coat: '#f0802c', dark: '#c85e17', hat: '#3a9a8a', boots: '#2f6fae', bag: '#4a3a6a' },
  { name: 'Purple coat, long fair hair', skin: '#f2cdb0', hair: '#e2b457', style: 'long', coat: '#8f5bb0', dark: '#6f4190', hat: '#f0802c', boots: '#3a9a8a', bag: '#2f6fae' },
  { name: 'Blue coat, short dark hair, uses a wheelchair', wheels: 1, skin: '#dba67c', hair: '#3a2419', style: 'bob', coat: '#35a08c', dark: '#21796a', hat: '#f3a6b8', boots: '#8f5bb0', bag: '#c84f3c' },
  { name: 'Red coat, purple headscarf', scarf: '#8f5bb0', skin: '#b37a50', hair: '#1f1716', style: 'scarf', coat: '#d8553f', dark: '#b03c2c', hat: '#8f5bb0', boots: '#2f6fae', bag: '#2f7a78' },
  { name: 'Green coat, dark hair in two puffs, glasses', glasses: 1, skin: '#6e4630', hair: '#171010', style: 'puffs', coat: '#5b8f4a', dark: '#457236', hat: '#ffc62e', boots: '#8f5bb0', bag: '#a8452f' },
].map((l, i) => ({ ...l, pat: i % 4 })).map(l => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, k !== 'name' && k !== 'skin' && v[0] === '#' ? tone(v) : v])));

// Their grown-up: the same skin and hair, a long coat, longer legs.
export const grownUp = K => ({ ...K, grown: 1, pat: 2, wheels: 0, glasses: 0, aid: '', style: K.scarf ? 'scarf' : K.style === 'short' ? 'short' : 'bob', coat: tone('#6b7f8c'), dark: tone('#566874'), hat: tone('#c9b07a'), boots: tone('#4f4a46'), bag: tone('#7a5a42') });

export function child(c, K, { phase = 0, swing = 0, face = 0, sit = false, hold = '', cold = true, sun = false, hood = false, mud = 0, hand = null, glance = 0 } = {}) { // glance: how far the head is turned from the body
  blade(c);
  const co = Math.cos(face), si = Math.sin(face), flat = Math.abs(si), TILT = .34;
  const at = (f, r) => [f * co - r * si, (f * si + r * co)]; // [across the screen, towards you]
  const line = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = w > 6 ? 'round' : 'butt'; c.lineJoin = 'bevel'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const disc = (x, y, a, b, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b ?? a, 0, 0, TAU); c.fill(); };
  const chair = K.wheels, tall = K.grown ? 34 : 0; if (chair) sit = true; const push = chair ? Math.sin(phase * .6) * 11 * swing : 0;
  const bob = sit ? 0 : Math.abs(Math.sin(phase)) * 3 * swing, drop = sit ? 9 : -bob - tall, stride = s => Math.sin(phase + (s > 0 ? 0 : Math.PI)) * .85 * swing;

  const leg = s => { const a = stride(s), r = s * 5.5, far = at(0, r)[1] < -2, f = sit ? 34 : Math.sin(a) * 30, up = sit ? 6 : Math.max(0, Math.cos(phase + (s > 0 ? 0 : Math.PI))) * 7 * swing, [hx, hd] = at(0, r), [kx, kd] = at(sit ? 22 : f * .45, r * 1.1), [x, d] = at(f, r * 1.1), y = -9 + d * TILT - up;
    line([[hx, (sit ? -32 : -42 - tall) + hd * TILT], [kx, (sit ? -32 : -24 - tall * .5) + kd * TILT - up * .6], [x, y - (sit ? 4 : 0)]], 12, far ? '#4a5066' : '#565d76'); if (mud > .3) for (const [q, w, z] of [[-3, -12, 3], [3, -18, 2.4], [0, -25, 2]]) { c.globalAlpha = Math.min(1, mud * 1.2); disc(x * .8 + kx * .2 + q, y + w, z, z, MUD); c.globalAlpha = 1; }
    const boot = col => { c.fillStyle = col; c.beginPath(); c.roundRect(x - 8, y - 12, 15.5, 17, 4); c.fill(); disc(x + co * 6, y + 3 + si * 3.4, 8.5 + Math.abs(co) * 4, 6.2, col); }; boot(K.boots); if (far) { c.globalAlpha = .2; boot('#33303f'); c.globalAlpha = 1; }
    if (mud > .02) { c.save(); c.beginPath(); c.rect(x - 22, y + 9 - mud * 18, 44, 30); c.clip(); boot(MUD); c.restore(); } };
  // hand: where the hand they're holding is, from their own feet. The arm on that side reaches for it.
  const hs = hand && (Math.abs(si) < .2 ? near1() : -si * hand[0] > 0 ? 1 : -1); function near1() { return at(0, 1)[1] > 0 ? 1 : -1; }
  const arm = s => { if (s === hs) { const [x, d] = at(0, s * 12), y = -76 + d * .1 + drop; line([[x, y], hand], 11.5, K.coat); disc(hand[0], hand[1], 5.4, 5.4, K.skin); return; } const r = s * (13.5 + flat * 2.5), a = stride(-s), up = hold === 'eyes' || (hold === 'lens' && s > 0), far = at(0, r)[1] < -3, [sx, sd] = at(0, r * .86), [hx, hd] = up ? at(hold === 'eyes' ? 17 : 25, hold === 'eyes' ? s * 7 : 9) : chair ? at(push, s * 19) : at(sit ? 15 : Math.sin(a) * 20, r * 1.3), y0 = -76 + sd * .1 + drop, y1 = (up ? hold === 'eyes' ? -99 : -66 : -49 + Math.abs(a) * 3) + hd * .16 + drop;
    if (flat > .5 && !up) line([[sx, y0 + 4], [hx, y1]], 14, K.dark); line([[sx, y0], ...(up ? [[(sx + hx) / 2 - si * s * 5, Math.max(y0, y1) + 7]] : []), [hx, y1]], 11.5, far ? K.dark : K.coat); disc(hx, y1 + (up ? -2 : 5), 5.4, 5.4, K.skin);
    if (up && hold === 'lens') { const [lx, ld] = at(34, 9), y = y1 - 14 + ld * .1; line([[hx, y1 - 2], [lx, y]], 4.5, WOOD); c.globalAlpha = .75; disc(lx, y - 9, 6 + flat * 6, 12, GLASS); c.globalAlpha = 1; c.strokeStyle = METAL; c.lineWidth = 3; c.beginPath(); c.ellipse(lx, y - 9, 6 + flat * 6, 12, 0, 0, TAU); c.stroke(); } };
  const bag = () => { const [x, d] = at(-19.5, 0), w = 10 + flat * 6; c.fillStyle = K.bag; c.beginPath(); c.roundRect(x - w, -83 + d * .08 + drop, w * 2, 41, 8); c.fill(); c.fillStyle = 'rgba(30,24,40,.16)'; c.fillRect(x - w, -61 + d * .08 + drop, w * 2, 4); if (si < -.3) { c.beginPath(); c.roundRect(x - 8, -56 + drop, 16, 10, 3); c.fill(); } };
  const longHair = () => { c.fillStyle = K.hair; const [x] = at(-10, 0), w = 11 + flat * 8; if (K.style === 'long') { c.beginPath(); c.roundRect(x - w, -113 + drop, w * 2, 41, 11); c.fill(); } if (K.style === 'bob') { c.beginPath(); c.roundRect(x - w - 1, -113 + drop, w * 2 + 2, 29, 11); c.fill(); } if (K.style === 'puffs' && !hood) for (const s of [-1, 1]) { const [px] = at(-12, s * 17); disc(px + 3 * co, -104 + drop, 11, 11, K.hair); } };

  // The wheelchair: two big wheels to push, two little ones at the front.
  const wheel = s => { const [x, d] = at(-2, s * 20), y = -21 + d * TILT * .6, w = Math.max(4, 22 * Math.abs(co)); c.lineWidth = 5; c.strokeStyle = METAL; c.beginPath(); c.ellipse(x, y, w, 22, 0, 0, TAU); c.stroke(); if (w > 8) { c.lineWidth = 1.6; c.strokeStyle = '#8b929b'; c.beginPath(); for (let i = 0; i < 6; i++) { const a = phase * .5 + i * TAU / 6; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * w * .9, y + Math.sin(a) * 20); } c.stroke(); disc(x, y, 3.4, 3.4, K.coat); } const [fx, fd] = at(25, s * 13); disc(fx, -6 + fd * TILT, 3 + Math.abs(co) * 3, 6, METAL); };
  const frame = () => { const [bx, bd] = at(-17, 0), w = 5 + flat * 13; c.fillStyle = METAL; c.beginPath(); c.roundRect(bx - w, -62 + bd * .1, w * 2, 38, 5); c.fill(); for (const s of [-1, 1]) { const [a, ad] = at(-15, s * 14), [b, bd2] = at(19, s * 12), [e, ed] = at(32, s * 9); line([[a, -27 + ad * TILT], [b, -27 + bd2 * TILT], [e, -5 + ed * TILT]], 4, METAL); } };
  const near = at(0, 1)[1] > 0 ? 1 : -1; if (chair) { wheel(-near); frame(); if (flat > .9 && si < 0) wheel(near); }
  const parts = [[at(0, 5.5)[1], () => leg(1)], [at(0, -5.5)[1], () => leg(-1)]].sort((a, b) => a[0] - b[0]); parts.forEach(p => p[1]());
  const body = [...(K.grown ? [] : [[at(-19, 0)[1], bag]]), [at(hold ? 8 : 0, 13.5)[1] + flat, () => arm(1)], [at(hold === 'eyes' ? 8 : 0, -13.5)[1] + flat, () => arm(-1)], [0, coat]].sort((a, b) => a[0] - b[0]);
  if (si > -.35) longHair(); body.forEach(p => p[1]()); if (chair && !(flat > .9 && si < 0)) wheel(near);
  function coat() { const w = flat * 1.5, y = drop, hem = -35 + y + tall * .45; c.fillStyle = K.coat; c.beginPath(); [[-11 - w, -87 + y], [12 + w, -86 + y], [18 + w, -66 + y], [27 + w, hem - 1], [11, hem + 5], [-8, hem + 2], [-26 - w, hem + 1], [-19 - w, -64 + y]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](a, b)); c.fill();
    // each coat is printed with its own pattern, and it slides round as they turn
    c.save(); c.clip(); c.fillStyle = K.dark; c.beginPath(); [[-34, hem - 9], [0, hem - 5], [34, hem - 10], [34, hem + 12], [-34, hem + 12]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](a, b)); c.fill(); c.fillStyle = 'rgba(247,241,226,.78)'; c.beginPath(); const off = ((face / TAU * 72) % 9 + 9) % 9; for (let r = 0, q = -72 + y; q < hem - 12; q += K.pat === 2 ? 8 : 12, r++) for (let x = -36 + off + (r % 2) * 4.5; x < 36; x += 9) { const g = K.pat === 0 ? [[0, 3], [4.5, -2], [9, 3], [9, 6], [4.5, 1], [0, 6]] : K.pat === 1 ? [[0, 5], [1, 0], [6, -3], [5, 3]] : K.pat === 2 ? [[0, 0], [6.5, -.6], [6.5, 1.8], [0, 1.4]] : [[3, -3], [6, 1], [3, 5], [0, 1]]; g.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a, q + b)); c.closePath(); } c.fill(); if (mud > .5) { c.globalAlpha = (mud - .5) * 2; for (const [x, b, r] of [[-9, -42, 4], [8, -48, 3], [2, -38, 4.5], [13, -58, 2.4]]) disc(x, b + y, r, r, MUD); c.globalAlpha = 1; } c.restore();
    if (flat > .5 && si > 0) for (const s of [-1, 1]) line([[s * 11 * si, -84 + y], [s * 12 * si, -58 + y]], 4, K.bag); }

  // a headscarf goes round the face and down over the shoulders
  if (K.scarf && !hood) { c.fillStyle = K.scarf; c.beginPath(); c.moveTo(-15, -96 + drop); c.quadraticCurveTo(-20, -74 + drop, 0, -70 + drop); c.quadraticCurveTo(20, -74 + drop, 15, -96 + drop); c.fill(); }
  // the head: a ball, with the face on whichever side it's turned to
  head(face + glance);
  function head(face) { const co = Math.cos(face), si = Math.sin(face), flat = Math.abs(si);
  const hx = 3 * co, hy = -103 + drop, on = (a, r) => [hx + Math.cos(face + a) * r, Math.sin(face + a)];
  if (hood) disc(hx - 2 * co, hy, 23.5, 24, K.coat); else disc(hx, hy, K.scarf ? 22.5 : 20.5, K.scarf ? 23 : 20.5, K.scarf || K.hair);
  if (!hood && !K.scarf) for (const s of [-1, 1]) { const [x, d] = on(s * 1.75, 19); if (d > -.3) { disc(x, hy + 3, 4.4, 4.4, K.skin); if (K.aid) { c.strokeStyle = K.aid; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.arc(x, hy + 2, 6, Math.PI * .75, Math.PI * 1.9); c.stroke(); } } }
  if (si > -.8) { c.save(); c.beginPath(); c.arc(hx, hy, hood || K.scarf ? 18 : 20.2, 0, TAU); c.clip(); const off = si < 0 ? 9 + -si * 17 : 9; if (hood) disc(hx, hy, 18, 18, si > -.35 ? K.hair : K.coat); disc(hx + off * co, hy + 6 + si * 1.5, 17.5, 17.5, K.skin); c.restore();
    if (si > -.45) { disc(hx + 20 * co, hy + 3 + si * 2.5, flat > .6 ? 2.6 : 3.8, flat > .6 ? 2.2 : 3.8, K.skin); if (flat > .6) { c.globalAlpha = .16; disc(hx + 20 * co, hy + 5.5, 2.8, 1.8, '#5a2420'); c.globalAlpha = 1; } }
    for (const s of [-1, 1]) { const [x, d] = on(s * .48, 14); if (d > -.02) line([[x, hy - 4], [x, hy + 2]], 3.8, '#22323a'); }
    if (K.glasses) { const pts = []; for (const s of [-1, 1]) { const [x, d] = on(s * .48, 15); if (d > -.1) { c.globalAlpha = .35; disc(x, hy - 1, 5.6, 6, '#ffffff'); c.globalAlpha = 1; c.strokeStyle = '#3a3442'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, hy - 1, 3.4 + flat * 2.6, 6, 0, 0, TAU); c.stroke(); pts.push(x); } const [ex, ed] = on(s * 1.5, 19.5); if (ed > -.2 && d > -.1) line([[x + Math.sign(ex - x) * 4, hy - 2], [ex, hy]], 1.8, '#3a3442'); } if (pts.length === 2 && flat > .4) line([[Math.min(...pts) + 5, hy - 1.5], [Math.max(...pts) - 5, hy - 1.5]], 1.8, '#3a3442'); }
    if (si > -.3) { const [mx] = on(0, 15), w = 2.6 + flat * 2.4; line([[mx - w, hy + 9.4], [mx + w * .2, hy + 11.2], [mx + w, hy + 8.8]], 2, '#22323a'); } }
  if (si <= -.35 && !hood) longHair();
  if (hood) { c.strokeStyle = K.dark; c.lineWidth = 2.4; if (si > -.7) { c.beginPath(); c.arc(hx, hy, 18.6, 0, TAU); c.stroke(); } }
  else if (cold && !K.scarf && !K.grown) { c.fillStyle = K.hat; c.beginPath(); c.moveTo(hx - 21, hy - 6); c.bezierCurveTo(hx - 23, hy - 32, hx + 23, hy - 32, hx + 21, hy - 6); c.fill(); c.fillStyle = '#f6f2ea'; c.beginPath(); c.roundRect(hx - 22.5, hy - 12, 45, 9, 4.5); c.fill(); disc(hx - co * 2, hy - 29, 7.5, 7.5, '#f6f2ea'); }
  else if (sun && !K.scarf) { c.fillStyle = K.hat; c.beginPath(); c.moveTo(hx - 19, hy - 8); c.bezierCurveTo(hx - 20, hy - 31, hx + 20, hy - 31, hx + 19, hy - 8); c.fill(); disc(hx + co * 3, hy - 8 + si * 1.5, 30, 6.5 + flat * 1.5, K.hat); c.fillStyle = '#f6f2ea'; c.beginPath(); c.roundRect(hx - 19, hy - 15, 38, 4.5, 2); c.fill(); }
  if (cold && !hood && !K.scarf) { line([[-12, -84 + drop], [0, -82 + drop], [13, -84 + drop]], 8, K.hat); const [tx, td] = at(-9, 9); if (td > -6) line([[tx, -82 + drop], [tx - co * 5, -66 + drop]], 7, K.hat); }
  if (hold === 'eyes' && si > -.5) for (const s of [-1, 1]) { const [x, d] = at(23, s * 6.5); disc(x, hy + d * .05, 5 + flat * 1.5, 6.5, METAL); if (si > .3) disc(x, hy, 4, 4, GLASS); }
  }
}
