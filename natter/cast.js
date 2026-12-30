// The cast: everyday objects with a shared face, so any of them can talk, listen, look baffled or celebrate.
const INK = '#2b1a10';
const face = (x, y, k = 1, c = INK) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="eyes">
<g class="eye"><ellipse cx="-19" cy="0" rx="7.5" ry="10" fill="${c}"/><circle cx="-16.5" cy="-4" r="2.6" fill="#fff"/></g>
<g class="eye"><ellipse cx="19" cy="0" rx="7.5" ry="10" fill="${c}"/><circle cx="21.5" cy="-4" r="2.6" fill="#fff"/></g></g>
<path class="brow bl" d="M-28 -18q9 -6 17 -1" /><path class="brow br" d="M28 -18q-9 -6 -17 -1" />
<ellipse cx="-33" cy="13" rx="7" ry="4.5" fill="#ff5a43" opacity=".35"/><ellipse cx="33" cy="13" rx="7" ry="4.5" fill="#ff5a43" opacity=".35"/>
<path class="m rest" d="M-11 15q11 10 22 0"/><path class="m hmm" d="M-11 20q5 -7 11 0t11 -1"/>
<path class="m grin" d="M-15 13h30q-2 18 -15 18t-15 -18z" fill="${c}"/><g class="m chat"><ellipse cx="0" cy="20" rx="10" ry="9" fill="${c}"/><ellipse cx="0" cy="25" rx="6" ry="3.5" fill="#ff5a43"/></g></g>`;
const arm = (x, y, d, side) => `<path class="limb arm ${side}" d="M${x} ${y}${d}"/>`;
const legs = (a, b, y, h = 34) => `<path class="limb" d="M${a} ${y}v${h}h-11M${b} ${y}v${h}h11"/>`;

const CAST = {
  Moka: () => `<g class="steam"><path d="M46 22q-9 -12 0 -22"/><path d="M34 30q-9 -12 0 -22"/></g>
    ${legs(80, 116, 200)}<path class="limb" d="M146 66h26q8 0 7 9l-7 52" stroke-width="13"/>
    <path d="M56 128h84l18 76q1 6 -6 6H44q-7 0 -6 -6z" fill="#c9ced8"/><path d="M112 128h28l18 76q1 6 -6 6h-30z" fill="#9aa2b4"/>
    <path d="M52 112h92v18H52z" fill="#7d8599"/><path d="M36 40l116 6 -12 68H56L50 66z" fill="#e6e9ef"/><path d="M118 44l34 2 -12 68h-26z" fill="#b9c0ce"/>
    <path d="M50 42q48 -28 98 3z" fill="#7d8599"/><circle cx="99" cy="19" r="9" fill="${INK}"/>${face(94, 82, .92)}
    ${arm(46, 160, 'q-30 4 -34 -22', 'l')}${arm(152, 160, 'q26 14 34 -8', 'r')}`,
  Fern: () => `<g class="sway"><path d="M100 112C96 60 60 40 26 44c10 34 40 52 74 68z" fill="#1e9e6a"/><path d="M100 112C104 56 140 34 176 42c-12 38 -44 52 -76 70z" fill="#157a52"/>
    <path d="M100 114C74 82 74 34 100 6c26 28 26 76 0 108z" fill="#2fc487"/><path d="M100 110V30" stroke="#157a52" stroke-width="4"/></g>
    ${legs(82, 118, 204, 30)}<path d="M46 122h108l-14 82q-2 8 -10 8H70q-8 0 -10 -8z" fill="#ff8a5c"/><path d="M118 122h36l-14 82q-2 8 -10 8h-20z" fill="#e06a3e"/>
    <rect x="38" y="108" width="124" height="24" rx="7" fill="#ffa27a"/>${face(96, 160, .9)}${arm(50, 158, 'q-30 -4 -32 -30', 'l')}${arm(150, 158, 'q30 6 34 -18', 'r')}`,
  Lumo: () => `<circle class="glow" cx="100" cy="68" r="92" fill="#ffe98a" opacity=".28"/><path d="M90 128h20v94H90z" fill="#3c4a78"/><path d="M101 128h9v94h-9z" fill="#27335c"/>
    <path d="M66 236q0 -18 34 -18t34 18z" fill="#27335c"/><path d="M52 30h96l-13 98H65z" fill="#ffe27a"/><path d="M122 30h26l-13 98h-22z" fill="#ffc93c"/>
    <path d="M42 32q58 -44 116 0z" fill="#27335c"/><circle cx="100" cy="7" r="7" fill="#27335c"/><rect x="60" y="124" width="80" height="11" rx="5" fill="#27335c"/>
    ${face(98, 74, .92)}${arm(92, 158, 'q-34 10 -44 -14', 'l')}${arm(108, 158, 'q36 8 48 -20', 'r')}`,
  Obie: () => `${legs(82, 118, 198)}<path d="M100 40C58 40 66 88 52 122c-18 44 2 88 48 88s66 -44 48 -88C134 88 142 40 100 40z" fill="#6b3fa0"/>
    <path d="M112 41c24 6 22 50 36 81 18 44 -2 88 -48 88 40 -20 34 -60 24 -90 -8 -26 2 -58 -12 -79z" fill="#4d2a7a"/><path d="M76 74q-6 26 -13 42" stroke="#a77bdb" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M100 26c-26 0 -40 16 -44 36 14 -2 20 -8 26 -8 6 4 10 14 18 16 8 -2 12 -12 18 -16 6 0 12 6 26 8 -4 -20 -18 -36 -44 -36z" fill="#2fc487"/><path d="M96 30q-2 -18 14 -24l6 9q-8 4 -7 16z" fill="#157a52"/>
    ${face(97, 134, 1, '#fff')}${arm(52, 150, 'q-32 -2 -34 -30', 'l')}${arm(148, 150, 'q30 4 34 -20', 'r')}`,
  Milo: () => `${legs(82, 118, 202)}<path d="M60 206q0 -26 14 -44 -12 -14 -12 -34h76q0 20 -12 34 14 18 14 44 0 6 -8 6H68q-8 0 -8 -6z" fill="#a8623a"/>
    <path d="M112 128h26q0 20 -12 34 14 18 14 44 0 6 -8 6h-22q10 -40 -4 -50 8 -16 6 -34z" fill="#7f4526"/><rect x="56" y="112" width="88" height="17" rx="6" fill="#d9dde6"/>
    <path d="M100 26c36 0 48 24 48 46S132 112 100 112 52 94 52 72s12 -46 48 -46z" fill="#c47a4c"/><path d="M116 28c24 6 32 26 32 44s-16 40 -48 40c30 -14 32 -56 16 -84z" fill="#a8623a"/>
    <circle cx="100" cy="18" r="12" fill="#d9dde6"/>${face(96, 70, .95)}<path d="M100 146l-24 -12v24zM100 146l24 -12v24z" fill="#ff5a43"/><circle cx="100" cy="146" r="6" fill="#c9341f"/>
    ${arm(64, 172, 'q-34 0 -40 -26', 'l')}${arm(136, 172, 'q34 2 42 -22', 'r')}`,
  Dot: () => `${legs(80, 120, 202)}<rect x="44" y="62" width="112" height="150" rx="18" fill="#ff9d3c"/><path d="M130 62h8q18 0 18 18v114q0 18 -18 18h-22q14 0 14 -18z" fill="#e67d17"/>
    <rect x="36" y="22" width="128" height="44" rx="10" fill="#fff"/><path d="M134 22h20q10 0 10 10v24q0 10 -10 10h-20z" fill="#d5dbe8"/><path d="M54 30v28M72 30v28M90 30v28M108 30v28M126 30v28" stroke="#d5dbe8" stroke-width="5" stroke-linecap="round"/>
    <rect x="44" y="88" width="112" height="86" fill="#fff"/><path d="M130 88h26v86h-26z" fill="#e8ecf4"/>${face(98, 124, 1)}<path d="M94 180h10v8h8v10h-8v8H94v-8h-8v-10h8z" fill="#fff"/>
    ${arm(46, 150, 'q-30 2 -34 -24', 'l')}${arm(154, 150, 'q30 2 34 -24', 'r')}`,
  Ring: () => `${legs(74, 126, 200)}<path d="M62 84h76q12 0 16 14l20 98q2 14 -12 14H38q-14 0 -12 -14l20 -98q4 -14 16 -14z" fill="#ff5a43"/><path d="M124 84h14q12 0 16 14l20 98q2 14 -12 14h-26q4 -70 -12 -126z" fill="#d43a25"/>
    <path d="M70 62h14v26H70zM116 62h14v26h-14z" fill="#d43a25"/><g class="wobble"><path d="M18 62q0 -34 82 -34t82 34v10q0 8 -8 8h-26q-8 0 -8 -8v-10H60v10q0 8 -8 8H26q-8 0 -8 -8z" fill="${INK}"/><path d="M34 46q20 -10 60 -11" stroke="#7a5a44" stroke-width="5" stroke-linecap="round" fill="none"/></g>
    <circle cx="98" cy="146" r="48" fill="#fff4de"/>${face(98, 140, .95)}${arm(36, 160, 'q-26 -8 -22 -32', 'l')}${arm(164, 160, 'q26 -8 22 -32', 'r')}`,
  Toot: () => `${legs(84, 124, 200)}<g class="wobble"><path d="M96 26a16 16 0 1 1 1 0" fill="none" stroke="#2b1a10" stroke-width="8"/><path d="M100 48h84q8 0 8 8v26q0 8 -8 8h-30z" fill="#2f56e0"/><path d="M150 72h42v10q0 8 -8 8h-30z" fill="#1b2f8f"/></g>
    <circle cx="100" cy="128" r="80" fill="#2f56e0"/><path d="M118 50a80 80 0 0 1 0 156q38 -78 0 -156z" fill="#1b2f8f"/><path d="M108 46h34v26h-34z" fill="#2b1a10"/><circle cx="94" cy="134" r="56" fill="#fff4de"/>${face(92, 130, 1.05)}
    ${arm(24, 150, 'q-20 0 -22 -26', 'l')}${arm(178, 150, 'q18 4 20 -22', 'r')}`,
  You: () => `<path d="M76 66V34q0 -10 10 -10h28q10 0 10 10v32" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="62" cy="222" r="12" fill="${INK}"/><circle cx="138" cy="222" r="12" fill="${INK}"/>
    <rect x="28" y="62" width="144" height="152" rx="22" fill="#23b5a6"/><path d="M144 62h6q22 0 22 22v108q0 22 -22 22h-28q22 0 22 -22z" fill="#168a7e"/><path d="M28 170h144v14H28z" fill="#0f6b62"/>
    <rect x="42" y="78" width="34" height="22" rx="4" fill="#ffcf33" transform="rotate(-9 59 89)"/><circle cx="142" cy="150" r="13" fill="#ff5a43"/><path d="M136 150l4 5 8 -9" stroke="#fff" stroke-width="3.5" fill="none"/>
    ${face(98, 126, 1.05)}${arm(32, 150, 'q-26 2 -28 -24', 'l')}${arm(168, 150, 'q26 2 28 -24', 'r')}`,
};
const actor = (name, x, y, k, id, flip) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="actor" ${id ? `id="${id}"` : ''} data-mood="idle"><g class="bob">${CAST[name]()}</g></g></g>`;

const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const BACK = {
  cafe: { bg: '#f26b4e', fl: '#a93a27', art: () => `${rep(9, i => `<path d="M${-400 + i * 190} -200V46" stroke="#a93a27" stroke-width="5"/><path d="M${-440 + i * 190} 82q0 -38 40 -38t40 38z" fill="#ffcf33"/>`)}
    <rect x="-900" y="150" width="2600" height="12" fill="#a93a27"/>${rep(16, i => `<path d="M${-560 + i * 118} 118h34v24q0 8 -8 8h-18q-8 0 -8 -8zM${-526 + i * 118} 124q12 0 12 9t-12 9" fill="${['#fff', '#ffd9b8', '#ffcf33'][i % 3]}" stroke="none"/>`)}` },
  meet: { bg: '#f2799f', fl: '#a8325c', art: () => `${rep(4, r => `<path d="M${-700 + r * 560} 10q280 130 560 0" stroke="#fff" stroke-width="3" fill="none"/>` + rep(8, i => { const t = (i + .5) / 8, x = -700 + r * 560 + t * 560, y = 10 + 260 * t * (1 - t); return `<path d="M${x - 17} ${y - 3}h34l-17 34z" fill="${['#ffcf33', '#ff8a5c', '#5fe0c8', '#fff'][(i + r) % 4]}"/>`; }))}
    ${rep(8, i => `<g class="float" style="animation-delay:${-i * .7}s"><ellipse cx="${-420 + i * 240}" cy="${190 + (i % 2) * 40}" rx="22" ry="27" fill="${['#ff8a5c', '#ffcf33', '#5fe0c8'][i % 3]}" opacity=".8"/><path d="M${-420 + i * 240} ${217 + (i % 2) * 40}q8 30 0 60" stroke="#a8325c" stroke-width="2.5" fill="none"/></g>`)}` },
  way: { bg: '#2f56e0', fl: '#1b2f8f', art: () => `<circle cx="640" cy="66" r="38" fill="#ffe98a"/>${rep(15, i => { const h = 130 + (i * 67) % 130, x = -620 + i * 130; return `<rect x="${x}" y="${400 - h}" width="122" height="${h}" fill="#2142b8"/>` + rep(6, j => `<rect x="${x + 20 + (j % 2) * 48}" y="${418 - h + Math.floor(j / 2) * 40}" width="26" height="22" fill="${(i * 3 + j) % 4 ? '#1b2f8f' : '#ffcf33'}"/>`); })}` },
  market: { bg: '#ffc21f', fl: '#c97a08', art: () => `${rep(24, i => `<path d="M${-900 + i * 100} -300h100V54q-50 44 -100 0z" fill="${i % 2 ? '#fff4de' : '#ff5a43'}"/>`)}
    ${rep(7, i => `<g transform="translate(${-620 + i * 280} 0)">${rep(5, j => `<circle cx="${22 + j * 36}" cy="${316 - (j % 2) * 8}" r="21" fill="${['#e8432e', '#2fa866', '#ff8a2a'][i % 3]}"/>`)}<path d="M0 322h190l-12 78H12z" fill="#b0660a"/><path d="M4 346h182" stroke="#8a4d04" stroke-width="5"/></g>`)}` },
  table: { bg: '#b92f56', fl: '#6d1431', art: () => `${rep(7, i => `<path d="M${-640 + i * 330} 48h150v170h-150z" fill="#6d1431"/><path d="M${-630 + i * 330} 58h130v150h-130z" fill="${['#ffcf33', '#ff8a5c', '#5fe0c8'][i % 3]}"/><path d="M${-630 + i * 330} 208q60 -90 130 -34v34z" fill="${['#ff8a5c', '#23b5a6', '#2f56e0'][i % 3]}"/><circle cx="${-535 + i * 330}" cy="94" r="15" fill="#fff4de"/>`)}
    <rect x="-900" y="286" width="2600" height="10" fill="#8c1f42"/>` },
  chemist: { bg: '#109c8d', fl: '#07584f', art: () => `${rep(3, r => `<rect x="-900" y="${116 + r * 96}" width="2600" height="10" fill="#07584f"/>` + rep(26, i => { const h = 34 + (i * 29 + r * 17) % 34; return `<rect x="${-700 + i * 82 + (r * 23)}" y="${116 + r * 96 - h}" width="${30 + (i * 13) % 22}" height="${h}" rx="${i % 3 ? 4 : 12}" fill="${['#fff', '#ffcf33', '#9be8dc', '#ff8a5c'][(i + r) % 4]}"/>`; }))}` },
  own: { bg: '#2f56e0', fl: '#1b2f8f', art: () => rep(14, i => `<circle class="float" style="animation-delay:${-i * .5}s" cx="${-460 + i * 140}" cy="${70 + (i * 83) % 230}" r="${14 + (i * 17) % 34}" fill="${['#5b7cf0', '#ffcf33', '#ff5a43', '#5b7cf0'][i % 4]}"/>`) },
};
const stageArt = (id, who) => { const b = BACK[id] || BACK.own; return `<svg class="set" viewBox="0 0 800 460" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${b.art()}<rect x="-2000" y="398" width="4800" height="400" fill="${b.fl}"/>
  <ellipse cx="268" cy="438" rx="92" ry="11" fill="#000" opacity=".2"/><ellipse cx="540" cy="438" rx="92" ry="11" fill="#000" opacity=".2"/>${actor(who, 158, 176, 1.1, 'them')}${actor('You', 430, 176, 1.1, 'you')}</svg>`; };
const shopArt = (id, who) => { const b = BACK[id]; return `<svg viewBox="200 110 400 340" style="background:${b.bg}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${b.art()}<rect x="-900" y="398" width="2600" height="200" fill="${b.fl}"/>${actor(who, 290, 176, 1.1)}</svg>`; };
