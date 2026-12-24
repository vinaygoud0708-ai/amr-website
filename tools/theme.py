"""Composes the opening music of the home page: an original piece, so no song licence is needed.

    python tools/theme.py path/to/ffmpeg

Writes src/assets/audio/theme.m4a. Timing (seconds), used by stage.js, cinema.css and sound.js:
0 boom, 1.4 / 2.2 / 3.0 the three words of his name, 3.9 the caption, 4.4 to 42.8 the part that repeats.
"""
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np

SR = 44100
BEAT = 0.6                      # 100 beats a minute
BAR = 4 * BEAT
INTRO, BARS = 4.4, 16
LOOP_END = INTRO + BARS * BAR   # 42.8
TOTAL = LOOP_END + 1.0
rng = np.random.default_rng(7)
N = int((TOTAL + 5) * SR)
dry = np.zeros((N, 2))
wet = np.zeros((N, 2))          # goes through the hall


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def add(sound, at, gain=1.0, pan=0.0, hall=0.25):
    i = int(at * SR)
    if i >= N:
        return
    s = sound[: N - i] * gain
    lr = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * 1.2
    dry[i:i + len(s)] += s[:, None] * lr
    wet[i:i + len(s)] += s[:, None] * lr * hall


def t_(sec):
    return np.arange(int(sec * SR)) / SR


def band(x, lo, hi):
    f = np.fft.rfft(x)
    q = np.fft.rfftfreq(len(x), 1 / SR)
    shape = 1 / (1 + (lo / np.maximum(q, 1)) ** 4) / (1 + (q / hi) ** 4)
    return np.fft.irfft(f * shape, len(x))


# ---------- drums ----------
def giant(sec=2.6):
    """The big hit: sub sweep, skin and a crack."""
    t = t_(sec)
    body = np.sin(2 * np.pi * (38 * t + 16 * (1 - np.exp(-t * 9)))) * np.exp(-t * 2.1)
    skin = np.sin(2 * np.pi * (92 * t + 7 * (1 - np.exp(-t * 22)))) * np.exp(-t * 6)
    crack = band(rng.standard_normal(len(t)), 300, 2600) * np.exp(-t * 26) * 1.3
    air = band(rng.standard_normal(len(t)), 60, 420) * np.exp(-t * 4) * 1.2
    return np.tanh((1.5 * body + 0.8 * skin + crack + air) * 1.5)


def taiko(pitch=66, sec=1.0):
    t = t_(sec)
    b = np.sin(2 * np.pi * (pitch * t + 5 * (1 - np.exp(-t * 28)))) * np.exp(-t * 5.2)
    m = np.sin(2 * np.pi * (pitch * 1.59 * t)) * np.exp(-t * 10) * 0.45
    c = band(rng.standard_normal(len(t)), 200, 1800) * np.exp(-t * 38)
    return np.tanh((b * 1.2 + m + c) * 1.4)


def dappu(open_=True):
    """The flat Telangana drum: a dry, ringing slap."""
    t = t_(0.32 if open_ else 0.14)
    f = 235 if open_ else 390
    ring = (np.sin(2 * np.pi * (f * t + 1.2 * (1 - np.exp(-t * 60)))) + 0.55 * np.sin(2 * np.pi * f * 1.62 * t) + 0.3 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t * (17 if open_ else 34))
    slap = band(rng.standard_normal(len(t)), 900 if open_ else 1800, 6500) * np.exp(-t * (48 if open_ else 80)) * 1.5
    return np.tanh((ring * 0.8 + slap) * 1.3)


def cymbal(sec=3.2, rise=False):
    t = t_(sec)
    n = band(rng.standard_normal(len(t)), 4200, 14000)
    env = (t / sec) ** 2.6 if rise else np.exp(-t * 1.7)
    return n * env


def clap():
    t = t_(0.25)
    out = np.zeros(len(t))
    for d in (0, 0.011, 0.023, 0.031):
        i = int(d * SR)
        out[i:] += band(rng.standard_normal(len(t)), 800, 3800)[: len(t) - i] * np.exp(-t[: len(t) - i] * 34)
    return out


# ---------- pitched ----------
def tone(freq, sec, bright, attack, release, detune=(-0.09, 0.0, 0.08), vibrato=0.0, partials=26):
    """Detuned saws whose high partials speak later and fade sooner, as brass and strings do."""
    n = int((sec + release) * SR)
    t = np.arange(n) / SR
    env = np.minimum(1, t / attack) * np.where(t > sec, np.exp(-(t - sec) * 5 / release), 1.0)
    swell = np.minimum(1, t / (attack * 1.8))
    out = np.zeros(n)
    for d in detune:
        f0 = freq * 2 ** (d / 12)
        ph = 2 * np.pi * f0 * t + (vibrato * np.sin(2 * np.pi * 5.1 * t + rng.uniform(0, 6)) * np.minimum(1, t / 0.5)) * f0 / 100
        o = rng.uniform(0, 6)
        for k in range(1, partials + 1):
            if f0 * k > 9500:
                break
            out += np.sin(k * ph + o * k) / k * np.exp(-(k * f0 / bright) * (1.6 - 0.75 * swell * env))
    return out / len(detune) * env


def brass(m, sec, power=1.0):
    return np.tanh(tone(hz(m), sec, 2300 * power, 0.05, 0.22, vibrato=0.35) * 1.5)


def low(m, sec):
    return np.tanh(tone(hz(m), sec, 1300, 0.03, 0.5, detune=(-0.13, 0, 0.11), partials=30) * 2.6)


def strings(m, sec, tremolo=False):
    s = tone(hz(m), sec, 3000, 0.16, 0.35, detune=(-0.14, -0.05, 0.06, 0.15), vibrato=0.5)
    if tremolo:
        t = np.arange(len(s)) / SR
        s = s * (0.62 + 0.38 * np.abs(np.sin(np.pi * t / (BEAT / 4))))
    return s


def choir(m, sec):
    """Open 'aah': a rich tone shaped by three vowel peaks."""
    s = tone(hz(m), sec, 5200, 0.18, 0.5, detune=(-0.16, -0.06, 0.05, 0.13), vibrato=0.9)
    return band(s, 560, 920) * 1.7 + band(s, 980, 1350) * 1.0 + band(s, 2300, 3000) * 0.5


# ---------- the opening ----------
D2, D3 = 38, 50
add(giant(3.2), 0, 1.15, hall=0.5)
add(cymbal(3.4), 0, 0.30, hall=0.4)
add(low(26, 1.2), 0, 0.30)
add(strings(74, 1.15, True), 0.05, 0.10, hall=0.6)
add(strings(81, 1.15, True), 0.05, 0.07, hall=0.6)
add(cymbal(1.35, rise=True), 0.03, 0.42, hall=0.3)
HITS = [(1.4, [38, 45, 50, 53, 57]), (2.2, [34, 46, 50, 53, 58]), (3.0, [33, 45, 49, 52, 57])]    # Dm, B flat, A
for at, chord in HITS:
    add(giant(2.2), at, 1.1, hall=0.45)
    add(taiko(58), at, 0.8, hall=0.4)
    add(cymbal(1.8), at, 0.25, hall=0.4)
    add(low(chord[0], 0.55), at, 0.34, hall=0.35)
    for k, m in enumerate(chord[1:]):
        add(brass(m, 0.5, 1.25), at, 0.19, pan=(-0.5, 0.5, -0.2, 0.3)[k], hall=0.5)
        add(choir(m + 12, 0.6), at, 0.10, pan=(0.5, -0.5, 0.3, -0.2)[k], hall=0.7)
for i in range(4):                                                   # roll into the caption
    add(taiko(70 + 6 * i), 3.45 + i * 0.1125, 0.45 + 0.1 * i, pan=-0.4 + 0.25 * i, hall=0.3)
add(giant(2.6), 3.9, 1.2, hall=0.5)
add(cymbal(3.0), 3.9, 0.34, hall=0.4)
add(low(26, 0.42), 3.9, 0.40)
for m in (50, 57, 62, 65, 69):
    add(brass(m, 0.42, 1.3), 3.9, 0.17, hall=0.5)

# ---------- the march: 16 bars, written for the loop ----------
CHORDS = [(38, (50, 53, 57)), (34, (50, 53, 58)), (36, (48, 52, 55)), (38, (50, 53, 57)),
          (38, (50, 53, 57)), (34, (50, 53, 58)), (31, (50, 55, 58)), (33, (49, 52, 57)),
          (38, (50, 53, 57)), (29, (48, 53, 57)), (36, (48, 52, 55)), (31, (50, 55, 58)),
          (34, (50, 53, 58)), (36, (48, 52, 55)), (38, (50, 53, 57)), (33, (49, 52, 57))]
# melody: (beats, midi) per bar; None is a rest
TUNE = [
    [(1.5, 62), (.5, 64), (1, 65), (1, 69)], [(3, 70), (1, 69)], [(1.5, 67), (.5, 69), (1, 67), (1, 64)], [(2, 65), (2, 62)],
    [(1.5, 62), (.5, 64), (1, 65), (1, 69)], [(3, 74), (1, 72)], [(1.5, 70), (.5, 69), (1, 67), (1, 70)], [(2, 69), (2, 73)],
    [(2, 74), (1, 69), (1, 74)], [(3, 72), (1, 69)], [(1.5, 72), (.5, 74), (1, 76), (1, 72)], [(3, 74), (1, 70)],
    [(1.5, 77), (.5, 76), (1, 74), (1, 70)], [(2, 72), (2, 76)], [(3, 74), (.5, 72), (.5, 74)], [(2, 73), (2, 69)],
]
GRID = BEAT / 4
#          1 . . .  2 . . .  3 . . .  4 . . .      O open, x dry
TEENMAAR = 'O.xxO.x.O.xxO.xx'
DHOL = [0, 3, 6, 8, 11, 14]

for bar in range(BARS + 1):                    # one extra bar so the repeat is seamless
    at, n = INTRO + bar * BAR, bar % BARS
    grown = n >= 8
    root, chord = CHORDS[n]
    if n % 8 == 0:
        add(giant(2.6), at, 0.95, hall=0.4)
        add(cymbal(3.0), at, 0.26, hall=0.4)
    for s in DHOL:
        add(taiko(62 if s % 8 == 0 else 78), at + s * GRID, (0.85 if s % 8 == 0 else 0.48) * (1.05 if grown else 0.9), pan=-0.25 if s % 2 else 0.2, hall=0.22)
    for s, c in enumerate(TEENMAAR):
        if c != '.':
            add(dappu(c == 'O'), at + s * GRID + rng.uniform(-0.004, 0.004), (0.30 if c == 'O' else 0.17) * rng.uniform(0.85, 1.1), pan=0.35, hall=0.12)
            if grown:
                add(dappu(c == 'O'), at + s * GRID + 0.012, 0.14, pan=-0.45, hall=0.2)
    if grown:
        for b in (1, 3):
            add(clap(), at + b * BEAT, 0.30, hall=0.4)
    for b in (0, 1.5, 2, 3.5):                 # low brass on the drum accents
        add(low(root, 0.24 * BEAT / 0.6), at + b * BEAT, 0.25 if b in (0, 2) else 0.17)
    add(tone(hz(root - 12), BAR * 0.96, 500, 0.02, 0.1, partials=6), at, 0.34, hall=0.0)
    for k, m in enumerate(chord):
        add(strings(m + 12, BAR * 0.97, tremolo=True), at, 0.075, pan=(-0.7, 0.0, 0.7)[k], hall=0.45)
        if grown:
            add(choir(m + 12, BAR * 0.95), at, 0.085, pan=(0.6, -0.1, -0.6)[k], hall=0.7)
    b = 0.0
    for beats, m in TUNE[n]:
        dur = beats * BEAT * 0.93
        add(brass(m, dur, 1.15), at + b * BEAT, 0.27, pan=-0.1, hall=0.45)
        add(brass(m - 12, dur, 0.95), at + b * BEAT, 0.22, pan=0.15, hall=0.4)
        if grown:
            add(strings(m + 12, dur), at + b * BEAT, 0.10, pan=0.3, hall=0.6)
            add(choir(m, dur), at + b * BEAT, 0.12, pan=0.0, hall=0.8)
        b += beats
    if n in (7, 15):                           # fill and rise into the next half
        add(cymbal(BAR, rise=True), at, 0.26, hall=0.3)
        for i in range(8):
            add(taiko(64 + 3 * i, 0.6), at + (8 + i) * GRID, 0.35 + 0.06 * i, pan=-0.5 + i / 7, hall=0.25)

# ---------- hall and finish ----------
k = int(2.9 * SR)
decay = np.exp(-np.arange(k) / SR * 2.5)
hall = np.stack([band(rng.standard_normal(k), 180, 5200) * decay for _ in range(2)], 1)
hall[: int(0.018 * SR)] = 0
hall /= np.sqrt((hall ** 2).sum(0))
size = 2 ** int(np.ceil(np.log2(N + k)))
echo = np.stack([np.fft.irfft(np.fft.rfft(wet[:, c], size) * np.fft.rfft(hall[:, c], size), size)[:N] for c in (0, 1)], 1)
mix = dry + echo * 0.85
mix = np.stack([band(mix[:, c], 26, 15000) for c in (0, 1)], 1)
mix /= np.sqrt((mix[int(INTRO * SR):int(LOOP_END * SR)] ** 2).mean()) / 0.17
mix = np.tanh(mix * 1.05)
# the loop: what still rings after its end is laid under its beginning, and the end is followed by that same beginning
a, z = int(INTRO * SR), int(LOOP_END * SR)
tail = int(1.0 * SR)
mix[z:z + tail] = mix[a:a + tail]
fade = np.linspace(0, 1, int(0.03 * SR))[:, None]
mix[z - len(fade):z] = mix[z - len(fade):z] * (1 - fade) + mix[a - len(fade):a] * fade * 0.6
mix = mix[: int(TOTAL * SR)]
mix *= 0.94 / np.abs(mix).max()

out = Path(__file__).parent.parent / 'src' / 'assets' / 'audio' / 'theme.m4a'
out.parent.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    wav = Path(tmp) / 'theme.wav'
    with wave.open(str(wav), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mix * 32767).astype('<i2').tobytes())
    subprocess.run([sys.argv[1], '-y', '-loglevel', 'error', '-i', str(wav), '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', str(out)], check=True)
print(out, out.stat().st_size // 1024, 'KB,', round(len(mix) / SR, 2), 's, peak', round(float(np.abs(mix).max()), 2))
