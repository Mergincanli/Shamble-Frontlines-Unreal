# Guns, impacts and explosions

A shot is not one sound. It is four or five short ones that start within 40 ms of each other, plus an echo that belongs to the place and not to the gun. Build and keep them apart, so "more punch" changes one layer.

## 1. The layers of a shot

| Layer | Job | When | Where it sits |
|---|---|---|---|
| Crack | The hit you feel. Loudest moment of the file | 0 to 10 ms | 700 Hz to 12 kHz |
| Snap | Glues the crack to the body | 0 to 45 ms | 120 to 900 Hz |
| Boom | Size of the gun | After a dip, from about 50 ms | 60 Hz to 2.5 kHz |
| Thump | Weight, felt more than heard | With the boom | 45 to 120 Hz |
| Metal | Which gun it is: bolt, slide, ping | From 30 ms, quiet | 1.5 to 6 kHz |
| Echo | Where it is fired | From 40 ms (street) or 240 ms (field) | Its own file |

- **The dip makes the punch.** Let the sound fall for 15 to 25 ms after the crack, then bring the boom in. If the boom starts at full level under the crack, the shot turns into one long push.
- **The body is noise.** A falling sine alone sounds like a kick drum, however loud. Keep it under the noise.
- **Punch and loudness pull against each other.** More limiter makes a louder file and a flatter hit. Stop where the first 10 ms falls under 6 dB over what follows.

Mustafa's reference is the Springfield in Medal of Honor: Allied Assault: a sharp crack, a heavy thump, an echo that changes with the space. Learn from how it is built. Copy nothing out of a game.

## 2. A shot in code

This recipe was tuned on numbers, against real shots (section 3). Nobody has judged it by ear yet. A clean recording in place of `crack` and `boom` beats it; then keep the dip, the thump and the echo from here.

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

def shot(seed, body=.35, weight=0, dip=.018):
    r = rng(seed); n = body + .15; late = ((0, .05), (dip, .12), (dip + .03, 1), (n, 1))
    return dict(
        crack=(drive(band(noise(.05, r), 700, 12000) * decay(.05, .030, .0002), 10), 0, 0),
        snap=(drive(band(noise(.06, r, -3), 120, 900) * decay(.06, .045, .0004), 8), 0, -3),
        boom=(drive(band(noise(n, r, -2), 60, 2500) * curve(n, *late) * decay(n, body * 1.3), 8), 0, weight - 5),
        thump=(sweep(120, 46, n, 5) * curve(n, *late) * decay(n, body * .9, .001), 0, weight - 9),
        metal=(ring([(1840, .07, .5), (2710, .06, .4), (4350, .04, .3)], .12, r, .03), .03, -26))

rifle = save('SW_Test_Shot_Dry_01.wav', shot(1), squash=3)                                    # medium rifle, no place yet
smg = save('SW_TestSmg_Shot_Dry_01.wav', shot(3, body=.16, weight=3, dip=.010), squash=3)
street = echo(rifle, 'street', rng(11))                                                        # the place, its own file
save('SW_Test_Echo_Street_01.wav', street, peak=-8, out=.3)
near = save('SW_Test_Shot_Near_Outdoor_01.wav', dict(shot=(rifle, 0, 0), echo=(street, 0, 0)), out=.3)
save('SW_Test_Shot_Near_Indoor_01.wav', dict(shot=(rifle, 0, 0), room=(echo(rifle, 'room', rng(21)), 0, 0)), out=.1)
far = distance(rifle, 50, rng(12))
save('SW_Test_Shot_Far_Outdoor_01.wav', dict(shot=(far, 0, 0), echo=(echo(far, 'street', rng(13)), 0, 5)), out=.3, loud=loudest(near))
```

| To get | Change |
|---|---|
| A bigger gun | `body` .55, `dip` .022, `weight` -2, thump sweep 90 to 38 |
| A sharper gun | crack 1,000 to 14,000 Hz, `weight` -3 |
| A rougher, wider shotgun | `drive` 14 on the boom, boom band up to 4,000 Hz, `weight` -5 |
| A dry pistol snap | `body` .12, `weight` -3, thump out |
| Another take | Another seed, and `pitch(x, ±1.5)` on the boom |

### Indoors

A dry shot is a building block and not something to deliver: alone it sounds as if somebody cut the tape. That is what Mustafa heard in the first indoor files, which were outdoor shots with a fast fade over them. A shot indoors keeps its hit and then lets a short, gentle room die out evenly.

From a recording that has the outdoor echo in it, keep the hit, fade that echo out softly and put the room under the fade:

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

x = load('SW_Test_Shot_Near_Outdoor_01.wav')
hit = fade(pad(x, .16 + .22), .22)                   # keep .16 s, fade over .22 s; revolver .08, shotgun .22
save('SW_Test_Shot_Near_Indoor_02.wav', dict(shot=(hit, 0, 0), room=(echo(hit, 'room', rng(21)), 0, 0)), out=.1)
save('SW_Test_Shot_Far_Indoor_02.wav', dict(shot=(hit, 0, 0), room=(low(echo(hit, 'room', rng(21)), 2500), 0, 0)), out=.1)   # use the 50 m file as x here
```

- `echo()` has three sizes: `small`, `room` and `hall`. Use one for all guns, so they are fired in the same place. Which one is Mustafa's pick by ear.
- `sound_check.py` reports a shot that falls more than 18 dB in 0.1 s. His cut files fall 21 to 26, the good ones 6 to 11.

## 3. What the present shots measure

From Mustafa's files, 23 December 2026, by `sound_check.py`. Outdoor files, stereo, echo included. The game plays each gun at its file's own loudness: `GainDb` is still 0 everywhere.

| Gun | First 10 ms over 20 to 60 ms | Loudest 400 ms |
|---|---|---|
| TYPE-69 (SMG) | 8.2 dB | -17.9 LUFS |
| M1 Garand | 3.1 dB | -15.0 LUFS |
| SWM29 (revolver) | 3.2 dB | -17.6 LUFS |
| Nambu14 | 1.5 dB | -18.6 LUFS |
| AMK-9 | 1.3 dB | -10.6 LUFS |
| SP-70 | -0.6 dB | -14.4 LUFS |

- Only the SMG hits first and then lets go. The rest arrive as one block, so punch is where a new version can win.
- The heavy revolver is 1 dB over the small pistol and 7 dB under the AMK-9. Put a new gun in its place in the row: pistols, SMG, rifles, shotgun, revolver, anti-tank rifle.
- Their energy lies 35 to 52% in 60 to 250 Hz, 15 to 28% in 250 Hz to 1 kHz, 13 to 30% in 1 to 4 kHz and 4 to 11% above. A shot far outside that will sound thin or like a drum.
- These are stereo files with their echo. The rifle from the recipe reads 5 dB quieter dry and in mono than outdoors in stereo: 3 dB of that is the mono, 2 dB the echo. Compare like with like.

## 4. Guns that fire fast

- Three takes at least, from different seeds or recordings. One take repeated ten times a second becomes a buzz.
- The shot has to be 20 dB down before the next one starts: 0.1 s for the TYPE-69.
- One echo after the burst, or a short one per shot. A long echo on every shot piles up into a roar.
- Test it as it plays: `listening_page.py` with `--every 0.1`.

## 5. Casings, clicks and hits

A struck thing is `ring`: a few inharmonic tones that die at their own speed. Small and thin is high and short, big and heavy is low and long. Higher tones die first.

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

brass = [(3150, .16, 1), (5230, .12, .7), (7900, .08, .5), (11200, .05, .3)]
def bounce(seed, modes=brass):                       # a case that lands and hops three times, closer each time
    r = rng(seed); out = {}; at = 0.0; gap = r.uniform(.09, .13)
    for i in range(4):
        hit = ring(modes, .22, r, .02) + .3 * high(noise(.22, r), 4000) * decay(.22, .012)
        out['hop%d' % i] = (hit, at, -5 * i); at += gap; gap *= .62
    return out
save('SW_Test_Casing_01.wav', bounce(1), peak=-9, out=.05)

r = rng(5)                                           # a bullet in brick: knock, crumble, a little dust
save('SW_Test_ImpactBrick_01.wav', dict(
    knock=(drive(band(noise(.08, r, -3), 180, 2500) * decay(.08, .06), 10), 0, 0),
    crumble=(scatter(lambda q: ring([(q.uniform(900, 4200), .02, 1)], .03), .35, 170, r, lambda p: (1 - p) ** 2), .015, -8),
    dust=(band(noise(.4, r, -3), 400, 3000) * decay(.4, .35, .03), .01, -20)), peak=-6)
```

| Hit on | Knock | What follows |
|---|---|---|
| Stone, brick | 180 to 2,500 Hz, dry | Crumbs, 0.3 s |
| Wood | 150 to 900 Hz, `ring` at 210, 480 and 900 Hz, T60 .08 | Splinters, few |
| Metal plate | Short crack | `ring` with 5 to 7 tones from 300 Hz, T60 .4 to 1.2 |
| Soil | 80 to 500 Hz, soft | Falling grains, 0.4 s |
| Body, cloth | 100 to 700 Hz, no ring, no highs | Nothing. Keep it plain, not wet |

A hit that damages someone and a hit on a wall must differ in the first 50 ms. That is information, not decoration.

## 6. Explosions

The picture leads. The big blast runs boom, thick smoke, burning holes, scraps, gone; its timing is in `vfx-tech-artist/references/comic-blasts.md`. Give each stage its own layer and start it on the same frame as the picture:

```python
import sys; sys.path.insert(0, r'<skill folder>\scripts')
from soundkit import *

def blast(seed):
    r = rng(seed); late = ((0, .1), (.03, .15), (.07, 1), (1, 1))
    crumb = lambda q: ring([(q.uniform(500, 2600), .03, 1)], .05)
    spark = lambda q: ring([(q.uniform(2200, 7000), .006, 1)], .01)
    return dict(
        crack=(drive(band(noise(.09, r), 500, 10000) * decay(.09, .06, .0002), 12), 0, 0),
        boom=(drive(band(noise(1, r, -2.5), 45, 1800) * curve(1, *late) * decay(1, .8), 10), 0, -1),
        thump=(sweep(92, 32, 1, 5) * curve(1, *late) * decay(1, .7), 0, -6),
        roll=(band(noise(1, r, -4), 90, 900) * curve(1, (0, 0), (.25, 1), (1, 0)), .20, -9),       # the fire, under thick smoke
        burn=(scatter(spark, .7, 130, r, lambda p: 1 - p), .50, -15),                               # holes burning through
        debris=(scatter(crumb, .9, 60, r, lambda p: (1 - p) ** 2), .35, -12))                       # what comes down
save('SW_Test_Blast_01.wav', blast(1), squash=3, out=.1)
```

Set the start times from the picture's timing sheet, frame by frame. The echo is its own file here too. In a full match people hear the first 150 ms; the rest is often covered or cut, so spend the effort there.

## 7. Vehicle weapons

The Hornet fires a shell on a tap and a beam while held. A beam is three files: a start of 0.1 to 0.2 s, a loop of 1 to 2 s that joins cleanly, an end. Vehicle weapons sit a step lower in pitch than any hand gun, so a player hears the class before the direction.
