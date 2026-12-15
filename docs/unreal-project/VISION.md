# Vision: you only see the enemies your soldier can see

Written 14 December 2026, 20:55, by the Unreal Assistant (Claude). Every value here was read from the assets or measured in Play that evening.

Shamble's core rule: the camera floats high above the soldier, but enemies appear only when the soldier himself can see them. Hiding behind a wall and watching enemies through the camera no longer works; you have to peek round the corner.

## In short

| What | Where |
| --- | --- |
| The rule, one component | [BPC_Vision](unreal-asset:/Game/Shamble/Core/Vision/BPC_Vision.BPC_Vision) in `/Game/Shamble/Core/Vision`, added to `BP_ThirdPersonCharacter` as the component `Vision` |
| Debug view: the cone's edges and the eye lines | Press **V** in Play. Off by default |
| The darker shade (Part 2), a debugging view | Press **B** in Play. **Off by default** since 14 Dec 2026, 21:05: Mustafa's decision, the game will run with it off. Built from `M_PP_VisionShade`, `MPC_Vision` and `RT_VisionRays` in the same folder, and the volume `PPV_Vision` in `Lvl_Design_01` (folder `Look`) |
| Test dummies | `Lvl_Design_01`, folder `Targets/Vision` |
| Cost | Rule: 0.065 ms a frame with 3 dummies, 0.48 ms with 30. Shade off: 0.01 ms and no screen pass. Shade on: 2.2 ms with a trace every degree, 1.1 ms every 2 degrees |
| Scripts and the graphs as text | [tools/vision_1214/](tools/vision_1214/) |

## 1. The rule as built

| Mustafa's rule | How it is built |
| --- | --- |
| Sight starts at his eyes, 165 cm above his feet | Feet = bottom of his capsule. Eyes = feet + `EyeHeightCm` (165) |
| It points where he aims while aiming, otherwise where his body faces | Aiming (`bAimHeld` on his camera component and `bHasAimPoint` on him): toward `AimPoint`. Otherwise his body's yaw. He already turns to face the cursor every frame, so the two almost always agree |
| The cone is 190° wide, left to right only; no up-and-down limit, no maximum distance | The angle across the ground between where he looks and the enemy's feet must be at most half of `ConeWidthDeg` (95°). Height and distance are not looked at |
| Shown only while inside the cone and a line from the eyes to his head or chest is free | Two lines: to the head (`TargetHeadCm` 165 above the enemy's feet), then to the chest (`TargetChestCm` 125). One free line is enough |
| Otherwise not drawn at all, also in the open behind your back | Outside the cone no line is tried; he is hidden |
| Height doesn't hide anyone; the floor, roof or ledge either of you stands on doesn't block. Switch `HeightCounts`, off by default | Off: when the straight line is blocked, a second path is tried: straight up (or down) from the lower of the two to the other's height, then level across. Both legs free = seen. On: only the straight line counts (the browser game's rule) |
| Blocks: walls, buildings, static props, vehicles, hedges | Whatever blocks the **Visibility** channel with simple collision, the same lines the rifle's shot uses. The kit's window and door openings are open in simple collision (the rifle already shoots through them) |
| Doesn't block: soldiers, fences, water, your own vehicle, openings | The lines pass through every pawn, every enemy, whatever is attached to the soldier (his rifle; a vehicle he is attached to), and every actor tagged `SeeThrough` (`SeeThroughTag`). There are no fences, water or vehicles in the level yet; tag them when they come |
| Fade in and out in about 0.1 s | Each enemy has a visibility from 0 to 1 that moves at 1/`FadeTimeS` a second. At 0 the actor is hidden in game: not drawn, no shadow, no outline. In between, his material dissolves (see "The fade") |
| Only enemies are hidden | Only actors of `EnemyClass` (for now `BP_TargetDummy`). Your soldier, teammates, ground and buildings are never touched |
| Shots, tracers and hit marks always drawn; sounds never hidden | The tracer and hit mark belong to the rifle, so they always show. Nothing in the component touches sound. A shot at a hidden dummy still hits it: hiding does not change collision |
| Your own eyes only | Each soldier's component decides for his own screen; nothing is shared |
| Buildings never fade; no outline through walls | Buildings are never touched. A hidden enemy writes nothing, so the comic look has no outline to draw |
| A server can run the same check later | `CanSee(Eye, Yaw, Target)` needs only an eye point, a look direction and the enemy, and `GetEye` gives both for any soldier. A server would call `CanSee` per player and enemy and send only what is seen. Not built: replication. With several players, only the locally controlled soldier should hide enemies; add that check when networking comes |

### Riding a vehicle (14 December 2026, 22:30, for the Hornet)

- **`EyeSource`:** a vehicle he rides can set it on his `Vision` component. While it is set, the cone starts at that point and points its way. The Hornet sets it to its gun: 177 cm up when level, pointing where the gun points. Getting out clears it.
- **`VehicleTag`** (default `Vehicle`): pawns with this tag are vehicles, and they block sight; soldiers still don't. The vehicle he rides in is added to his pass-through list, so his own sight passes through it.
- **Refreshing the lists** on getting in or out no longer resets the fades, so hidden enemies don't flash.
- **The cone, the lines, the height rule and the fade are unchanged.**
- Details: [HORNET.md](HORNET.md), "Vision while driving".

### How the height rule behaves (my reading, yours to change)

- **What doesn't hide:** everything below the higher of the two of you. That covers the floor, roof or ledge either of you stands on, and the building under the enemy.
- **What still hides:** a wall that rises above both your heights.
- **Under a ceiling:** an enemy indoors is still hidden from above, because the vertical leg hits his ceiling.
- **One consequence to know:** from the street, an enemy on a roof also shows when a lower building stands between you, because the level leg passes over it. I read "no wall stands between you" as "no wall as high as him".
  - If lower buildings should hide him too, the fix is one more check: the straight line may then be blocked only by what either of you stands on. That costs more lines per enemy.

### The fade

- **The dummy's material:** `M_TargetDummy` is now **Masked**. Its opacity is `1 - VisionHidden`, through the engine's `DitherTemporalAA`, where `VisionHidden` is Custom Primitive Data slot 0 (`FadeDataIndex`).
  - **Fully shown:** it looks as before.
  - **During the 0.1 s:** it dissolves in fine dots, which TSR smooths.
- **A real enemy mesh** needs the same three nodes in its material. Without them it pops at the end of the fade instead of dissolving.
- **The dummy's damage number** belongs to the dummy, so it is hidden with it. A blind shot at a hidden dummy shows the rifle's hit mark, but not the number.

## 2. Debug view

- **Switching it on:** press **V** in Play (`DebugKey`), or tick `bDebugView` on the soldier's `Vision` component. It is off by default.
- **The shade has its own key, B** (section 5). The two switch independently.
- **Yellow:** the two edges of the cone at eye height, `DebugConeLengthCm` long.
- **Green and red:** the lines to each enemy's head and chest; green is free, red is blocked.
- **Green in two legs** (up, then across): the height path that made him seen.
- **Grey:** an enemy outside the cone, not checked.

![Debug view at House B's corner](vision/vision_debug_view.jpg)

The soldier stands at House B's south-east corner, just stepped out (x = 5870), with the camera turned 154° so it looks north.
- **Green to the left:** the corner dummy, just seen.
- **Green to the right:** the balcony dummy, by the height path.
- **Red:** the head and chest lines to the dummy behind the open window inside the house.
- **Green straight up:** the first leg of the height path to the roof dummy.
- **Grey, downward:** the three old dummies behind his back.

The picture was taken with `Screenshot`. `HighResShot` redraws the frame several times, and the one-frame lines are gone by then.

## 3. Tests in Lvl_Design_01

### The dummies placed for it (folder `Targets/Vision`)

| Label | Where | Case |
| --- | --- | --- |
| `Vision_Corner` | (5930, 5640, 0): 50 cm east of House B's east wall, 320 cm north of its south-east corner | Behind a wall corner |
| `Vision_Window` | (4750, 5560, 1): 1.5 m inside House B, behind the open ground-floor window `B031` | Behind an open window |
| `Vision_LowWall` and `Vision_LowWall_Piece` | Dummy (2600, 1560, 0), 60 cm behind a `SM_Kit_Wall_Brick` scaled to 100 cm high at (2400 to 2800, 1460 to 1500) | Behind a waist-high wall |
| `Vision_Roof` | (5000, 5700, 1281): House B's roof deck, 380 cm behind the south facade, 400 cm from the west one | On a roof, back from the edge |
| `Vision_Balcony` | (5240, 5290, 351): the open balcony `B057`, storey 2 | On a balcony |
| `Target_Near_8m` (already there) | (760, 250, 0), seen from the Player Start | Behind your back in the open |

### Results

- **How it was run:** `CanSee` was called in Play, with the eye at 165 cm above the street at each spot. The look is pointed at the enemy, except in the back case.
- **Checked against the full loop:** the soldier was also put on the spots, and the `Seen` flags and the dummies' hidden state agreed.

| Case | Soldier at | HeightCounts off (default) | HeightCounts on |
| --- | --- | --- | --- |
| Wall corner, walking out along y = 5000 | x up to 5862 | hidden | hidden |
| | x from 5863 | **shown** | **shown** |
| Open window `B031`, straight in front | (4000, 5560), 6 m; (2500, 5560), 22 m | shown | shown |
| Open window, at an angle (the line meets the wall beside it) | (4000, 5000); (4000, 5200) | hidden | hidden |
| Waist-high wall (100 cm), dummy 60 cm behind | 6.6 m, 2.1 m, and 5 m at an angle | shown | shown |
| Roof deck, street south of House B | 11 m and 17 m from the facade | **shown** | **hidden** (the line meets the roof's edge) |
| | 21 m or more from the dummy (y 3650 or less) | shown | shown |
| Balcony, storey 2, street south of it | every distance tried, 2 m to 33 m | shown | shown |
| Behind your back, in the open | facing him | shown | shown |
| | back to him | hidden | hidden |
| | turned 90° away | shown | shown |
| | turned 100° away | hidden | hidden |

- **When does the corner dummy appear?**
  - **Stepping out 10 cm at a time in Play:** hidden at x = 5860, shown at 5870.
  - **Directly:** he appears the moment the eye line to his head clears the corner's collision, at eye x = 5863. That is 17 cm before the line of the east wall; the corner's stone pilaster sticks out that far.
  - **His near side would be geometrically visible about 30 cm earlier.** The rule looks at his head and chest, not his outline.
- **The cone's edge** measured 95.1° from where he looks: half of 190.
- **The balcony shows in both modes:** a dummy standing on the balcony keeps his head above the rail from every distance tried.
- **The fade:** 0.1 s out and 0.1 s in (6 frames at 60 fps). The dummy is hidden on the frame it reaches 0.
- **The V key** switches the debug view on and off.
- **Not tested:** fences and water (none in the level), vehicles, teammates, a crouching enemy.

## 4. Cost

Measured in Play with `stat game` and `stat dumpave`, averaged over 120 frames. The frame was capped at 16.6 ms (60 fps).

| | 3 dummies | 30 dummies |
| --- | --- | --- |
| The rule (Part 1), the whole component's tick | **0.065 ms** | **0.48 ms** |
| Eye lines traced per frame | 0 (all three were behind him) | 38 |
| The same, timed by calling `UpdateVision` 300 times, HeightCounts off / on | 0.029 / 0.034 ms | 0.40 / 0.31 ms |

- **3 dummies:** measured at the spot south of House B. All three were outside the cone, so no lines were traced; a free enemy in the cone costs 1 line.
- **30 dummies:** 27 test dummies were placed for the measurement and deleted afterwards. Of the 30, 12 were seen.
- **Worst case per enemy:** 6 lines. That's an enemy inside the cone, hidden behind a wall, with HeightCounts off: head and chest, each straight, up and across.

| The shade (Part 2), 8 dummies, at the Player Start | One trace per degree (190) | One per 2 degrees (95) |
| --- | --- | --- |
| `UpdateShade` | 2.23 ms | 1.08 ms |
| of which the traces | 0.61 ms | 0.31 ms |
| of which writing the texture | 0.39 ms | 0.20 ms |
| The whole component | 2.38 ms | 1.21 ms |

- **The rule is cheap. The fan is not:** most of its 2.2 ms is the Blueprint loop itself, not the traces.
- **Ways to bring it down:**
  - `ShadeRayStepDeg` 2 halves the cost; the shade edge can then be up to 35 cm off at 10 m.
  - Run the fan every second frame.
  - Write the same loop in C++: about 0.6 ms, the traces alone. That needs your OK first.

## 5. Part 2: the shade

### Off by default, key B (14 December 2026, 21:05)

Mustafa's decision: the shade is for debugging. Once the game is playable it runs with the shade off.

- **The switch:** `bShadeOn` is **off** by default. Press **B** in Play (`ShadeKey`) to switch it on and off, or tick `bShadeOn` on the soldier's `Vision` component.
- **Off costs nothing:** the component also switches the shade's post-process volume off. It finds the volume by its tag, `VisionShade` (`ShadeVolumeTag`), at Begin Play. So while the shade is off:
  - no fan is traced;
  - the post-process material doesn't run at all.
  
  `PPV_Vision` is also saved switched off in the level, so the shade is off from the first frame.
- **Checked in Play (21:04), no capture:**

| | At start | After B | After B again |
| --- | --- | --- | --- |
| `bShadeOn` | off | on | off |
| `PPV_Vision` enabled | no | yes | no |
| `Strength` in `MPC_Vision` | 0 | 0.3 | 0 |
| `UpdateShade` a frame (`stat dumpave`, 120 frames) | 0.010 ms | 2.36 ms | |
| GPU frame dump (`ProfileGPU`) | only `M_PP_ComicLook` | `M_PP_ComicLook` and `M_PP_VisionShade` | |

  - V still switches the debug view, independently of B.
  - For the GPU dump, `r.ProfileGPU.ShowUI` was set to 0 so no window opened, then put back to 1.
- **The pictures below** were taken before this change, with the shade switched on.
- **Not done:** V and B work in every build. Before a release, both keys may be limited to development builds. Say when.

![Shade off and on at two spots](vision/vision_shade_on_off.jpg)

### What I chose

- **Your suggestion, stored differently:** a fan of traces at eye height, as you suggested. The free distance per degree goes into a **360 × 1 texture** (`RT_VisionRays`, one texel per degree) instead of a top-down picture.
- **The post-process compares distances:** for each pixel it compares the distance from the soldier's eyes with the free distance in that direction.
  - The edges are exact to the pixel, with no texel staircase and no blur.
  - The texture is 360 texels instead of a large top-down map, and needs no re-centring as he walks.
- **The fan:**
  - One trace every `ShadeRayStepDeg` (1°) across the cone, at eye height, `ShadeRangeCm` (100 m) long.
  - It uses the rule's channel and pass-through list.
  - Directions outside the cone stay 0, so everything there is shaded.
  - Window and door openings at eye height let the traces through, so they cast bright wedges.
  - A waist-high wall casts no shade: it is below the eyes, which matches the rule.
- **The post-process** (`M_PP_VisionShade`, in its own volume `PPV_Vision`: unbound, priority 2, nothing else set):
  - It runs **after tonemapping**. The comic look's cel bands are made before that (`M_PP_ComicLook` runs before depth of field), so the shade is a flat multiply of the finished picture: each band keeps its edge and goes darker by the same factor.
  - It darkens a pixel only when all three hold: the soldier cannot see it; it lies no higher than `ShadeTopCm` (100) above his feet; it is not a character (stencil 2).
  - So the ground and the lowest metre of walls darken. Higher walls, roofs and soldiers never do.
- **The comic look's volume and material are untouched.**

### What the captures show (default camera, turn 0)

| | Spot 1: Player Start | Spot 2: House A, 2 m before the front door |
| --- | --- | --- |
| Soldier at | (0, 0) | (1100, 3400) |
| Picture darkened | 39% | 31% |
| Darkened pixels, shade on / off | 0.70 (5th to 95th percentile 0.696 to 0.704) | 0.70 (0.696 to 0.704) |

- **Colours:**
  - Lit ground #EAE2CD goes to #A49E90 in the shade.
  - The comic look's own sun shadow on the same ground is #928D80.
  - So the vision shade is 18 levels lighter than a sun shadow, with the same hue. The two read alike. Looks are yours to judge; `ShadeStrength` changes it.
- **Shade edges:** between two traces the free distance is blended. At 10 m from his eyes the edge can be up to about 17 cm off at 1° steps, and 35 cm at 2°.
- **The top edge on walls is a hard line** at `ShadeTopCm`. It is seen where a wall stands in the shade, for example the left end of House A in spot 2.

### Not done

- **Other levels:** the shade is drawn only where a `PPV_Vision` stands. It is only in `Lvl_Design_01`; the rule itself works in every level. To add the shade to another level, copy `PPV_Vision` there with its tag `VisionShade`.
- **On a roof:** a soldier on a roof sees the whole street in his cone lit, since height doesn't hide.

## 6. The variables you can tune

All of them are on the soldier's `Vision` component:
- **During Play:** select `BP_ThirdPersonCharacter` in the Outliner, then the `Vision` component, and change a value there.
- **For good:** open `BPC_Vision`, then Class Defaults.

The table is the same as in [BLUEPRINTS_FOR_MUSTAFA.md](BLUEPRINTS_FOR_MUSTAFA.md), section 5.

| Variable | Default | What it does |
| --- | --- | --- |
| `bVisionOn` | on | Off: every enemy shows (for testing) |
| `EyeHeightCm` | 165 | Eyes above his feet |
| `ConeWidthDeg` | 190 | Cone width, left to right |
| `HeightCounts` | off | On: any geometry on the eye line blocks |
| `TargetHeadCm`, `TargetChestCm` | 165, 125 | The two points looked at on an enemy, above his feet |
| `FadeTimeS` | 0.1 | Fade in and out time |
| `EnemyClass` | `BP_TargetDummy` | What counts as an enemy |
| `SeeThroughTag` | `SeeThrough` | Actors with this tag never block sight |
| `FadeDataIndex` | 0 | Custom Primitive Data slot the enemy material reads |
| `bDebugView`, `DebugKey`, `DebugConeLengthCm` | off, V, 2500 | The debug view |
| `bShadeOn` | **off** | The darker shade, a debugging view. Key B switches it in Play |
| `ShadeKey` | B | The key that switches the shade |
| `ShadeVolumeTag` | `VisionShade` | The tag of the post-process volume that is switched off with the shade (`PPV_Vision`) |
| `ShadeStrength` | 0.3 | How much darker: 0 nothing, 1 black |
| `ShadeTopCm` | 100 | Only up to this height above his feet |
| `ShadeRangeCm` | 10000 | How far the fan reaches |
| `ShadeRayStepDeg` | 1 | Degrees between traces; whole numbers |
| `ShadeBiasCm` | 30 | Slack at the shade edge, so wall faces he looks at stay lit |

## 7. What changed

- **New, in `/Game/Shamble/Core/Vision`:** `BPC_Vision`, `M_PP_VisionShade`, `MPC_Vision`, `RT_VisionRays`.
- **21:05, the shade made off by default:**
  - `BPC_Vision` gained `ShadeKey`, `ShadeVolumeTag` and the volume switch; `bShadeOn` now defaults to off.
  - The soldier's `Vision` component took the new defaults.
  - `PPV_Vision` is tagged `VisionShade` and saved switched off.
- **Changed:**
  - `BP_ThirdPersonCharacter`: one component added, `Vision`. Nothing else.
  - `M_TargetDummy`: Masked, with the dissolve.
- **In `Lvl_Design_01`:** the six actors in `Targets/Vision`, and `PPV_Vision` in `Look`.
- **Not changed:** the camera, the comic look, lighting, project settings, the rifle and its firing, the kit, the decals.
- **Captures:** 9 of the 10. Three were lost:
  - two at House B's south side, where the default camera looks across House B and its roof hid the soldier;
  - one debug view by `HighResShot`, which lost the lines.

The pictures that count are in [vision/](vision/). The raw captures are in `Saved/Vision_1214/captures`, which Lore doesn't track.
- **Scripts:** in [tools/vision_1214/](tools/vision_1214/), with the component's graphs as text (`BPC_Vision.dsl`) and the result files. They write to `Saved/Vision_1214/`.
