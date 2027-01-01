// Every line that gets spoken is a recording in voice/, named after its own words. If you change any wording, here or in
// finds.js or closer.js, run tools/walk-voice/record.sh so there's a recording to match. A line with no recording is silent.
import { finds, windows } from './finds.js';
export const clip = text => { let h = 2166136261; for (const c of text) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return 'voice/' + (h >>> 0).toString(16).padStart(8, '0') + '.mp3'; };
const small = s => /^London/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
// A fact as you'd say it: "It eats worms", not "It eats: Worms".
export const factLines = ([a, b]) => /\?$/.test(a) ? [a, b] : a === 'What it is' ? ['It\'s ' + small(b)] : [a + ' ' + small(b)];
export const aboutLines = f => ['This is ' + f.a + '.', ...f.facts.flatMap(factLines)];
export const whereLines = (f, season) => [f.look, f.lookBy?.[season]].filter(Boolean);
export const findLine = f => `Next time you're outside, can you find ${f.id === 'mallard' || f.tree ? f.a : f.a.replace(/^an? /, 'a real ')}?`;
export const HINT = { first: 'Touch the ground to walk. Your feet play the music.', back: 'Off we go again.', shy: 'Something rustled. Stop, and keep really still.', rustle: 'Something rustled.', touch: 'If you see an animal, touch it.', dusk: 'The light is changing. The evening animals are waking up.', late: 'It\'s nearly dark. We\'ll head home soon.', home: 'Ready to go home? Press the house again.' };
export const LINE = { dark: 'Home, just as it gets dark', home: 'Home again', none: 'The park will be there another day.', look: 'Look up, look down, and go slowly.', ask: 'Have you seen any of these outside? Touch the ones you have.', like: 'What was it like? Beautiful? Funny? Surprising? A bit creepy?', find: 'To find a real one.' };
export const everyLine = () => [...new Set([...finds.flatMap(f => [...aboutLines(f), findLine(f), f.look, ...Object.values(f.lookBy || {})]), ...windows, ...Object.values(HINT), ...Object.values(LINE)].filter(Boolean))];
