# Notifications and music

## 1. What a cue has to do

A cue tells the player one thing without looking. Three questions before you make one: what does he need to know, how often will he hear it, and what will play over it?

| Kind | Length | Shape |
|---|---|---|
| Click, hover | 20 to 60 ms | One dull tick, no pitch |
| Confirm, bought, ready | 0.15 to 0.4 s | Two notes going up |
| Refused, not enough money | 0.15 to 0.3 s | One low note twice, or two going down. Not a buzzer |
| Money in | 0.1 to 0.3 s | Small and bright, several takes: it comes often |
| Warning: base hit, harvester under attack | 0.5 to 1 s | Rhythm carries it, repeated once |
| Team event: tech level, building lost, a team knocked out | 1 to 2.5 s | A short musical phrase, one per team mood |

- **Meaning by shape.** Up is good, down is bad, repeated is urgent. Keep that the same everywhere.
- **Family.** All cues share one instrument and one scale, so they read as one game and never clash with each other.
- **Heard over guns.** Shots fill 60 Hz to 1 kHz. A cue lives at 800 Hz to 4 kHz with a clear start.
- **Soft for what comes often.** The more often it plays, the shorter, quieter and duller.
- Mono, dry, no echo. It plays in the player's head and not in the world.

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

bell_ = ((1, 1), (2.76, .35), (5.4, .12))            # struck metal, small
wood_ = ((1, 1), (3.9, .5), (9.2, .1))             # marimba-like
def note(f, s, body=bell_, hit=.0015, seed=1):
    r = rng(seed); x = sum(a * tone(f * m, s) * decay(s, s * .9 / m ** .5, hit) for m, a in body)
    return x + .08 * high(noise(s, r), 3500) * decay(s, .008)
E5, A5, C6 = 659.26, 880.0, 1046.5
save('SW_Test_UI_Ready_01.wav', dict(first=(note(A5, .16), 0, -3), second=(note(1318.5, .34), .08, 0)), peak=-9)
save('SW_Test_UI_Refused_01.wav', dict(first=(note(440, .12, wood_), 0, 0), second=(note(369.99, .18, wood_), .11, -1)), peak=-9)
save('SW_Test_UI_Money_01.wav', note(C6 * 1.5, .12, wood_), peak=-12)
```

## 2. Music: ask first

Mustafa has not chosen a direction. Before the first bar, ask for one or two tracks he likes and the moment it plays (menu, the last minutes, a team knocked out). The look borrows from XIII, Red Alert 3 and Hi-Fi Rush; that is a hint for a first sketch and not his decision about music. Take tempo, instruments and energy from a reference. Never its melody.

What works in code, honestly:

| Works | Needs something else |
|---|---|
| Drums, bass, pulses, drones, risers, stingers, gritty synth | Strings, brass, choir, guitar and anything that should sound played by a person |

For real instruments there are three ways. Say which one you used:
- a SoundFont played with `tinysoundfont` or `pyfluidsynth` (a download, so ask first, and check the SoundFont's licence);
- single CC0 recordings of notes, played by your script;
- **a MIDI file** beside the sketch, so Mustafa can play it with better instruments in his own music program or hand it to a musician. Offer this for anything longer than a stinger.

## 3. Music that follows the game

Build a track as layers of the same length that play together: drums, bass, chords, lead. The game turns layers up when the fight gets hot, and nothing has to restart.

- **The tempo decides if it loops.** At 48 kHz a beat must be a whole number of samples: 75, 80, 90, 96, 100, 120, 125, 128, 144, 150 or 160 BPM. `beat()` refuses the others.
- **Whole bars**, 8 or 16 of them, and `wrap()` so the ringing of the last bar lies over the first.
- **Every layer is one file** of exactly the same length, with one shared volume setting, so together they stay under -1 dB.
- **A stinger** (tech level, team out) starts on any beat. Same key as the track, 1 to 3 s.

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

B = beat(120); bars = 4; T = bars * 4 * B; r = rng(3)
hz = lambda midi: 440 * 2 ** ((midi - 69) / 12)
def place(events):                                   # (beat, sound, dB) -> one loop that keeps its ringing
    n = int((T + 2) * SR); y = np.zeros(n)
    for b, x, d in events:
        i = int(round(b * B * SR)); x = x[:n - i]; y[i:i + len(x)] += x * gain(d)
    return wrap(y, T)
kick = sweep(150, 46, .28, 7) * decay(.28, .26, .001)
snare = (2 * band(noise(.2, r), 900, 9000) + .25 * tone(190, .2)) * decay(.2, .16, .001)
hat = high(noise(.05, r), 7500) * decay(.05, .04)
def bass(m, s): return low(drive(sum(np.sin(2 * np.pi * hz(m) * k * seconds(s)) / k for k in range(1, 12)) * decay(s, s * 2, .004), 6), 1400)
drums = place([(b, kick, -4) for b in range(0, 16, 2)] + [(b, snare, 0) for b in range(1, 16, 2)] + [(b / 2, hat, -4 if b % 2 else -8) for b in range(32)])
low_ = place([(i * .5, fade(bass(m, .24), .02), -13) for i, m in enumerate(([33] * 6 + [36, 38]) * 4)])
top = max(np.abs(drums + low_).max(), 1e-6)          # one setting for all layers
for name, x in (('Drums', drums), ('Bass', low_)): save('SW_Test_Music_Fight_%s_Loop.wav' % name, x, peak=20 * np.log10(np.abs(x).max() / top) - 1.7, looped=True)
```

This is a frame to hang music on, not a track. Deliver a mixed version for the page as well, so Mustafa hears the whole and not the parts.
