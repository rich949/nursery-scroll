// The Welsh voice needs an older version of the speech library, and two versions can't share a process, so it has its own folder and its own process.
const { OfflineTts } = require('sherpa-onnx-node'), { join } = require('node:path'), d = process.argv[2];
const voice = new OfflineTts({ model: { vits: { model: join(d, 'cy_GB-gwryw_gogleddol-medium.onnx'), tokens: join(d, 'tokens.txt'), dataDir: join(d, 'espeak-ng-data') }, numThreads: +process.argv[3] || 2, provider: 'cpu' }, maxNumSentences: 1 });
process.on('message', ({ id, text, speed }) => {
  try { const a = voice.generate({ text, sid: 0, speed, enableExternalBuffer: false }); process.send({ id, samples: a.samples, rate: a.sampleRate }); } catch (e) { process.send({ id, error: String(e) }); }
});
process.on('disconnect', () => process.exit());
