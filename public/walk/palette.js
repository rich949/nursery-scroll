// One place that makes the whole game look like a block print.
// Every drawing passes through soft(). It does two things. It swaps each colour for the nearest of a small set of inks, the
// way a printer would. And it cuts the smooth curves into short straight edges, the way a knife would.
// Living things get the inks at full strength. The scenery gets them thinned down, so the brightest thing on the screen is
// always the thing worth looking at.
export const INK = ['#22323a', '#45555a', '#6d716b', '#9b998d', '#c9c6b6', '#f4efe0', '#2e5446', '#5f7d40', '#90a452', '#c3cd9a', '#256a82', '#5c9ab0', '#b4d0d3', '#d2992f', '#e9cd88', '#b9512f', '#cf7136', '#8e3f30', '#d9987a', '#eac6ac', '#553f32', '#85603f', '#b48c60', '#dac29b', '#643f5a', '#a283a4', '#5b61a3', '#8d93c9', '#8f9f76', '#3a7355', '#a48d70', '#86aab0'];
const lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const rgb = h => { h = h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }, hex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const lab = h => { const [r, g, b] = rgb(h).map(v => lin(v / 255)), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
const INKS = INK.map(h => [h, lab(h)]), THIN = [206, 205, 182], memo = new Map();
export function tone(h, kind = 'living') {
  const k = h + kind; if (memo.has(k)) return memo.get(k); const [L, A, B] = lab(h); let best, d = 9; for (const [n, [l, a, b]] of INKS) { const q = (L - l) ** 2 * 1.1 + ((A * .86 - a) ** 2 + (B * .86 - b) ** 2) * 2.6; if (q < d) { d = q; best = n; } }
  const out = kind === 'scene' ? hex(rgb(best).map((v, i) => v + (THIN[i] - v) * .3)) : best; memo.set(k, out); return out;
}

// ---- the knife ----
const wob = (x, y) => { const q = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return q - Math.floor(q) - .5; };
// On a canvas: every full circle and oval from now on is cut with the knife too. The same sides every time, so nothing flickers when it moves.
const SIDES = Array.from({ length: 11 }, (_, i) => [(i + wob(i, 3) * .5) / 11 * Math.PI * 2, 1.03 + wob(i, 8) * .09]);
export function blade(c) { if (c.cut) return c; c.cut = true; const el = c.ellipse, TAU = Math.PI * 2; c.ellipse = function (x, y, a, b, r, s, e, w) { if (e - s < TAU - .01 || Math.max(a, b) < 4) return el.call(c, x, y, a, b, r, s, e, w); const q = Math.cos(r), z = Math.sin(r); SIDES.forEach(([t, m], i) => { const u = Math.cos(t) * a * m, v = Math.sin(t) * b * m; c[i ? 'lineTo' : 'moveTo'](x + u * q - v * z, y + u * z + v * q); }); c.closePath(); }; c.arc = (x, y, r, s, e, w) => c.ellipse(x, y, r, r, 0, s, e, w); return c; }
// A circle or an oval, cut out by hand: a few flat sides, none of them quite the same.
export function facets(x, y, a, b = a) { const n = Math.max(8, Math.min(26, Math.round(4 + Math.sqrt(Math.max(a, b)) * 1.6))), o = []; for (let i = 0; i < n; i++) { const q = (i + wob(x + i * 3.1, y + a) * .42) / n * Math.PI * 2, r = 1.025 + wob(y + i * 7.7, x + b) * .07; o.push([x + Math.cos(q) * a * r, y + Math.sin(q) * b * r]); } return o; }
const ARG = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }, f1 = v => Math.round(v * 10) / 10;
export function knife(d) {
  const bits = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) || [], subs = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, last = '', cur;
  const line = (a, b) => { cur.s.push({ to: [a, b] }); x = a; y = b; }, bend = f => { const p0 = [x, y]; cur.s.push({ f, p0 }); [x, y] = f(1); };
  while (i < bits.length) {
    if (/[a-z]/i.test(bits[i])) c = bits[i++]; const u = c.toUpperCase(), rel = c !== u, n = ARG[u]; if (n === undefined || u === 'A') return ''; const v = bits.slice(i, i + n).map(Number); i += n; const X = j => v[j] + (rel ? x : 0), Y = j => v[j] + (rel ? y : 0);
    if (u === 'M') { x = X(0); y = Y(1); sx = x; sy = y; subs.push(cur = { m: [x, y], s: [], z: false }); c = rel ? 'l' : 'L'; }
    else if (u === 'Z') { cur.z = true; x = sx; y = sy; if (/[^mz]/i.test(bits[i] || 'M')) subs.push(cur = { m: [x, y], s: [], z: false }); }
    else if (u === 'L') line(X(0), Y(1)); else if (u === 'H') line(X(0), y); else if (u === 'V') line(x, v[0] + (rel ? y : 0));
    else { let p; const a = [x, y]; if (u === 'C') p = [[X(0), Y(1)], [X(2), Y(3)], [X(4), Y(5)]]; if (u === 'S') p = [/[CS]/.test(last) ? [2 * x - px, 2 * y - py] : a, [X(0), Y(1)], [X(2), Y(3)]]; if (u === 'Q') p = [[X(0), Y(1)], [X(2), Y(3)]]; if (u === 'T') p = [/[QT]/.test(last) ? [2 * x - px, 2 * y - py] : a, [X(0), Y(1)]];
      [px, py] = p.at(-2); const q = [a, ...p]; bend(t => { let w = q; while (w.length > 1) w = w.slice(1).map((e, j) => [w[j][0] + (e[0] - w[j][0]) * t, w[j][1] + (e[1] - w[j][1]) * t]); return w[0]; }); }
    last = u;
  }
  const all = []; for (const s of subs) { all.push(s.m); for (const e of s.s) e.f ? all.push(e.f(.5), e.f(1)) : all.push(e.to); } const xs = all.map(p => p[0]), ys = all.map(p => p[1]), big = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), step = Math.max(2.4, Math.min(17, big * .105));
  return subs.map(s => { let o = `M${f1(s.m[0])} ${f1(s.m[1])}`; for (const e of s.s) { if (e.to) { o += `L${f1(e.to[0])} ${f1(e.to[1])}`; continue; } let len = 0, a = e.p0; for (let j = 1; j <= 8; j++) { const b = e.f(j / 8); len += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } const n = Math.max(1, Math.round(len / step)); for (let j = 1; j <= n; j++) { const t = j === n ? 1 : (j + wob(len, j * 5.3 + a[0]) * .4) / n, [p, q] = e.f(t); o += `L${f1(p)} ${f1(q)}`; } } return o + (s.z ? 'Z' : ''); }).join('');
}
const cuts = new Map(), cut = s => s.replace(/<(path|circle|ellipse)\b([^>]*?)(\/?)>/g, (all, tag, rest, end) => {
  if (tag === 'path') return all.replace(/ d="([^"]*)"/, (q, d) => { if (!cuts.has(d)) cuts.set(d, knife(d)); return ` d="${cuts.get(d) || d}"`; });
  if (!end || /\b(id|class|style)=/.test(rest)) return all; const n = k => +(rest.match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? 0), r = n('r'), a = tag === 'circle' ? r : n('rx'), b = tag === 'circle' ? r : n('ry'); if (Math.max(a, b) < 5) return all;
  return `<path d="M${facets(n('cx'), n('cy'), a, b).map(p => p.map(f1).join(' ')).join('L')}Z"${rest.replace(/\b(cx|cy|r|rx|ry)="[^"]*"/g, '')}/>`; });
// ---- the gouge ----
// Little cuts inside each big shape, the way you'd carve light and shade into a printing block. Dark shapes get pale cuts on
// the lit side (top left), pale shapes get darker ones on the other.
const inside = (pts, x, y) => { let r = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [c, d] = pts[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
export const sliver = (x, y, a, l, w) => { const c = Math.cos(a) * l / 2, s = Math.sin(a) * l / 2, p = -Math.sin(a) * w / 2, q = Math.cos(a) * w / 2; return `M${f1(x - c)} ${f1(y - s)}L${f1(x + p)} ${f1(y + q)}L${f1(x + c)} ${f1(y + s)}L${f1(x - p * .5)} ${f1(y - q * .5)}Z`; };
function gouge(pts, fill) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0, big = Math.hypot(w, h); if (big < 40 || Math.min(w, h) < 13) return '';
  const ink = tone(fill), c = rgb(ink), dark = lab(ink)[0] < .66, to = dark ? [244, 239, 224] : [60, 50, 48], m = dark ? .46 : .26, a = (w > h ? .28 : 1.2) + wob(x0, y0) * .3, len = Math.min(20, 6 + big * .085), row = Math.max(5.6, big * .055), ca = Math.cos(a), sa = Math.sin(a); let o = '';
  const mx = x0 + w / 2, my = y0 + h / 2, n = Math.ceil(big / 2 / row); for (let i = -n; i <= n; i++) for (let j = -Math.ceil(big / 2 / (len * 1.5)); j <= big / 2 / (len * 1.5); j++) { const u = (j + (i % 2 ? .5 : 0) + wob(i, j) * .3) * len * 1.5, v = (i + wob(j, i) * .3) * row, x = mx + ca * u - sa * v, y = my + sa * u + ca * v, lit = ((x - x0) / w + (y - y0) / h) / 2 + wob(x, y) * .22; if (dark ? lit > .5 : lit < .56) continue; if ([-.62, 0, .62].every(q => inside(pts, x + ca * len * q, y + sa * len * q) && inside(pts, x + ca * len * q - sa * 2.6, y + sa * len * q + ca * 2.6) && inside(pts, x + ca * len * q + sa * 2.6, y + sa * len * q - ca * 2.6))) o += sliver(x, y, a + wob(x, y) * .16, len * (.8 + wob(y, x) * .5), Math.min(3.9, 1.7 + big * .013)); }
  return o && `<path d="${o}" fill="rgb(${c.map((q, i) => Math.round(q + (to[i] - q) * m)).join(',')})"/>`;
}
export const carve = s => s.replace(/<(path|circle|ellipse)\b([^>]*?)\/>/g, (all, tag, rest) => {
  const fill = rest.match(/fill="(#[0-9a-f]{3,6})"/i)?.[1]; if (!fill || /opacity=|class=/.test(rest)) return all; const n = k => +(rest.match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? 0);
  if (tag !== 'path') { const r = n('r'); return all + gouge(facets(n('cx'), n('cy'), r || n('rx'), r || n('ry')), fill); } const d = rest.match(/ d="([^"]*)"/)?.[1], k = d && knife(d); if (!k) return all; const subs = k.split('M').filter(Boolean); if (subs.length > 3) return all; return all + subs.map(p => gouge(p.replace('Z', '').split('L').map(q => q.split(' ').map(Number)), fill)).join(''); });
export const soft = (s, kind) => cut(s).replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi, h => tone(h, kind));
