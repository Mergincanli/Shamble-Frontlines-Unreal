"""Building blocks for making game sounds in code. Needs Python 3.10+ and NumPy 1.24+, nothing else.

    from soundkit import *
    r = rng(7)                                           # one seed per sound, so the same script gives the same file
    crack = band(noise(.06, r), 1500, 14000) * decay(.06, .03)
    thump = sweep(150, 48, .22) * decay(.22, .20, attack=.002)
    save('SW_Test_01.wav', dict(crack=(crack, 0, 0), thump=(thump, .002, -4)), peak=-1.7)

Sounds are NumPy arrays at 48 kHz: (samples,) is mono, (samples, 2) is stereo. Times are seconds, levels dB.
decay times are T60: the time to fall by 60 dB. Inspect the attack after processing.
save() writes the mix, a folder with the separate layers and a small JSON with what went in. It never replaces a file.
"""
import json, os, struct, re, sys
from pathlib import Path
import numpy as np

SR = 48000
gain = lambda d: 10 ** (d / 20)
rng = np.random.default_rng


def _n(s): return max(1, int(round(s * SR)))
def seconds(s): return np.arange(_n(s)) / SR


def _apply(x, h, tail=0.0):
    """Filter through the frequency response h(w), w = z^-1. Zero padding keeps it causal."""
    x = np.asarray(x, float); n = len(x)
    size = 2 ** int(np.ceil(np.log2(n + max(_n(tail), 8192))))
    w = np.exp(-2j * np.pi * np.fft.rfftfreq(size))
    H = h(w)
    return np.fft.irfft(np.fft.rfft(x, size, axis=0) * (H[:, None] if x.ndim > 1 else H), size, axis=0)[:n + _n(tail) if tail else n]


def _biquad(kind, f, q=.7071, g=0.0):
    f = min(max(f, 5), SR * .49); a = 2 * np.pi * f / SR; c, s = np.cos(a), np.sin(a) / (2 * q); A = 10 ** (g / 40)
    b0, b1, b2, a0, a1, a2 = {
        'low': ((1 - c) / 2, 1 - c, (1 - c) / 2, 1 + s, -2 * c, 1 - s),
        'high': ((1 + c) / 2, -1 - c, (1 + c) / 2, 1 + s, -2 * c, 1 - s),
        'bell': (1 + s * A, -2 * c, 1 - s * A, 1 + s / A, -2 * c, 1 - s / A),
        'peak': (s, 0, -s, 1 + s, -2 * c, 1 - s)}[kind]
    return lambda w: (b0 + b1 * w + b2 * w * w) / (a0 + a1 * w + a2 * w * w)


# ---- sources --------------------------------------------------------------------------------------------------------------
def noise(s, r, tilt=0.0):
    """Noise. tilt in dB per octave: 0 white, -3 pink, -6 brown."""
    x = r.standard_normal(_n(s))
    if tilt:
        n = 2 ** int(np.ceil(np.log2(len(x) + 1))); f = np.fft.rfftfreq(n, 1 / SR); f[0] = f[1]
        x = np.fft.irfft(np.fft.rfft(x, n) * (np.maximum(f, 20) / 1000) ** (tilt / 6.0206), n)[:len(x)]
    return x / (np.abs(x).max() + 1e-12)


def sweep(f0, f1, s, bend=4.0):
    """A sine that falls or rises from f0 to f1. A higher bend makes the change happen earlier."""
    t = seconds(s) / s
    f = f1 + (f0 - f1) * np.exp(-bend * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def tone(f, s, partials=((1, 1.0),)):
    """A held tone from (multiple, level) pairs. Partials above 20 kHz are left out."""
    t = seconds(s)
    return sum(a * np.sin(2 * np.pi * f * m * t) for m, a in partials if f * m < 20000)


def ring(modes, s, r=None, spread=0.0):
    """A struck object: modes are (Hz, T60 s, level). spread .02 detunes every mode by up to 2%, for another take."""
    t = seconds(s); x = np.zeros(len(t))
    for f, d, a in modes:
        if r is not None and spread: f, d, a = f * (1 + r.uniform(-spread, spread)), d * (1 + r.uniform(-5, 5) * spread), a * (1 + r.uniform(-8, 8) * spread)
        if f < 20000: x += a * np.sin(2 * np.pi * f * t) * np.exp(-6.9078 * t / max(d, .002))
    return x


def scatter(grain, s, per_second, r, shape=None):
    """Many small grains at random moments: gravel, debris, rain, sparks. grain(r) returns one. shape(0..1) thins them out over time."""
    x = np.zeros(_n(s))
    for p in r.uniform(0, 1, r.poisson(per_second * s)):
        if shape is not None and r.uniform() > shape(p): continue
        g = np.asarray(grain(r)); i = int(p * len(x)); g = g[:len(x) - i]; x[i:i + len(g)] += g * r.uniform(.25, 1) ** 2
    return x


# ---- shaping --------------------------------------------------------------------------------------------------------------
def decay(s, t60, attack=.0005):
    """Fast rise, exponential fall."""
    t = seconds(s); a = max(attack, 1 / SR)
    return np.minimum(t / a, 1) * np.exp(-6.9078 * np.maximum(t - a, 0) / t60)


def curve(s, *points):
    """An envelope through (second, level) points, level 0..1, straight between them."""
    return np.interp(seconds(s), [p[0] for p in points], [p[1] for p in points])


def low(x, f, q=.7071, steep=1): return _apply(x, lambda w: _biquad('low', f, q)(w) ** steep)
def high(x, f, q=.7071, steep=1): return _apply(x, lambda w: _biquad('high', f, q)(w) ** steep)
def band(x, lo, hi, steep=1): return high(low(x, hi, steep=steep), lo, steep=steep)
def bell(x, f, db, q=1.0): return _apply(x, _biquad('bell', f, q, db))
def resonate(x, f, q): return _apply(x, _biquad('peak', f, q))


def drive(x, db, mix=1.0):
    """Warm overload, 8 times oversampled so it adds next to no false tones. 6 dB is a touch, 18 dB is rough."""
    x = np.asarray(x, float); n = len(x)
    X = np.fft.rfft(x, axis=0); up = np.fft.irfft(np.concatenate([X, np.zeros((n * 4 + 1 - len(X),) + X.shape[1:])]), n * 8, axis=0) * 8
    y = np.tanh(up * gain(db)) / np.tanh(gain(db))
    y = np.fft.irfft(np.fft.rfft(y, axis=0)[:len(X)], n, axis=0) / 8
    return x * (1 - mix) + y * mix


def pad(x, s):
    x = np.asarray(x, float); n = _n(s)
    return x[:n] if len(x) >= n else np.concatenate([x, np.zeros((n - len(x),) + x.shape[1:])])


def fade(x, out, into=0.0):
    x = np.array(x, float); n, m = min(len(x), _n(out)), min(len(x), _n(into)) if into else 0
    e = np.ones(len(x)); e[-n:] = .5 + .5 * np.cos(np.linspace(0, np.pi, n))
    if m: e[:m] *= .5 - .5 * np.cos(np.linspace(0, np.pi, m))
    return x * (e[:, None] if x.ndim > 1 else e)


def pitch(x, percent):
    """Play faster or slower, as Unreal's pitch does."""
    if percent <= -100: raise ValueError("Pitch change must be above -100 percent")
    if not percent: return np.array(x, copy=True)
    n = len(x); p = np.arange(0, n - 1, 1 + percent / 100); i = p.astype(int); f = p - i
    if np.ndim(x) > 1: f = f[:, None]
    return x[i] * (1 - f) + x[i + 1] * f


def stereo(x, pan=0.0):
    """Mono to stereo at the same power. pan -1 left, 1 right."""
    a = (pan + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1) * np.sqrt(2)


# ---- space ----------------------------------------------------------------------------------------------------------------
# first echoes as (ms, dB), then the wash: starts at ms, T60 low / mid / high in s, level dB
PLACES = {
    'room': dict(echoes=((4, -7), (7, -8), (11, -10), (17, -12)), wash=(9, .45, .35, .20, -12)),
    'hall': dict(echoes=((11, -8), (19, -9), (31, -11), (43, -13)), wash=(25, 1.3, 1.0, .5, -14)),
    'street': dict(echoes=((38, -11), (61, -9), (118, -14), (205, -17)), wash=(60, 1.7, 1.3, .55, -22)),
    'field': dict(echoes=((240, -26), (560, -24), (930, -28)), wash=(120, 3.4, 2.4, .8, -30)),
}


def echo(x, place, r):
    """Only the echo of x, stereo, without x itself. place: a name from PLACES or your own dict."""
    p = PLACES[place] if isinstance(place, str) else place
    at, tl, tm, th, lev = p['wash']; s = at / 1000 + max(tl, tm, th) * 1.15
    out = []
    for c in range(2):
        h = np.zeros(_n(s))
        for ms, d in p['echoes']:
            i = _n(ms / 1000 * r.uniform(.94, 1.06)); k = r.standard_normal(96) * np.exp(-np.arange(96) / 22)
            k = k[:max(0, len(h) - i)]; h[i:i + len(k)] += k / np.sqrt((k ** 2).sum() + 1e-12) * gain(d)
        n = r.standard_normal(len(h)); t = seconds(s) - at / 1000; on = np.clip(t / .03, 0, 1)
        for lo, hi, d, g in ((40, 400, tl, -5), (400, 3000, tm, 0), (3000, 12000, th, 0)):
            w = band(n, lo, hi) * on * np.exp(-6.9078 * np.maximum(t, 0) / d)
            h += w / np.sqrt((w ** 2).sum() + 1e-12) * gain(lev + 10 + g)
        m = np.asarray(x, float); m = m[:, c] if m.ndim > 1 else m
        size = 2 ** int(np.ceil(np.log2(len(m) + len(h))))
        out.append(np.fft.irfft(np.fft.rfft(m, size) * np.fft.rfft(h, size), size)[:len(m) + len(h)])
    return fade(np.stack(out, 1), .3)


def distance(x, metres, r):
    """The same sound from far away: highs lost to the air, the hit rounded off, the first reflections smeared into it.
    It does not turn the level down much: Unreal does that over distance."""
    x = np.asarray(x, float); f = float(np.clip(20000 * 30 / (30 + metres * 2.2), 900, 20000))
    n = _n(.004 + metres * .00025); k = r.standard_normal(n) * np.exp(-np.arange(n) / (n / 4)); k[0] += 3
    k /= np.sqrt((k ** 2).sum()); size = 2 ** int(np.ceil(np.log2(len(x) + n))); K = np.fft.rfft(k, size)
    y = np.fft.irfft(np.fft.rfft(x, size, axis=0) * (K[:, None] if x.ndim > 1 else K), size, axis=0)[:len(x) + n]
    return high(low(y, f), 45)


# ---- loops and music ------------------------------------------------------------------------------------------------------
def loop(x, s, cross=.5):
    """A loop of exactly s seconds: the piece after the end is blended into the start. x must be at least s + cross long."""
    n, m = _n(s), _n(cross)
    if m > n or cross <= 0: raise ValueError("Crossfade must fit inside the loop")
    if len(x) < n + m: raise ValueError('needs %.2f s of sound, has %.2f' % (s + cross, len(x) / SR))
    y = np.array(x[:n], float); a = np.linspace(0, np.pi / 2, m)
    if y.ndim > 1: a = a[:, None]
    y[:m] = y[:m] * np.sin(a) + x[n:n + m] * np.cos(a)
    return y


def wrap(x, s):
    """A loop that keeps its ringing: whatever lies past s seconds is added to the start. For music and rhythm."""
    n = _n(s); y = np.zeros((n,) + np.shape(x)[1:])
    for i in range(0, len(x), n):
        p = x[i:i + n]; y[:len(p)] += p
    return y


def beat(bpm):
    """Seconds per beat. Refuses a tempo whose beat is not a whole number of samples, because loops then drift apart."""
    if not np.isfinite(bpm) or bpm <= 0: raise ValueError("Tempo must be positive")
    if (SR * 60) % bpm: raise ValueError('%g BPM gives %.2f samples a beat. Use 75, 80, 90, 96, 100, 120, 125, 128, 144, 150 or 160' % (bpm, SR * 60 / bpm))
    return 60 / bpm


# ---- mix and save ---------------------------------------------------------------------------------------------------------
def mix(layers):
    """layers: name -> (sound, start second, dB). Stereo if any layer is."""
    if not layers: raise ValueError("No layers")
    for key, (x, start, level) in layers.items():
        if not re.fullmatch(r"[a-zA-Z0-9_-]+",key): raise ValueError("Use simple layer names")
        if not np.isfinite([start,level]).all() or start<0: raise ValueError("Invalid placement")
        if np.ndim(x) not in (1,2) or not len(x) or (np.ndim(x)==2 and x.shape[1]!=2):
            raise ValueError("Expected (frames,) mono or (frames,2) stereo")
        if not np.isfinite(x).all(): raise ValueError("Non-finite audio in "+key)
    two = any(np.ndim(v[0]) > 1 for v in layers.values())
    n = max(int(round(s * SR)) + len(x) for x,s,_ in layers.values())
    out = {}
    for k, (x, s, d) in layers.items():
        x = np.asarray(x, float); x = np.stack([x, x], 1) if two and x.ndim == 1 else x
        y = np.zeros((n, 2) if two else n); i = int(round(s * SR)); m = min(len(x), n - i); y[i:i + m] = x[:m] * gain(d); out[k] = y
    return sum(out.values()), out


def limit(x, ceiling=-1.7, release=.06, return_gain=False):
    """Holds peaks under the ceiling with 1.5 ms look-ahead. Returns the sound and the deepest cut in dB."""
    c = gain(ceiling); a = np.abs(x).max(1) if np.ndim(x) > 1 else np.abs(x); want = np.minimum(1, c / np.maximum(a, 1e-9)); k = _n(.0015)
    want = np.lib.stride_tricks.sliding_window_view(np.pad(want, (0, k), constant_values=1), k + 1).min(1)
    g = np.empty(len(want)); v = 1.0; e = np.exp(-1 / (release * SR))
    for i, w in enumerate(want): v = w if w < v else w + (v - w) * e; g[i] = v
    g = np.minimum(np.convolve(np.pad(g, (k, 0), mode='edge'), np.ones(k + 1) / (k + 1), 'valid'), c / np.maximum(a, 1e-9))
    if return_gain: return g
    return x * (g[:, None] if np.ndim(x) > 1 else g), 20 * np.log10(g.min())


def loudest(x):
    """LUFS of the loudest 400 ms, as sound_check.py prints it."""
    import sound_check as c
    return c.loudness(np.asarray(x, float).reshape(len(x), -1), SR)[1]


def _wav(path, x, r, bits=24):
    x = np.asarray(x, float).reshape(len(x), -1)
    if bits=="float":
        spec, bits, data = 3, 32, x.astype("<f4").tobytes()
    else:
        spec=1
        scale=2**(bits-1)-1
        dither=(r.random(x.shape)-r.random(x.shape))*(x!=0)
        data=np.rint(x*scale+dither).clip(-scale,scale)
        if bits==24:
            data=data.astype("<i4").view(np.uint8).reshape(-1,4)[:,:3].tobytes()
        else: data=data.astype("<i2").tobytes()
    ch=x.shape[1]
    align=ch*(bits//8)
    pad=len(data)%2
    with open(path, "xb") as f:
        f.write(b"RIFF"+struct.pack("<I",36+len(data)+pad)+b"WAVEfmt "+struct.pack("<IHHIIHH",16,spec,ch,SR,SR*align,align,bits)+b"data"+struct.pack("<I",len(data))+data+bytes(pad))


def save(path, layers, peak=-3, out=.02, squash=0., loud=None, looped=False, notes=None, bits=24, stems=True):
    """Write a PCM mix and time-aligned float contributions sharing all gain moves."""
    path=Path(path)
    if path.suffix.lower()!=".wav" or bits not in (16,24): raise ValueError("Need a 16 or 24 bit WAV")
    if not -100 <= peak <= 0 or not 0 <= squash <= 24 or out<0: raise ValueError("Check gain and fade")
    if looped and squash: raise ValueError("Master a periodic loop without a resetting limiter")
    if not isinstance(layers, dict): layers={"all": (layers, 0, 0)}
    if len(set(k.lower() for k in layers))!=len(layers): raise ValueError("Duplicate layer name")
    folder=path.parent/(path.stem+"_layers")
    meta=path.with_suffix(".json")
    for p in (path,meta,folder):
        if p.exists(): raise FileExistsError(str(p)+" exists. Choose a new version.")
    y, parts=mix(layers)
    top=float(np.max(np.abs(y)))
    if not np.isfinite(top) or top<1e-7: raise ValueError("Silent or invalid mix")
    master=gain(peak+squash)/top
    env=np.ones(len(y))
    if squash: env=limit(y*master, peak, return_gain=True)
    cut=float(20*np.log10(env.min()))
    if not looped and out: env=fade(env,out)
    if y.ndim>1: env=env[:,None]
    env*=master
    y*=env
    if loud is not None:
        adjust=gain(min(loud-loudest(y),peak-20*np.log10(np.max(np.abs(y)))))
        env*=adjust
        y*=adjust
    if not np.isfinite(y).all(): raise ValueError("Invalid result")
    info=dict(file=path.name, rate=SR, bits=bits, frames=len(y), seconds=len(y)/SR,
              peak_db=round(float(20*np.log10(np.abs(y).max())),3), squash_db=squash,
              deepest_cut_db=round(cut,2),loop=looped,fade_s=0 if looped else out,
              numpy=np.__version__,python=sys.version.split()[0],target_lufs=loud,
              layers={n:dict(start_s=s,db=g) for n,(_,s,g) in layers.items()},notes=notes or {})
    body=json.dumps(info,indent=2,allow_nan=False)
    path.parent.mkdir(parents=True,exist_ok=True)
    d=rng(0)
    if stems:
        folder.mkdir()
        for name,part in parts.items(): _wav(folder/(name+".wav"),part*env,d,"float")
    _wav(path,y,d,bits)
    with meta.open("x",encoding="utf-8") as f: f.write(body)
    return y


def load(path):
    """A recording as a 48 kHz sound. WAV only: convert other formats first."""
    import sound_check as c
    x, sr, _, _ = c.read_wav(path)
    x = np.stack([c.resample(q, sr, SR) for q in x.T], 1)
    return x[:, 0] if x.shape[1] == 1 else x
