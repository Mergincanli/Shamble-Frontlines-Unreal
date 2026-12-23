# Movement, handling and machines

These sounds play thousands of times a match. They carry information (who, where, on what, how heavy) and must not tire. Plain and quiet beats impressive.

## 1. Footsteps

Two contacts, heel and toe, 50 to 90 ms apart at a walk and almost together at a run. The surface decides the sound, the boot only the weight.

| Surface | Heel | Texture |
|---|---|---|
| Paving, stone | Short knock at 150 to 900 Hz with a hard edge | Little grit |
| Soil, grass | Soft push at 70 to 400 Hz | Low rustle, 0.1 s |
| Gravel, rubble | Knock almost hidden | `scatter` 1.5 to 6 kHz, 200 to 300 grains a second |
| Wood | `ring` at 110, 240 and 430 Hz, T60 .08 | A creak now and then, as a separate file |
| Metal | `ring` from 350 Hz, T60 .15 to .3 | None |

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

def step(seed, grit=.35, heavy=0):
    r = rng(seed); g = r.uniform(.055, .075); layers = {}
    for name, at, d in (('heel', 0, 0), ('toe', g, -5)):
        layers[name] = (band(noise(.09, r, -1), 200, 1500) * decay(.09, .06, .0008), at, d)
        layers[name + '_edge'] = (band(noise(.02, r), 1800, 7000) * decay(.02, .010), at, d - 9)
        layers[name + '_weight'] = (sweep(105, 62, .07) * decay(.07, .05, .003), at, d - 13 + heavy)
        layers[name + '_grit'] = (scatter(lambda q: ring([(q.uniform(1800, 6500), .010, 1)], .015), .10, 240 * grit, r, lambda p: 1 - p), at + .004, d - 12)
    return layers
for i in range(1, 7): save('SW_Test_Step_Stone_%02d.wav' % i, step(i), peak=-6, loud=-31 - (i % 3) * .5)
```

- **Six takes per surface** as a start, four at least. Left and right come from the same set.
- **Even them out** within 1 to 2 dB of each other with `loud=`, or one take stands out as a limp. The same peak is not the same loudness.
- **Up to 48 soldiers walk.** One mono file per step, under 0.3 s, no echo in it. Before you make a full set, check which surfaces the game can tell apart. The docs name no footstep system yet.
- An enemy's steps are worth more to a player than his own. Offer own steps quieter, never enemy steps hidden.

## 2. Cloth, gear, reloads

Cloth and hands are the weakest thing to make in code: it comes out as hiss. Use a recording. A phone close to a jacket, a belt, a door lock or a stapler in a quiet room is good enough. Ask Mustafa for one take of ten movements with a second of silence between them, then cut and clean it here.

A reload is separate pieces on the reload's clock: start, each round or shell, end. One file per piece, because the reload can be quickened or cut off.

- The first 10 ms of a piece is the moment the hand arrives. No silence in front.
- A piece fits between its events. In the SP-70 a shell goes in every 0.5 s. Read the current times in `docs/sound/SOUND.md`.
- Three takes of what repeats, one of what happens once.
- The end piece says "ready". Make it the clearest of the row, because it tells the player he can fire again.
- There is no pump sound after an SP-70 shot, on purpose.

## 3. Machines

A machine is a few loops that the game turns up and down, plus short sounds for the moments. The characters below are first ideas from how the vehicles look; Mustafa has not described their sound.

| Vehicle | Idle and move | Moments |
|---|---|---|
| Hornet: one wheel, light, a little goofy | Electric whine over a rolling tyre. Two loops: motor, wheel | Lean and brake, start, stop, park |
| Leaper: walking hull with blades, heavy | Hydraulic hiss, low motor | One foot set down (metal and stone), leap off, landing thud |

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

r = rng(4); L = 3.0; t = seconds(L)                  # motor: whole turns inside 3 s, so it joins by itself
f = 140; wob = 1 + .004 * np.sin(2 * np.pi * t * 2 / L)
whine = sum(a * np.sin(2 * np.pi * f * k * t + .3 * k * np.sin(2 * np.pi * t * 2 / L)) for k, a in ((1, .5), (2, .8), (3, .35), (8, .5), (9, .35), (16, .3)))
hiss = loop(band(noise(L + .5, r, -3), 900, 5000), L, .5) * (1 + .25 * np.sin(2 * np.pi * t * 10))
save('SW_Test_Motor_Loop.wav', dict(whine=(drive(whine / 3, 6) * wob, 0, 0), hiss=(hiss, 0, -16)), peak=-12, looped=True)
```

- **Loops hold one speed.** Unreal changes pitch and volume with the speed; a loop with its own speeding up fights that. Three loops (slow, middle, fast) blend better than one stretched over a wide range: past about half an octave up or down a pitch shift starts to sound like a toy.
- **Two or three seconds** hides the repeat only if nothing in it stands out. No single squeak in a loop: squeaks are separate files on a random timer.
- A foot landing goes with the foot on screen. Write down which frame it belongs to.
- The landing of a leap and the shove belong to the hardest hits in the game. No sound comes before a leap lands: "You just see him leap in", Mustafa said, so an early warning needs his yes.
