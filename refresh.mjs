// Builds public/feed.json from YouTube. Run by server.mjs once a day, or by hand: node refresh.mjs
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const at = p => new URL(p, import.meta.url);
const KEY = process.env.YOUTUBE_API_KEY || '';
const MAX = 5000;
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; ClipsFeed/1.0)', 'accept-language': 'en-GB,en', cookie: 'SOCS=CAI' };

const get = (url, headers = UA) => fetch(url, { headers, signal: AbortSignal.timeout(20000) });
const json = async (p, fallback) => { try { return JSON.parse(await readFile(at(p), 'utf8')); } catch { return fallback; } };
const decode = s => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1))
    : ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[e] ?? m);

async function pool(items, size, fn) {
  const out = [], queue = [...items.entries()];
  await Promise.all(Array.from({ length: size }, async () => {
    for (let n; (n = queue.shift());) { try { out[n[0]] = await fn(n[1]); } catch { out[n[0]] = null; } }
  }));
  return out;
}

// A keyword counts at the start of a word, so "read" finds "reading" but not "bread".
const mentions = (text, words) => words.filter(w => new RegExp(`(^|[^a-z])${w.replace(/[^\w ]/g, '.')}`, 'i').test(text)).length;

export function topicOf(clip, topics) {
  let best = clip.home || 'brain', top = clip.home ? 2 : 0;
  for (const [name, words] of Object.entries(topics)) {
    const score = mentions(clip.title, words) * 3 + mentions(clip.about || '', words);
    if (score > top) { top = score; best = name; }
  }
  return best;
}

export function parseFeed(xml) {
  const pick = (s, re) => decode(s.match(re)?.[1] ?? '');
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: pick(e, /<yt:videoId>([\w-]{11})</), title: pick(e, /<title>([\s\S]*?)<\/title>/),
    channel: pick(e, /<author>\s*<name>([\s\S]*?)<\/name>/), date: pick(e, /<published>([^<]+)</).slice(0, 10),
    about: pick(e, /<media:description>([\s\S]*?)<\/media:description>/).slice(0, 400),
  })).filter(c => c.id);
}

async function channelId(ref) {
  if (ref.startsWith('channel/')) return ref.slice(8);
  const html = await (await get(`https://www.youtube.com/${ref}`)).text();
  return html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/)?.[1]
    ?? html.match(/"externalId":"(UC[\w-]{22})"/)?.[1];
}

async function fromChannel(ch) {
  const id = await channelId(ch.ref);
  if (!id) throw new Error('no channel id');
  // UUSH + the rest of the channel id is the playlist holding only that channel's Shorts.
  const r = await get(`https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${id.slice(2)}`);
  if (!r.ok) return [];
  return parseFeed(await r.text()).map(c => ({ ...c, home: ch.topic, trusted: ch.keep === 'all', titleOnly: true }));
}

async function fromSearch(q, since) {
  const p = new URLSearchParams({ ...(since && { publishedAfter: since }), part: 'snippet', type: 'video', videoDuration: 'short', videoEmbeddable: 'true', safeSearch: 'strict',
    relevanceLanguage: 'en', regionCode: 'GB', maxResults: '20', q: `${q} #shorts` });
  const r = await get(`https://www.googleapis.com/youtube/v3/search?${p}`, { 'x-goog-api-key': KEY });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error?.message || r.status);
  return d.items.map(i => ({ id: i.id.videoId, title: decode(i.snippet.title), channel: decode(i.snippet.channelTitle),
    date: i.snippet.publishedAt.slice(0, 10), about: i.snippet.description.slice(0, 400) }));
}

// Turns any link somebody pastes into { site, ref, url }, or null if it isn't one of ours.
export function readLink(link) {
  let u; try { u = new URL(/^https?:/i.test(link) ? link : `https://${link}`); } catch { return null; }
  const host = u.hostname.toLowerCase().replace(/^(www|m)\./, ''), path = u.pathname;
  if (host === 'youtu.be' || host === 'youtube.com') {
    const ref = (host === 'youtu.be' ? path.slice(1) : path.match(/^\/shorts\/([\w-]+)/)?.[1] ?? u.searchParams.get('v') ?? '').slice(0, 11);
    return /^[\w-]{11}$/.test(ref) ? { site: 'youtube', ref, id: ref, url: `https://www.youtube.com/shorts/${ref}` } : null;
  }
  if (host === 'tiktok.com') {
    const m = path.match(/^\/(@[\w.-]+)\/video\/(\d{8,25})/);
    if (m) return { site: 'tiktok', ref: m[2], id: `tt${m[2]}`, url: `https://www.tiktok.com/${m[1]}/video/${m[2]}` };
  }
  if (host === 'instagram.com') {
    const m = path.match(/^\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]{5,40})/);
    if (m) return { site: 'instagram', ref: m[1], id: `ig${m[1]}`, url: `https://www.instagram.com/reel/${m[1]}/` };
  }
  return null;
}

// TikTok's Share button gives a short link. Follow it, but only while it stays on TikTok.
export async function openLink(link) {
  let at = link.trim();
  for (let hop = 0; hop < 4; hop++) {
    const found = readLink(at); if (found) return found;
    let u; try { u = new URL(/^https?:/i.test(at) ? at : `https://${at}`); } catch { return null; }
    if (u.protocol !== 'https:' || !/^((www|m|vm|vt)\.)?tiktok\.com$/.test(u.host)) return null;
    const next = (await fetch(u, { redirect: 'manual', headers: UA, signal: AbortSignal.timeout(10000) })).headers.get('location');
    if (!next) return null;
    at = new URL(next, u).href;
  }
  return null;
}

// YouTube says whether a clip is public, embeddable and upright. TikTok gives the same answer for real and made-up clips,
// and Instagram won't answer without a Meta account, so theirs go through as they are. The app skips any that won't play.
export async function check(clip) {
  if (clip.site !== 'youtube') return { ...clip, channel: clip.channel || clip.url.match(/tiktok\.com\/(@[\w.-]+)/)?.[1] || 'Instagram' };
  const r = await get('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(clip.url));
  if ([400, 401, 403, 404].includes(r.status)) return { ...clip, dead: true };
  if (!r.ok) return null;
  const d = await r.json();
  return { ...clip, title: d.title || clip.title, channel: d.author_name || clip.channel, dead: !(d.height > d.width) };
}

// Drops the hashtags people pile on the end, but keeps one that finishes the sentence ("Best books for #toddlers").
export function tidy(title) {
  const m = title.match(/^([\s\S]*?)((?:\s*#[\p{L}\d_\u30b7\u309c]+)+)[\s\p{Emoji_Presentation}\ufe0f]*$/u);
  let t = m ? m[1].trim() : title;
  if (m && /(^|\s)(for|a|an|the|of|with|to|and|in|your|from|by)$/i.test(t)) t += ' ' + m[2].trim().split(/\s+/)[0];
  t = (t || m?.[2].trim().split(/\s+/)[0] || title).replace(/#(?=\p{L})/gu, '').replace(/\s+/g, ' ').trim();
  return t.length > 150 ? t.slice(0, 150).replace(/\s+\S*$/, '') + '...' : t;
}

export async function refresh(log = console.log) {
  const src = await json('sources.json'), old = await json('public/feed.json', { clips: [] });
  const found = new Map(old.clips.map(c => [c.id, { ...c, trusted: true, home: c.topic }]));
  const add = c => { const o = found.get(c.id); found.set(c.id, { site: 'youtube', ref: c.id, url: `https://www.youtube.com/shorts/${c.id}`, ...c, ...o, home: c.home ?? o?.home, ...(c.topic && { topic: c.topic, title: c.title }) }); };
  const problems = [];

  for (const c of src.clips) add(typeof c === 'object' ? { ...readLink(c.link), title: c.title, topic: c.topic, trusted: true } : { id: c, title: '', trusted: true });
  for (const [i, list] of (await pool(src.channels, 8, fromChannel)).entries()) {
    if (list) list.forEach(add); else problems.push(src.channels[i].ref);
    log(`${src.channels[i].name || src.channels[i].ref}: ${list ? list.length + ' Shorts' : 'could not be read'}`);
  }
  // Half the searches one day, half the next, and never more than once a day, to stay inside YouTube's free allowance.
  // The first time round each half looks at everything. After that it only wants the last two months.
  let search = old.search ?? { at: 0, half: 1, deep: [] };
  if (KEY && Date.now() - search.at > 20 * 36e5) {
    const half = 1 - search.half, deep = search.deep.includes(half);
    const since = deep && new Date(Date.now() - 60 * 864e5).toISOString();
    let worked = 0;
    for (const q of src.searches.filter((_, i) => i % 2 === half)) {
      try { const l = (await fromSearch(q, since)).filter(c => mentions(c.title, src.mustMention)); worked++; l.forEach(add); log(`search "${q}": ${l.length}`); }
      catch (e) { problems.push(`search: ${e.message}`); log(`search stopped: ${e.message}`); break; }
    }
    if (worked) search = { at: Date.now(), half, deep: deep || problems.some(p => p.startsWith('search')) ? search.deep : [...search.deep, half] };
  }

  const wanted = [...found.values()].filter(c => c.trusted || mentions(c.titleOnly ? c.title : `${c.title} ${c.about}`, src.mustMention));
  let checked = await pool(wanted, 10, check), missed = checked.filter(c => !c).length;
  for (let go = 1; go <= 3 && missed && missed < wanted.length; go++) {      // a busy moment can fail a few, so ask again
    await new Promise(r => setTimeout(r, go * 1500));
    checked = await pool(wanted.map((w, i) => [w, checked[i]]), 5, ([w, c]) => c ?? check(w));
    missed = checked.filter(c => !c).length;
  }
  if (missed) log(`${missed} clips couldn't be checked this time`);
  if (!checked.some((c, i) => c && wanted[i].site === 'youtube')) throw new Error('Nothing could be reached, so the old feed was kept');
  const named = (c, list) => list.some(n => (c.channel || '').toLowerCase().startsWith(n.toLowerCase()));
  const clips = checked.map((c, i) => c ?? old.clips.find(o => o.id === wanted[i].id) ?? (wanted[i].titleOnly ? wanted[i] : null)).filter(c => c && !c.dead)
    .filter(c => !named(c, src.drop))
    .filter(c => !mentions(c.title, src.block) && !/^\w+ \d{1,2}, \d{4}$/.test(c.title.trim()) && c.title.length > 4)
    .filter(c => !/[\u0400-\u04ff\u0600-\u06ff\u0900-\u0dff\u3040-\u9fff\uac00-\ud7af]/.test(c.title))
    .map(c => ({ id: c.id, site: c.site, ref: c.ref, url: c.url, title: tidy(c.title), channel: (c.channel || '').trim(), date: c.date || '',
      topic: (c.site !== 'youtube' && c.topic) || topicOf(c, src.topics), ...(named(c, src.first) && { first: 1 }) }))
    .filter((c, i, all) => all.findIndex(o => o.title === c.title && o.channel === c.channel) === i)
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX);

  // If YouTube is having a bad day, half the feed can look dead. Don't believe it.
  if (clips.length < old.clips.length * .6 && !process.env.FORCE) throw new Error(`Only ${clips.length} of ${old.clips.length} clips were left, so the old feed was kept`);
  await writeFile(at('public/feed.json.tmp'), JSON.stringify({ updated: new Date().toISOString(), search, clips }, null, 1));
  await rename(at('public/feed.json.tmp'), at('public/feed.json'));
  log(`Feed saved: ${clips.length} clips from ${new Set(clips.map(c => c.channel)).size} channels`);
  return { count: clips.length, problems };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) refresh().catch(e => { console.error(e.message); process.exit(1); });
