// The road outside. Cars use it and children don't. The only ways over are the lights, on the green man, and the zebra,
// once the cars have stopped. Stopped means just that: the first car in each lane is standing still at its line. A car that's only far away doesn't count.
// This file moves the traffic and says when it's clear. world.js draws it, main.js does the walking.
// Traffic keeps left: the far lane goes to the right, the near lane goes to the left.
import { P, L, C } from './pen.js';
export const KERB = [292, 690], TOP = 304, LOW = 678, HALF = 74; // where feet stop on each side, where the road starts and ends, half the width of a crossing
export const inRoad = y => y > KERB[0] && y < KERB[1];
const LANE = [444, 618], FAST = 190;
const wheel = x => C(x, 92, 17, '#22323a') + C(x, 92, 7, '#c9c6b6');
const car = (body, dark) => P('M8 92L6 62L20 50L62 44L88 16L152 14L178 44L206 52L212 66L210 92Z', body) + P('M6 76L212 76L210 92L8 92Z', dark) + P('M72 44L92 22L116 21L116 44Z', '#b4d0d3') + P('M124 44V21L148 20L167 44Z', '#b4d0d3') + P('M200 58L211 60L212 70L202 70Z', '#e9cd88') + P('M6 58L16 56L16 68L7 70Z', '#b9512f') + L('M120 46V74', dark, 3) + wheel(48) + wheel(168);
const bus = P('M6 92L4 12L12 4L292 4L304 14L308 92Z', '#b9512f') + P('M4 84L308 84L308 94L6 94Z', '#8e3f30') + P('M4 48L306 47L306 53L4 54Z', '#e9cd88') + [20, 62, 104, 146, 188, 230].map(x => P(`M${x} 15L${x + 32} 14L${x + 33} 40L${x} 41Z`, '#b4d0d3') + (x < 240 ? P(`M${x} 59L${x + 32} 60L${x + 32} 79L${x} 79Z`, '#b4d0d3') : '')).join('') + P('M270 14L296 16L300 41L270 41Z', '#b4d0d3') + P('M276 59L302 59L304 80L276 80Z', '#b4d0d3') + `<g transform="translate(0 2)">${wheel(62) + wheel(212)}</g>`;
export const cars = { carblue: { w: 218, h: 110, s: car('#256a82', '#22323a') }, carsand: { w: 218, h: 110, s: car('#d2992f', '#85603f') }, cargreen: { w: 218, h: 110, s: car('#5f7d40', '#2e5446') }, bus: { w: 312, h: 112, s: bus } };
const LONG = { bus: 300 }, size = q => LONG[q.is] || 210, Z = { bus: 1.24 };
export const scale = q => Z[q.is] || .92;

export function traffic(crossings, wide) {
  const all = [{ is: 'bus', lane: 0, x: 300 }, { is: 'carblue', lane: 0, x: 2050 }, { is: 'carsand', lane: 1, x: 760 }, { is: 'cargreen', lane: 1, x: 2950 }].map(q => ({ ...q, v: FAST, y: LANE[q.lane], flip: q.lane === 1, dir: q.lane ? -1 : 1, half: size(q) * scale(q) / 2 }));
  const line = (q, c) => (c.x - q.dir * (HALF + 34) - q.x) * q.dir - q.half; // how far the front of it is from the stop line
  let held = 0;
  // The next car to reach a crossing in each lane, and whether it's standing at the line.
  const first = (lane, c) => all.filter(q => q.lane === lane && line(q, c) > -12).sort((a, b) => line(a, c) - line(b, c))[0];
  // Anything else in sight that's heading this way has to have stopped behind it, and anything that went through has to be well clear.
  const stopped = (c, view) => [0, 1].every(lane => { const q = first(lane, c); return q && q.v < 2 && line(q, c) < 40; }) && all.every(q => { const d = line(q, c); return d > -12 ? q.v < 2 || d > view / 2 + 120 : (q.x - c.x) * q.dir - q.half > HALF + 20; });
  return {
    all,
    safe: (i, view = 1200) => i !== null && stopped(crossings[i], view), // asked again at the moment they step out
    near: x => Math.max(0, ...all.map(q => q.v / FAST * (1 - Math.max(0, Math.abs(q.x - x) - q.half) / 900))), // how loud the traffic is from here, 0 to 1. Standing cars make no noise

    // stop: the crossing where somebody is waiting, if there is one. Comes back true once it's safe to step out.
    update(dt, stop, calm, view = 1200) {
      if (calm) { all.forEach(q => { const c = crossings[stop ?? (q.lane ? 1 : 0)], n = all.filter(o => o.lane === q.lane).indexOf(q); q.v = 0; q.x = c.x - q.dir * (HALF + 40 + q.half + n * 420); }); return stop !== null; }
      const c = stop === null ? null : crossings[stop]; if (!c) held = 0;
      for (const q of all) { let want = FAST; if (c) { const d = line(q, c); if (d > -12 && d < 230) want = Math.max(0, Math.min(FAST, (d - 4) * 1.5)); else if (d > view / 2 + 120 && q !== first(q.lane, c)) want = 0; } // the next one back waits out of sight, so nothing drives up while somebody's crossing
        const front = all.filter(o => o !== q && o.lane === q.lane).map(o => (o.x - q.x) * q.dir - o.half - q.half).filter(d => d > 0); if (front.length) want = Math.min(want, Math.max(0, (Math.min(...front) - 46) * 1.4)); q.v += (want - q.v) * Math.min(1, dt * (want < q.v ? 6 : 1.4)); if (q.v < 2 && !want) q.v = 0; q.x += q.dir * q.v * dt; const end = wide + 420; if (q.x * q.dir > (q.lane ? 420 : end)) if (c) q.v = 0; /* nobody new sets off while somebody's crossing */ else { q.x = q.lane ? end : -420; for (const o of all) if (o !== q && o.lane === q.lane && Math.abs(o.x - q.x) < o.half + q.half + 60) q.x = o.x - q.dir * (o.half + q.half + 60); } }
      if (!c) return false;
      // Nobody should wait for ever. If a lane has nothing coming, or it's a long way back, the next car is moved up to just out of sight, and drives in from there.
      for (const lane of [0, 1]) { const q = first(lane, c), out = o => Math.abs(o.x - c.x) > view / 2 + o.half + 60, from = o => c.x - o.dir * (view / 2 + o.half + 90); if (q ? out(q) && (from(q) - q.x) * q.dir > 0 : true) { const o = q || all.find(a => a.lane === lane && out(a)); if (o) { o.x = from(o); o.v = FAST; } } }
      held += dt; return held > 2.6 && stopped(c, view);
    },
  };
}
