# The Hornet: the Empire's one-wheeler

Written 14 December 2026, 22:30, by the Unreal Assistant (Claude). Every number here was read from the assets or measured in Play that evening.

Astra's delivery is in `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`: START_HERE.txt, HANDOFF.md, Hornet_Bones.md and Review/FBX_Report.md.

## In short

| What | Where |
| --- | --- |
| The mesh | [SK_Hornet](unreal-asset:/Game/Shamble/Vehicles/Empire/Hornet/SK_Hornet.SK_Hornet): four levels, one skeleton (`SK_Hornet_Skeleton`), one slot |
| The material | `M_Hornet` (lit master) and `MI_Hornet_Empire` |
| The textures | `T_Hornet_BC`, `T_Hornet_ID`, `T_Hornet_ART`, `T_Hornet_N` (4096 masters shown at 2048) |
| The vehicle | [BP_Hornet](unreal-asset:/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.BP_Hornet): get in, drive, aim, fire, get out |
| The animation | [ABP_Hornet](unreal-asset:/Game/Shamble/Vehicles/Empire/Hornet/ABP_Hornet.ABP_Hornet): wheel, lean, gun turn and gun nod, all procedural |
| Test pieces | `Lvl_Design_01`, folder `Vehicles/Hornet` (was `Targets/Hornet`): `Hornet_Test`, four dummies, a 15 cm curb, a 55 cm step. On 15 Dec 2026 the whole group moved by (+2300, +5000) to the vehicle spot next to House A; `Hornet_Test` is now at (−1200, 3000). Positions further down are the old ones (LEVEL_DESIGN_01.md, "The vehicle spot") |
| Keys | E in and out. Driving: W forward, S brake then reverse, A and D turn. Left mouse: tap for pellets, hold for the slug |
| Cost | About 0.5 ms a frame for one Hornet driving and firing |
| Pictures | [hornet/](hornet/) |
| Scripts and graphs as text | [tools/hornet_1214/](tools/hornet_1214/) |

**All folders are under `/Game/Shamble/Vehicles/Empire/Hornet`.**

**Your decisions from Part 1** are in section 2. Until you choose, the Hornet uses stencil 2 and 2048 textures.

## 1. Import

### The mesh

- **The file:** `SK_Hornet_LOD0.fbx`, imported through Interchange as a skeletal mesh.
  - Scale 1; the file's normals and tangents.
  - No animation, no physics asset, no material or texture made by the importer, Nanite off.
  - Renamed afterwards from `SK_Hornet_LOD0` to `SK_Hornet`, and its skeleton to `SK_Hornet_Skeleton`.
- **The lower levels:** `SK_Hornet_LOD1.fbx` to `SK_Hornet_LOD3.fbx` were imported as custom levels 1 to 3 of the same mesh. They share the skeleton and the one slot, `M_Hornet_Empire`, which holds `MI_Hornet_Empire`.
- **Checked after import:**

| Check | Expected (Astra) | Found |
| --- | --- | --- |
| Size | 305.13 × 100.80 × 305.60 cm | 305.13 × 100.80 × 305.60 cm |
| Facing, pivot | +X forward, ground pivot at 0 | +X forward; the bounds run from x −144.6 to +160.5, y ±50.4, z 0 to 305.6 |
| Bones | 6, `root` first | `root`, `wheel_roll`, `chassis`, `head_turn`, `head_nod`, `muzzle` |
| Axle | 63.15 cm | `wheel_roll` and `chassis` at z 63.15 |
| The unweighted `muzzle` | kept, child of `head_nod` | kept, at (159.98, 0, 226.78) |
| Slots | 1 | 1 |
| Vertices, levels 0 to 3 | Blender: 9,190 / 4,770 / 2,226 / 814 | Unreal's render vertices (split at UV and normal seams): 24,960 / 13,101 / 6,537 / 2,030 |

### Level switches

- **Astra's bands** are in pixels of the Hornet's height at 1080p: LOD0 above 500, LOD1 250 to 500, LOD2 100 to 250, LOD3 below 100.
- **Conversion to Unreal's screen size:** Unreal switches by the bounding sphere's share of the screen height, and the sphere is 443.5 cm across. So screen size = pixels × 443.5 / (305.6 × 1080).

| Level | Switch at screen size | Astra's band |
| --- | --- | --- |
| LOD0 | 1.0 (always the top) | over 500 px |
| LOD1 | 0.672 | 250 to 500 px |
| LOD2 | 0.336 | 100 to 250 px |
| LOD3 | 0.134 | under 100 px |

- **Measured at the game camera:**
  - **Parked:** the Hornet's screen size is 0.463 to 0.467, so it shows **LOD1**.
  - **Driving with W for 2.4 s:** it stayed between 0.468 and 0.481.
  - **Holding right mouse** (the camera leans): it stayed between 0.463 and 0.480.
  
  So it never crosses a switch while it follows: no pop. The switch hysteresis is Unreal's default 0.02.

### Textures

| Texture | Source | Colour | Compression | Other |
| --- | --- | --- | --- | --- |
| `T_Hornet_BC` | `T_Hornet_BC.png`, 4096 | sRGB | Default | Maximum Texture Size 2048, group World |
| `T_Hornet_ID` | `T_Hornet_ID.png`, 4096 | linear | Masks | 2048, World |
| `T_Hornet_ART` | `T_Hornet_ART.png`, 4096 | linear | Masks | 2048, World |
| `T_Hornet_N` | `T_Hornet_N.png`, 4096 | linear | Normal map | **Flip Green Channel on** (Astra's +Y normal in Unreal's −Y pipeline), 2048, World |

The Empire albedo and the ORM map were not imported. Astra's notes say they are for simpler materials, and the tint and dots must not be applied twice.

### The material

`M_Hornet` is lit, so the comic look does the shading. It is **Masked** only for the vision fade.

| Output | From |
| --- | --- |
| Base Color | `BC` × lerp(white, `FactionPrimary`, `ID` red). Then the halftone: lerp toward `InkColor` by `ART` green × `HalftoneStrength`. Then the glints: lerp toward `GlintColor` by `ART` blue × `GlintStrength` |
| Roughness | `ID` green |
| Metallic | `ID` blue |
| Ambient Occlusion | `ART` red |
| Normal | `N` (green flipped in the texture) |
| Opacity Mask | `DitherTemporalAA(1 − VisionHidden)`. `VisionHidden` is Custom Primitive Data 0, the same fade nodes as `M_TargetDummy` |

Parameters you can tune in `MI_Hornet_Empire`:

| Parameter | Value | Notes |
| --- | --- | --- |
| `FactionPrimary` | #993486 (linear 0.3185, 0.0343, 0.2384) | Astra's Empire plum |
| `HalftoneStrength` | 1 | 0 to 1 |
| `GlintStrength` | 1 | 0 to 1 |
| `InkColor` | #2B1723 | Astra's ink |
| `GlintColor` | #FFF1D6 | Astra's glint |

Glints are painted into Base Color, so they are lit like the rest. Astra's proof made them emissive; say if you want that.

## 2. How it looks: your decisions

Five captures at the default game camera, next to the conscript in sunlight, at (−3500, 500). The Hornets are side-on; the first capture doubles as the 2048 picture.

![The Hornet as it is](hornet/hornet_as_it_is.jpg)

![The five comparisons, cut out at 2x](hornet/hornet_look_sheet.jpg)

| Question | What I see | Measured |
| --- | --- | --- |
| Does cream plus plum read as Empire? | A cream body with saturated plum trim; the red blossom and the 11 read clearly. Whether that reads as Empire is yours to judge | Plum on screen: median #8E3E81 (hue 310°), lit parts #964788. Astra's lit reference is #8A397A (hue 311.9°) |
| LOD0, LOD1 and LOD2 forced | LOD0 and LOD1 look the same at this size. LOD2 has a simpler wheel tread and simpler trim; the number frame and the blossom survive | The game camera shows LOD1 (see above) |
| Textures 2048 or 1024 | No difference I can see at the game camera | Sharpness 1,000 against 1,015; mean difference 0.95 levels of 255. The Hornet is about 400 px tall, so the GPU reads mip levels below 1024 either way |
| Stencil 2 or 4 (the ink against the painted lines) | Stencil 2 inks the painted panel lines and the outline more heavily. Stencil 4 is lighter and leaves more of Astra's painted lines on their own | Dark pixels on the Hornet: 14,805 against 7,836. Outline 2,389 against 1,733; inside lines 12,416 against 6,103 |
| Halftone and glints at 1 or 0 | At game size the dots and glints are hardly visible. At 0 the paint looks a little cleaner and flatter | Mean colour difference 1 to 1.4 levels |

**In the meantime:** stencil 2 (on `BP_Hornet`'s mesh) and 2048 (Maximum Texture Size on the four textures).

## 3. BP_Hornet: getting in, driving, vision

### What it is

- **A Character:** the soldier's own movement component, with collision, floors, gravity and step-up, and no physics simulation. It moves without a controller (`bRunPhysicsWithNoController`), and no AI controller is spawned for it.
- **Collision:** one capsule, radius 50 cm (the body's 101 cm width), half-height 140 cm (up to 280 cm, the top of the gun box). It blocks everything, including soldiers, sight and shots, and ignores the Camera channel. The mesh itself has no collision.
- **The tag `Vehicle`:** the vision rule uses it, so a parked Hornet blocks sight (soldiers don't).
- **Stencil 2** on its mesh. The mesh refreshes its bones every frame, even off-screen, so the gun aims and fires correctly when you can't see it.

### Getting in and out (E)

- **In:** the player's soldier, on foot, presses E.
  - He must be within `EnterRangeCm` (200) of the Hornet's side, with no wall between his chest and the Hornet's middle.
  - He then disappears: hidden, no collision, no movement, attached to the Hornet with his middle 92 cm above the ground, as on foot.
  - **The game camera is unchanged.** It follows him, so it now follows the Hornet.
  - **His rifle waits:** it is hidden, and his `Weapon` is set to none while he rides, so his own fire click does nothing.
- **Out:** E again. He reappears on the first free spot `ExitDistanceCm` (160) from the Hornet's middle, trying right, left, behind and in front in that order.
  - "Free" means room for a soldier's capsule, a floor under it, and no wall between it and the Hornet.
  - If no spot is free, he stays in.
- **Checked in Play:**
  - In from 2 m beside it.
  - Out: he landed 160 cm out on its right, walking, visible, rifle back, vision his own again.
  - Getting in or out while charging drops the charge, and releasing outside fires nothing.

### Keys: not through `IMC_Default`

- **The limit I found:** Unreal lets a Pawn take keys only from the controller that possesses it. Possessing the Hornet would take the camera and the cursor away from the soldier.
- **What I did:** the soldier stays the possessed pawn, and the Hornet reads the keys itself while driven, as the vision rule reads V and B:
  - `ForwardKey` W, `BackKey` S, `LeftKey` A, `RightKey` D;
  - `FireKey` left mouse;
  - `EnterKey` E.
- **What that costs:** these keys can't be remapped in `IMC_Default`, and there's no gamepad yet. Doing it properly needs a possession change that keeps the camera. That is its own task.

### Driving: numbers and measurements

Tank-style. A and D turn on the spot or on the move. W drives, S brakes and then backs up, and with no key it coasts.

| Number | Value | Measured in Play |
| --- | --- | --- |
| `TopSpeedCmS` | 1200 | Reached 1200 cm/s; 19.03 m in 2.45 s from a stop (19.2 m predicted) |
| `AccelCmS2` | 700 | Matches the distance above |
| `BrakeCmS2` | 1400 | 891 cm/s to 0 in 0.64 s |
| `ReverseSpeedCmS` | 400 | Backed up to exactly −400 cm/s |
| `CoastCmS2` | 250 | 1188 to 922 cm/s in 1.065 s |
| `TurnRateDegS` | 140 | A: −141.5° in 1.06 s; D: +141.9° in 1.06 s |
| `StepUpCm` | 30 | 15 cm curb: driven over at full speed. 55 cm step: stops 26 cm before it |

**The step, and a guard I added.**
- The movement component's own step-up limit let the Hornet ride slowly up the 55 cm step and over it. I couldn't find why within the budget; a smaller capsule didn't change it.
- So `LedgeAhead` (three short lines at `StepUpCm` + 5 cm, middle and 40 cm to each side) treats anything taller ahead as a wall, and the Hornet stops.
- Steps between 30 and 35 cm were not tested.

**Doorways: it doesn't fit through the kit's doors.**
- House A's open front door (`A009_SM_Kit_Wall_DoorOpen`) is 130 cm wide and 245 cm tall.
- The Hornet is 101 cm wide, but 275 cm tall at the gun box and 306 cm with the aerial. Its collision is 280 cm tall.
- Driving at the door, it stopped under the lintel with its middle 30 cm from the wall face.

**The gun box isn't in the collision.** It is 3 m long and runs 1.75 to 2.75 m up, so it can poke into a wall the capsule touches. A box around the gun box would block more, and would make turning on the spot next to walls catch.

### Vision while driving

- **Changes to `BPC_Vision`:**
  - **`EyeSource`:** while he rides, his cone starts at the gun's pivot (`head_nod`, 177 cm when level) and points where the gun points.
  - **`VehicleTag`** (default `Vehicle`): pawns with that tag block sight, as your rule says vehicles do. The Hornet he rides in is added to his pass-through list, so his own sight passes through it.
  - **The list refresh on getting in or out** no longer resets the fades, so hidden enemies don't flash.
- **The cone, the lines and the fade are unchanged.** Details in [VISION.md](VISION.md).
- **The corner test while driving:** House B's corner dummy (`Vision_Corner`) appears when the gun-height eye reaches x ≈ 5866. On foot it appeared at 5863: the same corner line.

## 4. ABP_Hornet and the bone axes

- **The AnimGraph:** the rest pose, then four **Transform (Modify) Bone** nodes, each adding a rotation in bone space: `wheel_roll`, `chassis`, `head_turn`, `head_nod`. Then out.
- **The Event Graph:** each frame it reads `WheelRollDeg`, `LeanDeg`, `GunYawDeg` and `GunNodDeg` from `BP_Hornet`.
- **Astra's axes are Blender's.** I found each Unreal axis by setting one value at a time in Play and reading the bones:

| Bone | Unreal bone axis used | Rotation written | Positive means | Measured |
| --- | --- | --- | --- | --- |
| `wheel_roll` | local Y (= the Hornet's Y) | pitch = −`WheelRollDeg` | rolls forward | `WheelRollDeg` 30: the wheel's X axis turned to (0.866, 0, −0.5), front down |
| `chassis` | local Z (= the Hornet's Y; the bone is rolled 90°) | yaw = −`LeanDeg` | `LeanDeg` + is a lean back | `LeanDeg` 20: `head_turn` moved from (−44.2, 153.8) to (−72.5, 133.2) |
| `head_turn` | local Y (= the Hornet's −Z; rolled 90°) | pitch = +`GunYawDeg` | turn to the Hornet's right (+Y) | `GunYawDeg` 30: the muzzle moved to y +102 |
| `head_nod` | local Y (= the Hornet's Y) | pitch = +`GunNodDeg` | barrel up | `GunNodDeg` 20: the muzzle went from z 226.8 to 293.5 |

**The limits match Astra's tables.** At the gun limits the muzzle sat exactly where her marker table puts it, relative to the ground pivot:
- turned 60° right and 40° up: (17.4, 106.6, 345.9) against her (17.36, 106.61, 345.90);
- turned 60° left and 17.5° down: (61.0, −182.1, 163.0) against her (60.96, −182.12, 162.99).

Her signs ("−40 up", "counterclockwise") are Blender's. In Unreal, positive nod is up, and a positive turn is to the right.

### The lean: a spring, for the picture only

- **The target:**
  - forward up to `LeanForwardMaxDeg` (12) while speeding up;
  - back up to `LeanBackMaxDeg` (22) while braking or reversing;
  - scaled by how hard it accelerates.
- **The spring:** `LeanRecovery` (7 per second) is its speed, and `LeanSettle` (0.35) its damping, so it swings past and settles. It is kept within the rig's −12° to +30°.
- **Measured:**
  - **Speeding up from a stop:** −12.0° (held at the rig's forward limit), swinging back to +3.6° at top speed, then settling.
  - **Braking from 891 cm/s:** +27.5° (the spring swings past the 22° target), then −6.6°, then settling.
- **It never changes the drive or the shots.** The gun nod counters it to hold the aim, within the nod limits.

### The aim line (15 December 2026)

While you ride and hold right mouse, the magenta aim line comes from the Hornet's gun. It's the same line as the rifle's (WEAPON_FIRE_BLUEPRINTS.md, "The aim line"), drawn by the soldier's `BP_AimLine`.

- **How it gets it:** `BP_Hornet` implements `BPI_ShotLine`. Its `GetShotLine` answers:
  - **muzzle:** the `muzzle` bone;
  - **direction:** along the middle of the pellet fan, `ShotPitchDeg` and `ShotYawDeg`, so the gun limits are already in;
  - **aim distance:** the distance to its `Target`, so a line with no hit fades out past the aim point;
  - **range:** `PelletRangeCm` (22 m);
  - **wall check:** none, because the Hornet's shots have none.
- **Unchanged:** no driving or gun number, and nothing in the firing. The line only reads them.
- **Checked in Play:**
  - Aimed at the 15 m dummy, the line starts at the muzzle bone (0.0 cm off), runs along the middle of the fan (0.003° off) and ends on the dummy.
  - At open floor 13.9 m away it runs 16.9 m, fading over the last 3 m.
  - At 27.4 m, past the 22 m range, it stops at 22 m, fading over its last 3 m.

![The aim line from the Hornet's gun](weapon_fire/aim_line_hornet.jpg)

### The gun's aim

- **Where it aims:** at the rifle's aim point. That's the soldier's cursor ray, traced again past the Hornet itself, lifted `AimLiftCm` (120) when it lands on a floor.
- **Limits:** `GunYawLimitDeg` 60 each side, `GunUpLimitDeg` 40, `GunDownLimitDeg` 17.5.
- **The direction of the shots:** from the muzzle to that point, within those limits.
  - My first version aimed from the gun's pivot. The muzzle is 2 m further forward and 50 cm higher, so close shots went over the target: 4 of 8 pellets hit at 5 m.
  - From the muzzle, all 8 hit.
- **`bAimOverride` and `AimOverride`:** they make the gun aim at a given point instead of the cursor. I used them for the tests, and an AI driver will need them.

## 5. The gun

| Number | Value | What it does |
| --- | --- | --- |
| `PelletCount` | 8 | Pellets per tap, from the `muzzle` bone |
| `PelletDamage` | 12 | Per pellet, through the rifle's damage path (Apply Point Damage), so the dummies flash and show numbers |
| `PelletRangeCm` | 2200 | 22 m |
| `PelletSpreadDeg` | 8 | Vertical fan each way with no charge. It narrows with the charge: spread = 8 × (1 − charge) |
| `ShotIntervalS` | 0.45 | Between shots |
| `ChargeTimeS` | 1.0 | Held this long: full charge, one slug |
| `SlugDamage`, `SlugRangeCm` | 120, 4000 | No spread; a short purple beam |
| `KickLeanDeg` | 30 | The slug tips the body away from the shot: back by 30 × cos(gun turn). Aimed behind, it would tip forward, but with the ±60° turn limit it always tips back, 15 to 30° |
| `KickSlideCm`, `KickSpeedLossCmS` | 6, 300 | Slides away from the shot; loses 3 m/s |
| `WeakTimeS`, `WeakTurnFactor` | 0.9, 0.3 | After the slug: no firing, and turning at 0.3 of its rate |
| `TracerTimeS`, `HitMarkTimeS`, `TracerThicknessCm` | 0.08, 0.5, 3 | The rifle's tracer and hit-mark values |
| `BeamTimeS`, `BeamThicknessCm`, `BeamColour`, `BeamGlow` | 0.15, 12, purple (0.55, 0.08, 1.0), 3 | The beam uses the rifle's tracer material at a lower Glow. At the rifle's Glow 20 any colour turns white |

**A tap** is a press under 1 s. A 0.05 s tap has a charge of 0.05, so its fan is ±7.6°, not quite ±8°.

### Tests in Lvl_Design_01

`Hornet_Test` stands at (−3500, −2000), facing up the lane. The dummies stand in a fan, so no dummy shields another. The camera was turned 154° to look along the lane.

| Test | Result |
| --- | --- |
| Tap at the 5 m dummy (3.4 m from the muzzle) | 8 of 8 pellets: 96 damage (100 to 4) |
| Tap at the 15 m dummy (13.4 m) | 4 of 8 (the fan is ±1.8 m wide there): 48 |
| Half charge (0.5 s, ±4°) at the 15 m dummy | 5 of 8: 60 |
| Tap at the 25 m dummy (23.4 m) | no hit: beyond 22 m |
| Full charge (1.15 s) at the 35 m dummy (33.9 m) | one slug: 120 (100 to −20) |
| The kick | lean set to 28.6° (30 × cos 17.6°), 23.5° two frames later; slid 6.0 cm |
| The slug at full speed | 1200 to 900 cm/s (912 a frame later, accelerating again) |
| Weak moment | a tap 0.2 s after the slug: no shot. D for 0.3 s: 12.6° (42°/s). After it: 42° in 0.3 s (140°/s) |
| Getting out while charging | the charge dropped; no shot when the button was released outside |
| 15 cm curb, 55 cm step, doorway | see section 3 |
| Enemy dummy behind a corner while driving | see section 3 |

**Not tested:**
- two taps closer than 0.45 s apart (the interval itself);
- two Hornets near each other (the one that checks first takes the soldier);
- driving into the dummies.

**Not built:**
- any picture of the fan closing while charging (it only changes the numbers);
- a sound;
- a crosshair.

![Lean while speeding up and braking, the gun at its limits, the pellet fan and the beam](hornet/hornet_drive_and_gun.jpg)

**The two lean pictures look at the Hornet from behind** (the camera looked along the lane), so the tilt hardly shows. The lean values in them were −11.4° and +21.3°.

The last capture is a side view at the moment of a full-charge slug, with the camera turned to look west:

![The slug: purple beam and the kick](hornet/hornet_slug_kick_side.jpg)

## 6. Cost

Measured in Play with `stat game` and `stat dumpave`, averaged over 120 frames. One Hornet was driving at top speed, firing four taps in the window, with the soldier inside.

| Part | ms a frame |
| --- | --- |
| Movement component | 0.22 |
| `BP_Hornet` tick | 0.14 |
| of which driving, incl. `LedgeAhead` 0.035 | 0.062 |
| of which aiming | 0.038 |
| of which keys | 0.015 |
| of which lean | 0.008 |
| of which E check | 0.008 |
| Mesh and `ABP_Hornet` | about 0.11 |
| **One Hornet, total** | **about 0.47** |

The whole world tick was 1.74 ms. The soldier's vision component is on top of this (VISION.md: 0.065 ms with 3 dummies). Firing averaged under 0.01 ms a frame over the window.

## 7. What changed

- **New:** the ten assets in `Vehicles/Empire/Hornet`.
- **`BPC_Vision`:** `EyeSource`, `VehicleTag`, its pass-through list, and a refresh that doesn't flash.
- **`Lvl_Design_01`, folder `Targets/Hornet`:** `Hornet_Test`, `Hornet_Dummy_5m`, `_15m`, `_25m`, `_35m`, `Hornet_Curb_15cm`, `Hornet_Step_55cm`.
- **Not changed:** the camera, the comic look, lighting, project settings, the rifle and its firing rules, the vision rule's cone, lines and fade, the kit, and the soldier.
  - While riding, the Hornet sets the soldier's `Weapon` to none, then gives it back. His Blueprint is unchanged.
- **Saved early by the editor:** at 22:15 the editor's own Save stored 18 of these packages in the middle of the work, and Lore backed them up on a personal branch. That was not one of my tool calls. The final save at 22:29 stored the last two changed packages, `BP_Hornet` and the `Hornet_Test` actor.
- **Captures:** 12 of 12. Five for Part 1, seven for Parts 2 and 3. The raw files are in `Saved/Hornet_1214/captures` (not tracked by Lore).
- **Scripts:** [tools/hornet_1214/](tools/hornet_1214/), with `BP_Hornet` and `ABP_Hornet` as text.
