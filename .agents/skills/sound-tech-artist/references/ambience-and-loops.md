# Ambience and loops

Ambience says where you are and then gets out of the way of the guns. Make it from two parts and never from one long recording with everything in it:

1. **A bed**: a steady loop of 20 to 40 s with nothing in it that you would recognise the second time.
2. **Single sounds** that Unreal throws in at random moments and places: a gust, a dripping gutter, a loose shutter, a far train, crows, a distant shot. Five or six files, 1 to 5 s each.

## 1. A bed in code

Wind, rain, distant rumble, electrical hum and room tone can be made in code. Birds, crowds, water you stand beside and voices need recordings.

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

L = 24                                              # seconds in the loop
def slow(cycles, phase): return .5 + .5 * np.sin(2 * np.pi * (seconds(L + 2) * cycles / L + phase))
def wind(seed):                                      # three soft whistles over a low push, each breathing at its own pace
    r = rng(seed); y = .3 * band(noise(L + 2, r, -3), 70, 260) * (.6 + .4 * slow(2, r.uniform()))
    for f, c, a in ((290, 2, .5), (510, 3, .35), (880, 5, .16)):
        y += a * resonate(noise(L + 2, r, -3), f, 2.2) * slow(c, r.uniform()) ** 2
    return y
y = np.stack([wind(1), wind(2)], 1)                  # two different sides make it wide
save('SW_Test_Wind_Loop.wav', loop(y, L, 2), peak=-14, looped=True)

r = rng(8)                                           # rain: a wash plus drops
drop = lambda q: ring([(q.uniform(1400, 5200), .012, 1)], .02)
rain = np.stack([band(noise(L + 2, r), 1200, 9000) * .18 + scatter(drop, L + 2, 130, r) * .5 for _ in 'LR'], 1)
save('SW_Test_Rain_Loop.wav', loop(rain, L, 2), peak=-14, looped=True)

t = seconds(4)                                       # a transformer: 50 Hz and its family, whole cycles in 4 s
save('SW_Test_Hum_Loop.wav', sum(a * np.sin(2 * np.pi * f * t) for f, a in ((50, .2), (100, 1), (200, .5), (300, .45), (400, .2), (600, .25), (1200, .1))), peak=-20, looped=True)
```

## 2. The rules of a loop

- **The end runs into the start.** `loop()` blends the piece after the end into the beginning. For anything that rings or has a beat use `wrap()`, which adds the ringing past the end to the start.
- **Tones need whole cycles** inside the loop, or they click at the seam.
- **Breathing needs whole cycles too.** `slow()` above does that.
- **WAV, never MP3.** MP3 adds silence at both ends.
- **Check** with `sound_check.py --as loop`, then hear the seam three times in a row on the page with `--loop`. A clean seam in the numbers can still be a noticeable repeat.
- Loops get no fade: `looped=True`.

## 3. Its place in the mix

- The bed sits 25 to 30 dB under a close shot. If you notice it while standing still, it is about right. If you notice it while fighting, it is too loud.
- Leave 1 to 4 kHz thin: that is where footsteps and reloads live, and players need those.
- A stereo bed plays flat, without a place. A single sound is mono, so Unreal can put it somewhere.
- Indoors is mostly less: the outside bed duller and 10 dB down, plus a quiet room tone. The game knows "inside" by an Audio Volume tagged `Indoor`.
- Nothing in a bed may sound like a step, a reload or a vehicle. A player would turn round for it.

## 4. Echo of a place

`echo()` has `small`, `room`, `hall`, `street` and `field`. They are drawn from delay times (street: walls 6 to 35 m away; field: a treeline at 40 to 160 m) and are not measured places. A street in this game is mostly brick and 10 m wide or less, so its first echoes come early and hard. Pass your own dict to match a place, and keep the echoes of one place the same for every gun.
