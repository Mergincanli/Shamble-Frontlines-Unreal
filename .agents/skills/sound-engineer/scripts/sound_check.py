"""Measure and draw WAV files, and make a small listening copy. Needs Python 3.10+ and NumPy 1.24+.

  python sound_check.py FILE.wav [MORE.wav ...] [--as KIND] [--sheet sheet.png [--first 0.3]] [--json report.json] [--listen listen.wav] [--force]

KIND   shot | far | tail | foley | impact | loop | ui | music     what the file is for; adds a verdict per file
--sheet   one picture: waveform and spectrogram of every file, same time and level scale, in the order given
--first   the picture shows only the first so many seconds, to look at the hit itself
--listen  one mono 24 kHz WAV in order, 0.4 s apart, up to 20 s. Check the printed timeline for truncation

It only reads the sounds. It writes the files named after --sheet, --json and --listen, and refuses to replace one that exists
unless --force is given. Every number describes the signal. None of them says that a sound is good.
"""
import argparse, glob, json, math, os, struct, sys, zlib
import numpy as np

FLOOR = -120.0
KINDS = ('shot', 'far', 'tail', 'foley', 'impact', 'loop', 'ui', 'music')
db = lambda v: float(20 * np.log10(max(float(v), 1e-6)))


def read_wav(path):
    """Samples as float (frames, channels), rate, bits. Walks the chunks itself, because studio files carry extra ones."""
    b = open(path, 'rb').read()
    if len(b) < 44 or b[:4] != b'RIFF' or b[8:12] != b'WAVE':
        raise ValueError('not a WAV file')
    p, fmt, data, names, notes = 12, None, None, [], {}
    while p + 8 <= len(b):
        name, n = b[p:p + 4], struct.unpack('<I', b[p + 4:p + 8])[0]
        body = b[p + 8:p + 8 + n]
        names.append(name.decode('latin1').strip())
        if len(body)!=n: raise ValueError('truncated WAV chunk')
        if name == b'fmt ':
            fmt = struct.unpack('<HHIIHH', body[:16])
            if fmt[0] == 0xFFFE and len(body) >= 26:
                fmt = (struct.unpack('<H', body[24:26])[0],) + fmt[1:]
        elif name == b'data':
            data = body
        elif name == b'bext':
            notes['described as'] = body[:256].split(b'\0')[0].decode('latin1').strip()
        elif name == b'smpl' and len(body) >= 60:
            notes['loop points'] = list(struct.unpack('<II', body[44:52]))
        p += 8 + n + (n & 1)
    if fmt is None or data is None:
        raise ValueError('no sound data in it')
    kind, ch, rate, _, _, bits = fmt
    if ch not in (1,2) or rate<8000 or rate>384000: raise ValueError("Need mono or stereo WAV at 8 to 384 kHz")
    if not ((kind==1 and bits in (16,24,32)) or (kind==3 and bits in (32,64))): raise ValueError("Use PCM or IEEE float WAV")
    if len(data)%(ch*bits//8): raise ValueError("incomplete frame")
    if kind == 3:
        x = np.frombuffer(data, '<f%d' % (bits // 8)).astype(np.float64)
    elif bits == 16:
        x = np.frombuffer(data, '<i2') / 32768.0
    elif bits == 24:
        a = np.frombuffer(data, np.uint8).reshape(-1, 3).astype(np.int32)
        x = (((a[:, 0] << 8) | (a[:, 1] << 16) | (a[:, 2] << 24)) >> 8) / 8388608.0
    elif bits == 32:
        x = np.frombuffer(data, '<i4') / 2147483648.0
    else:
        raise ValueError('%d-bit format %d is not supported' % (bits, kind))
    x = x.reshape(-1, ch)
    if not np.isfinite(x).all(): raise ValueError('non-finite sample')
    if not len(x):
        raise ValueError('it has a header but no samples')
    extra = [n for n in names if n not in ('fmt', 'data')]
    if extra:
        notes['extra chunks'] = extra
    return x, rate, ('float' if kind == 3 else '') + str(bits), notes


def write_wav(path, x, rate):
    x = np.asarray(x, float).reshape(len(x), -1)
    d = np.clip(np.round(x * 32767), -32768, 32767).astype('<i2').tobytes()
    ch = x.shape[1]
    with open(path, 'wb') as f:
        f.write(b'RIFF' + struct.pack('<I', 36 + len(d)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, ch, rate, rate * ch * 2, ch * 2, 16) + b'data' + struct.pack('<I', len(d)) + d)


def resample(x, a, b):
    """Windowed-sinc through the FFT: plain, and free of aliasing."""
    if a == b or not len(x):
        return x
    pad = 1024
    y = np.pad(x, (pad, pad))
    n, m = len(y), int(round(len(y) * b / a))
    s, k = np.fft.rfft(y), min(n, m) // 2 + 1
    out = np.zeros(m // 2 + 1, complex)
    out[:k] = s[:k]
    roll = max(2, k // 20)
    out[k - roll:k] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, roll))
    q = int(round(pad * b / a))
    return np.fft.irfft(out, m)[q:q + int(round(len(x) * b / a))] * m / n


def true_peak(x):
    """Peak between the samples, 4 times oversampled round the loudest spots."""
    best = float(np.abs(x).max())
    for c in x.T:
        for i in np.unique(np.argsort(np.abs(c))[-200:] // 256):
            a = max(0, i * 256 - 512)
            best = max(best, float(np.abs(resample(c[a:i * 256 + 768], 1, 4)).max()))
    return best


def k_weight(x, rate):
    """The ear-like filter of ITU-R BS.1770, applied through its frequency response."""
    n = len(x) * 2
    w = np.exp(-2j * np.pi * np.fft.rfftfreq(n))

    def coeff(kind, f, g, q):
        k = math.tan(math.pi * f / rate)
        if kind == 'shelf':
            vh = 10 ** (g / 20); vb = vh ** 0.4996667741545416; a0 = 1 + k / q + k * k
            return [(vh + vb * k / q + k * k) / a0, 2 * (k * k - vh) / a0, (vh - vb * k / q + k * k) / a0], [1, 2 * (k * k - 1) / a0, (1 - k / q + k * k) / a0]
        a0 = 1 + k / q + k * k
        return [1, -2, 1], [1, 2 * (k * k - 1) / a0, (1 - k / q + k * k) / a0]
    h = 1
    for t in (('shelf', 1681.974450955533, 3.999843853973347, 0.7071752369554196), ('high', 38.13547087602444, 0, 0.5003270373238773)):
        b, a = coeff(*t)
        h = h * (b[0] + b[1] * w + b[2] * w * w) / (a[0] + a[1] * w + a[2] * w * w)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * h[:, None], n, axis=0)[:len(x)]


def loudness(x, rate):
    """Whole-file loudness in LUFS (gated), and the loudest 400 ms. A file shorter than 400 ms counts as if silence follows."""
    y = k_weight(x, rate)
    win, hop = int(0.4 * rate), int(0.1 * rate)
    if len(y) < win:
        y = np.pad(y, ((0, win - len(y)), (0, 0)))
    c = np.vstack([np.zeros(y.shape[1]), np.cumsum(y ** 2, 0)])
    s = np.arange(0, len(y) - win + 1, hop)
    e = ((c[s + win] - c[s]) / win).sum(1)
    l = -0.691 + 10 * np.log10(np.maximum(e, 1e-12))
    g = e[l > -70]
    if not len(g):
        return FLOOR, FLOOR
    g2 = e[(l > -70) & (l > -0.691 + 10 * math.log10(g.mean()) - 10)]
    return float(-0.691 + 10 * math.log10(g2.mean())), float(l.max())


def envelope(m, rate, ms):
    """Loudest sample in each step of ms milliseconds, all channels together."""
    n = max(1, int(rate * ms / 1000))
    a = np.abs(m).max(1)
    return np.pad(a, (0, -len(a) % n)).reshape(-1, n).max(1), n / rate


BANDS = (('sub', 20, 60), ('low', 60, 250), ('lowmid', 250, 1000), ('mid', 1000, 4000), ('high', 4000, 10000), ('air', 10000, 20000))


def measure(path):
    x, rate, bits, notes = read_wav(path)
    r = {'file': os.path.basename(path), 'rate': rate, 'bits': bits, 'channels': x.shape[1], 'length_s': round(len(x) / rate, 3)}
    pk = float(np.abs(x).max())
    r['peak_db'], r['true_peak_db'] = round(db(pk), 1), round(db(true_peak(x)), 1)
    full = np.abs(x) >= 32766 / 32768
    run = full[:-2] & full[1:-1] & full[2:] if len(x) > 2 else full
    r['clipped_runs'] = int(run.sum())
    r['dc_db'] = round(db(np.abs(x.mean(0)).max()), 1)
    if pk < 1e-4:
        r['silent'] = True
        return r, x, rate, notes
    li, lm = loudness(x, rate)
    r['loudness_lufs'], r['loudest_400ms_lufs'] = round(li, 1), round(lm, 1)
    on = int(np.argmax(np.abs(x).max(1) > pk * 0.05))
    r['starts_at_ms'] = round(1000 * on / rate, 1)
    r['first_sample_db'], r['last_5ms_db'] = round(db(np.abs(x[0]).max()), 1), round(db(np.abs(x[-max(1, int(rate * .005)):]).max()), 1)
    e, dt = envelope(x, rate, 1)
    r['peak_at_ms'] = round(1000 * int(np.argmax(np.abs(x).max(1))) / rate, 1)
    e5, d5 = envelope(x, rate, 5)
    for k in (20, 40, 60):
        r['above_-%d_s' % k] = round(float((np.nonzero(e5 > pk * 10 ** (-k / 20))[0][-1] + 1) * d5) - on / rate, 3)
    o = on / rate

    def rms(a, b):
        s = x[int((o + a) * rate):int((o + b) * rate)]
        return db(np.sqrt((s ** 2).mean())) if len(s) else FLOOR
    first = rms(0, .010)
    r['first_10ms_vs_20_60ms_db'] = round(first - rms(.020, .060), 1)
    r['first_10ms_vs_100_200ms_db'] = round(first - rms(.100, .200), 1)
    s = np.abs(np.fft.rfft(x.mean(1) if x.shape[1] > 1 else x[:, 0], max(1 << (len(x)-1).bit_length(), 8192))) ** 2
    f = np.fft.rfftfreq(max(1 << (len(x)-1).bit_length(), 8192), 1 / rate)
    tot = s[(f > 20) & (f < 20000)].sum() + 1e-20
    r['bands_percent'] = {n: round(float(100 * s[(f >= a) & (f < b)].sum() / tot), 1) for n, a, b in BANDS}
    if x.shape[1] == 2:
        l, q = x.T
        d = math.sqrt(float((l ** 2).sum() * (q ** 2).sum())) or 1
        r['left_right_match'] = round(float((l * q).sum()) / d, 2)
        r['same_left_right'] = bool(np.abs(l - q).max() < 2 / 32768)
        r['mono_loss_db'] = round(db(np.sqrt((x.mean(1) ** 2).mean())) - db(np.sqrt((x ** 2).mean())), 1)
    w = min(len(x) // 4, int(.05 * rate))
    if w > 64:
        a, z = x[:w], x[-w:]
        r['seam_level_db'] = round(db(np.sqrt((a ** 2).mean())) - db(np.sqrt((z ** 2).mean())), 1)
        step = np.abs(np.diff(x, axis=0)).max(1)
        r['seam_jump_vs_normal'] = round(float(np.abs(x[0] - x[-1]).max() / (np.percentile(step, 99) + 1e-6)), 1)
    r.update({k: v for k, v in notes.items()})
    return r, x, rate, notes


def verdict(r, kind):
    """What to fix or look at. The limits are listening prompts, written down in references/measure-and-listen.md."""
    bad, look = [], []
    if r.get('silent'):
        return ['the file is silent'], look
    if r['rate'] < 32000: look.append('low sample rate, check delivery spec')
    if r['peak_db'] > 0: bad.append('over full scale on PCM export')
    if r['clipped_runs']: bad.append('clipped in %d places' % r['clipped_runs'])
    if r['true_peak_db'] > -0.9: look.append('true peak %.1f dB: leave 1 dB' % r['true_peak_db'])
    if r['dc_db'] > -40: bad.append('DC offset %.0f dB' % r['dc_db'])
    if r.get('same_left_right'): look.append('left and right are the same: mono in a stereo file, twice the memory')
    if r.get('mono_loss_db', 0) < -4.5: look.append('loses %.1f dB when folded to mono' % -r['mono_loss_db'])
    one = kind in ('shot', 'far', 'foley', 'impact', 'ui')
    if one and r['last_5ms_db'] > -50: look.append('energy in last 5 ms, inspect final sample and tail')
    if one and r['first_sample_db'] > -40: look.append('starts in the middle of a wave (%.0f dB)' % r['first_sample_db'])
    if one and r['starts_at_ms'] > 10: look.append('%.0f ms of silence in front: it will feel late' % r['starts_at_ms'])
    if kind == 'shot':
        if r['peak_at_ms'] - r['starts_at_ms'] > 15: look.append('loudest %.0f ms after the start: the crack is not the peak' % (r['peak_at_ms'] - r['starts_at_ms']))
        if r['first_10ms_vs_20_60ms_db'] < 6: look.append('the first hit is only %.1f dB over what follows: little punch' % r['first_10ms_vs_20_60ms_db'])
    if kind == 'ui' and r['length_s'] > 1.2: look.append('%.1f s is long for a cue that repeats' % r['length_s'])
    if kind in ('loop', 'music'):
        if kind == 'loop' and abs(r.get('seam_level_db', 0)) > 3: look.append('level jumps %.1f dB at the seam' % r['seam_level_db'])
        if r.get('seam_jump_vs_normal', 0) > 2: bad.append('the wave jumps at the seam: it will click')
    return bad, look


# ---- picture -------------------------------------------------------------------------------------------------------------
FONT_ROWS = {'0': '75557', '1': '26227', '2': '71747', '3': '71717', '4': '55711', '5': '74717', '6': '74757', '7': '71122', '8': '75757', '9': '75717', 'A': '75755', 'B': '65656', 'C': '74447', 'D': '65556', 'E': '74647', 'F': '74644',
    'G': '74557', 'H': '55755', 'I': '72227', 'J': '11157', 'K': '55655', 'L': '44447', 'M': '57755', 'N': '65555', 'O': '75557', 'P': '75744', 'Q': '75571', 'R': '75655', 'S': '74717', 'T': '72222', 'U': '55557', 'V': '55552', 'W': '55775',
    'X': '55255', 'Y': '55222', 'Z': '71247', '-': '00700', '.': '00002', '_': '00007', '/': '11244', ' ': '00000'}


def text(img, x, y, s, col, k=2):
    for c in s.upper():
        for j, row in enumerate(FONT_ROWS.get(c, '00700')):
            for i in range(3):
                if int(row) >> (2 - i) & 1:
                    img[y + j * k:y + j * k + k, x + i * k:x + i * k + k] = col
        x += 4 * k


def png(path, img):
    h, w, _ = img.shape
    raw = np.hstack([np.zeros((h, 1), np.uint8), img.reshape(h, -1)]).tobytes()
    ch = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw, 6)) + ch(b'IEND', b''))


def sheet(path, items, first=None):
    if first:
        items = [(r, x[:max(64, int(first * rate))], rate) for r, x, rate in items]
    W, WH, SH, GAP, L = 1500, 90, 170, 46, 60
    span = max(len(x) / rate for _, x, rate in items)
    img = np.full((len(items) * (WH + SH + GAP) + 24, W + L + 20, 3), (241, 235, 223), np.uint8)
    ink, stops = np.array((35, 25, 18)), np.array([(35, 25, 18), (92, 38, 92), (200, 70, 50), (255, 190, 60), (255, 252, 230)], float)
    tick = next(t for t in (.01, .02, .05, .1, .2, .5, 1, 2, 5, 10, 30, 60, 1e9) if span / t <= 14)
    fe = np.geomspace(40, 20000, SH + 1)
    for i, (r, x, rate) in enumerate(items):
        y0 = 10 + i * (WH + SH + GAP)
        bits = ['%.2f S' % r['length_s'], 'PEAK %.1f' % r['peak_db']] + ([] if r.get('silent') else ['LOUDEST 400 MS %.1f LUFS' % r['loudest_400ms_lufs'], '-40 DB AFTER %.2f S' % r['above_-40_s']])
        text(img, L, y0, r['file'][:60] + '   ' + '   '.join(bits), ink)
        y0 += 16
        m = x.mean(1)
        cols = max(1, int(W * len(x) / rate / span))
        idx = np.linspace(0, len(m), cols + 1).astype(int)
        for c in range(cols):
            s = m[idx[c]:max(idx[c] + 1, idx[c + 1])]
            a, b = int(WH / 2 * (1 - max(-1, min(1, s.max())))), int(WH / 2 * (1 - max(-1, min(1, s.min()))))
            img[y0 + a:y0 + min(WH, b + 1), L + c] = (120, 50, 120)
        n = 2048
        win = np.hanning(n)
        pad = np.pad(m, (n // 2, n))
        f = np.fft.rfftfreq(n, 1 / rate)
        at = (idx[:-1] + idx[1:]) // 2
        sp = np.zeros((cols, len(f)))
        for a in range(0, cols, 256):
            fr = np.stack([pad[t:t + n] for t in at[a:a + 256]]) * win
            sp[a:a + 256] = np.abs(np.fft.rfft(fr, axis=1)) / (n / 4)
        k = np.clip(np.searchsorted(f, np.sqrt(fe[:-1] * fe[1:])), 0, len(f) - 1)
        v = np.clip((20 * np.log10(sp[:, k] + 1e-9) + 96) / 90, 0, 1).T[::-1]
        v[(fe[:-1][::-1] > rate / 2)] = 0
        u = v * (len(stops) - 1)
        j = np.minimum(u.astype(int), len(stops) - 2)
        img[y0 + WH + 2:y0 + WH + 2 + SH, L:L + cols] = (stops[j] + (stops[j + 1] - stops[j]) * (u - j)[..., None]).astype(np.uint8)
        for hz in (100, 1000, 10000):
            yy = y0 + WH + 2 + int(SH * (1 - math.log(hz / 40) / math.log(500)))
            text(img, 8, yy - 5, {100: '100', 1000: '1K', 10000: '10K'}[hz], ink)
            img[yy, L - 8:L] = ink
        for t in range(int(span / tick) + 1):
            xx = L + int(W * t * tick / span)
            img[y0 + WH + SH + 2:y0 + WH + SH + 7, xx:xx + 2] = ink
            text(img, min(xx, W + L - 40), y0 + WH + SH + 10, ('%.2f' if tick < .1 else '%.1f') % (t * tick), ink)
    png(path, img)


def listen(path, items, limit=20.0, rate=24000, gap=.4):
    if not items or any(r.get('silent') or np.max(np.abs(x.mean(1)))<1e-4 for r,x,sr in items):
        raise SystemExit('A source is silent or cancels in mono. No listening copy written.')
    parts, t, order = [], 0.0, []
    for r, x, sr in items:
        room = limit - t - (gap if parts else 0)
        if room < .15:
            order.append('%s: no room left, not in this copy' % r['file']); continue
        if parts:
            parts.append(np.zeros(int(gap * rate))); t += gap
        m = resample(x.mean(1), sr, rate)[:int(room * rate)]
        if len(m) < len(x) / sr * rate - 2:
            n = min(len(m), int(.02 * rate)); m[-n:] *= np.linspace(1, 0, n)
        order.append('%5.2f to %5.2f s  %s' % (t, t + len(m) / rate, r['file']))
        parts.append(m); t += len(m) / rate
    y = np.concatenate(parts) if parts else np.zeros(0)
    if len(y) < .1 * rate or np.abs(y).max() < 1e-4:
        raise SystemExit('Nothing to hear: no listening copy written.')
    write_wav(path, y * min(1.,.88/np.abs(y).max()), rate)
    return order


def expand(names):
    """Windows leaves *.wav to the program."""
    return [f for n in names for f in (sorted(glob.glob(n)) if '*' in n else [n]) or [n]]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('files', nargs='+'); ap.add_argument('--as', dest='kind', choices=KINDS)
    for o in ('sheet', 'json', 'listen'): ap.add_argument('--' + o)
    ap.add_argument('--first', type=float); ap.add_argument('--force', action='store_true')
    a = ap.parse_args(); a.files = expand(a.files)
    src = {os.path.realpath(f) for f in a.files}
    outputs=[os.path.normcase(os.path.realpath(o)) for o in (a.sheet,a.json,a.listen) if o]
    if len(set(outputs))!=len(outputs): sys.exit('Use unique output paths.')
    for o in (a.sheet, a.json, a.listen):
        if o and os.path.normcase(os.path.realpath(o)) in {os.path.normcase(x) for x in src}: sys.exit('%s is one of the sounds. Choose another name.' % o)
        if o and os.path.exists(o) and not a.force: sys.exit('%s exists. Choose another name or add --force.' % o)
    items, out, wrong = [], [], 0
    for f in a.files:
        try:
            r, x, rate, _ = measure(f)
        except (OSError, ValueError, struct.error) as e:
            print('%s\n  NOT READ  %s' % (os.path.basename(f), e)); wrong += 1; continue
        bad, look = verdict(r, a.kind)
        wrong += bool(bad); r['fix'], r['look_at'] = bad, look
        items.append((r, x, rate)); out.append(r)
        print('%s\n  %s Hz  %s-bit  %d ch  %.3f s   peak %.1f dB (est. true %.1f)' % (r['file'], r['rate'], r['bits'], r['channels'], r['length_s'], r['peak_db'], r['true_peak_db']))
        if not r.get('silent'):
            print('  loudest 400 ms %.1f LUFS, whole %.1f   starts %.1f ms, loudest at %.1f ms   stays above -20/-40/-60 dB for %.2f/%.2f/%.2f s' % (r['loudest_400ms_lufs'], r['loudness_lufs'], r['starts_at_ms'], r['peak_at_ms'], r['above_-20_s'], r['above_-40_s'], r['above_-60_s']))
            print('  first 10 ms over 20-60 ms: %.1f dB, over 100-200 ms: %.1f dB   ' % (r['first_10ms_vs_20_60ms_db'], r['first_10ms_vs_100_200ms_db']) + '  '.join('%s %.0f%%' % kv for kv in r['bands_percent'].items()))
        for k in ('described as', 'extra chunks'):
            if r.get(k): print('  %s: %s' % (k, r[k] if isinstance(r[k], str) else ', '.join(r[k])))
        for t in bad: print('  FIX      ' + t)
        for t in look: print('  LOOK AT  ' + t)
    if len(items) > 1:
        l = [r['loudest_400ms_lufs'] for r, _, _ in items if not r.get('silent')]
        if l: print('\n%d files, loudest 400 ms from %.1f to %.1f LUFS: %.1f dB apart' % (len(items), min(l), max(l), max(l) - min(l)))
    if a.sheet and items: sheet(a.sheet, items, a.first); print('Picture: ' + a.sheet)
    if a.listen and (wrong or len(items)!=len(a.files)): sys.exit('Resolve all errors before making a listening copy')
    if a.listen and items:
        order = listen(a.listen, items); print('Listening copy: %s\n  ' % a.listen + '\n  '.join(order))
    if a.json: open(a.json, 'w', encoding='utf-8').write(json.dumps(out, indent=1))
    sys.exit(1 if wrong else 0)


if __name__ == '__main__':
    main()
