# Soviet Conscript · Source map and early case measurements

## Resume here

Start with the project handover. For Shamble Frontlines use `outputs/Docs/Characters/Conscript.md` and `outputs/Character/The Soviets/Conscript/Current/README.md`. Check for a newer revision on disk. [Runtime failures and measured improvements](conscript-runtime.md) cover the work through Run 20. The numbered trials below identify experiments. Their old folders have been retired.

**20 December 2026.** Mustafa requested Run 20 installation. A is the ordinary two-hand AMK-9 run with a dipping stock. B is a bowed one-hand low carry, used briefly after a quick rise and for every TYPE-69 run. Leave Low Carry and Original Only off in the saved defaults. Check the spawned override for TYPE-69. The fitted scene is `Current/Blender/Conscript.blend`. Edit the source and Wardrobe actions together. The five additional preview sets show evaluated gameplay poses. Use the Logic, Mesh and Clips guides to regenerate. The original CDX unit has a separate role.

**Earlier owner feedback.** Mustafa requested both carries, changed B’s brief to a low carry and requested more movement at the bottom of A’s stock. He liked the improvement after Run 10. Runs 03–07 were still awaiting review as individual looks. Later installation of an integrated version does not confer separate approval on those experiments.

## Early proof measurements

**Case values only.** Blender 5.2.3 LTS and Unreal Engine 5.9.0, build 61469031. Flat lane at 630 cm/s in the copied `Lvl_Design_01`. The paired traces use 330 ticks at 60 Hz. Tick 0 is Blender frame 1. Input starts at 24, full speed at 49, release at 252, travel stops at 270. A’s steady cycle is frames 99–204 with 205 repeating 99. B’s is 99–218 with 219 repeating 99. Compare the same phase when the durations differ. Proof camera at 1920 × 1080, 100%, 13° vertical. Use the project rules for the current camera.

### Playback, carry and ground

| Run and evidence | Comparable measurement | Earlier → later |
|---|---|---|
| 01 installed pose A → 01 proposed B | Six steps, same travel speed | 106 → 120 ticks, about 204 → 180 steps/min, 185.5 → 210 cm of travel per step |
| 01 A → 01 B | Pelvis-to-neck lean range, left hand fore–aft range | 16.0–20.4° → 10.0–15.1°, 12.9 → 33.8 cm |
| 01 A → 01 B | Peak low ball-joint displacement, separately peak 50 ms sole drift and steady floor penetration | 15.50 → 1.89 cm, 5.66 → 0.477 cm, 5.13 → 0.77 cm |
| 01 B → 02 B | Empty wrist and elbow reach behind actor origin | 24.0 → 8.6 cm and 25.9 → 17.0 cm |
| 01 holds reconstructed as Base → 02 Final | Gameplay ticks with non-hand rifle crossings | 330/330 → 0/330 for each. This test accepted hand penetration. |
| 02 → 03 | Mean steady forward displacement of rifle origin toward chest | A moved back 10.23 cm and upright B 6.23 cm. A projected 9.56° forward of vertical in profile. |
| 02 A → 03 A | Peak loaded sole travel over three 60 Hz intervals, lowest steady keyed vertex | 5.66 → 0.025 cm, −5.13 → +0.040 cm. Whole plant with roll reached 0.175 cm drift. Interpolation still reached −0.242 cm. |
| 03 B → 04 B | Mean pelvis-to-upper-spine lean, wrist height above mesh origin, rifle elevation in profile | 13.7 → 30.9°, 109.9 → 86.4 cm, 90° → 8.4–18.4° above horizontal. A change of direction requested by Mustafa. |
| 03 B → 04 B | Maximum absolute mean fore–aft patch travel over central 50 ms of nine steady supports | 0.477 → below 0.001 cm. Omits lateral drift, roll and transitions. |
| 04 B → 05 B | Frame 111 index tip across prop width, final surface tangent bend, adjacent triangle pairs | +1.65 → −1.98 cm, 52.6° → 76.2°, index/middle 20 → 0 and ring/little 19 → 0. These are mesh measurements. |
| 04 B → 05 B | Maximum horizontal centroid excursion per near-floor span including half-frames | Entry 34.19 → 0.0634 cm, braking 41.44 → 0.0942 cm. The new windows differ in duration. |

Run 05 B used each boot’s continuous windows of at least two samples within 1 cm of ground. Followed vertices within 0.5 cm of the lowest average height in each window and measured from the first centroid. The right caught ticks 39–44, the left planted at 258–265, the right caught at 265 and the left recovered by 276.

### Clothing, swing and stopping

| Run and evidence | Comparable measurement | Earlier → later |
|---|---|---|
| 01 installed → 01 weight-only control | Worst edge growth in 203 matched poses | +71.77 → +52.32 cm. Trouser hits 203 → 203, boot hits 108 → 111. Complete Dec 13 FBX gave +52.91 cm and 120 boot hits. |
| 03 raw → corrected | Keys with tested hem/leg intersections | A 229 → 0, B 227 → 0 out of 330 each. Self-contact and stretching require separate tests. |
| 05 B → 06 B | Rear point drop at movie 9.43–9.60 s, front path at 10.20 and 10.37 s | Drop 16.0 → 2.3 cm. Eight-edge path 62.10 / 52.55 → 65.12 / 65.12 cm. Hem width 59.8 / 47.6 → 41.8 / 40.5 cm. The original film was 04 B and 05 kept its coat. |
| 05 B → 06 B → 07 B, panel checks | Mean range across 31 waist-to-hem paths over 659 samples, area-weighted principal deviation against each neutral cut | 21.35 → 0.28 → 0.29 cm, 28.64% → 7.84% → 7.58%. Folds retain local shear. |
| 06 B → 07 B | 185 steady poses, belt to first row with at least 1 cm total projected trousers | Front 21.4 → 29.7 cm. Exposed projected thigh area fell 49% front and 41% profile. Native gameplay rays gave 61.37% fewer thigh pixels before shading. Four braking poses gained one pixel each. |
| 07 A → 08 A | Profile angle over three strides. First right stride, ticks 107–143, muzzle travel after subtracting chest translation | Fixed 80.5° → 77.0–82.9° above horizontal. Forward 3.2 → 10.2 cm, gameplay horizontal 3.7 → 11.4 px. Grip spacing held at 38.7 cm. |
| 08 A → 09 A | Frames 105–113 with 4.48 cm chest drop in both | Butt drop 2.31 → 7.17 cm. Relative to chest, 2.18 cm up → 2.69 cm down. Closest stock-to-coat gap elsewhere fell from 15.3 to 6.2 mm. |
| 09 A → 10 A | Sleeve or cuff crossings with body in reopened poses | Braking 14/36 → 0, stopped 119/119 → 0. Whole take 197/659 → 0. |
| 09 A → 10 A | Independent quarter sampling, release through final idle | 265/309 → 0. Revised right sleeve to hip minimum 3.28 mm and left hand to shoulder 3.11 mm. Rifle clear in 2,304 evaluations with two interpolation models. |

## Scope

The early study used a spawned arm layer, separate props and later animated surfaces with fitted garments and hands. A sequence alone could not reproduce those surfaces on the earlier skin. The later native build took a separate rig, mesh, motion and graph verification pass. For the installed state see the [delivery evidence](conscript-runtime.md).

Current limitations include a brief gap during the exchange, sleeve overlap near the chin wrap from some angles and the simplified rear sight. The installation tests used a single local pawn on level ground with scripted input. They did not cover real network play, crowd cost, arbitrary subframes, slopes, firing, trigger pull, all camera angles or simulated cloth.
