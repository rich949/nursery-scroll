// Reading aloud and small noises. All made on the device: nothing is downloaded and nothing is sent anywhere.
let ctx, out, on = true, voice, last = '';
const tts = typeof speechSynthesis === 'undefined' ? null : speechSynthesis;
function pick() { // only voices that live on the device, British ones first
  const v = (tts?.getVoices() || []).filter(v => v.localService && /^en/i.test(v.lang)), gb = v.filter(v => /GB/i.test(v.lang));
  voice = gb.find(v => /Serena|Kate|Stephanie|Martha|Sonia|Libby|Hazel/i.test(v.name)) || gb[0] || v[0];
}
pick(); tts?.addEventListener?.('voiceschanged', pick);

export function wake() { // phones only allow sound after a tap
  try { ctx ||= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); if (!out) { out = ctx.createGain(); out.connect(ctx.destination); } out.gain.value = on ? .5 : 0; } catch { ctx = null; }
}
export function setOn(v) { on = v; if (out) out.gain.value = v ? .5 : 0; if (!v) tts?.cancel(); }
export function say(text) {
  last = text; if (!tts) return; tts.cancel(); if (!on || !voice) return;
  const u = new SpeechSynthesisUtterance(text.replace(/tea-cher/gi, 'teacher')); u.voice = voice; u.lang = voice.lang; u.rate = .88; u.pitch = 1.05; tts.speak(u);
}
export const again = () => { const was = on; on = true; say(last); on = was; };
export const hush = () => tts?.cancel();
export const canSpeak = () => !!voice;

const tone = (f, at, len, vol = .2, to = f, type = 'sine') => { if (!ctx || !on) return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, len / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .05); };
const rustle = (at, len, vol, f) => { if (!ctx || !on) return; const t = ctx.currentTime + at, b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = vol; s.connect(q).connect(g).connect(out); s.start(t); };
export const step = () => rustle(0, .11, .5, 900 + Math.random() * 900);
export const leaves = () => { rustle(0, .25, .7, 2200); rustle(.12, .2, .5, 1500); };
export const tick = () => tone(660, 0, .12, .18, 880);
export const nope = () => tone(300, 0, .18, .14, 240);
export const found = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .11, .5, .16, f, 'triangle'));
// Rough copies of real calls, good enough to tell apart. Swap in recordings one day.
export const calls = {
  greattit: () => { for (let i = 0; i < 4; i++) { tone(4300, i * .42, .17, .2); tone(3200, i * .42 + .19, .19, .2); } },
  pigeon: () => { [[0, .22], [.3, .5], [.9, .42], [1.45, .18], [1.72, .3]].forEach(([a, l], i) => tone(i === 1 ? 480 : 430, a, l, .3, i === 1 ? 440 : 410)); },
  sparrow: () => { for (let i = 0; i < 7; i++) tone(3300 + (i % 2) * 500, i * .26, .09, .2, 4700 - (i % 3) * 300); },
  parakeet: () => { for (let i = 0; i < 4; i++) tone(2500, i * .2, .15, .1, 3200, 'sawtooth'); },
  robin: () => { [5200, 4300, 6000, 3900, 4800, 5600, 3600, 4400].forEach((f, i) => tone(f, i * .13 + (i > 3 ? .15 : 0), .11, .12, f * (i % 2 ? 1.15 : .85))); },
};
