// node natter/course/check.mjs el2 cy3 ... : is each course file put together properly?
import { readFileSync, existsSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), WHO = 'Bun Olive Fizz Milo Ring Bea Zip Skip Kiki Penny Hettie Fern Sunny Lumo Dot Moka Toot'.split(' '), BACK = 'cafe meet way market table chemist taverna harbour road hotel shop home beach bar bakery'.split(' ');
const LIMIT = { 2: 11, 3: 16, 4: 21, 5: 28 }, BAN = /\b(delve|crucial|vital|robust|seamless|navigate|elevate|enhance|unlock|empower|subjunctive|aorist|mutation|conjugat\w+|tense|noun|verb)\b/i, want = { '#': 8, '=': 3, '+': 6, '?': 4, '>': 8, '&': 3 };
const norm = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N} ]/gu, '').trim(); let bad = 0;
for (const name of process.argv.slice(2)) {
  const lang = name.slice(0, 2), stage = +name[2], say = (u, m) => { bad++; console.log(`${name} ${u}: ${m}`); }, words = new Map(), ids = new Set();
  for (let s = 2; s < stage; s++) { const f = join(here, `${lang}${s}.js`); if (existsSync(f)) for (const m of readFileSync(f, 'utf8').matchAll(/^# (.+?)=/gm)) words.set(norm(m[1]), `stage ${s}`); }
  const txt = readFileSync(join(here, `${name}.js`), 'utf8').replace(/^addStage\('(\w+)', `\n/, (_, n) => { if (n !== name) say('top', `says ${n}`); return ''; }).replace(/`\);\s*$/, '').trim(), units = txt.split(/\n(?=@)/);
  if (/[`\\]|\$\{/.test(txt)) say('file', 'backtick, backslash or ${');
  if (/[—–“”‘’]/.test(txt)) txt.split('\n').forEach((l, i) => /[—–“”‘’]/.test(l) && say(`line ${i + 1}`, `dash or curly quote: ${l.slice(0, 60)}`));
  for (const u of units) {
    const rows = u.split('\n').map(x => x.trim()).filter(Boolean), id = rows.shift().slice(1), head = {}, got = { '#': [], '=': [], '+': [], '?': [], '>': [], '%': [], '&': [] };
    if (!id.startsWith(name + '-') || ids.has(id)) say(id, 'bad or repeated id'); ids.add(id);
    for (const r of rows) { const h = r.match(/^(title|can|who|back|role|goals|twist|idea|kick|hear|want): (.+)$/); if (h) { head[h[1]] = h[2]; continue; } const k = r[0]; if (!got[k] || r[1] !== ' ') { say(id, `can't read: ${r.slice(0, 60)}`); continue; } got[k].push(r.slice(2).trim()); }
    for (const k of ['title', 'can', 'who', 'back', 'role', 'goals', 'twist', 'idea', 'want']) if (!head[k]) say(id, `no ${k}`);
    if (!WHO.includes(head.who)) say(id, `who: ${head.who}`); if (!BACK.includes(head.back)) say(id, `back: ${head.back}`);
    if (head.goals?.split('/').length !== 3) say(id, 'needs 3 goals'); if (head.want?.split('/').length !== 4) say(id, 'needs 4 wants'); if ((head.idea || '').split(/\s+/).length > 48) say(id, `idea is ${head.idea.split(/\s+/).length} words`); if ((head.hear || '').split(/\s+/).length > 48) say(id, 'hear is too long');
    for (const [k, n] of Object.entries(want)) if (got[k].length !== n) say(id, `${got[k].length} of "${k}", needs ${n}`); if (got['%'].length < 6 || got['%'].length > 10) say(id, `${got['%'].length} story lines`);
    const eng = [Object.values(head).join(' ')]; let all = '';
    for (const k of '=+>%') for (const r of got[k]) {
      const p = r.split(' | '); if (p.length !== 2) { say(id, `needs one " | ": ${r.slice(0, 70)}`); continue; } eng.push(p[1]);
      const c = p[0].split('/').map(x => x.split('=')); if (c.some(x => x.length !== 2 || !x[0].trim() || !x[1].trim())) { say(id, `bad pieces: ${p[0].slice(0, 90)}`); continue; }
      const t = c.map(x => x[0]).join(' '), n = t.split(/\s+/).length; all += ' ' + norm(t); if (n > LIMIT[stage]) say(id, `${n} words: ${t}`); if (!/[.!?;:…]$/.test(t)) say(id, `no full stop: ${t}`);
      if (lang === 'el' && /\?/.test(t)) say(id, `Greek questions end in ; : ${t}`); if (c.some(x => x[1].split(/\s+/).length > 6)) say(id, `long meaning: ${c.find(x => x[1].split(/\s+/).length > 6).join('=')}`);
      if (lang === 'el' && /[A-Za-z]/.test(t)) say(id, `Latin letters in Greek: ${t}`);
    }
    for (const r of got['?']) { if (![3, 4].includes(r.split(' | ').length)) say(id, `"?" needs three parts: ${r.slice(0, 70)}`); else all += ' ' + norm(r.split(' | ')[1]); }
    for (const r of got['&']) if (r.split(' / ').length !== 4) say(id, `"&" needs a question and three answers: ${r.slice(0, 70)}`);
    for (const r of got['#']) { const [w, en] = r.split('='); if (!w || !en) { say(id, `bad word: ${r}`); continue; } const k = norm(w); if (words.has(k)) say(id, `${w} already taught in ${words.get(k)}`); words.set(k, id); const root = k.split(' ').at(-1).replace(/^(το|η|ο|y|yr) /, ''); const bits = [root.slice(0, Math.max(3, root.length - 3)), root.slice(1, Math.max(4, root.length - 1))]; if (!bits.some(b => all.includes(b))) console.log(`${name} ${id}: note, "${w}" isn't obviously used in this unit (fine if it changes shape)`); }
    for (const e of eng) { const m = e.match(BAN); if (m) say(id, `banned word "${m[0]}": ${e.slice(0, 60)}`); }
  }
  console.log(`${name}: ${units.length} units, ${words.size} words so far`);
}
process.exit(bad ? 1 : 0);
