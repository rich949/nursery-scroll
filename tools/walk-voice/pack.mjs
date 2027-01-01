// Joins each find's page lines into one file, like voice/robin.mp3, so there's far less to download. voice.js says where each line starts
// and how long it is. The sound itself isn't touched. record.sh runs this at the end.
import { readFileSync, writeFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { finds } from '../../public/walk/finds.js';
import { packs as old } from '../../public/walk/voice.js';
import { pageLines, clip } from '../../public/walk/words.js';
const walk = new URL('../../public/walk/', import.meta.url), at = f => new URL(f, walk), packs = {}, out = {}, used = [], missing = [];
for (const f of finds) {
  const bits = []; let start = 0;
  for (const text of pageLines(f)) {
    const u = clip(text); if (packs[u]) continue;
    const bytes = existsSync(at(u)) ? readFileSync(at(u)) : old[u] ? readFileSync(at(old[u][0])).subarray(old[u][1], old[u][1] + old[u][2]) : null;
    if (!bytes) { missing.push(text); continue; }
    packs[u] = [`voice/${f.id}.mp3`, start, bytes.length]; start += bytes.length; bits.push(bytes); used.push(u);
  }
  if (bits.length) out[`voice/${f.id}.mp3`] = Buffer.concat(bits);
}
if (missing.length) { console.error('Not recorded yet, so nothing was joined:\n' + missing.join('\n')); process.exit(1); }
for (const [f, b] of Object.entries(out)) writeFileSync(at(f), b);
writeFileSync(at('voice.js'), '// Made by tools/walk-voice/pack.mjs. Where each line sits inside its find\'s recording: file, start, length.\nexport const packs = {\n' + Object.entries(packs).map(([u, v]) => `  ${JSON.stringify(u)}: ${JSON.stringify(v)}`).join(',\n') + '\n};\n');
for (const u of used) rmSync(at(u), { force: true });
for (const f of readdirSync(at('voice/'))) if (!/^[0-9a-f]{8}\.mp3$/.test(f) && !out['voice/' + f]) rmSync(at('voice/' + f)); // finds that have gone
console.log(used.length, 'lines joined into', Object.keys(out).length, 'files');
