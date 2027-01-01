// The child, drawn in code, with six to choose from. Feet at 0,0, facing right.
import { tone } from './palette.js';
const TAU = Math.PI * 2;
export const looks = [
  { skin: '#8a5a3c', hair: '#211512', style: 'puffs', coat: '#ffc62e', dark: '#dd9a14', hat: '#e0483e', boots: '#e0483e', bag: '#2f7a78' },
  { skin: '#f3c9a5', hair: '#a3502a', style: 'short', coat: '#e0483e', dark: '#b52f2c', hat: '#2f6fae', boots: '#ffc62e', bag: '#37506f' },
  { skin: '#c98f63', hair: '#1f1716', style: 'long', coat: '#3c86c8', dark: '#2865a0', hat: '#ffc62e', boots: '#e0483e', bag: '#8b4a8f' },
  { skin: '#5d3a28', hair: '#171010', style: 'short', coat: '#f0802c', dark: '#c85e17', hat: '#3a9a8a', boots: '#2f6fae', bag: '#4a3a6a' },
  { skin: '#f5d3b8', hair: '#e2b457', style: 'long', coat: '#8f5bb0', dark: '#6f4190', hat: '#f0802c', boots: '#3a9a8a', bag: '#2f6fae' },
  { skin: '#e0ad84', hair: '#3a2419', style: 'bob', coat: '#35a08c', dark: '#21796a', hat: '#f3a6b8', boots: '#8f5bb0', bag: '#c84f3c' },
].map(l => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, v[0] === '#' ? tone(v) : v])));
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

