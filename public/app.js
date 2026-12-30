const TOPICS = { brain: 'Growing minds', feelings: 'Big feelings', talking: 'Talking and reading', play: 'Play', reggio: 'Reggio inspired', outdoors: 'Forest school', food: 'Food and eating', send: 'SEND and inclusion', teaching: 'Teaching ideas', maths: 'Early maths', lab: 'Baby lab', safe: 'Keeping safe', laughs: 'Nursery life' };
const COLOURS = { leaf: '#4fb979', sun: '#ffc93c', sky: '#8fd0ee', blush: '#f9b4c4', orange: '#f58a4b', mint: '#bfe6cd' };
const PAINT = { brain: 'sky', feelings: 'blush', talking: 'sun', play: 'orange', reggio: 'blush', outdoors: 'leaf', food: 'orange', send: 'sky', teaching: 'mint', maths: 'sun', lab: 'blush', safe: 'sky', laughs: 'leaf' };
// The picture on each topic tile: a clip, and how far down it the interesting bit is. Hands, things and drawings, not children's faces.
const COVER = { brain: ['1lYpCnhq9Bo', .47], feelings: ['4A2hnUzOk-8', .48], talking: ['kos9a3QrUiI', .42], play: ['UpLjNbLZRlM', .52], reggio: ['cKx5SvBNXWI', .4], outdoors: ['ctPkXS2xryE', .42], food: ['KR2MhLSLYkQ', .4],
  send: ['WuWdbVYpaGk', .47], teaching: ['GPDL4XC_kzo', .43], maths: ['yVV2EkRAj0s', .5], lab: ['wcyqcnB4Zzk', .5], safe: ['BR8a9Ut7PI4', .5], laughs: ['o1kb-PCTzYY', .42] };
const paint = (e, name) => e.style.setProperty('--c', COLOURS[name] || COLOURS.leaf);
const leaf = kind => `<svg class="leaf ${kind}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500c5 4 7.500 9 5 14.500-1 2.200-3 3.500-5 3.500s-4-1.300-5-3.500C4.500 10.500 7 5.500 12 1.500Z"/><path d="M12 9v14M12 14l3-3M12 16l-3-3"/></svg>`;
const ICONS = {
  like: '<path class="fill" d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1Z"/>',
  save: '<path class="fill" d="M6 4h12v16.500l-6-4.500-6 4.500Z"/>',
  share: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 13v7h14v-7"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.500v5h3.500L12 18.500V5.500L7.500 9.500ZM16 9.500l5 5M21 9.500l-5 5"/>',
  hide: '<circle cx="12" cy="12" r="8.500"/><path d="m6 6 12 12"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  up: '<path d="m5 15 7-7 7 7"/>', down: '<path d="m5 9 7 7 7-7"/>',
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

const KEY = 'conkers-v1';
const me = Object.assign({ code: '', likes: {}, saved: [], seen: {}, hidden: {}, muted: {}, quiz: {}, due: {}, tries: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } })());
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* private browsing: carry on without saving */ } };

const feed = $('#feed'), slides = $('#slides'), screen = $('#screen'), players = new Map();
const onYouTube = c => !!c && c.site !== 'tiktok' && c.site !== 'instagram';
let clips = [], cards = [], ideas = [], queue = [], view = 'all', active = null, sound = false, wish = false, dealt = 0, more = null;

/* What to show, in what order */
const DAY = 864e5;
// Christmas crafts are no use in May. Anything tied to a season only turns up in those months (0 is January).
const SEASONS = [[/christmas|festive|santa|\belf\b|\belves\b|advent|reindeer|gingerbread|candy cane|jingle|nativity|sleigh|mistletoe|bauble/i, [11]], [/halloween|spooky|trick or treat|viral ghost|pumpkin/i, [9]], [/thanksgiving|turkey/i, [10]],
  [/\bwinter|snowm[ae]n|snowflake|\bsnow\b|hot cocoa|snowball/i, [11, 0, 1]], [/valentine/i, [1]], [/easter|\bspring\b|springtime/i, [2, 3, 4]], [/\bautumn|\bfall (fun|math|themed|snack|activit)|in the fall/i, [8, 9, 10]],
  [/bonfire|firework|sparkler/i, [9, 10, 11]], [/diwali/i, [9, 10]], [/new year/i, [11, 0]], [/mother.?s day/i, [2, 4]], [/father.?s day/i, [5]], [/world book day/i, [2]], [/heatwave|summer/i, [4, 5, 6, 7]]];
const inSeason = c => { const s = SEASONS.filter(([re]) => re.test(c.title)); return !s.length || s.some(([, months]) => months.includes(new Date().getMonth())); };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function order(list) {
  const taste = {};
  for (const c of clips) if (me.likes[c.id]) taste[c.topic] = (taste[c.topic] || 0) + 1;
  const rank = new Map(list.map(c => [c, Math.random() + Math.min(.4, (taste[c.topic] || 0) * .08) + (c.first ? .35 : 0) + (Date.now() - new Date(c.date) < 14 * DAY ? .2 : 0) - (me.seen[c.id] ? 2 : 0)]));
  const left = [...list].sort((a, b) => rank.get(b) - rank.get(a)), out = [];
  while (left.length) {                         // mix it up: not the same channel or the same topic twice running
    const last = out.at(-1), near = left.slice(0, 60), far = out.slice(-4).map(c => c.channel);
    let i = near.findIndex(c => !far.includes(c.channel) && c.topic !== last?.topic);
    if (i < 0) i = near.findIndex(c => c.channel !== last?.channel);
    out.push(...left.splice(Math.max(i, 0), 1));
  }
  return out;
}
function round(list) {
  const out = order(list), now = Date.now();
  // Cards people got wrong come back tomorrow. Ones they got right come back too, after longer and longer gaps.
  const rank = q => !(q.say in me.quiz) ? 2 : me.quiz[q.say] ? 1 : 0;
  const deck = shuffle(cards.filter(q => !(me.due[q.say]?.[1] > now))).sort((a, b) => rank(a) - rank(b));
  const asked = ideas.filter(d => me.tries[d.do]?.at < now && !me.tries[d.do].done);
  const fresh = shuffle(ideas.filter(d => !me.tries[d.do] || me.tries[d.do].done < now - 60 * DAY));
  // One card every six clips: true or myth, then something to try that goes with the clip before it.
  let quiz = true;
  for (let i = 5; i < out.length && (deck.length || asked.length || fresh.length); i += 7, quiz = !quiz) {
    const topic = out[i - 1].topic, match = fresh.findIndex(d => d.topic === topic);
    const card = quiz && deck.length ? deck.shift() : asked.shift() ?? (match >= 0 ? fresh.splice(match, 1)[0] : fresh.shift()) ?? deck.shift();
    if (card) out.splice(i, 0, card);
  }
  return out;
}
function choose() {
  const words = $('#q').value.toLowerCase().split(/\s+/).filter(Boolean);
  let list = view === 'saved' ? me.saved : clips.filter(c => !me.hidden[c.id] && !me.muted[c.channel] && (words.length || inSeason(c)));
  if (view === 'picks') list = list.filter(c => c.pick);
  if (TOPICS[view]) list = list.filter(c => c.topic === view);
  if (words.length) list = list.filter(c => words.every(w => `${c.title} ${c.channel} ${TOPICS[c.topic]}`.toLowerCase().includes(w)));
  const plain = view === 'saved' || view === 'picks' || words.length;
  queue = plain ? [...list] : round(list);
  if (view === 'saved' && !words.length) queue.unshift(...ideas.filter(d => me.tries[d.do]?.at && !me.tries[d.do].done));
  more = plain ? null : () => round(list);      // the feed never runs out: when it gets to the end, it goes round again
  for (const id of [...players.keys()]) drop(id);
  active = null; dealt = 0; slides.replaceChildren(); feed.scrollTop = 0;
  if (queue.length) deal(); else empty(words.length);
}
function empty(searching) {
  const [h, p] = !clips.length ? ['No clips yet', 'The feed fills itself when the server can reach YouTube. Start the app, give it a minute, then reload.']
    : searching ? ['Nothing matches that', 'Try fewer words, or a different topic.']
    : view === 'saved' ? ['Nothing saved yet', 'Clips you save, and ideas you say you\'ll try, will be here when you come back.']
    : view === 'picks' ? ['No team picks yet', 'Seen something good on TikTok, Instagram or YouTube? Copy its link and add it here.']
    : ['Nothing in this topic yet', 'New clips are added every day.'];
  const box = el('div', { className: 'empty' }, el('h2', { textContent: h }), el('p', { textContent: p }));
  if (view === 'picks' && !searching) box.append(el('button', { textContent: 'Add a clip', onclick: openForm }));
  else if (clips.length) box.append(el('button', { textContent: 'Show all clips', onclick: () => { $('#q').value = ''; go('all'); } }));
  box.append(rail('Menu')); slides.append(box);
}
function deal() {
  if (dealt + 10 > queue.length && more) queue.push(...more());
  for (const item of queue.slice(dealt, dealt += 10)) { const s = item.say ? quizSlide(item) : item.do ? trySlide(item) : clipSlide(item); slides.append(s); fit(s); watch.observe(s); }
}

/* Slides */
function tool(name, label, on, fn) {
  const b = el('button', { innerHTML: icon(name), onclick: () => fn(b) }); b.append(el('span', { textContent: label }));
  if (on !== null) b.setAttribute('aria-pressed', on);
  b.dataset.tool = name; return b;
}
// The bar under (or beside) a clip. The leaf opens the menu on phones: bigger screens have the sidebar.
const rail = (name, ...tools) => {
  const b = el('button', { className: 'open', onclick: () => menu(true) }, el('img', { src: 'icon-180.png', alt: '' }), el('span', { textContent: name }));
  b.setAttribute('aria-label', `Menu. Showing ${name}`); b.dataset.tool = 'menu';
  return el('div', { className: 'rail' }, b, ...tools);
};
function clipSlide(c) {
  const s = el('section', { className: 'slide', clip: c });
  s.setAttribute('aria-label', c.title); paint(s, PAINT[c.topic]);
  const yt = onYouTube(c), url = c.url;
  const back = yt ? el('img', { src: `https://i.ytimg.com/vi/${c.ref}/hqdefault.jpg`, alt: '', loading: 'lazy', onerror() { this.remove(); } })
    : el('div', { className: 'label', textContent: c.site === 'tiktok' ? 'Loading from TikTok' : 'Loading from Instagram' });
  s.append(
    el('div', { className: 'stage' }, back),
    rail(TOPICS[c.topic] || 'Menu',
      tool('like', 'Like', !!me.likes[c.id], b => { me.likes[c.id] ? delete me.likes[c.id] : me.likes[c.id] = 1; b.setAttribute('aria-pressed', !!me.likes[c.id]); keep(); }),
      tool('save', 'Save', me.saved.some(x => x.id === c.id), b => {
        const had = me.saved.some(x => x.id === c.id);
        me.saved = had ? me.saved.filter(x => x.id !== c.id) : [c, ...me.saved];
        b.setAttribute('aria-pressed', !had); keep(); toast(had ? 'Removed from saved' : 'Saved');
      }),
      tool('share', 'Share', null, async () => {
        try { if (navigator.share) await navigator.share({ title: c.title, url }); else { await navigator.clipboard.writeText(url); toast('Link copied'); } }
        catch (e) { if (e.name !== 'AbortError') toast(url); }
      }),
      tool('hide', 'Hide', null, () => {
        me.hidden[c.id] = 1; keep(); const at = s.nextElementSibling || s.previousElementSibling; at?.scrollIntoView({ behavior: 'smooth' });
        if (c.pick && me.code) return toast('Hidden for you.', 'Remove for everyone', async () => {
          const r = await post('remove', { id: c.id, code: me.code });
          if (r.error) toast(r.error); else { clips = clips.filter(x => x !== c); toast('Removed'); }
        });
        toast(`Hidden. Hide all of ${c.channel}?`, 'Hide all', () => { me.muted[c.channel] = 1; keep(); choose(); toast(`${c.channel} is hidden`, 'Undo', () => { delete me.muted[c.channel]; keep(); choose(); }); });
      }),
      tool(sound ? 'sound' : 'mute', 'Sound', sound, () => setSound(!sound))),
    el('div', { className: 'words' }, el('h2', { textContent: c.title }),
      el('p', {}, el('a', { href: url, target: '_blank', rel: 'noopener', textContent: c.channel }), ` · ${c.pick ? 'Team pick · ' : ''}${TOPICS[c.topic] || ''}`)));
  return s;
}
// Long questions on small phones: bring the lettering down until it all fits.
function fit(s) {
  const box = s.querySelector('.quiz'), h = s.querySelector('h2'); if (!box) return;
  h.style.fontSize = '';
  for (let px = parseFloat(getComputedStyle(h).fontSize); box.scrollHeight > box.clientHeight + 1 && px > 19; px -= 2) h.style.setProperty('font-size', px + 'px', 'important');
}
addEventListener('resize', () => document.querySelectorAll('.card').forEach(fit));
function confetti(s) {
  const f = el('div', { className: 'fall' }); f.innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 37 + 5) % 98}%;--s:${30 + i * 23 % 52}px;--t:${i % 2 ? '' : '-'}${120 + i * 41 % 260}deg;color:${['#33553c', '#ffc93c', '#fff', '#f58a4b', '#33553c'][i % 5]};animation-delay:${(i * 7 % 17) / 15}s">${leaf('')}</i>`).join(''); s.append(f); setTimeout(() => f.remove(), 4200);
}
// Something to try with the children. Say yes and it comes back in a day or so to ask how it went.
function trySlide(d) {
  const s = el('section', { className: 'slide card try' }), box = el('div', { className: 'quiz' }), t = me.tries[d.do], back = t?.at && !t.done;
  paint(s, PAINT[d.topic]);
  const said = (head, text) => { s.classList.add('done'); choice.replaceWith(el('div', { className: 'said' }, el('b', { textContent: head }), el('p', { textContent: text }))); fit(s); };
  const set = v => { me.tries[d.do] = v; keep(); };
  const yes = () => {
    if (back) { set({ done: Date.now() }); said('Good on you.', 'Tell someone in your room what happened.'); confetti(s); }
    else { set({ at: Date.now() + .6 * DAY }); said("It's in your Saved list.", "It'll pop up again in a day or so to ask how it went."); }
  };
  const no = () => { if (back) { set({ at: Date.now() + 2 * DAY }); said('No rush.', "It'll come round again."); } else { set({ no: 1 }); step(1); } };
  const choice = el('div', { className: 'pick' }, el('button', { textContent: back ? 'I did' : "I'll try it", onclick: yes }), el('button', { textContent: back ? 'Not yet' : 'Not for me', onclick: no }));
  box.append(el('img', { className: 'brand', src: 'logo.png', alt: 'Greenwood Nursery School', width: 124, height: 80 }),
    el('div', { className: 'ask' }, el('p', { textContent: back ? 'Did you get to try this?' : 'Something to try' }), el('h2', { textContent: d.do }), el('p', { className: 'why', textContent: d.why })), choice);
  const art = el('div', { className: 'art' }); art.innerHTML = leaf('') + leaf('') + leaf('');
  s.append(art, box, rail('Menu')); return s;
}
function quizSlide(q) {
  const s = el('section', { className: 'slide card' }), box = el('div', { className: 'quiz' }), row = el('p', { className: 'leaves' });
  paint(s, ['sun', 'sky', 'blush', 'orange'][cards.indexOf(q) % 4]);
  const count = () => {
    const a = cards.map(c => me.quiz[c.say]);
    row.innerHTML = [...a.filter(x => x === true), ...a.filter(x => x === false), ...a.filter(x => x === undefined)].map(x => leaf(x === undefined ? 'todo' : x ? 'got' : 'missed')).join('');
    row.setAttribute('role', 'img'); row.setAttribute('aria-label', `${a.filter(Boolean).length} right out of ${a.filter(x => x !== undefined).length} answered`);
  };
  const answer = said => {
    const right = said === q.true;
    const box = right ? Math.min((me.due[q.say]?.[0] ?? 0) + 1, 4) : 0;
    me.quiz[q.say] = right; me.due[q.say] = [box, Date.now() + [.6, 3, 10, 30, 90][box] * DAY]; keep();
    s.classList.add('done'); count(); paint(s, right ? 'leaf' : 'orange');
    choice.replaceWith(el('div', { className: 'said' },
      el('b', { textContent: right ? 'You got it.' : q.true ? "It's true, actually." : "It's a myth, actually." }),
      el('p', { textContent: q.why }), el('small', { textContent: q.source })));
    fit(s); if (right) confetti(s);
  };
  const choice = el('div', { className: 'pick' }, el('button', { textContent: 'True', onclick: () => answer(true) }), el('button', { textContent: 'Myth', onclick: () => answer(false) }));
  count();
  box.append(el('img', { className: 'brand', src: 'logo.png', alt: 'Greenwood Nursery School', width: 124, height: 80 }),
    el('div', { className: 'ask' }, row, el('p', { textContent: 'True or myth?' }), el('h2', { textContent: q.say })), choice);
  const art = el('div', { className: 'art' }); art.innerHTML = leaf('') + leaf('') + leaf('');
  s.append(art, box, rail('Menu')); return s;
}

/* Playing. Only the clip on screen plays.
   All YouTube clips share one player, which moves from clip to clip. Phones let a player that's already going start the next
   video by itself, with sound if it's on, but often refuse a brand new one. */
const ready = new Promise(done => { window.onYouTubeIframeAPIReady = done; document.head.append(el('script', { src: 'https://www.youtube.com/iframe_api' })); });
let tube = null, tubeOk = false, showing = null, heard = false, hinted = false, quiet = 0;
function drop(slide) { const p = players.get(slide); players.delete(slide); try { p?.end?.(); } catch { /* already gone */ } slide.querySelectorAll('.stage iframe').forEach(x => x.remove()); }
// A clip that won't play is skipped.
function gone(slide, text) {
  if (!slide) return;
  drop(slide);
  if (slide !== active) return;
  slide.querySelector('.gone')?.remove();
  slide.querySelector('.stage').append(el('p', { className: 'gone', textContent: text || "This one won't play. On to the next." }));
  if (!text) setTimeout(() => { if (slide === active) step(1); }, 900);
}
function place() {                              // lay the player exactly over the current clip's space, so it scrolls with it
  if (!showing?.isConnected) return;
  const s = showing.querySelector('.stage').getBoundingClientRect(), f = feed.getBoundingClientRect();
  Object.assign(screen.style, { top: `${s.top - f.top + feed.scrollTop}px`, left: `${s.left - f.left}px`, width: `${s.width}px`, height: `${s.height}px` });
}
new ResizeObserver(place).observe(feed);
function hint() {
  if (hinted) return; hinted = true;
  toast('Tap the video to start it. Low Power Mode stops videos starting by themselves.', 'OK', () => {});
}
// Each site gets the same few controls: play, pause, mute, unmute, state (1 is playing, 3 is loading).
const makers = {
  async youtube(slide, p) {
    await ready;
    if (players.get(slide) !== p || slide !== active) return;
    showing = slide; place(); screen.className = 'on';
    const go = f => () => { if (tubeOk && showing === slide) f(); };
    Object.assign(p, { ok: tubeOk, play: go(() => tube.playVideo()), pause: go(() => tube.pauseVideo()), mute: go(() => tube.mute()), unmute: go(() => tube.unMute()),
      state: () => tubeOk ? tube.getPlayerState() : -1, end: () => { if (showing !== slide) return; if (tubeOk) tube.pauseVideo(); showing = null; screen.className = ''; } });
    if (tubeOk) { tube.loadVideoById(slide.clip.ref); return play(slide); }
    if (tube) return;                           // still opening: onReady picks up whichever clip is showing by then
    const first = slide.clip.ref;
    tube = new YT.Player($('#tube'), {
      videoId: first, host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
      playerVars: { autoplay: 1, mute: 1, playsinline: 1, rel: 0, origin: location.origin },
      events: {
        onReady: () => {
          tubeOk = true; const now = players.get(showing); if (!now) return tube.pauseVideo();
          now.ok = true; if (showing.clip.ref !== first) tube.loadVideoById(showing.clip.ref); play(showing);
        },
        onStateChange: e => {
          if (e.data === 0 && showing) { tube.seekTo(0); tube.playVideo(); }
          if (e.data === 1) { if (!showing || showing !== active) tube.pauseVideo(); else if (!tube.isMuted()) heard = true; }
        },
        onAutoplayBlocked: hint,
        onError: e => gone(showing, e.data === 153 ? 'YouTube needs this page to run from a web address, not a file.' : ''),
      },
    });
  },
  tiktok(slide, p) {
    const f = el('iframe', { src: `https://www.tiktok.com/player/v1/${slide.clip.ref}?autoplay=1&muted=1&loop=1&rel=0&description=1&music_info=0`, allow: 'autoplay; fullscreen; encrypted-media', title: slide.clip.title });
    const tell = type => f.contentWindow?.postMessage({ 'x-tiktok-player': true, type }, 'https://www.tiktok.com');
    let state = -1;
    const hear = e => {
      if (e.source !== f.contentWindow || e.origin !== 'https://www.tiktok.com') return;
      let d = e.data; if (typeof d === 'string') try { d = JSON.parse(d); } catch { return; }
      if (!d?.['x-tiktok-player']) return;
      if (d.type === 'onPlayerReady') { p.ok = true; if (slide === active) play(slide); }
      if (d.type === 'onStateChange') { state = d.value; if (state === 1 && slide !== active) tell('pause'); }
      if (d.type === 'onPlayerError' || d.type === 'onError') gone(slide);
    };
    addEventListener('message', hear);
    Object.assign(p, { play: () => tell('play'), pause: () => tell('pause'), mute: () => tell('mute'), unmute: () => tell('unMute'), state: () => state, end: () => removeEventListener('message', hear) });
    slide.querySelector('.stage').append(f);
  },
  instagram(slide) {                            // Instagram gives no controls to other apps, so people tap to play
    slide.querySelector('.stage').append(el('iframe', { src: `https://www.instagram.com/reel/${slide.clip.ref}/embed/`, allow: 'autoplay; fullscreen; encrypted-media', title: slide.clip.title }));
  },
};
function load(slide) {
  if (!slide?.clip || players.has(slide)) return;
  const p = { ok: false }; players.set(slide, p);
  (makers[slide.clip.site] || makers.youtube)(slide, p);
}
function play(slide) {
  const p = players.get(slide); if (!p?.ok || document.body.classList.contains('menu')) return;
  const yt = onYouTube(slide.clip), loud = wish; quiet = Date.now() + 2500;
  loud ? p.unmute() : p.mute();
  p.play();
  setTimeout(() => {
    if (slide !== active || players.get(slide) !== p || document.hidden || [0, 1, 3].includes(p.state())) return;
    if (loud && !(yt && heard)) {               // the phone won't start it with sound on, so start it without
      p.mute(); p.play(); showSound(false);
      if (yt) { wish = false; toast('Tap the speaker on the video itself to turn sound on'); }
    } else if (p.state() !== 2) hint();
  }, 2500);
}
function showSound(on) {
  sound = on;
  document.querySelectorAll('.rail [data-tool=sound],.rail [data-tool=mute]').forEach(b => { b.setAttribute('aria-pressed', on); b.firstChild.outerHTML = icon(on ? 'sound' : 'mute'); });
}
function setSound(on) { wish = on; showSound(on); if (active) play(active); }
// If someone uses the speaker on the YouTube player, remember that for the next clip too.
setInterval(() => {
  if (!tubeOk || !showing || showing !== active || Date.now() < quiet || tube.getPlayerState() !== 1) return;
  const on = !tube.isMuted(); if (on) heard = true;
  if (on !== sound) { wish = on; showSound(on); }
}, 700);

let settle;
const watch = new IntersectionObserver(list => {
  for (const e of list) if (e.isIntersecting) { clearTimeout(settle); settle = setTimeout(show, 120, e.target); }
}, { root: feed, threshold: .7 });
function show(slide) {
  if (slide === active || !slide.isConnected) return;
  active = slide;
  const next = slide.nextElementSibling;
  for (const s of [...players.keys()]) if (s !== slide) drop(s);
  if (sound !== wish) showSound(wish);
  load(slide);
  if (slide.clip) { me.seen[slide.clip.id] = 1; keep(); }
  if (!next || !next.nextElementSibling || [...slides.children].indexOf(slide) > slides.children.length - 5) deal();
}

/* Getting about */
const step = d => (d > 0 ? active?.nextElementSibling : active?.previousElementSibling)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
$('#prev').innerHTML = icon('up'); $('#next').innerHTML = icon('down');
$('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
addEventListener('keydown', e => {
  if (e.target.matches('input,select') || $('#form').open || e.metaKey || e.ctrlKey || e.altKey) return;
  const press = n => active?.querySelector(`[data-tool=${n}]`)?.click();
  const p = players.get(active), act = { ArrowDown: () => step(1), j: () => step(1), ArrowUp: () => step(-1), k: () => step(-1), l: () => press('like'), s: () => press('save'), m: () => setSound(!sound),
    ' ': () => p?.ok && (p.state() === 1 ? p.pause() : p.play()) }[e.key];
  if (!act || (e.key === ' ' && e.target.matches('button,a'))) return;
  e.preventDefault(); act();
});
document.addEventListener('visibilitychange', () => { const p = players.get(active); if (p?.ok) document.hidden ? p.pause() : p.play(); });
// On phones the search and topics live behind the Menu button, so the video gets the screen.
function menu(open) {
  document.body.classList.toggle('menu', open); const p = players.get(active);
  if (open) { p?.pause?.(); $('#close').focus(); } else if (active) play(active);
}
$('#close').onclick = () => menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu')) menu(false); });
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(typing); choose(); e.target.blur(); menu(false); } });
let clear;
function toast(text, label, fn) {
  const t = $('#toast'); t.replaceChildren(el('span', { textContent: text }));
  if (label) t.append(el('button', { textContent: label, onclick: () => { t.className = ''; fn(); } }));
  t.className = 'on'; clearTimeout(clear); clear = setTimeout(() => t.className = '', label ? 6000 : 2000);
}
function go(v) { view = v; for (const b of document.querySelectorAll('#topics [data-v]')) b.setAttribute('aria-pressed', b.dataset.v === v); menu(false); choose(); }
let typing; $('#q').oninput = () => { clearTimeout(typing); typing = setTimeout(choose, 300); };
$('#home').onclick = e => { e.preventDefault(); $('#q').value = ''; go('all'); };


/* Adding a clip for everyone */
const post = async (what, d) => { try { return await (await fetch(`api/${what}`, { method: 'POST', body: JSON.stringify(d) })).json(); } catch { return { error: "Couldn't reach the server. Try again." }; } };
function openForm() { players.get(active)?.pause?.(); $('#f-err').textContent = ''; $('#f-code').value = me.code; $('#form').showModal(); }
$('#add').onclick = openForm; $('#f-no').onclick = () => $('#form').close();
$('#form').addEventListener('close', () => { if (active) play(active); });
$('#f-topic').append(...Object.entries(TOPICS).map(([value, textContent]) => el('option', { value, textContent })));
$('#form form').onsubmit = async e => {
  e.preventDefault(); $('#f-ok').disabled = true; $('#f-err').textContent = '';
  const code = $('#f-code').value.trim(), r = await post('add', { link: $('#f-link').value, topic: $('#f-topic').value, title: $('#f-title').value, code });
  $('#f-ok').disabled = false;
  if (r.error) { $('#f-err').textContent = r.error; return; }
  me.code = code; keep(); clips = [r, ...clips.filter(c => c.id !== r.id)];
  $('#f-link').value = $('#f-title').value = $('#q').value = ''; $('#form').close(); go('picks'); toast('Added for the team');
};

// Phones hold on to old copies of a page. If a newer version is up, go and get it.
const mineIs = document.querySelector('meta[name=version]').content;
if (mineIs !== 'dev') fetch('version.txt', { cache: 'no-store' }).then(async r => {
  const v = r.ok ? (await r.text()).trim() : mineIs;
  if (/^\w{6,40}$/.test(v) && v !== mineIs && !location.search.includes(v)) location.replace(`?v=${v}`);
}).catch(() => {});

const read = async f => { try { const r = await fetch(f, { cache: 'no-cache' }); return r.ok ? await r.json() : null; } catch { return null; } };
const [data, deck, todo, picks] = await Promise.all(['feed.json', 'cards.json', 'tries.json', 'api/picks'].map(read));
const old = data?.clips ?? [], mine = new Set((picks ?? []).map(c => c.id));
if (!picks) $('#add').remove(); // plain web hosting: nowhere to save the team's links
clips = [...(picks ?? []), ...old.filter(c => !mine.has(c.id))].map(c => ({ ...c, title: c.title.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim() || c.channel })); cards = deck ?? []; ideas = todo ?? [];
if (data?.updated) {
  const n = Math.floor((Date.now() - new Date(data.updated)) / DAY), week = clips.filter(c => Date.now() - new Date(c.date) < 7 * DAY).length;
  $('#fresh').textContent = `Last checked for new clips ${n < 1 ? 'today' : n < 2 ? 'yesterday' : n + ' days ago'}. ${week} posted this week.`;
}
const has = new Set(clips.map(c => c.topic));
for (const [v, name] of [['all', 'Everything'], ['saved', 'Saved'], ...(picks ? [['picks', 'Team picks']] : []), ...Object.entries(TOPICS).filter(([k]) => has.has(k))]) {
  const b = el('button', { onclick: () => go(v) }, el('b', { textContent: name }));
  if (TOPICS[v]) {
    paint(b, PAINT[v] ?? 'mint'); if (COVER[v]) b.style.setProperty('--at', COVER[v][1]);
    if (COVER[v]) b.prepend(el('span', { className: 'pic' }, el('img', { src: `https://i.ytimg.com/vi/${COVER[v][0]}/hqdefault.jpg`, alt: '', loading: 'lazy', onerror() { this.remove(); } })));
    b.append(el('i', { textContent: `${clips.filter(c => c.topic === v && inSeason(c)).length} clips` }));
  } else b.className = 'plain'; b.dataset.v = v; $('#topics').append(b);
}
go('all');
