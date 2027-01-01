// The child, drawn in code, with six to choose from. Feet at 0,0.
// Every part has a place on the body: how far forward it is and how far to the side. Turning the body (face, in radians)
// moves each part round, so the child can face any way at all and turns smoothly in between.
// 0 is facing right, a quarter turn is facing you, half a turn is facing left, three quarters is walking away.
import { tone } from './palette.js';
const TAU = Math.PI * 2, MUD = tone('#6b4a34'), METAL = tone('#3b3d46'), GLASS = tone('#c9e0e6'), WOOD = tone('#a06a38');
export const looks = [
  { skin: '#8a5a3c', hair: '#211512', style: 'puffs', coat: '#ffc62e', dark: '#dd9a14', hat: '#e0483e', boots: '#e0483e', bag: '#2f7a78' },
  { skin: '#f3c9a5', hair: '#a3502a', style: 'short', coat: '#e0483e', dark: '#b52f2c', hat: '#2f6fae', boots: '#ffc62e', bag: '#37506f' },
  { skin: '#c98f63', hair: '#1f1716', style: 'long', coat: '#3c86c8', dark: '#2865a0', hat: '#ffc62e', boots: '#e0483e', bag: '#8b4a8f' },
  { skin: '#5d3a28', hair: '#171010', style: 'short', coat: '#f0802c', dark: '#c85e17', hat: '#3a9a8a', boots: '#2f6fae', bag: '#4a3a6a' },
  { skin: '#f5d3b8', hair: '#e2b457', style: 'long', coat: '#8f5bb0', dark: '#6f4190', hat: '#f0802c', boots: '#3a9a8a', bag: '#2f6fae' },
  { skin: '#e0ad84', hair: '#3a2419', style: 'bob', coat: '#35a08c', dark: '#21796a', hat: '#f3a6b8', boots: '#8f5bb0', bag: '#c84f3c' },
].map(l => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, v[0] === '#' ? tone(v) : v])));

export function child(c, K, { phase = 0, swing = 0, face = 0, sit = false, hold = '', cold = true, hood = false, mud = 0 } = {}) {
  const co = Math.cos(face), si = Math.sin(face), flat = Math.abs(si), TILT = .34;
  const at = (f, r) => [f * co - r * si, (f * si + r * co)]; // [across the screen, towards you]
  const line = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const disc = (x, y, a, b, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b ?? a, 0, 0, TAU); c.fill(); };
  const bob = sit ? 0 : Math.abs(Math.sin(phase)) * 3 * swing, drop = sit ? 9 : -bob, stride = s => Math.sin(phase + (s > 0 ? 0 : Math.PI)) * .85 * swing;

  const leg = s => { const a = stride(s), r = s * 5.5, far = at(0, r)[1] < -2, f = sit ? 34 : Math.sin(a) * 30, up = sit ? 6 : Math.max(0, Math.cos(phase + (s > 0 ? 0 : Math.PI))) * 7 * swing, [hx, hd] = at(0, r), [kx, kd] = at(sit ? 22 : f * .45, r * 1.1), [x, d] = at(f, r * 1.1), y = -9 + d * TILT - up;
    line([[hx, (sit ? -32 : -42) + hd * TILT], [kx, (sit ? -32 : -24) + kd * TILT - up * .6], [x, y - (sit ? 4 : 0)]], 12, far ? '#4a5066' : '#565d76'); if (mud > .3) for (const [q, w, z] of [[-3, -12, 3], [3, -18, 2.4], [0, -25, 2]]) { c.globalAlpha = Math.min(1, mud * 1.2); disc(x * .8 + kx * .2 + q, y + w, z, z, MUD); c.globalAlpha = 1; }
    const boot = col => { c.fillStyle = col; c.beginPath(); c.roundRect(x - 8, y - 12, 15.5, 17, 4); c.fill(); disc(x + co * 6, y + 3 + si * 3.4, 8.5 + Math.abs(co) * 4, 6.2, col); }; boot(K.boots); if (far) { c.globalAlpha = .2; boot('#33303f'); c.globalAlpha = 1; }
    if (mud > .02) { c.save(); c.beginPath(); c.rect(x - 22, y + 9 - mud * 18, 44, 30); c.clip(); boot(MUD); c.restore(); } };
  const arm = s => { const r = s * (13.5 + flat * 2.5), a = stride(-s), up = hold === 'eyes' || (hold === 'lens' && s > 0), far = at(0, r)[1] < -3, [sx, sd] = at(0, r * .86), [hx, hd] = up ? at(hold === 'eyes' ? 17 : 25, hold === 'eyes' ? s * 7 : 9) : at(sit ? 15 : Math.sin(a) * 20, r * 1.3), y0 = -76 + sd * .1 + drop, y1 = (up ? hold === 'eyes' ? -99 : -66 : -49 + Math.abs(a) * 3) + hd * .16 + drop;
    if (flat > .5 && !up) line([[sx, y0 + 4], [hx, y1]], 14, K.dark); line([[sx, y0], ...(up ? [[(sx + hx) / 2 - si * s * 5, Math.max(y0, y1) + 7]] : []), [hx, y1]], 11.5, far ? K.dark : K.coat); disc(hx, y1 + (up ? -2 : 5), 5.4, 5.4, K.skin);
    if (up && hold === 'lens') { const [lx, ld] = at(34, 9), y = y1 - 14 + ld * .1; line([[hx, y1 - 2], [lx, y]], 4.5, WOOD); c.globalAlpha = .75; disc(lx, y - 9, 6 + flat * 6, 12, GLASS); c.globalAlpha = 1; c.strokeStyle = METAL; c.lineWidth = 3; c.beginPath(); c.ellipse(lx, y - 9, 6 + flat * 6, 12, 0, 0, TAU); c.stroke(); } };
  const bag = () => { const [x, d] = at(-19.5, 0), w = 10 + flat * 6; c.fillStyle = K.bag; c.beginPath(); c.roundRect(x - w, -83 + d * .08 + drop, w * 2, 41, 8); c.fill(); c.fillStyle = 'rgba(30,24,40,.16)'; c.fillRect(x - w, -61 + d * .08 + drop, w * 2, 4); if (si < -.3) { c.beginPath(); c.roundRect(x - 8, -56 + drop, 16, 10, 3); c.fill(); } };
  const longHair = () => { c.fillStyle = K.hair; const [x] = at(-10, 0), w = 11 + flat * 8; if (K.style === 'long') { c.beginPath(); c.roundRect(x - w, -113 + drop, w * 2, 41, 11); c.fill(); } if (K.style === 'bob') { c.beginPath(); c.roundRect(x - w - 1, -113 + drop, w * 2 + 2, 29, 11); c.fill(); } if (K.style === 'puffs' && !hood) for (const s of [-1, 1]) { const [px] = at(-12, s * 17); disc(px + 3 * co, -104 + drop, 11, 11, K.hair); } };

  const parts = [[at(0, 5.5)[1], () => leg(1)], [at(0, -5.5)[1], () => leg(-1)]].sort((a, b) => a[0] - b[0]); parts.forEach(p => p[1]());
  const body = [[at(-19, 0)[1], bag], [at(hold ? 8 : 0, 13.5)[1] + flat, () => arm(1)], [at(hold === 'eyes' ? 8 : 0, -13.5)[1] + flat, () => arm(-1)], [0, coat]].sort((a, b) => a[0] - b[0]);
  if (si > -.35) longHair(); body.forEach(p => p[1]());
  function coat() { const w = flat * 1.5, y = drop; c.fillStyle = K.coat; c.beginPath(); c.moveTo(-13 - w, -84 + y); c.quadraticCurveTo(0, -90 + y, 13 + w, -84 + y); c.quadraticCurveTo(19 + w, -60 + y, 23 + w, -36 + y); c.quadraticCurveTo(0, -30 + y, -23 - w, -36 + y); c.quadraticCurveTo(-19 - w, -62 + y, -13 - w, -84 + y); c.fill();
    c.save(); c.clip(); c.fillStyle = K.dark; c.beginPath(); c.moveTo(-32, -44 + y); c.quadraticCurveTo(0, -37 + y, 32, -44 + y); c.lineTo(32, -20 + y); c.lineTo(-32, -20 + y); c.fill(); if (mud > .5) { c.globalAlpha = (mud - .5) * 2; for (const [x, b, r] of [[-9, -42, 4], [8, -48, 3], [2, -38, 4.5], [13, -58, 2.4]]) disc(x, b + y, r, r, MUD); c.globalAlpha = 1; } c.restore();
    if (si > -.3) { const x = 11 * co; line([[x, -81 + y], [x * 1.5, -40 + y]], 2, K.dark); for (const b of [-72, -60, -48]) disc(x * (1 + (b + 81) * .012) - 2.6 * co + (flat > .5 ? 4 : 0), b + y, 1.9, 1.9, '#f6f2ea'); if (flat > .5 && si > 0) for (const s of [-1, 1]) line([[s * 11 * si, -84 + y], [s * 12 * si, -58 + y]], 4, K.bag); } }

  // the head: a ball, with the face on whichever side it's turned to
  const hx = 3 * co, hy = -103 + drop, on = (a, r) => [hx + Math.cos(face + a) * r, Math.sin(face + a)];
  if (hood) disc(hx - 2 * co, hy, 23.5, 24, K.coat); else disc(hx, hy, 20.5, 20.5, K.hair);
  if (!hood) for (const s of [-1, 1]) { const [x, d] = on(s * 1.75, 19); if (d > -.3) disc(x, hy + 3, 4.4, 4.4, K.skin); }
  if (si > -.8) { c.save(); c.beginPath(); c.arc(hx, hy, hood ? 18 : 20.2, 0, TAU); c.clip(); const off = si < 0 ? 9 + -si * 17 : 9; if (hood) disc(hx, hy, 18, 18, si > -.35 ? K.hair : K.coat); disc(hx + off * co, hy + 6 + si * 1.5, 17.5, 17.5, K.skin); c.restore();
    if (si > -.45) { disc(hx + 20 * co, hy + 3 + si * 2.5, flat > .6 ? 2.6 : 3.8, flat > .6 ? 2.2 : 3.8, K.skin); if (flat > .6) { c.globalAlpha = .16; disc(hx + 20 * co, hy + 5.5, 2.8, 1.8, '#5a2420'); c.globalAlpha = 1; } }
    for (const s of [-1, 1]) { const [x, d] = on(s * .48, 14); if (d > -.02) disc(x, hy - 1, 2.6, sit ? 3.4 : 2.8, '#2a2029'); const [bx, bd] = on(s * .85, 14); if (bd > .1) disc(bx, hy + 7, 4, 3.6, 'rgba(222,110,96,.3)'); }
    if (si > -.3) { const [mx] = on(0, 15), w = 2.6 + flat * 2.4; line([[mx - w, hy + 9.6], [mx, hy + 11.4], [mx + w, hy + 9.4]], 1.8, '#7a4038'); } }
  if (si <= -.35 && !hood) longHair();
  if (hood) { c.strokeStyle = K.dark; c.lineWidth = 2.4; if (si > -.7) { c.beginPath(); c.arc(hx, hy, 18.6, 0, TAU); c.stroke(); } }
  else if (cold) { c.fillStyle = K.hat; c.beginPath(); c.moveTo(hx - 21, hy - 6); c.bezierCurveTo(hx - 23, hy - 32, hx + 23, hy - 32, hx + 21, hy - 6); c.fill(); c.fillStyle = '#f6f2ea'; c.beginPath(); c.roundRect(hx - 22.5, hy - 12, 45, 9, 4.5); c.fill(); disc(hx - co * 2, hy - 29, 7.5, 7.5, '#f6f2ea'); }
  if (cold && !hood) { line([[-12, -84 + drop], [0, -82 + drop], [13, -84 + drop]], 8, K.hat); const [tx, td] = at(-9, 9); if (td > -6) line([[tx, -82 + drop], [tx - co * 5, -66 + drop]], 7, K.hat); }
  if (hold === 'eyes' && si > -.5) for (const s of [-1, 1]) { const [x, d] = at(23, s * 6.5); disc(x, hy + d * .05, 5 + flat * 1.5, 6.5, METAL); if (si > .3) disc(x, hy, 4, 4, GLASS); }
}
