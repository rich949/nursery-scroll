// Marking: what did they say, and does it mean the same thing? Spelling comes second.
// The meanings come from the app's own lines, where every piece has its English next to it, so this works the same way in every language.
const Mark = (() => {
  let which = () => ''; const S = { get lang() { return which(); } };
  const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  function numberIn(en) {
    let n = 0, got = 0; for (const w of en.toLowerCase().split(/[\s-]+/)) { const a = ONES.indexOf(w), b = TENS.indexOf(w); if (a >= 0) { n += a; got = 1; } else if (b >= 0) { n += (b + 2) * 10; got = 1; } else if (w === 'hundred') { n = (n || 1) * 100; got = 1; } else if (w === 'thousand') { n = (n || 1) * 1000; got = 1; } else if (got && w === 'and') continue; else if (got) break; } return got ? n : null;
  }
  const plain = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, m => /[\u0900-\u0dff\u3099\u309a]/.test(m) ? m : '').normalize('NFC').replace(/[\p{P}\p{S}]/gu, ' ').replace(/\s+/g, ' ').trim();
  // In Egypt ق is said as a catch in the throat, like ء, and the endings ة ه ا ى all sound alike, so people and listeners write them every which way.
  const arabic = s => s.split(' ').map(w => w.replace(/[أإآٱءؤئق]/g, 'ا').replace(/[ةهى]$/, 'ا').replace(/ا+/g, 'ا').replace(/ث/g, 'ت').replace(/ذ/g, 'د').replace(/ظ/g, 'ض')).join(' ');
  const norm = (s, lang = S.lang) => lang === 'ar' ? arabic(plain(s)) : plain(s);
  function near(a, b) { if (!a || !b) return 0; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return 1 - p[b.length] / Math.max(a.length, b.length); }
  // Welsh is the one the listener spells by ear, so letters that sound alike count as the same.
  const loosely = t => norm(t).replaceAll(' ', '').replace(/dd|th/g, 'd').replace(/ll/g, 'l').replace(/ff|ph/g, 'f').replace(/rh/g, 'r').replace(/ch/g, 'h').replace(/si(?=[aeou])/g, 's').replace(/[uy]/g, 'i').replace(/w/g, 'o').replace(/c/g, 'k').replace(/(.)\1/g, '$1');

  // ---------- each language's own bits ----------
  // Words that turn a line round.
  const NOT = {
    el: /^(δεν|δε|μην|μη)$/, cy: /^(ddim|dim|nid|nad|nac|paid|peidiwch|peidio|sa|smo|ddim yn)$/, es: /^(no|nunca|tampoco)$/, fr: /^(pas|jamais)$/, de: /^(nicht|kein|keine|keinen|keiner|keinem|nie)$/, it: /^(non|mai)$/, pt: /^(nao|nunca)$/, nl: /^(niet|geen|nooit)$/, sv: /^(inte|ingen|inga|inget|aldrig)$/, pl: /^(nie|nigdy)$/,
    tr: /^(degil|yok)$|m[iıuü]yor|maz$|mez$|m[ae]d[iı]/, hi: /^(नहीं|नही|न|मत)$/, ar: /^(مش|مو|مفيش|ماافيش|ما)$|^م\S{2,}ش$/, ko: /^(안|못)$|않|없/, ja: /ない|ません|なかった/, zh: /不|没|沒|别/,
  };
  const HARMLESS = { zh: /不好意思|没关系|没问题|不客气|不用谢|差不多|对不起/g, ja: /すみません|かまいません|かもしれません|じゃない(です)?か|ませんか/g, es: /\bno pasa nada\b|\bverdad que no\b/g, pl: /\bnie ma za co\b/g, hi: /कोई बात नहीं/g, ar: /^$/g };
  // Pairs the app itself says are the same, or that change from north to south.
  const SAME = {
    cy: [[/\bdwi\b/g, 'dw i'], [/\b(rwy|rwyf|wi) (?=n\b|yn\b)/g, 'dw i '], [/\bsa i n\b/g, 'dw i ddim yn'], [/\bdw i ddim yn?\b/g, 'dw i ddim yn'], [/\b(moyn|isio|isho|ishe)\b/g, 'eisiau'], [/\b(efo|gyda|gydag|da|hefo)\b/g, 'gyda'], [/\bplis\b/g, 'os gwelwch yn dda'], [/\bos gweli di n dda\b/g, 'os gwelwch yn dda'], [/\brwan\b/g, 'nawr'], [/\bllefrith\b/g, 'llaeth'], [/\ballan\b/g, 'mas'], [/\b(dan|dyn|rydyn|rydan) ni\b/g, 'dyn ni'], [/\b(ydw i|w i)\b/g, 'dw i'], [/\bprynais\b|\bbrynais\b|\bprynes\b/g, 'brynes'], [/\bgwelais\b|\bweles\b|\bwelais\b/g, 'weles'], [/\blle\b/g, 'ble'], [/\b(rwyt|wyt) ti\b|\bti n\b/g, m => m === 'ti n' ? 'wyt ti n' : 'wyt ti'], [/\bychydig( bach)?\b|\btipyn( bach)?\b/g, 'tipyn bach'], [/\bhelo\b|\bshwmae\b|\bs mae\b|\bhaia\b/g, 'helo']],
    es: [[/\bnada mas\b/g, 'eso es todo'], [/\b(quisiera|querria|me gustaria)\b/g, 'quiero'], [/\bhola buenas\b/g, 'hola']], fr: [[/\b(j aimerais|je veux|je prends|je vais prendre)\b/g, 'je voudrais']], de: [[/\bich (hatte|hätte) gern(e)?\b|\bich nehme\b|\bich will\b/g, 'ich mochte']], it: [[/\bvoglio\b|\bprendo\b/g, 'vorrei']], pt: [[/\bquero\b|\bgostaria de\b/g, 'queria']], pl: [[/\b(chcialbym|chcialabym|chce)\b/g, 'poprosze']],
  };
  // \b doesn't work on Greek letters, so its pairs go word by word.
  const GREEKSAME = [['θα ηθελα', 'θελω'], ['θα θελαμε', 'θελουμε'], ['θα παρω', 'θελω'], ['θα παρουμε', 'θελουμε'], ['γεια σου', 'γεια'], ['γεια σας', 'γεια'], ['χαιρετε', 'γεια'], ['οκ', 'ενταξει'], ['οκει', 'ενταξει'], ['κι', 'και'], ['μπανιο', 'τουαλετα'], ['μονο', 'μονο']];
  const canon = (s, lang = S.lang) => {
    let t = norm(s, lang); if (lang === 'el') { t = ` ${t} `; for (const [a, b] of GREEKSAME) t = t.replaceAll(` ${a} `, ` ${b} `); return t.trim(); }
    for (const [a, b] of SAME[lang] || []) t = t.replace(a, b); return t.replace(/\s+/g, ' ').trim();
  };
  // Little words that say who it's about. Mixing these up is a different sentence, however alike they look.
  const PEOPLE = Object.fromEntries(Object.entries({
    cy: 'I:i fi fy arna ohona dylwn hoffwn/you:ti dy arnat dylet hoffet wyt chi eich arnoch dylech dych ydych/he:e fe arno/she:hi arni/we:ni ein arnon dylen dyn/they:nhw eu arnyn',
    el: 'I:εγω εμενα μου/you:εσυ εσενα σου εσεις εσας σας/he:αυτος του/she:αυτη της/we:εμεις εμας μας/they:αυτοι τους',
    es: 'I:yo mi me/you:tu usted ustedes te vosotros/he:el/she:ella/we:nosotros nos nuestro nuestra/they:ellos ellas', fr: 'I:je j moi mon ma mes/you:tu toi vous votre vos ton tes/he:il/she:elle/we:nous notre nos/they:ils elles', de: 'I:ich mir mich mein meine meinen/you:du dir dich dein deine ihnen ihr/he:er ihm ihn/we:wir uns unser unsere', it: 'I:io mi mio mia/you:tu ti tuo tua lei/we:noi ci nostro nostra/they:loro', pt: 'I:eu me meu minha/you:voce voces/he:ele/she:ela/we:nos nosso nossa/they:eles elas',
    nl: 'I:ik mij me mijn/you:jij je jou jouw u uw/he:hij hem/she:zij/we:wij we ons onze', sv: 'I:jag mig min mitt mina/you:du dig din ditt ni er/he:han honom hans/she:hon henne/we:vi oss var/they:de dem', pl: 'I:ja mnie mi moj moja/you:ty ciebie ci twoj twoja pan pani/he:on/she:ona/we:my nas nam nasz', tr: 'I:ben bana beni benim/you:sen sana seni senin siz size sizin/he:o ona onu/we:biz bize bizi bizim/they:onlar', hi: 'I:मैं मुझे मेरा मेरी मेरे/you:तुम आप तुम्हें आपको आपका आपकी तुम्हारा/we:हम हमें हमारा हमारी', ar: 'I:انا/you:انت انتي انتو/he:هو/she:هي/we:احنا/they:هما', ko: 'I:저 제 저는 제가 나 나는 내/you:너 당신/we:우리',
  }).map(([l, s]) => [l, Object.fromEntries(s.split('/').flatMap(g => { const [who, ws] = g.split(':'); return ws.split(' ').map(w => [w, who]); }))]));
  const person = (L, w) => { const p = PEOPLE[S.lang]?.[w]; if (p) return p; const s = senses(L, w); if (!s || s.ms.length < 3) return ''; const c = {}; s.ms.forEach(m => m.who.size === 1 && m.who.forEach(x => { c[x] = (c[x] || 0) + 1; })); const [a, n] = Object.entries(c).sort((x, y) => y[1] - x[1])[0] || []; return n >= s.ms.length * .8 ? a : ''; };
  const solidScript = () => /^(ja|zh)$/.test(S.lang);

  // ---------- what a piece of English says: who, when, and the words that matter ----------
  const WANT = /\b(i'd like|we'd like|i would like|i'll have|i'll take|i'm having|we'll have|can i have|could i have|can i get|can you (give|bring|get|put) (me|us)|could you (give|bring) (me|us)|give me|bring (me|us)|for me|i want|we want)\b/g;
  const DROP = new Set('a an the to do does did done is are am be been of at in on by it its that this there here\'s some any one please really just so then well oh ah right so as than would could should can may might ll s d re m ve t for and with too also up'.split(' '));
  const WHO = { i: 'I', me: 'I', my: 'I', mine: 'I', myself: 'I', we: 'we', us: 'we', our: 'we', ours: 'we', you: 'you', your: 'you', yours: 'you', he: 'he', him: 'he', his: 'he', she: 'she', her: 'she', hers: 'she', they: 'they', them: 'they', their: 'they' };
  const LIKE = { hi: 'hello', thank: 'thanks', thanks: 'thanks', okay: 'fine', ok: 'fine', alright: 'fine', great: 'lovely', perfect: 'lovely', wonderful: 'lovely', nice: 'lovely', brilliant: 'lovely', excellent: 'lovely', good: 'good', delicious: 'tasty', small: 'small', little: 'small', large: 'big', bill: 'bill', cheque: 'bill', children: 'child', kids: 'child', went: 'go', gone: 'go', going: 'go', came: 'come', coming: 'come', ate: 'eat', eaten: 'eat', saw: 'see', seen: 'see', had: 'have', has: 'have', bought: 'buy', took: 'take', taken: 'take', got: 'have', get: 'have', said: 'say', told: 'tell', knew: 'know', slept: 'sleep', drank: 'drink', made: 'make', left: 'left', paid: 'pay', spoke: 'speak', wrote: 'write', found: 'find', thought: 'think', lost: 'lose', forgot: 'forget', gave: 'give', men: 'man', people: 'person', mum: 'mother', dad: 'father', toilet: 'toilet', loo: 'toilet', bathroom: 'toilet', whole: 'whole', wholemeal: 'whole', city: 'town', speak: 'talk', speaking: 'talk', liked: 'like', love: 'like', wanted: 'want', wants: 'want', wanting: 'want' };
  const PAST = new Set('went came ate saw had bought took got said told knew slept drank made paid spoke wrote found thought lost forgot gave was were did left'.split(' '));
  const stem = w => LIKE[w] || (w.length > 4 ? w.replace(/(?:(.)\1)?(ing|ed)$/, '$1').replace(/ies$/, 'y').replace(/(ss|x|ch|sh)es$/, '$1').replace(/([^s])s$/, '$1') : w);
  const means = {};
  function meaning(en) {
    if (means[en]) return means[en];
    let s = ` ${en.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[’]/g, "'")} `; const no = /\b(not|never|no|nobody|nothing|without)\b|n't\b/.test(s), want = WANT.test(s); WANT.lastIndex = 0;
    const when = /\b(was|were) \w+ing\b|\bused to\b/.test(s) ? 'pastlong' : /\b(will|going to|shall)\b|'ll\b/.test(s) && !want ? 'future' : /\b(would have|had been|had \w+ed)\b/.test(s) ? 'hadpast' : s.split(/[^a-z']+/).some(w => PAST.has(w) || /[a-z]{3,}ed$/.test(w) && !/need|tired|red$|bed$|speed|married|closed|grilled|sliced|mixed|called|fried|baked|used|supposed|allowed|included/.test(w)) ? 'past' : '';
    if (want) s = s.replace(WANT, ' want '); WANT.lastIndex = 0;
    const who = new Set(want && !/\b(we|us)\b/.test(en.toLowerCase()) ? ['I'] : []), words = new Set();
    for (const w of s.replace(/n't\b/g, ' ').split(/[^a-z0-9]+/)) { if (!w) continue; if (WHO[w]) { who.add(WHO[w]); continue; } if (DROP.has(w) || w === 'not') continue; words.add(stem(w)); }
    return means[en] = { en: en.replace(/\?$/, ''), who, when, words, no, want, n: numberIn(en) };
  }
  const meet = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n; };
  // 0 is a different thing, 1 is the same. `part` is for a word that only ever turned up inside a longer piece.
  function alike(a, b, part) {
    if (a.n != null && b.n != null) return a.n === b.n;
    if (!a.words.size && !b.words.size) return !(a.who.size && b.who.size) || meet(a.who, b.who) > 0;
    if (!a.words.size || !b.words.size) return part;
    const n = meet(a.words, b.words), small = Math.min(a.words.size, b.words.size), all = a.words.size + b.words.size - n;
    if (part ? !n : n < small && n / all < .5) return false;
    if (a.who.size && b.who.size && !meet(a.who, b.who) && !part) return false;
    return !(a.when && b.when && a.when !== b.when && !part);
  }

  // ---------- the word list, built once for each language from everything in it ----------
  const LEX = {};
  function lexicon(all) {
    const id = `${S.lang}:${all().length}`; if (LEX.id === id) return LEX; const solid = new Map(), part = new Map(), long = []; LEX.id = id;
    const put = (m, k, en) => { if (k && en) (m.get(k) || m.set(k, new Set()).get(k)).add(en); };
    for (const x of all()) for (const c of x.c || (x.word ? [{ t: x.t, en: x.en }] : [])) {
      if (!c.en || /^\(/.test(c.en) || /\{n\}/.test(c.t)) continue; const k = canon(c.t); if (!k || S.lang === 'el' && k !== norm(c.t)) continue;
      const ws = k.split(' '); if (solidScript()) { put(solid, k.replaceAll(' ', ''), c.en); continue; }
      const core = ws.filter(w => !NOT[S.lang]?.test(w)); if (ws.length === 1) put(solid, k, c.en); else if (core.length === 1 && core.length < ws.length) put(solid, core[0], c.en.replace(/\b(do|does|did|is|are|was|were|have|has|ca|wo|would|could|should)n['’]?t\b|\bnot\b|\bcan't\b/g, ' ').trim()); else ws.forEach(w => put(part, w, c.en));
    }
    if (solidScript()) long.push(...[...solid.keys()].filter(k => k.length > 1 || S.lang === 'zh').sort((a, b) => b.length - a.length));
    return Object.assign(LEX, { solid, part, long });
  }
  const senses = (L, w) => L.solid.has(w) ? { part: false, ms: [...L.solid.get(w)].map(meaning) } : L.part.has(w) ? { part: true, ms: [...L.part.get(w)].map(meaning) } : null;
  // Japanese and Chinese have no spaces, so cut along the words we know, longest first.
  function cutUp(text, own, L) {
    const s = canon(text).replaceAll(' ', ''), list = [...own, ...L.long], out = []; let loose = '';
    for (let i = 0; i < s.length;) { const w = list.find(k => s.startsWith(k, i)); if (w) { if (loose) out.push(loose); loose = ''; out.push(w); i += w.length; } else loose += s[i++]; } if (loose) out.push(loose); return out;
  }

  const OPTIONAL = /^(please|hello|hi|hey|thanks?|thank you|well|oh|great|lovely|perfect|ok|okay|good (morning|afternoon|evening)|excuse me|sorry|\{n\}|sir|madam)$/i;
  const PAIRS = [['left', 'right'], ['with', 'without'], ['before', 'after'], ['yes', 'no'], ['open', 'close'], ['open', 'closed'], ['hot', 'cold'], ['big', 'small'], ['today', 'tomorrow'], ['today', 'yesterday'], ['tomorrow', 'yesterday'], ['up', 'down'], ['inside', 'outside'], ['here', 'there'], ['single', 'return'], ['always', 'never'], ['more', 'less'], ['early', 'late'], ['first', 'last'], ['day', 'night'], ['morning', 'evening'], ['here', 'takeaway']];
  const oppose = (a, b) => { const t = m => m.en.toLowerCase().replace(/^(to the|on the|the|a|to|in the|it's|is it) /, '').replace(/^take ?away$/, 'takeaway'); return PAIRS.some(([p, q]) => t(a) === p && t(b) === q || t(a) === q && t(b) === p) || a.n != null && b.n != null && a.n !== b.n && a.n !== 1 && b.n !== 1; };
  const quote = en => `"${en.replace(/\s*\(.*?\)/g, '').replace(/[.,]$/, '').trim()}"`;

  // Lines with no word-by-word English: work it out from the word list, going by the English for the whole line.
  function infer(x, L) {
    const all = meaning(x.en || '').words, ws = solidScript() ? cutUp(x.t, [], L) : canon(x.t).split(' ');
    return ws.map(w => { const s = senses(L, w); if (!s) return { t: w, en: '' }; const by = s.ms.map(m => [meet(m.words, all), m]).sort((a, b) => b[0] - a[0])[0]; return { t: w, en: by[0] || !s.part && !by[1].words.size ? by[1].en : s.part ? '' : by[1].en }; });
  }

  // One line against one line. Gives back { score, sure, full, note }: score from 0 to 1, sure when it definitely means something else, full when every word's there.
  function one(said, x, all, o) {
    const L = lexicon(all), lang = S.lang, sc = canon(said), tc = canon(x.t), flat = s => s.replaceAll(' ', ''); if (!sc || !tc) return { score: 0 };
    let letters = near(flat(sc), flat(tc)); if (lang === 'cy') letters = Math.max(letters, near(loosely(sc), loosely(tc)));
    if (flat(sc) === flat(tc)) return { score: 1, full: true };
    const cs = (x.c?.length ? x.c : infer(x, L)), T = [], solid = solidScript();
    for (const c of cs) { const k = canon(c.t); if (!k) continue; const ws = solid ? [flat(k)] : k.split(' '); ws.forEach(w => { const own = senses(L, w), m = meaning(c.en || ''); T.push({ w, en: c.en || '', m, part: ws.length > 1, own, not: NOT[lang]?.test(w) && !/^no\b/i.test(c.en), hit: null }); }); }
    const X = (solid ? cutUp(said, T.map(t => t.w).sort((a, b) => b.length - a.length), L) : sc.split(' ')).map(w => ({ w, used: false, sense: senses(L, w) }));
    // exact words first, wherever they come
    for (const t of T) { const s = X.find(s => !s.used && s.w === t.w); if (s) { s.used = true; t.hit = s; } }
    // digits for numbers
    const nums = T.filter(t => t.m.n != null), saysNum = X.filter(s => !s.used && /^\d+$/.test(s.w)); let wrongNum = null;
    for (const s of saysNum) { const chunk = nums.filter(t => !t.hit && t.m.n === +s.w); if (chunk.length) { chunk.forEach(t => { t.hit = s; }); s.used = true; } else if (nums.some(t => !t.hit && t.m.n !== 1)) wrongNum = { s, t: nums.find(t => !t.hit && t.m.n !== 1) }; }
    const hear = { ...o }; let clash = null, slip = null, who = null;
    // then close ones. A known word that means something else is not a slip of spelling.
    const pairs = []; T.forEach(t => !t.hit && X.forEach(s => { if (s.used) return; let n = near(s.w, t.w); if (lang === 'cy') n = Math.max(n, near(loosely(s.w), loosely(t.w))); if (n >= (t.w.length < 4 ? .66 : .6)) pairs.push([n, t, s]); })); pairs.sort((a, b) => b[0] - a[0]);
    for (const [n, t, s] of pairs) {
      if (t.hit || s.used) continue; const a = s.w === t.w || OPTIONAL.test(t.en.trim()) ? '' : person(L, s.w), b = a && person(L, t.w); if (a && b && a !== b) { who ??= [s, a, b]; continue; }
      const mean = s.sense && !s.sense.part && s.w.length > 1;
      if (mean) { const mine = t.part ? [t.m] : [t.m, ...(t.own?.ms || [])], ok = s.sense.ms.some(a => mine.some(b => alike(a, b, t.part))); if (!ok) { if (!t.part || s.sense.ms.every(m => m.words.size)) { clash ??= { s, t, m: s.sense.ms[0] }; } continue; } slip ??= { s, t }; } else if (n < .85 && t.w.length > 4) slip ??= { s, t };
      s.used = true; t.hit = s;
    }
    // another word that means the same does the job
    for (const t of T) if (!t.hit && t.m.words.size) { const s = X.find(s => !s.used && s.sense && !s.sense.part && s.sense.ms.some(a => a.words.size && alike(a, t.m, t.part) && !OPTIONAL.test(a.en))); if (s) { s.used = true; t.hit = s; t.syn = 1; } }
    // words joined together or split by the listener
    const missT = T.filter(t => !t.hit); if (!solid) for (const t of missT) if (t.w.length > 3 && !clash) { const i = X.findIndex((s, i) => !s.used && X[i + 1] && !X[i + 1].used && near(s.w + X[i + 1].w, t.w) >= .75); if (i >= 0) { X[i].used = X[i + 1].used = true; t.hit = X[i]; } }
    const gone = T.filter(t => !t.hit), extra = X.filter(s => !s.used);
    // ---- does anything turn it round? ----
    const tidyNot = s => HARMLESS[lang] ? s.replace(HARMLESS[lang], ' ') : s, count = s => solid ? (flat(tidyNot(s)).match(new RegExp(NOT[lang].source, 'g')) || []).length : tidyNot(s).split(' ').filter(w => NOT[lang]?.test(w)).length;
    const nt = count(tc), ns = count(sc), noT = T.some(t => /^no\b[,.]?$/i.test(t.en)), yesT = T.some(t => /^yes\b/i.test(t.en)), verbal = nt - T.filter(t => /^no\b/i.test(t.en) && NOT[lang]?.test(t.w)).length;
    const as = (s, re) => s.sense && !s.sense.part && s.sense.ms.every(m => re.test(m.en.trim())), sayNo = extra.find(s => as(s, /^no[,.]?$/i)), sayYes = extra.find(s => as(s, /^yes\b/i));
    let sure = '', note = '';
    const blur = extra.some(s => !s.sense && s.w.length > 3); // something was said that it couldn't make out, so don't be certain
    if (verbal > 0 && !ns && !blur) { sure = 'not'; note = 'You left out the word for "not", so it means the opposite.'; }
    else if (!nt && !noT && ns && !sayYes) { sure = 'not'; note = 'That says "not", so it means the opposite.'; }
    else if (noT && sayYes && gone.some(t => /^no\b/i.test(t.en))) { sure = 'yes'; note = `${quoteT(sayYes.w, said)} means "yes". This one needs "no".`; }
    else if (yesT && (sayNo || !nt && ns) && gone.some(t => /^yes\b/i.test(t.en))) { sure = 'no'; note = 'That says "no". This one needs "yes".'; }
    else if (!noT && !nt && sayNo) { sure = 'no'; note = 'That says "no", so it means something else.'; }
    else if (wrongNum) { sure = 'number'; note = `You said ${wrongNum.s.w}. This one needs ${quote(wrongNum.t.en)}.`; }
    else if (gone.some(t => /^without\b/i.test(t.en))) { sure = 'without'; note = 'You left out "without", so it means the opposite.'; }
    if (!sure && !who) for (const t of gone) { const b = OPTIONAL.test(t.en.trim()) ? '' : person(L, t.w); if (!b) continue; const s = extra.find(s => { const a = person(L, s.w); return a && a !== b; }); if (s && !T.some(z => z.hit && person(L, z.w) === person(L, s.w))) { who = [s, person(L, s.w), b]; break; } }
    if (!sure && who) { sure = 'who'; note = `That says "${who[1]}". This one needs "${who[2]}".`; }
    const content = T.filter(t => t.m.words.size && !OPTIONAL.test(t.en.trim())), lost = gone.filter(t => content.includes(t));
    if (!sure && clash && !clash.t.hit) { const same2 = clash.m.en.toLowerCase() === clash.t.en.toLowerCase(); sure = same2 ? '' : 'word'; note = same2 ? '' : `${quoteT(clash.s.w, said)} means ${quote(clash.m.en)}. This one needs ${quote(clash.t.en)}.`; }
    // A word of theirs in place of one of ours.
    let swap = null;
    if (!sure) for (const t of gone) { const s = extra.find(s => s.sense && (!s.sense.part || s.w.length > 3) && s.sense.ms.some(a => oppose(a, t.m))); if (s) { const m = s.sense.ms.find(a => oppose(a, t.m)); sure = 'word'; note = `${quoteT(s.w, said)} means ${quote(m.en)}. This one needs ${quote(t.en)}.`; break; } }
    if (!sure && lost.length) { const s = extra.find(s => s.sense && !s.sense.part && s.sense.ms.every(m => m.words.size && !m.want && !OPTIONAL.test(m.en) && !T.some(t => t.m.words.size && alike(m, t.m, true)))); if (s) { const t = lost.find(t => !t.m.want) || lost[0]; swap = { s, t }; note = `${quoteT(s.w, said)} means ${quote(s.sense.ms[0].en)}. I was listening for ${quote(t.en)}.`; } }
    // ---- how much of it is there? ----
    const weight = t => (OPTIONAL.test(t.en.trim()) ? 0 : t.m.want && o.order ? .3 : t.m.words.size ? 1 : .25) * Math.max(2, Math.min(8, t.w.length)), total = T.reduce((n, t) => n + weight(t), 0), have = T.filter(t => t.hit).reduce((n, t) => n + weight(t), 0), cover = total ? have / total : letters;
    if (swap && cover > .9) { swap = null; note = ''; }
    let score = sure ? Math.min(.4, letters) : swap ? Math.min(.55, letters) : cover >= .8 ? Math.max(letters, cover * .95) : lost.length ? Math.min(letters, .68) : cover >= .62 ? letters : Math.min(letters, .6);
    if (!note && !sure && score >= .7 && lost.length === 1) note = `You left out ${quote(lost[0].en)}, but they'd follow you.`;
    else if (!note && !sure && lost.length) note = `I was listening for ${quote((lost.find(t => !t.m.want) || lost[0]).en)}.`;
    else if (!note && !sure && slip && score >= .7 && o.typed) note = `Close. Here it's "${bareWord(x.t.split(' ').find(w => canon(w) === slip.t.w) || slip.t.w)}".`;
    // Said out loud, a word one letter off is as likely the listener's slip as theirs. Typed, it's a different word.
    if (!o.typed && letters >= .88 && !['not', 'number', 'who'].includes(sure) && (sure === 'word' && clash && near(clash.s.w, clash.t.w) >= .6 || !sure && lost.length === 1 && T.length > 2)) { sure = ''; swap = null; score = letters; note = clash ? `I heard ${quoteT(clash.s.w, said)}. Here it's ${quoteT(clash.t.w, x.t)}.` : ''; }
    if (blur && !sure && !swap && letters >= (lang === 'cy' ? .74 : .85)) { score = letters; note = ''; } // listeners run words together, the Welsh one most of all
    const order = !gone.length && !extra.length;
    return { score, sure, note, cover, letters, swap: !!swap, full: order && !slip && !T.some(t => t.syn), ...(order && letters < .9 ? { order: 1 } : {}) };
  }
  const quoteT = (w, said) => `"${said.split(/\s+/).map(z => z.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, '')).find(z => canon(z) === w) || w}"`;
  // The best of the taught line and anything else that's just as good an answer. `also` are short answers it taught for the same moment.
  function weigh(said, x, { all, also = [], order = false, typed = true } = {}) {
    const o = { order, typed }, tries = [{ ...one(said, x, all, o), x }, ...also.filter(y => y && y.t !== x.t).map(y => ({ ...one(said, y, all, o), x: y, brief: 1 }))], main = tries[0];
    // A short answer only counts when it's really that: nothing in it that turns the full line round.
    const best = tries.slice(1).filter(t => t.score >= .8 && !t.sure && (t.full || !main.sure && !main.swap)).sort((a, b) => b.score - a.score)[0];
    return main.score >= .74 && !main.sure ? main : best ? { ...best, note: 'That works. To say a bit more:' } : main;
  }
  // Put-it-together tiles: are these pieces in an order people would really use?
  const LOOSE = /\b(today|tonight|tomorrow|yesterday|now|then|later|always|often|sometimes|usually|never|early|late|morning|afternoon|evening|night|week|weekend|month|year|day|days|summer|winter|spring|autumn|(mon|tues|wednes|thurs|fri|satur|sun)day|please|here|there|at home|first|again|soon|already|maybe|perhaps|once|twice|ago|last|next|every)\b/i, FREE = /^(el|cy|es|it|pt|fr|pl|ar)$/, FRONT = /^(el|cy|es|it|pt|fr|pl|ar|tr|ja|ko|zh|hi)$/;
  function fine(got, cs) {
    if (got.length !== cs.length) return false; const k = c => canon(c.t), want = cs.map(k), have = got.map(k), eq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]); if (eq(want, have)) return true; if (!eq([...want].sort(), [...have].sort())) return false;
    // take out the time and place words, and please; the rest has to be in order, and those have to sit at one end or the other
    const ends = (a, free) => { let i = 0, j = a.length; while (i < j && free(a[i])) i++; while (j > i && free(a[j - 1])) j--; return [a.slice(0, i), a.slice(i, j), a.slice(j)]; }, free = c => LOOSE.test(c.en) && !/\?$/.test(c.en), polite = c => /^please$/i.test(c.en);
    const ok = /^(de|nl|sv)$/.test(S.lang) ? polite : free, [a, mid, z] = ends(got, ok), core = cs.filter(c => !ok(c)); if (a.length && !FRONT.test(S.lang) && !a.every(polite) || z.length && !FREE.test(S.lang) && !z.every(polite)) return false; if (eq(mid.filter(c => !ok(c)).map(k), core.map(k)) && !mid.some(ok)) return true;
    // Greek lets who it's about come before or after what they do, as long as the little words stay with their big ones.
    if (S.lang !== 'el' || cs.some(c => /[;,.!]$/.test(c.t) && c !== cs.at(-1))) return false;
    const little = c => meaning(c.en).words.size === 0 || /^(το|τα|η|ο|οι|τη|την|τον|τις|τους|του|της|των|στο|στη|στην|στον|στα|στις|ένα|μια|μία|έναν|δεν|να|θα|με|για|από|και)$/.test(norm0(c.t)), groups = a => { const out = [[]]; a.forEach(c => { out.at(-1).push(k(c)); if (!little(c)) out.push([]); }); return out.filter(g => g.length).map(g => g.join(' ')); };
    return groups(cs).length <= 4 && eq(groups(cs).sort(), groups(got).sort());
  }
  // Tiles cut differently from the line's own pieces: find those pieces in what was put together.
  function split(text, cs) {
    const flat = s => canon(s).replaceAll(' ', ''); let s = flat(text), left = cs.map(c => [flat(c.t), c]), out = [];
    while (s) { const i = left.findIndex(([k]) => k && s.startsWith(k)); if (i < 0) return null; out.push(left[i][1]); s = s.slice(left[i][0].length); left.splice(i, 1); } return left.length ? null : out;
  }
  const norm0 = t => t.toLowerCase().replace(/[\p{P}\p{S}]/gu, '');
  // How someone asks for help in the language: not an answer, but not a mistake either.
  const stuckLine = (said, rescue) => rescue.findIndex(r => near(canon(said).replaceAll(' ', ''), canon(r.t).replaceAll(' ', '')) >= .78 || S.lang === 'cy' && near(loosely(said), loosely(r.t)) >= .8);
  return { use: f => { which = f; }, numberIn, split, norm, near, loosely, canon, weigh, fine, meaning, stuckLine, reset: () => { LEX.id = ''; } };
})();
