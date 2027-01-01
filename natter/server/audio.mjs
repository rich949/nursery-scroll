// Speaking and listening in every language, on this machine. Nothing is sent anywhere else, and nothing anyone says is kept.
import { createRequire } from 'node:module'; import { fork } from 'node:child_process'; import { existsSync } from 'node:fs'; import { join } from 'node:path'; import { cpus } from 'node:os'; import { fileURLToPath } from 'node:url';
import { Mp3Encoder } from '@breezystack/lamejs';
const so = createRequire(import.meta.url)('sherpa-onnx-node');
const M = process.env.MODELS || join(fileURLToPath(new URL('.', import.meta.url)), 'models'), at = (...p) => join(M, ...p), T = Math.max(1, Math.min(4, Math.floor(cpus().length / 2)));
const EUROPE = ['el', 'es', 'fr', 'it', 'de', 'pt', 'nl', 'sv', 'pl'];
// Who listens, best first. Two are asked wherever the second catches what the first misses.
const EARS = { ...Object.fromEntries(EUROPE.map(l => [l, ['europe', 'whisper']])), zh: ['asia'], ja: ['asia'], ko: ['asia'], ar: ['whisper', 'any'], tr: ['whisper', 'any'], hi: ['whisper', 'any'], cy: ['any', 'whisper'] };
export const LANGS = Object.keys(EARS);
const once = f => { let p; return () => p ??= f().catch(e => { p = null; throw e; }); };
// One job at a time for each model. They already use several cores.
const queue = () => { let last = Promise.resolve(), n = 0; return Object.assign(f => { n++; const p = last.then(f, f); last = p.then(() => { n--; }, () => { n--; }); return p; }, { size: () => n }); };
const qs = { say: queue(), europe: queue(), asia: queue(), any: queue(), whisper: queue(), zh: queue(), cy: queue() };
export const busy = () => Object.values(qs).reduce((n, q) => n + q.size(), 0);

// ---------- speaking ----------
const model = m => ({ model: { ...m, numThreads: T, provider: 'cpu' }, maxNumSentences: 1 });
const voices = {
  most: once(() => so.OfflineTts.createAsync(model({ supertonic: { durationPredictor: at('voice/duration_predictor.int8.onnx'), textEncoder: at('voice/text_encoder.int8.onnx'), vectorEstimator: at('voice/vector_estimator.int8.onnx'), vocoder: at('voice/vocoder.int8.onnx'), ttsJson: at('voice/tts.json'), unicodeIndexer: at('voice/unicode_indexer.bin'), voiceStyle: at('voice/voice.bin') } }))),
  zh: once(() => so.OfflineTts.createAsync(model({ kokoro: { model: at('voice-zh/model.int8.onnx'), voices: at('voice-zh/voices.bin'), tokens: at('voice-zh/tokens.txt'), lexicon: [at('voice-zh/lexicon-us-en.txt'), at('voice-zh/lexicon-zh.txt')].join() } }))),
  cy: once(async () => {
    const kid = fork(fileURLToPath(new URL('welsh/voice.cjs', import.meta.url)), [at('voice-cy'), String(T)], { serialization: 'advanced', stdio: ['ignore', 'ignore', 'inherit', 'ipc'] }), waiting = new Map(); let n = 0;
    const drop = () => { voices.cy = once(async () => { throw new Error('The Welsh voice stopped'); }); waiting.forEach(w => w.no(new Error('The Welsh voice stopped'))); waiting.clear(); };
    kid.on('exit', drop); kid.on('message', m => { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w?.no(new Error(m.error)) : w?.yes(m); });
    return (text, speed) => new Promise((yes, no) => { waiting.set(++n, { yes, no }); kid.send({ id: n, text, speed }); });
  }),
};
const END = { ja: '。', zh: '。', hi: '।' };
// Cuts the silence at each end and brings every voice to the same loudness.
function tidy(x, rate) {
  const w = Math.floor(rate / 100), loud = []; for (let i = 0; i + w <= x.length; i += w) { let s = 0; for (let j = 0; j < w; j++) s += Math.abs(x[i + j]); loud.push(s / w > .01); }
  const a = loud.indexOf(true), b = loud.lastIndexOf(true); if (a < 0) return x.slice(0, 0);
  const y = x.slice(Math.max(0, a * w - Math.floor(.04 * rate)), Math.min(x.length, (b + 1) * w + Math.floor(.14 * rate))); let s = 0, n = 0; for (const v of y) if (Math.abs(v) > .02) { s += v * v; n++; }
  const g = .13 / Math.sqrt(s / Math.max(1, n) + 1e-9), f = Math.min(y.length >> 2, Math.floor(.03 * rate)); for (let i = 0; i < y.length; i++) y[i] = Math.max(-.95, Math.min(.95, y[i] * g * Math.min(1, i / 200, (y.length - 1 - i) / f))); return y;
}
function mp3(x, rate) {
  const enc = new Mp3Encoder(1, rate, 48), pcm = Int16Array.from(x, v => v * 32767), out = []; for (let i = 0; i < pcm.length; i += 1152) out.push(Buffer.from(enc.encodeBuffer(pcm.subarray(i, i + 1152)))); out.push(Buffer.from(enc.flush())); return Buffer.concat(out);
}
const resample = (x, from, to) => { if (from === to) return x; const n = Math.floor(x.length * to / from), y = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * from / to, k = Math.floor(p), f = p - k; y[i] = x[k] * (1 - f) + (x[k + 1] ?? x[k]) * f; } return y; };
const said = new Map();
export async function say(text, lang, you) {
  const id = `${lang}${you ? 1 : 0}${text}`, had = said.get(id); if (had) { said.delete(id); said.set(id, had); return had; }
  const t = /[!?;؟。？！।]$/.test(text) ? text : text.replace(/[.,،、:…]+$/, '') + (END[lang] || '.'), q = lang === 'cy' || lang === 'zh' ? qs[lang] : qs.say;
  const job = q(async () => {
    let a; if (lang === 'cy') { const r = await (await voices.cy())(t, you ? 1 : .95); a = { samples: r.samples, sampleRate: r.rate }; }
    else a = await (await voices[lang === 'zh' ? 'zh' : 'most']()).generateAsync({ text: t, generationConfig: { sid: lang === 'zh' ? (you ? 50 : 47) : you ? 5 : 4, speed: .92, numSteps: 8, extra: { lang } } });
    const x = tidy(Float32Array.from(a.samples), a.sampleRate); if (x.length < a.sampleRate * .1) throw new Error('No sound came out'); const rate = a.sampleRate === 44100 ? 44100 : 24000; return mp3(resample(x, a.sampleRate, rate), rate);
  });
  said.set(id, job); job.catch(() => said.delete(id)); if (said.size > 600) said.delete(said.keys().next().value); return job;
}

// ---------- listening ----------
const ear = m => so.OfflineRecognizer.createAsync(m), conf = m => ({ featConfig: { sampleRate: 16000, featureDim: 80 }, modelConfig: { numThreads: T, provider: 'cpu', ...m } });
const whisper = language => conf({ whisper: { encoder: at('hear-whisper/small-encoder.int8.onnx'), decoder: at('hear-whisper/small-decoder.int8.onnx'), language, task: 'transcribe', tailPaddings: 400 }, tokens: at('hear-whisper/small-tokens.txt') });
const ears = {
  europe: once(() => ear(conf({ transducer: { encoder: at('hear-europe/encoder.int8.onnx'), decoder: at('hear-europe/decoder.int8.onnx'), joiner: at('hear-europe/joiner.int8.onnx') }, tokens: at('hear-europe/tokens.txt'), modelType: 'nemo_transducer' }))),
  asia: once(() => ear(conf({ senseVoice: { model: at('hear-asia/model.int8.onnx'), language: 'auto', useInverseTextNormalization: 1 }, tokens: at('hear-asia/tokens.txt') }))),
  any: once(() => ear(conf({ omnilingual: { model: at('hear-any/model.int8.onnx') }, tokens: at('hear-any/tokens.txt') }))),
  whisper: once(() => ear(whisper('es'))),
};
let speaking = 'es';
const SCRIPT = { el: /\p{Script=Greek}/u, ar: /\p{Script=Arabic}/u, hi: /\p{Script=Devanagari}/u, zh: /\p{Script=Han}/u, ja: /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, ko: /\p{Script=Hangul}/u };
// A word said over and over is the listener stuck, not the learner.
const unstick = s => s.replace(/(.{2,}?)(?:[\s,.]*\1){3,}/gu, '$1').trim();
const askEar = (name, lang, samples) => qs[name](async () => {
  const r = await ears[name](); if (name === 'whisper' && speaking !== lang) { r.setConfig(whisper(lang)); speaking = lang; }
  const s = r.createStream(); if (name === 'whisper') s.setOption('max_tokens_per_second', '14'); s.acceptWaveform({ samples, sampleRate: 16000 }); return unstick((await r.decodeAsync(s)).text || '');
});
export async function hear(pcm, lang) {
  let peak = 0; for (const v of pcm) peak = Math.max(peak, Math.abs(v)); if (pcm.length < 3200 || peak < .004) return [];
  const g = Math.min(20, .7 / peak), x = new Float32Array(pcm.length + 14400); for (let i = 0; i < pcm.length; i++) x[4800 + i] = pcm[i] * g;
  const who = pcm.length < 20800 && EARS[lang][0] === 'europe' ? ['whisper', 'europe'] : EARS[lang], out = await Promise.allSettled(who.map(w => askEar(w, lang, x)));
  if (out.every(o => o.status === 'rejected')) throw out[0].reason;
  const want = SCRIPT[lang], good = s => s && /[\p{L}\p{N}]/u.test(s) && (want ? want.test(s) || /^[\d\s.,:]+$/.test(s) : !/[\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Cyrillic}\p{Script=Han}\p{Script=Bengali}]/u.test(s));
  return [...new Set(out.map(o => o.status === 'fulfilled' ? o.value : '').filter(good))];
}
// Loading takes a few seconds, so it's done as soon as somebody picks a language.
export const warm = lang => { voices[lang === 'zh' || lang === 'cy' ? lang : 'most']().catch(() => {}); EARS[lang].forEach(w => ears[w]().catch(() => {})); };
export const ready = () => existsSync(at('voice/vocoder.int8.onnx')) && existsSync(at('hear-whisper/small-tokens.txt'));
