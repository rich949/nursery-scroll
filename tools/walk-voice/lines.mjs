// Prints every line the game can say, with the name of its recording.
import { readFileSync } from 'node:fs';
import { everyLine, clip } from '../../public/walk/words.js';
import { packs } from '../../public/walk/voice.js';
const src = ['closer.js', 'more.js'].map(f => readFileSync(new URL('../../public/walk/' + f, import.meta.url), 'utf8')).join('\n');
const inActivities = [...src.matchAll(/'((?:[^'\\]|\\.)*[.?!])'/g)].map(m => m[1].replaceAll("\\'", "'")).filter(s => /^[A-Z]/.test(s)), count = ['One spot.', 'Two spots.', 'Three spots.', 'Four spots.', 'Five spots.', 'Six spots.'];
console.log(JSON.stringify([...new Set([...everyLine(), ...inActivities, ...count])].map(text => ({ text, file: clip(text), ...(packs[clip(text)] ? { packed: packs[clip(text)] } : {}) })), null, 1));
