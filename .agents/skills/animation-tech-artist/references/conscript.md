# Soviet Conscript · worked example, 16–18 December 2026

## Resume here

Start at `D:\ChetGTP\outputs\Character`. Paths here and in the failure histories are relative to that directory. Check for newer work first. Read the selected run’s `README.md`, `Review.html` and the specific evidence below. The 18 December handover linked `Docs\Blender Modeler V1\Links\ArtHandover.html` under outputs when its main visual index was absent.

- **Paired local proof on 18 December 2026** — `Run_10/Blender/Conscript_Run_10.blend`, `Run_10/Review.html` and `Run_10/Views/Conscript_Two_Runs.mp4`. Take A is the quick two-hand carry with Run 08 swing, Run 09 dip and Run 10 sleeve fit. Take B is the bowed low carry from Run 04 with Run 05 fingers and footwork, Run 06 drape and Run 07 coverage. Keep the unrequested take intact. The upright one-hand B still exists in Run 03.
- **Owner judgment** — Mustafa wanted both the quick two-handed and longer one-handed options. He redirected B to a low carry and later wanted A’s lower grip to dip. He liked the improvement and said “Looks good” after Run 10. **Runs 03–07 await Mustafa’s review.** Feedback on drafts is recorded. Final approval of these looks is unconfirmed. Treat them as methods and measurements. Favorable comments and requests to proceed with another revision do not authorize a rollout. No variant was installed by this work.
- **Editing** — Use the separate actions and Character and Prop slots. Check `Copy Transforms` at both wrists of A and the holding wrist of low B. The visible hands replace masked originals. The lower coat has per-frame shapes. Run 10 adds 113 sleeve shapes at frames 1–38 and 256–330. Mute only the sleeve fit channels in `A • Coat motion` to inspect the prior fit. Keep B’s `Cloth/B_cut.npy` with its matching correction. Read scripts as recipes. Several write to fixed filenames or use shared buffers. Never run them against a preserved take in place.

## What was measured

**Case values only.** Blender 5.2.3 LTS and Unreal Engine 5.9.0, build 61469031. Flat lane at 630 cm/s in the copied `Lvl_Design_01`. The paired traces use 330 ticks at 60 Hz. Tick 0 is Blender frame 1. Input starts at 24, full speed at 49, release at 252, travel stops at 270. A’s steady cycle is frames 99–204 with 205 repeating 99. B’s is 99–218 with 219 repeating 99. Compare the same phase when the durations differ. Proof camera at 1920 × 1080, 100%, 13° vertical. Use the project rules for the current camera.

### Playback, carry and ground

| Run and evidence | Comparable measurement | Earlier → later |
|---|---|---|
| 01 installed pose A → 01 proposed B, `Run_01/UEChecks/Pair2/evidence.json` | Six steps, same travel speed | 106 → 120 ticks, about 204 → 180 steps/min, 185.5 → 210 cm of travel per step |
| 01 A → 01 B, `Run_01/UEChecks/Pair2` gameplay metrics | Pelvis-to-neck lean range, left hand fore–aft range | 16.0–20.4° → 10.0–15.1°, 12.9 → 33.8 cm |
| 01 A → 01 B, `Run_01/README.md` and `Run_01/UEChecks/Pair2/Soles.json` | Peak low ball-joint displacement, separately peak 50 ms sole drift and steady floor penetration | 15.50 → 1.89 cm, 5.66 → 0.477 cm, 5.13 → 0.77 cm |
| 01 B → 02 B, `Run_02/README.md` | Empty wrist and elbow reach behind actor origin | 24.0 → 8.6 cm and 25.9 → 17.0 cm |
| 01 holds reconstructed as Base → 02 Final, `Run_02/QA/verification.json` | Gameplay ticks with non-hand rifle crossings | 330/330 → 0/330 for each. This test accepted hand penetration. |
| 02 → 03, `Run_03/README.md` | Mean steady forward displacement of rifle origin toward chest | A moved back 10.23 cm and upright B 6.23 cm. A projected 9.56° forward of vertical in profile. |
| 02 A → 03 A, `Run_03/Feet/README.md` | Peak loaded sole travel over three 60 Hz intervals, lowest steady keyed vertex | 5.66 → 0.025 cm, −5.13 → +0.040 cm. Whole plant with roll reached 0.175 cm drift. Interpolation still reached −0.242 cm. |
| 03 B → 04 B, `Run_04/README.md` | Mean pelvis-to-upper-spine lean, wrist height above mesh origin, rifle elevation in profile | 13.7 → 30.9°, 109.9 → 86.4 cm, 90° → 8.4–18.4° above horizontal. A change of direction requested by Mustafa. |
| 03 B → 04 B, `Run_04/Feet/README.md` | Maximum absolute mean fore–aft patch travel over central 50 ms of nine steady supports | 0.477 → below 0.001 cm. Omits lateral drift, roll and transitions. |
| 04 B → 05 B, `Run_05/Blender/Work/PreviousGrip.json` and `Run_05/Blender/Grip.json` | Frame 111 index tip across prop width, final surface tangent bend, adjacent triangle pairs | +1.65 → −1.98 cm, 52.6° → 76.2°, index/middle 20 → 0 and ring/little 19 → 0. These are mesh measurements. |
| 04 B → 05 B, `Run_05/Feet/README.md` | Maximum horizontal centroid excursion per near-floor span including half-frames | Entry 34.19 → 0.0634 cm, braking 41.44 → 0.0942 cm. The new windows differ in duration. |

Run 05 B used each boot’s continuous windows of at least two samples within 1 cm of ground. Followed vertices within 0.5 cm of the lowest average height in each window and measured from the first centroid. The right caught ticks 39–44, the left planted at 258–265, the right caught at 265 and the left recovered by 276. `Run_05/Feet/Contact_windows.json` and `Run_05/Views/Footwork.mp4` preserve both the test and the fixed view.

### Clothing, swing and stopping

| Run and evidence | Comparable measurement | Earlier → later |
|---|---|---|
| 01 installed → 01 weight-only control, `Run_01/CoatCheck/README.md` | Worst edge growth in 203 matched poses | +71.77 → +52.32 cm. Trouser hits 203 → 203, boot hits 108 → 111. Complete Dec 13 FBX gave +52.91 cm and 120 boot hits. |
| 03 raw → corrected, `Run_03/Cloth/A_qa.json` and `Run_03/Cloth/B_qa.json` | Keys with tested hem/leg intersections | A 229 → 0, B 227 → 0 out of 330 each. Self-contact and stretching require separate tests. |
| 05 B → 06 B, `Run_06/QA/Measured.json` | Rear point drop at movie 9.43–9.60 s, front path at 10.20 and 10.37 s | Drop 16.0 → 2.3 cm. Eight-edge path 62.10 / 52.55 → 65.12 / 65.12 cm. Hem width 59.8 / 47.6 → 41.8 / 40.5 cm. The original film was 04 B and 05 kept its coat. |
| 05 B → 06 B → 07 B, respective `Blender/README.md` reports under Run 06 and 07 | Mean range across 31 waist-to-hem paths over 659 samples, area-weighted principal deviation against each neutral cut | 21.35 → 0.28 → 0.29 cm, 28.64% → 7.84% → 7.58%. Folds retain local shear. |
| 06 B → 07 B, `Run_07/Coverage/README.md` and `Run_07/README.md` | 185 steady poses, belt to first row with at least 1 cm total projected trousers | Front 21.4 → 29.7 cm. Exposed projected thigh area fell 49% front and 41% profile. Native gameplay rays gave 61.37% fewer thigh pixels before shading. Four braking poses gained one pixel each. |
| 07 A → 08 A, `Run_08/Blender/Motion.json` and `Run_08/README.md` | Profile angle over three strides. First right stride, ticks 107–143, muzzle travel after subtracting chest translation | Fixed 80.5° → 77.0–82.9° above horizontal. Forward 3.2 → 10.2 cm, gameplay horizontal 3.7 → 11.4 px. Grip spacing held at 38.7 cm. |
| 08 A → 09 A, `Run_09/Blender/README.md` and `Run_09/Clearance/README.md` | Frames 105–113 with 4.48 cm chest drop in both | Butt drop 2.31 → 7.17 cm. Relative to chest, 2.18 cm up → 2.69 cm down. Closest stock-to-coat gap elsewhere fell from 15.3 to 6.2 mm. |
| 09 A → 10 A, `Run_10/Blender/README.md` | Sleeve or cuff crossings with body in reopened poses | Braking 14/36 → 0, stopped 119/119 → 0. Whole take 197/659 → 0. |
| 09 A → 10 A, `Run_10/Clearance/README.md` | Independent quarter sampling, release through final idle | 265/309 → 0. Revised right sleeve to hip minimum 3.28 mm and left hand to shoulder 3.11 mm. Rifle clear in 2,304 evaluations with two interpolation models. |

## What the proof cannot establish

Run 01 B needed a preview arm layer on the spawned copy. Run 02’s two unassigned AnimSequences contain the body with solved arms and a closing key. The separate visual weapon is absent from those sequences. Runs 03–10 use animated surfaces, including replacement hand geometry and garment corrections. The films replay motion in the copied map. The accompanying Geometry Caches play surfaces in place. A bare production sequence cannot reproduce those changes on the old skin.

No revised run was integrated into the newer live graph. The player and weapon Blueprints changed separately. Runtime cloth, production state transitions, other stances, aiming or firing with the new holds, turns, other travel directions, slopes, networking, other meshes and crowd cost remain unverified. Headless cache checks did not assess standalone viewer shading. A retains the subframe boot dip and internal elbow folds. A’s lower coat still derives from Run 03. The later fixed-cut and coverage tests on B cannot certify A. The opening can conceal the raised knee on B. No claim of perfect fabric or clearance under arbitrary playback.
