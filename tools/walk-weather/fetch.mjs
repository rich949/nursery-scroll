// Makes public/walk/weather.json: what sort of day it is, today and the next two days, for places all over the UK.
// The site's own job runs this (see .github/workflows/site.yml). Families' devices only ever download our one small file, so the weather service never hears from them.
//
// The forecast is from MET Norway, which covers the UK, lets anyone use it, and asks for two things: a credit, and a way to get in touch with whoever is using it.
// So nothing is fetched until WALK_WEATHER_CONTACT is set, to the game's web address or an email address. It's sent with every request.
// Without it, or if there's no forecast to be had, the game doesn't claim to know the weather. It asks the child.
//
// The morning run sees the whole of today. A later one only sees what's left of it, so it keeps what the morning said about today, unless there's a new warning.
// The repository only holds an empty weather.json. So if the fetch fails, the file that's live now is put back, and the site never loses a forecast it already had.
import { readFileSync, writeFileSync } from 'node:fs';
const PLACES = [['London', 51.51, -.13], ['Brighton', 50.83, -.14], ['Canterbury', 51.28, 1.08], ['Southampton', 50.9, -1.4], ['Reading', 51.45, -.97], ['Oxford', 51.75, -1.26], ['Bristol', 51.45, -2.59], ['Exeter', 50.72, -3.53], ['Plymouth', 50.37, -4.14], ['Truro', 50.26, -5.05], ['Bournemouth', 50.72, -1.88],
  ['Gloucester', 51.86, -2.24], ['Milton Keynes', 52.04, -.76], ['Cambridge', 52.21, .12], ['Chelmsford', 51.74, .47], ['Ipswich', 52.06, 1.16], ['Norwich', 52.63, 1.3], ['Peterborough', 52.57, -.24], ['Birmingham', 52.48, -1.9], ['Leicester', 52.64, -1.13], ['Nottingham', 52.95, -1.15], ['Lincoln', 53.23, -.54], ['Shrewsbury', 52.71, -2.75], ['Stoke-on-Trent', 53, -2.18],
  ['Sheffield', 53.38, -1.47], ['Manchester', 53.48, -2.24], ['Liverpool', 53.41, -2.98], ['Leeds', 53.8, -1.55], ['Hull', 53.74, -.34], ['York', 53.96, -1.08], ['Lancaster', 54.05, -2.8], ['Middlesbrough', 54.57, -1.23], ['Newcastle', 54.98, -1.61], ['Carlisle', 54.89, -2.94],
  ['Cardiff', 51.48, -3.18], ['Swansea', 51.62, -3.94], ['Aberystwyth', 52.42, -4.08], ['Bangor', 53.23, -4.13], ['Wrexham', 53.05, -2.99],
  ['Edinburgh', 55.95, -3.19], ['Glasgow', 55.86, -4.25], ['Dumfries', 55.07, -3.61], ['Dundee', 56.46, -2.97], ['Aberdeen', 57.15, -2.09], ['Inverness', 57.48, -4.22], ['Fort William', 56.82, -5.11], ['Stornoway', 58.21, -6.39], ['Kirkwall', 58.98, -2.96], ['Lerwick', 60.15, -1.15],
  ['Belfast', 54.6, -5.93], ['Londonderry', 55, -7.32], ['Enniskillen', 54.34, -7.64]];
const local = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' });
const when = iso => { const p = Object.fromEntries(local.formatToParts(new Date(iso)).map(q => [q.type, q.value])); return [`${p.year}-${p.month}-${p.day}`, +p.hour]; };
const GALE = 13.9, GUST = 17.9; // metres a second: about 31 miles an hour all the time (a near gale on the Beaufort scale), or 40 in gusts. A forest school would be out of the woods well before this
// One sort of day out of everything that's forecast between 7 in the morning and 7 at night. The limits are ours, chosen to match what a child would say if they looked out.
export function kindOfDay(hours) { // hours: [{ h, temp, wind and gust (metres a second), cloud (%), wet (mm), symbol, for (hours it covers) }]
  const day = hours.filter(q => q.h >= 7 && q.h < 19); if (!day.length) return null; const sum = f => day.reduce((a, q) => a + f(q), 0), all = sum(q => q.for), is = re => sum(q => re.test(q.symbol) ? q.for : 0) / all;
  const top = Math.max(...day.map(q => q.temp)), low = Math.min(...day.filter(q => q.h < 11).map(q => q.temp), 99), wind = Math.max(...day.map(q => q.wind)), wet = sum(q => q.wet), cloud = sum(q => q.cloud * q.for) / all;
  const warn = is(/thunder/) ? 'storm' : wind >= GALE || Math.max(...day.map(q => q.gust || 0)) >= GUST ? 'gale' : top >= 30 ? 'hot' : '';
  const kind = is(/snow|sleet/) > .2 && top < 4 ? 'snowy' : warn === 'storm' || wet >= 2 || is(/rain|sleet|drizzle/) > .3 ? 'rainy' : is(/fog/) > .3 ? 'foggy' : wind >= 9 ? 'windy' : low <= 0 && top < 7 ? 'frosty' : cloud < 50 ? 'sunny' : 'cloudy';
  return warn ? [kind, warn] : [kind];
}
export function readForecast(json) {
  const days = {}; let past = ''; for (const { time, data } of json.properties.timeseries) { const a = data.instant.details, n = data.next_1_hours || data.next_6_hours; if (!n || time <= past) continue; const many = data.next_1_hours ? 1 : 6; past = many === 6 ? new Date(+new Date(time) + 5 * 36e5).toISOString().replace('.000', '') : '';
    const [d, h] = when(time); (days[d] ||= []).push({ h, temp: a.air_temperature, wind: a.wind_speed, gust: a.wind_speed_of_gust, cloud: a.cloud_area_fraction, wet: n.details?.precipitation_amount || 0, symbol: n.summary.symbol_code, for: many }); }
  return Object.fromEntries(Object.keys(days).sort().slice(0, 3).map(d => [d, kindOfDay(days[d])]).filter(q => q[1]));
}
const FILE = new URL('../../public/walk/weather.json', import.meta.url), hours = j => (Date.now() - new Date(j?.made || 0)) / 36e5;
// What's live at the moment, if there is anything.
async function live() { const [who, repo] = (process.env.GITHUB_REPOSITORY || '').split('/'); if (!repo) return null; try { const r = await fetch(`https://${who}.github.io/${repo}/walk/weather.json?${Date.now()}`, { signal: AbortSignal.timeout(15000) }), j = r.ok ? await r.json() : null; return j?.places?.length ? j : null; } catch { return null; } }
// Today as it looked this morning, with any new warning on top.
export function keepToday(fresh, old, today) { const was = Object.fromEntries((old?.places || []).map(p => [p.name, p.days?.[today]])); return fresh.map(p => { const a = was[p.name], b = p.days[today], warn = b?.[1] || a?.[1]; return a ? { ...p, days: { [today]: warn ? [a[0], warn] : [a[0]], ...Object.fromEntries(Object.entries(p.days).filter(([d]) => d !== today)) } } : p; }); }
async function main() {
  const old = await live(), contact = (process.env.WALK_WEATHER_CONTACT || '').trim(); if (!contact) { console.log('WALK_WEATHER_CONTACT isn\'t set, so no forecast was fetched. The game will ask the child what it\'s like outside.'); return; }
  const places = []; for (const [name, lat, lon] of PLACES) {
    try { const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${lat}&lon=${lon}`, { headers: { 'User-Agent': `TheNatureWalk/1 ${contact}` }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw Error(r.status); const days = readForecast(await r.json()); if (Object.keys(days).length) places.push({ name, at: [lat, lon], days }); } catch (e) { console.log(name, 'missed:', e.message); }
    await new Promise(f => setTimeout(f, 200));
  }
  if (places.length < 45) { console.log(`Only ${places.length} of ${PLACES.length} places came back.`, old ? 'The live file has been kept.' : 'There\'s no live file to keep.'); if (old) writeFileSync(FILE, JSON.stringify(old)); process.exitCode = 1; return; }
  const today = when(new Date().toISOString())[0]; writeFileSync(FILE, JSON.stringify({ from: 'Weather based on data from MET Norway, used under the CC BY 4.0 licence.', made: new Date().toISOString(), places: keepToday(places, old, today) })); console.log(places.length, 'places saved');
}
// --check: the last step of the site's job. It fails, and GitHub sends an email, if there should be a forecast and it's more than a day old.
function check() { if (!(process.env.WALK_WEATHER_CONTACT || '').trim()) return console.log('The forecast is switched off.'); const old = hours(JSON.parse(readFileSync(FILE, 'utf8'))); console.log(old > 1e5 ? 'There\'s no forecast.' : `The forecast is ${old.toFixed(1)} hours old.`); if (old > 24) process.exitCode = 1; }
if (import.meta.url === `file://${process.argv[1]}`) await (process.argv[2] === '--check' ? check() : main());
