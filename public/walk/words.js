// Every line that gets spoken is a recording in voice/, named after its own words. The ones on a find's page are joined into one file for that find. If you change any wording, here or in
// finds.js, closer.js or more.js, run tools/walk-voice/record.sh so there's a recording to match. A line with no recording is silent.
import { finds, byId, windows } from './finds.js';
import { KINDS, DO } from './kinds.js';
export const clip = text => { let h = 2166136261; for (const c of text) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return 'voice/' + (h >>> 0).toString(16).padStart(8, '0') + '.mp3'; };
const small = s => /^London/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
// A fact as you'd say it: "It eats worms", not "It eats: Worms".
export const factLines = ([a, b]) => /\?$/.test(a) ? [a, b] : a === 'What it is' ? ['It\'s ' + small(b)] : [a + ' ' + small(b)];
export const whereLines = (f, season) => [f.look, f.lookBy?.[season]].filter(Boolean);
// Said when a find's page opens: what it is, one thing about it, and then how to go and find a real one. The other facts are there to tap.
export const aboutLines = (f, season) => ['This is ' + f.a + '.', f.facts[2][1], LINE.find, ...whereLines(f, season)];
const real = f => f.many || (f.id === 'mallard' || f.group === 'Trees' ? f.a : f.a.replace(/^an? /, 'a real '));
export const findLine = f => `Next time you're outside, can you find ${real(f)}?`;
export const askLine = f => `Did you find ${real(f)}?`;
// Tapping something on a list says "This is a fox." A single word on its own trips the voice up, and comes out as "foxy".
export const nameLine = f => 'This is ' + f.a + '.';
export const kindLine = name => 'We could look for ' + small(name) + '.';
export const itemLine = i => i.does || i.name !== byId[i.id].name ? i.name + '.' : nameLine(byId[i.id]);
export const herLine = f => 'The mother ' + small(f.her);
export const pageLines = f => [...new Set(['This is ' + f.a + '.', ...f.facts.flatMap(factLines), f.look, ...Object.values(f.lookBy || {}), findLine(f), askLine(f), f.size, f.her && herLine(f), f.out].filter(Boolean))];
export const HINT = { road: 'Our road is closed to cars today. Real roads are for cars, so hold a grown-up\'s hand.', first: 'Touch the ground to walk.', back: 'Off we go again.', shy: 'Something rustled. Stop, and keep really still.', rustle: 'Something rustled.', touch: 'If you see something, touch it to get a closer look.', dusk: 'The light is changing. The evening animals are waking up.', late: 'It\'s nearly dark. We\'ll head home soon.',
  rain: 'It\'s starting to rain. Hood up!', dry: 'The rain has stopped. Look at all the puddles.', puddle: 'A puddle! Press the button to splash.', mud: 'Lovely, squelchy mud.', leaves: 'Leaves on the path. Swish through them, and leave the big heaps for hedgehogs.', wash: 'The puddle washed the mud off.', muddy: 'Look how muddy you are! A puddle will wash it off.', signs: 'Follow the signs to go somewhere new.', pond: 'Hold a grown-up\'s hand near the pond.', lead: 'This way.', here: 'Here we are. Have a look round.', near: 'It\'s close by. Keep still, and look.' };
export const PLACE = { street: 'This is our street.', park: 'This is the park. There\'s a pond, and lots of trees.', playground: 'This is the playground. There\'s some very good mud.', canal: 'This is the canal. Hold a grown-up\'s hand, and stay back from the edge.', woods: 'Here we are in the woods. Walk quietly, and look carefully.' };
export const SIGN = { street: 'This way to our street.', park: 'This way to the park.', playground: 'This way to the playground.', canal: 'This way to the canal.', woods: 'This way to the woods.' };
export const LIST = { pick: 'What shall we look for today?', none: 'No list, just a wander.', tick: 'You found it. Touch the box to tick it off.', all: 'That\'s everything on this list. Now try it outside.', dark: 'It comes out when it starts to get dark.', wet: 'Wait for some rain.', street: 'Try our street.', park: 'Try the park.', playground: 'Try the playground.', canal: 'Try the canal.', woods: 'Try the woods.' };
export const LINE = { dark: 'Home, just as it gets dark', home: 'Home again', none: 'It will all be there another day.', look: 'Look up, look down, and go slowly.', like: 'What was it like? Beautiful? Funny? Surprising? A bit creepy?', find: 'To find a real one.', rule: 'These are pencil sketches. When you see the real thing outside, come back and colour it in.', mine: 'Your notebook stays on here. Anyone who uses this can look at it, but we can\'t.', empty: 'Nothing here yet. Whatever you meet on a walk gets drawn in here.', sure: 'Shall we go home now?', early: 'We\'ve only just set off. Shall we keep going?', over: 'That\'s the end of this walk. Outside is still open.' };
export const everyLine = () => [...new Set([...finds.flatMap(pageLines), ...windows, ...Object.values(HINT), ...Object.values(PLACE), ...Object.values(SIGN), ...Object.values(LIST), ...Object.values(LINE), ...KINDS.map(k => kindLine(k[1])), ...Object.values(DO).map(d => d.name + '.')].filter(Boolean))];
