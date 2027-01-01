// One place that decides how bright the game is allowed to be.
// Every colour in the drawings passes through soft(), which works in OKLCH: it lowers the strength of the colour, puts a
// ceiling on it, and pulls darks and lights towards the middle. Living things keep more colour than the scenery does,
// so the brightest thing on the screen is always the thing worth looking at.
const lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, gam = v => v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055;
export const LEVEL = { living: { keep: .8, most: .125, dark: .27, light: .955 }, scene: { keep: .68, most: .078, dark: .36, light: .93 } };
const memo = new Map();
export function tone(hex, kind = 'living') {
  const key = hex + kind; if (memo.has(key)) return memo.get(key); const { keep, most, dark, light } = LEVEL[kind];
  const h = hex.length === 4 ? '#' + [...hex.slice(1)].map(c => c + c).join('') : hex, [r, g, b] = [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  let L = .2104542553 * l + .793617785 * m - .0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
  const c = Math.hypot(A, B), k = c ? Math.min(c * keep, most) / c : 0; A *= k; B *= k; L = dark + L * (light - dark);
  const q = (L + .3963377774 * A + .2158037573 * B) ** 3, w = (L - .1055613458 * A - .0638541728 * B) ** 3, e = (L - .0894841775 * A - 1.291485548 * B) ** 3;
  const out = '#' + [4.0767416621 * q - 3.3077115913 * w + .2309699292 * e, -1.2684380046 * q + 2.6097574011 * w - .3413193965 * e, -.0041960863 * q - .7034186147 * w + 1.707614701 * e].map(v => Math.round(Math.min(1, Math.max(0, gam(Math.max(0, v)))) * 255).toString(16).padStart(2, '0')).join('');
  memo.set(key, out); return out;
}
export const soft = (s, kind) => s.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi, h => tone(h, kind));
