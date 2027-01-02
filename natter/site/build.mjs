// node natter/site/build.mjs <folder>: makes Natter's own web app, the one natter/server serves. Run npm ci in natter/server first.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), from = join(here, '..'), out = process.argv[2] && resolve(process.argv[2]);
if (!out) throw new Error('Say which folder to put it in');
await rm(out, { recursive: true, force: true }); await mkdir(out, { recursive: true });
for (const f of ['app.js', 'cast.js', 'greek.js', 'langs.js', 'mark.js', 'notes.js', 'numbers.js', 'places.js', 'replies.js', 'words.js', 'places', 'voices']) await cp(join(from, f), join(out, f), { recursive: true, filter: s => !/voices\/make/.test(s) });
await cp(join(from, 'course'), join(out, 'course'), { recursive: true, filter: s => !/\.(md|mjs)$/.test(s) });
for (const f of ['phone.js', 'ear.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts']) await cp(join(here, f), join(out, f), { recursive: true });
await writeFile(join(out, 'style.css'), await readFile(join(here, 'fonts.css'), 'utf8') + await readFile(join(from, 'style.css'), 'utf8') + await readFile(join(here, 'phone.css'), 'utf8'));
let html = await readFile(join(from, 'index.html'), 'utf8');
const swap = (a, b) => { if (!html.match(a)) throw new Error(`index.html has changed: ${a}`); html = html.replace(a, b); };
swap(/<link rel="stylesheet" href="https:[^>]+>\n/, ''); swap(/<meta name="claude:search"[^>]+>\n/, '');
swap('<title>Natter language practice</title>', `<title>Natter</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#ffcf33">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Natter">`);
swap('<script src="langs.js">', '<script src="phone.js"></script>\n<script src="langs.js">');
await writeFile(join(out, 'index.html'), html);
const { build } = createRequire(join(from, 'server/package.json'))('esbuild');
await build({ entryPoints: [join(here, 'claude.mjs')], outfile: join(out, 'claude.js'), bundle: true, minify: true, format: 'iife', platform: 'browser', target: 'safari15', nodePaths: [join(from, 'server/node_modules')], logLevel: 'warning', legalComments: 'none' });
const files = {};
for (const d of await readdir(out, { recursive: true, withFileTypes: true })) if (d.isFile()) { const p = join(d.parentPath, d.name); files[relative(out, p)] = createHash('sha256').update(await readFile(p)).digest('hex').slice(0, 10); }
await writeFile(join(out, 'sw.js'), (await readFile(join(here, 'sw.js'), 'utf8')).replace('FILES = {}', () => `FILES = ${JSON.stringify(files)}`));
console.log(`${Object.keys(files).length} files in ${out}`);
