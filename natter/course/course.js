// Stages 2 to 5, for the languages that have them, and the lessons on reading the letters. FORMAT.md explains how a unit is written.
// Stage 1 is the places. Each later stage is a list of units, and a unit has the same five levels as a place, doing different jobs.
const STAGES = [
  ['Get by', 'Handle a set situation that goes to plan'],
  ['Make your own sentences', 'Say what you want, did and will do, in words you chose'],
  ['Tell people things', 'Explain a problem, tell a story, chat with a neighbour'],
  ['Hold your own', 'Disagree, complain and get your way'],
  ['Say it your way', 'Joke, argue and talk about anything'],
];
const COURSED = ['el', 'cy'], UNITS = {}, RAW = {};
const addStage = (name, text) => { RAW[name] = text; };
function readStage(lang, n) {
  const raw = RAW[lang + n]; if (!raw) return []; const code = LANGS.find(l => l.id === lang).code, loud = n === 2 && lang === 'el' ? sounds : () => '';
  const line = s => { const [body, en] = s.split(' | '), c = body.split('/').map(x => { const [t, e] = x.split('='); return { t: bareWord(t.trim()), r: '', en: e.trim() }; }); return { t: body.split('/').map(x => x.split('=')[0].trim()).join(' '), r: '', en: en.trim(), c }; };
  return raw.trim().split(/\n(?=@)/).map(u => {
    const rows = u.split('\n').map(x => x.trim()).filter(Boolean), g = { id: rows.shift().slice(1), stage: n, unit: 1, short: [] }, of = k => rows.filter(x => x[0] === k && x[1] === ' ').map(x => x.slice(2).trim());
    for (const r of rows) { const m = r.match(/^([a-z]+): (.+)$/); if (m) g[m[1]] = /goals|want/.test(m[1]) ? m[2].split('/').map(x => x.trim()) : m[2]; }
    g.teach = of('#').map(x => { const [t, en] = x.split('='); return { t, r: loud(t), en, word: 1 }; }); g.show = of('=').map(line); g.swap = of('+').map(line); g.lines = of('>').map(line); g.story = of('%').map(line);
    g.make = of('?').map(x => { const [ask, t, en, or] = x.split(' | '); return { ask, t, r: '', en, ...(or ? { or } : {}) }; }); g.quiz = of('&').map(x => { const [q, ...a] = x.split(' / '); return { q, a }; });
    return g;
  });
}
// ---------- reading the letters: each group is the letters, how they sound, then real words that only use letters you've met ----------
const LETTERS = {
  el: [
    ['Letters that look like ours', 'Α α=a, as in father/Ε ε=e, as in bed/Ι ι=ee, as in see/Ο ο=o, as in hot/Κ κ=k/Μ μ=m/Τ τ=t', 'τι=ti=what/μία=mía=one/κάτι=káti=something/μάτι=máti=eye'],
    ['Letters that trick you', 'Ν ν=n, though it looks like a v/Ρ ρ=r, though it looks like a p/Η η=ee, though it looks like an n/Υ υ=ee, though it looks like a u/Β β=v, as in van/Χ χ=we write it h, but it\'s the ch in loch. Before ee and e it\'s softer, like the h in huge', 'ένα=éna=one, a/νερό=neró=water/κρύο=krío=cold/τυρί=tirí=cheese/όχι=óhi=no/μέρα=méra=day'],
    ['New shapes', 'Π π=p/Λ λ=l/Σ σ ς=s, and it\'s ς at the end of a word/Ω ω=o, the same as ο/Δ δ=th, as in this', 'εδώ=edhó=here/πόλη=póli=town/κρασί=krasí=wine/σαλάτα=saláta=salad/δύο=dhío=two/καλός=kalós=good'],
    ['The rest of them', 'Φ φ=f/Γ γ=a soft g from the throat, or a y before ee and e/Θ θ=th, as in thin/Ξ ξ=x, as in taxi/Ψ ψ=ps, as in lapse/Ζ ζ=z', 'καφές=kafés=coffee/γάλα=ghála=milk/θέλω=thélo=I want/ταξί=taxí=taxi/ψωμί=psomí=bread/ζάχαρη=záhari=sugar'],
    ['Two letters, one sound', 'ου=oo, as in food/αι=e, as in bed/ει οι=ee, as in see/αυ=av, but af before κ π τ χ φ θ σ ξ ψ/ευ=ev, but ef before the same letters', 'πού=pu=where/και=ke=and/είναι=íne=is/αυτό=aftó=this/ευχαριστώ=efharistó=thank you/παιδί=pedhí=child'],
    ['Two letters that make a new one', 'μπ=b/ντ=d, or nd in the middle/γκ γγ=g, or ng in the middle/τσ=ts, as in cats/τζ=dz, as in adze', 'μπίρα=bíra=beer/ντομάτα=domáta=tomato/τσάι=tsái=tea/αγγούρι=angúri=cucumber/γκαράζ=garáz=garage/τζατζίκι=dzadzíki=tzatziki'],
  ],
  cy: [
    ['The vowels, and there are seven', 'a=a, as in cat/e=e, as in bed/i=ee, as in see/o=o, as in hot/u=ee too, in the south/w=oo, as in good/y=ee or a short i in the last part of a word and in most short words, like mynd. Earlier in a word, and in y, yr, yn, fy and dy, it\'s uh, as in above', 'un=een=one/te=teh=tea/bws=boos=bus/mynd=mind, with a short i=go/cwm=coom=valley'],
    ['Letters that trick you', 'f=v, as in van/ff=f, as in off/c=k, always/g=g, as in go, always/s=s, as in sit, never z', 'fi=vee=me/coffi=coff-ee=coffee/cig=keeg=meat/haf=hahv=summer/ceffyl=keff-il=horse'],
    ['Two letters, one sound', 'dd=th, as in this/th=th, as in thin/ch=ch, as in loch/si=sh before another vowel, as in siop. Otherwise a plain see, as in sinema/ph=f', 'heddiw=heh-thew=today/peth=pehth=thing/bach=bahch=small/siop=shop=shop/siarad=shar-ad=talk'],
    ['The famous one', 'll=put your tongue where you\'d say l, and blow/rh=an r with a puff of air/r=r, with a tap of the tongue', 'llaeth=ll-eye-th=milk/llaw=llow, like now=hand/rhad=rhahd=cheap/lle=lleh=where, place/bara=ba-ra=bread'],
    ['Vowels in pairs', 'ae ai au=eye/aw=ow, as in now/oe oi=oy, as in boy/wy=oo-ee, run together/ei eu=ay, as in day', 'mae=my=is/mawr=mowr, like hour=big/oes=oyss=is there/wy=oo-ee=egg/neu=nay=or/dau=die=two'],
    ['Little roofs, and where to lean', 'â=a long a, as in father/ê=a long e, like the start of air/î=a long ee/ô=a long o, as in more/ŵ=a long oo, as in food/ŷ=a long ee', 'tân=tahn=fire/dŵr=doo-r=water/tŷ=tee=house/môr=more=sea/trên=trehn=train'],
  ],
};
const lettersOf = lang => (LETTERS[lang] || []).map(([title, ls, ws]) => ({ title, letters: ls.split('/').map(x => { const [l, s] = x.split('='); return { l, s }; }), words: ws.split('/').map(x => { const [t, r, en] = x.split('='); return { t, r, en, word: 1 }; }) }));
// A stage ends with a conversation nobody's practised. [who, where, who they are, goals, what goes wrong, minutes]
const EXAMS = {
  1: ['Kiki', 'hotel', 'a receptionist at a small hotel who also knows the town', ['Sort out your room', 'Ask the way somewhere', 'Deal with the one thing that goes wrong'], 'The room isn\'t ready, so they\'ll have to wait or take another one.', 'Get what you came for, with help no more than three times.'],
  2: ['Hettie', 'home', 'a friendly neighbour who\'s just put the kettle on and wants to hear about their week', ['Say what you did this week', 'Say what you\'re doing next', 'Ask about their week'], 'You misremembered what they told you last time, so they\'ll have to put you right.', 'Say it in sentences of your own, not ones you were taught.'],
  3: ['Milo', 'bar', 'an old friend who hasn\'t seen them for a year and keeps asking what happened next', ['Tell a story about something that happened to you', 'Answer questions about it', 'Say how you felt'], 'You\'ve heard a completely different version of the story from somebody else.', 'Keep going when you don\'t know a word, without dropping into English.'],
  4: ['Penny', 'road', 'a letting agent on the phone who is polite, busy and not keen to help', ['Explain what\'s wrong', 'Turn down the first offer', 'Agree what happens next'], 'You say the repair is the tenant\'s own responsibility.', 'Change their mind, or explain clearly why you disagree.'],
  5: ['Olive', 'taverna', 'an old friend who loves an argument, teases people and never lets a vague answer go', ['Talk about something you care about', 'Disagree and hold your ground', 'Make them laugh, or try to'], 'You change sides halfway through to see what they do.', 'Think about the subject, not the language.'],
};
