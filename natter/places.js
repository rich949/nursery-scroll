// The 31 extra places for every language but Greek. Each language has its own file in places/, fetched when that language is opened.
// A block is @id, then any details that differ from the Greek version (title: can: role: goals: twist: want: who: back:), then eight lines and four short answers (>).
// Lines are cut into pieces: text=meaning, or text=sound=meaning where the script needs it. A star marks the eight words that place teaches first.
// English after " | " is only there when it differs from the Greek version. "~" after a star flips the usual rule on small letters.
const PLACES = {};
function readPlaces(id) {
  const l = LANGS.find(x => x.id === id), tight = /^(ja|zh)$/.test(id), base = morePlaces('el');
  const cut = (body, stars, j) => {
    const c = [], raw = body.trim().split('/').map(x => x.split('=')), wide = raw[0].length > 2;
    raw.forEach((p, k) => {
      const star = p[0][0] === '*', flip = star && p[0][1] === '~', t = p[0].replace(/^\*~?/, ''), en = p.at(-1).trim(), r = wide ? p[1] : '';
      const o = { t: bareWord(t), r: soundOf(id, r), en }; c.push(o); p[0] = t;
      if (star) { const w = tidy(l, o), low = (id !== 'de') !== flip; if (!w.own) w.t = low ? o.t[0].toLocaleLowerCase(l.code) + w.t.slice(1) : o.t[0] + w.t.slice(1); stars.push({ j, k, w }); }
    });
    return { t: raw.map(p => p[0]).join(tight ? '' : ' '), r: wide ? raw.map(p => p[1]).join(' ') : '', c };
  };
  return PLACES[id].trim().split(/\n(?=@)/).map(b => {
    const rows = b.split('\n').map(x => x.trim()).filter(Boolean), pid = rows.shift().slice(1).trim(), own = !base.some(p => p.id === pid), was = base.find(p => p.id === pid) || { id: pid, lines: [] }, g = { ...was }, stars = []; // a language can have a place of its own, with everything written out
    while (/^(title|can|role|goals|twist|want|who|back): /.test(rows[0])) { const [, k, v] = rows.shift().match(/^(\w+): (.*)$/); g[k] = /goals|want/.test(k) ? v.split('/').map(x => x.trim()) : v; }
    if (own && !(g.title && g.can && g.role && g.goals && g.want && g.who && g.back)) throw new Error(`${id} ${pid}: something's missing`);
    const en = (row, or) => { const [body, e] = row.split(' | '); return [body, (e || or).trim()]; };
    g.lines = rows.filter(x => x[0] !== '>').map((row, j) => { const [body, e] = en(row, was.lines[j]?.en || ''); return { ...cut(body, stars, j), en: e }; });
    g.short = rows.filter(x => x[0] === '>').map((row, j) => { const [body, e] = en(row.slice(1), brief[pid]?.[j]?.en || ''); return { j, ...cut(body, [], j), en: e }; });
    g.teach = stars.sort((a, b) => (b.j % 2) - (a.j % 2) || a.j - b.j || a.k - b.k).map(x => x.w);
    return g;
  });
}
