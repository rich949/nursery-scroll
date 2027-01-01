"""Records every spoken line in The Nature Walk. Run it through record.sh. To change the voice, change VOICE or TEMPO."""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = {'bf_emma': .35, 'af_nicole': .65}  # a British voice, softened with a much breathier one
TEMPO, GAP = .88, .5                        # slower than normal talking, with a rest between sentences. Slowed down after
# recording: asking the model itself to talk slowly turns "fox" into "foxy".
here = os.path.dirname(os.path.abspath(__file__)); walk = os.path.join(here, '../../public/walk')
models, force = sys.argv[1], '--all' in sys.argv
k = Kokoro(f'{models}/kokoro.onnx', f'{models}/voices.bin'); style = sum(k.get_voice_style(v) * w for v, w in VOICE.items())
lines = json.loads(subprocess.check_output(['node', f'{here}/lines.mjs'])); os.makedirs(f'{walk}/voice', exist_ok=True)
part, parts = (int(os.environ.get(n, d)) for n, d in (('PART', 0), ('PARTS', 1)))
def trim(a):
    h = 240; e = np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]); on = np.flatnonzero(e > e.max() * .032)
    b = a[max(0, on[0] * h - 700):on[-1] * h + 1500].copy(); b[-1200:] *= np.linspace(1, 0, 1200); return b
for l in lines[part::parts]:
    f = f"{walk}/{l['file']}"
    if (os.path.exists(f) or l.get('packed')) and not force: continue
    say = l['text'].replace('Tea-cher, tea-cher.', 'Teacher, teacher.'); out = []
    for s in re.split(r'(?<=[.?!])\s+', say):
        a, sr = k.create(s, voice=style, speed=1.0, lang='en-gb'); out += [trim(a), np.zeros(int(sr * GAP * TEMPO), np.float32)]
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        sf.write(t.name, np.concatenate(out[:-1]), sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t.name, '-af', f'rubberband=tempo={TEMPO}:formant=preserved,highpass=f=70,treble=g=-2.5:f=5000,loudnorm=I=-20:TP=-3', '-ar', '24000', '-ac', '1', '-b:a', '48k', '-map_metadata', '-1', f], check=True)
if part == 0:
    want = {os.path.basename(l['file']) for l in lines}; old = [f for f in os.listdir(f'{walk}/voice') if re.fullmatch(r'[0-9a-f]{8}\.mp3', f) and f not in want]
    for f in old: os.remove(f'{walk}/voice/{f}')
    print(len(lines), 'lines,', len(old), 'old recordings cleared out')
