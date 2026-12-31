# Afterwards ffmpeg turns it up by 6 dB with a limiter, to about -15 LUFS for social media.
# Makes the advert's music and sound effects from scratch, and lays the voices over it. python3 sound.py out.wav
import sys, wave, numpy as np
R = 44100; L = 31.4; mix = np.zeros(int(R * L) + R * 3); rng = np.random.default_rng(4)
def put(x, at, vol=1.):
    i = int(at * R); mix[i:i + len(x)] += x[:len(mix) - i] * vol
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
def pluck(n, d=1.2, bright=.5):
    f = hz(n); p = int(R / f); b = rng.uniform(-1, 1, p); b = np.convolve(np.r_[b, b], np.ones(4) / 4, 'same')[:p]; out = np.zeros(int(R * d)); N = len(out)
    for i in range(0, N, p):
        k = min(p, N - i); out[i:i + k] = b[:k]; b = .996 * (bright * b + (1 - bright) * np.roll(b, 1))
    return out * np.minimum(1, np.arange(N)[::-1] / 900)
def tone(f, d, to=None, kind='tri'):
    t = np.arange(int(R * d)) / R; ff = f * (to / f) ** (t / d) if to else np.full(len(t), f); ph = np.cumsum(ff) / R; w = 2 * np.abs(2 * (ph % 1) - 1) - 1 if kind == 'tri' else np.sin(2 * np.pi * ph)
    return w * np.minimum(1, t / .006) * np.exp(-4.5 * t / d)
def noise(d, vol=1):
    n = rng.normal(0, 1, int(R * d)); return np.convolve(n, np.ones(6) / 6, 'same') * np.sin(np.pi * np.arange(len(n)) / len(n)) ** 2 * vol
BEAT = .3625                       # four beats is one place in the montage
CH = [(50, [62, 66, 69]), (45, [61, 64, 69]), (43, [62, 67, 71]), (45, [61, 64, 69])]
TUNE = [74, 78, 81, 78, 76, 73, 76, 81, 79, 83, 86, 83, 81, 79, 78, 76]
def music(a, b, tune=True, v=1., BEAT=BEAT):
    i = 0
    while a + i * BEAT < b - .05:
        t = a + i * BEAT; root, ch = CH[(i // 4) % 4]
        if i % 2 == 0: put(pluck(root + (7 if i % 4 == 2 else 0), .9, .55), t, .5 * v)
        else: [put(pluck(n, .4), t + j * .008, .16 * v) for j, n in enumerate(ch)]
        if tune: put(pluck(TUNE[i % 16], .8, .6), t, .27 * v); i % 4 == 3 and put(pluck(TUNE[i % 16] + 2, .4, .6), t + BEAT / 2, .18 * v)
        put(noise(.05), t + BEAT / 2, .05 * v); i += 1
music(0, 2.7, True, .8); music(2.9, 4.4, False, .6)
for k in range(4): put(noise(.1), .05 + k * .17, .10)            # the suitcase trundling in
pop = lambda t: put(tone(420, .09, 900, 'sin'), t, .30)
pop(.75); pop(2.6)
put(tone(196, .45, 98, 'sin'), 4.5, .35)                          # the music gives up
for c in (5.35, 6.2):                                              # crickets
    for k in range(5): put(tone(4300, .035, None, 'sin'), c + k * .055, .07)
for t, n in ((7.12, 38), (8.37, 33)): put(pluck(n, 1.3, .5), t, .9); put(tone(110, .2, 45, 'sin'), t, .6); [put(pluck(n + k, 1.1), t, .3) for k in (12, 19, 24)]
music(9.7, 14, True, .75); pop(10.2); pop(11.4)
for f, t in ((784, 0), (1175, .09), (1568, .18)): put(tone(f, .45), 12.4 + t, .17)
music(14, 21.25, True, .9, .453125)
for i in range(4): put(noise(.16), 13.93 + i * 1.8125, .28); pop(14.08 + i * 1.8125)
put(noise(.16), 21.18, .28); music(21.25, 24.7, False, .7)
for i, f in enumerate((659, 740, 880, 988, 1319)): put(tone(f, .35), 21.95 + i * .36, .2); put(tone(f * 1.5, .3), 22 + i * .36, .1)
music(24.7, 29.05, True, .8)
[put(pluck(n, 2.6, .55), 29.05 + j * .03, .36) for j, n in enumerate((38, 50, 57, 62, 66, 69, 74, 78))]
for j, f in enumerate((1175, 1480, 1760)): put(tone(f, .9), 29.15 + j * .09, .09)
# The voices, with the music dipping under them.
VOICES = [('moka1', .8), ('turtle', 2.68), ('years', 7.15), ('still', 8.42), ('moka2', 10.28), ('coffee', 11.45), ('greek', 14.12), ('japanese', 15.93), ('french', 17.75), ('italian', 19.56), ('steps', 21.4), ('natter', 24.85), ('learn', 25.55), ('sixteen', 28.25)]
duck = np.ones(len(mix)); talk = np.zeros(len(mix))
for name, at in VOICES:
    w = wave.open(sys.argv[0].replace('sound.py', f'voices/{name}.wav')); v = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768; i = int(at * R); talk[i:i + len(v)] += v; duck[max(0, i - 2600):i + len(v) + 2600] = .34
duck = np.convolve(duck, np.ones(3500) / 3500, 'same'); mix = mix * duck / np.abs(mix).max() + talk * 1.5
x = mix[:int(R * L)]; x[-int(R * .5):] *= np.linspace(1, 0, int(R * .5)); x = np.tanh(x / np.abs(x).max() * 1.5) * .8
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
