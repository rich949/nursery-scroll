// The four shapes every drawing is made of, and an eye.
export const P = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const L = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const C = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
export const E = (x, y, a, b, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" ${extra}/>`;
export const eye = (x, y, r = 5) => C(x, y, r, '#1c1512', 'class="dk"') + C(x + r * .3, y - r * .35, r * .32, '#fff', 'class="hi"');
export const G = (x, y, s, r, inner) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
