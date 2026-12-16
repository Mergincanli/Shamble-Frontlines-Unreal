# Changelog

Newest entry on top. One entry per piece of work, six lines at most, with a link to the full write-up.

## 16 December 2026, 12:10 · Unreal Assistant · Map 01 blockout, built from the layout JSON

- **New level** `Lvl_Map01_Blockout` (no World Partition), with `Lvl_Design_01`'s sun, sky, fog and unbound comic post-process copied in. One script, `docs/tools/map01_1216/build_map01.py`, builds the rest from `Map01_Layout.json` in 4.2 s (`SCALE` and heights as inputs).
- **Built:** the ground with six lakes cut out; blue water at −0.6 m; invisible 3 m shore walls (block soldiers and vehicles, not sight, shots or camera); the centre and three hills at 3.5 m; six 14.96° ramps; nine cover blocks; twelve labelled 7 m structures; nine `BP_HarvesterSpot` (Team, Kind); three tagged team starts. Prototype grid, tinted like the sketch.
- **New:** `BP_HarvesterSpot`, `E_HarvesterSpotKind`, `MI_HarvesterSpot` (`Core/HarvesterSpot`), `E_Team`, and `BP_StartTagGameMode` (this level's override: Play starts at the start tagged `TeamC`). Meshes and materials in `Maps/Map01/Blockout`.
- **Checked in Play:** from C, 20.41 s to the centre ramp, 10.38 s and 21.14 s to C's spots, 43.60 s to start A. Narrowest gaps 10.9 m (to C2) and at least 16.4 m elsewhere. 49 shore pushes, none in the water. A shot and sight cross a lake. Every ramp works for the soldier and the Hornet. Captures 5 of 6.
- **Open for Mustafa:** the camera's only turn setting (`TurnDeg` −64) is shared by every level, so it was left alone; −3.6 would put the centre up from C. [MAP01.md](MAP01.md)

## 16 December 2026, 11:35 · Unreal Assistant · The AMK-9's sounds, ammo and a round-by-round reload

- **New in `Audio/Weapons/AMK9`:** the 7 waves (Force Inline), `MS_AMK9_Shot` (long outdoors, short inside an `Indoor` Audio Volume, ±2% pitch, ±1 dB), `MS_AMK9_Handling` (BoltOpen, Casing, Fill A/B, BoltClose, Stop). **In `Audio/Mix`:** `ATT_Gunshot`, `ATT_Foley`, `CON_Gunshot`, `SC_Weapons`, `SC_Foley` (−8 dB), `SUB_Weapons` with `LIM_Weapons`, `RE_SmallRoom`.
- **New:** `BPC_HandlingClock` (one clock, any events, rate changeable at any moment), `PDA_WeaponHandling` and `DA_AMK9_Handling`, `BPC_AudioListener` (on the soldier: you hear from his eyes), `IA_Reload` (R), `WBP_AmmoReadout` ("4 / 5", temporary). Two Audio Volumes over House A and B in `Lvl_Design_01`.
- **Changed:** `BP_Weapon_AMK9`: magazine 5, reload, the bolt's sounds, `OnReloadEvent`, `SetReloadRate`, `JumpToBoltClose`, the R-again test hook. The soldier: the listener and R only. Fire's eight boxes, `BoltTimeS`, `DamagePerShot` and `RangeCm` unchanged.
- **Checked in Play:** every reload event within one frame of the table, never early (from empty 3.97 s; 3.35 s with the hook); Fills A B A B A; the bolt at 0.100 / 0.785 / 0.902 s; the cut 60 to 71 dB down by 33 ms; House B short inside, long outside; audio 0.15 ms a frame. Captures 1 of 4.
- **For Mustafa:** the listening checklist; the reverb follows the listener, not the shot. [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md)

## 16 December 2026, 00:55 · Unreal Assistant · The Leaper, Part 2: legs and walking

- **New:** `CR_Leaper` (per leg: yaw to the foot target, then the two-bone hinge, knee up, no stretch, Astra's limits), run in `ABP_Leaper`. `BP_Leaper` (Pawn): seat on E, W/S/A/D, the debug view on L, the walk, the hull box on the body bone, shot capsules on the legs. `Leaper_Test` is now a `BP_Leaper`. A test lane north of House A (`Vehicles/Leaper/Lane`).
- **Proof against Rig.json, in Play:** largest difference 0.0001° on every leg for Stand, Crouch, Raised, Pitch ± and Roll ±. Air and Landing match to 0.0001° only with Astra's own foot positions: her proof moves the feet outward. Every leg bone turns about its own X; Unreal reads the angles with the opposite sign.
- **The walk:** diagonal pairs, 0.25 s steps, 41/30 cm lift, 6.5 cm bob, hull height and tilt from the feet (±15°), ramps. A check ahead stops it at anything over 110 cm. Planted-foot slide ≤ 0.06 cm on flat ground up to 8 m/s, turning and backward. In the lane at 6 m/s: 7.2 cm on the rubble only; clean at 5 m/s.
- **Measured:** smallest blade-to-leg gap 5.71 mm, at the fold limit, which the walk reaches (Astra's figure). `CR_Leaper` 0.10 ms; foot traces 0.053 ms (0.15 to 0.20 with their functions). Captures 7 of 8.
- **Open for Mustafa:** a shot trace channel (project setting), so the legs block shots but not sight; `MaxStepUpCm` 110; 6 m/s over rubble; the skeleton root's scale of 100. [LEAPER.md](LEAPER.md#part-2--legs-and-walking)

## 15 December 2026, 23:35 · Unreal Assistant · The Leaper, Part 1: in Unreal and checked

- **FBX:** exported by script from a copy of `Leaper_GAME.blend` (Blender 5.2.3, background, Astra's settings, rest position), into Astra's new `FBX\` folder. The originals are unchanged (SHA-256).
- **The extra bone:** Unreal made `RIG_Leaper` a 30th bone. Its FBX reader drops Blender's armature node only when it is named "Armature", so the script renames the rig object for the export only. Now 29 bones, `root` first.
- **New in `Vehicles/Soviets/Leaper`:** `SK_Leaper` (4 levels, 31,876 / 15,984 / 7,124 / 2,800 triangles, one slot), `SK_Leaper_Skeleton`, `T_Leaper_BC/ID/ART/N` (4096), `M_Leaper` (team colour, normal strength 0.44, vision fade) and `MI_Leaper_Soviets` (#D41414).
- **Checked:** size 501.25 × 749.99 × 445.50 cm, +X forward, tips at z 0; all 29 bones within 0.0001 cm of Rig.json; the camera shows LOD0 (screen size 0.97 to 1.07 against a 0.5 switch).
- **Placed:** `Leaper_Test` at (−400, 3000), folder `Vehicles/Leaper`, stencil 2. Captures 6 of 6: front, side, LOD0 to LOD3. [LEAPER.md](LEAPER.md)

## 15 December 2026, 14:30 · Unreal Assistant · A placeholder in-game menu with Graphics Quality

- **New:** `WBP_GameMenu` (`/Game/Shamble/UI/Menu`), `IA_Menu` (Escape and P in `IMC_Default`). A dark panel at 70%: Resume, Options (Graphics Quality Low/Medium/High/Ultra, the current one amber), Main Menu ("Coming later"). The game keeps running; while it is open, input goes to the menu only.
- **Changed:** `BP_ThirdPersonPlayerController` (opens and closes the menu; puts the editor's own quality back when Play-in-Editor stops) and `BP_ThirdPersonCharacter` (`bMenuOpen`: he does not turn to the cursor while it is open).
- **New config file** `Config/DefaultScalability.ini`: Unreal's levels with the rules on top (LOD per level, view distance and foliage never reduced, the sun's shadows on Low, resolution 100%, no texture mip bias). Unreal reads it only at editor start: the per-level check waits for a restart.
- **Checked in Play:** open and close with P, no turn, aim or shot while open, every button, the levels applied and highlighted, controls back after closing, the editor's 11 groups and resolution back after Play. No capture used.
- **Open for Mustafa:** the 4K to 2K texture rule cannot be a scalability rule (options in the write-up); `r.ForceLOD` does not exist in Shipping builds. [MENU.md](MENU.md)

## 15 December 2026, 13:25 · Astra · Urban Flora V2 petal variation installed

- Updated in UrbanFlora/Meshes, `SM_Flora_ClimbingRose_350cm`, `SM_Flora_CorniceGarland_4m`, `SM_Flora_GardenTrellis`, `SM_Flora_HangingBasket`, `SM_Flora_ParkHedge_2m`, `SM_Flora_Pot_ClusterTrio`, `SM_Flora_Pot_HerbStone`.
- Also `SM_Flora_Pot_RoseSmall`, `SM_Flora_Pot_RoseTall`, `SM_Flora_Scatter_BlossomGrass`, `SM_Flora_Scatter_FallenPetals`, `SM_Flora_StonePlanter`, `SM_Flora_Tree_Blossom`, `SM_Flora_WindowBox`. All fourteen retain their paths, gain UV2–4 and use slot 0 for the shared petal instance.
- Added UrbanFloraV2/Materials/`M_Flora_Petals` (opaque, default lit, one-sided, instancing on), `MI_Flora_Petals` (Petal Lines 1.00, Outline 0.88, Heart Shading 0.87) and Textures/`T_FloraV2_PetalMasks` (2048² BC7, sRGB off, alpha kept).
- 195 heads with fixed turns and mirrors. No level, leaf, collision, source atlas or project setting changed. [Controls, checks and proof names](level_design_01/UrbanFloraV2.md#flower-head-settings)

## 15 December 2026, 13:00 · Astra · Urban Flora V2 flower heads · Staged in an isolated Unreal copy

- In `/Game/Shamble/Proofs/Foliage` only, `SM_Flora_ClimbingRose_350cm_PetalProof`, `SM_Flora_Pot_RoseSmall_PetalProof`, `SM_Flora_HangingBasket_PetalProof`. Added UV2–4 and the proof instance in slot 0.
- `M_Flora_PetalProof` opaque, default lit, one-sided, instancing on. `MI_Flora_PetalProof` defaults 1.00 Petal Lines, 0.88 Outline, 0.87 Heart Shading. `T_Flora_PetalProof_Masks` 2048² BC7, sRGB off, alpha kept.
- Lvl_Design_01 display copies and three Label_ actors, depth on and stencil 3 on plants. Separate copy only. Live editor on hold. [Positions, settings and captures](level_design_01/UrbanFloraV2.md#flower-head-proof)

## 15 December 2026, 12:50 · Unreal Assistant · The aim line shows where the shot really goes, for every weapon

- **New:** `BP_AimLine` and `M_AimLine` (`/Game/Shamble/Core/AimLine`), and `BPI_ShotLine` (`/Game/Shamble/Weapons`).
  - While right mouse is held, a thin magenta line runs from the muzzle of the weapon in use, through the shot's target, to the first thing the shot would hit, with a dot there. With no hit it fades out 3 m past the aim point. It is a real mesh, seen only by the owner, so it also shows in a packaged game; it is translucent and unlit, so the comic look neither inks nor bands it.
- **One rule:** the line asks the weapon in use `GetShotLine`. The rifle answers from its `Muzzle` socket, `ShotTarget`, `RangeCm` and its chest-to-muzzle wall check. The Hornet answers from its `muzzle` bone and the middle of its pellet fan. A new weapon needs a `Muzzle` socket and the interface; a copy of the rifle has both.
- **Changed:** the soldier (old debug line removed, `AimLine` spawned at Begin Play), and the rifle and the Hornet (their answer only). No shot rule, aim point, facing, camera, look, vision or Hornet number changed.
- **Checked in Play:** dummy, floor beside it (the line passes 120 cm up and stops 30 m on), wall, pressed against a wall (ends at the rifle's wall-check point), the rifle coming up (start on the muzzle every frame), the Hornet. 5 of 5 captures. [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md)
- **Saved** at 12:49 by a Save run in the editor, not by the assistant (it opened a Check Out window first). It stored the six assets above and `Hornet_Test`'s actor file, which was dirty only because BP_Hornet was recompiled; its place and settings are unchanged.

## 15 December 2026, 10:31 · Astra · Urban flora V2 installed in Lvl_Design_01
- Replaced in UrbanFlora/Meshes at the same paths — SM_Flora_WindowBox, SM_Flora_ClimbingRose_350cm, SM_Flora_CorniceGarland_4m, SM_Flora_HangingBasket, SM_Flora_GardenTrellis, SM_Flora_Pot_RoseTall, SM_Flora_Pot_RoseSmall, SM_Flora_Pot_HerbStone, SM_Flora_Pot_ClusterTrio, SM_Flora_ParkHedge_2m, SM_Flora_StonePlanter, SM_Flora_Tree_Blossom. Added SM_Flora_Scatter_BlossomGrass and SM_Flora_Scatter_FallenPetals. Kept six existing scatters.
- Added UrbanFloraV2/Materials/M_Flora_Opaque and M_Flora_Cards_Masked plus UrbanFloraV2/Textures/T_FloraV2_Opaque_BC, T_FloraV2_Opaque_ORM, T_FloraV2_Opaque_N, T_FloraV2_Cards_BC, T_FloraV2_Cards_ORM and T_FloraV2_Cards_N.
- Updated 12 museum samples and labels, refreshed eight E7 references, added the two new samples and labels. Raised only the museum box and basket. New samples use custom depth, stencil 3 and NoCollision. No global setting changes.
- [Every asset setting, LOD threshold, collision profile, actor file and Play capture](level_design_01/UrbanFloraV2.md). Verified all 38 levels after reopening a disk copy.

## 15 December 2026, 01:15 · Unreal Assistant · The Gym (`Lvl_Design_01`) put in order; StreetProps and UrbanFlora brought in

- **Latest assets:** every imported mesh is at least as new as its source in Astra's folder. Missing were StreetProps (14 meshes, 14 Dec) and UrbanFlora (18 meshes, 15 Dec 00:43). Both were copied in from Astra's prepared UE 5.9 packages to `Level-Kit/Props/StreetProps` and `Level-Kit/Foliage/UrbanFlora`, 46 assets, all load. Not imported: Quarter_Damage (a proof) and the two half-timbered kits (12 Dec).
- **Museum** (the old shelf): every asset in seven category rows, each item with a label giving its name, what it is and its size. The 61 old pieces moved; 102 items added: the two new sets, painted foliage, rifle, sliding balconies and 38 decals.
- **Wall gallery** (north-west): E1 to E7, from a brick front and a plaster front with torn-plaster decals to a street front dressed with flora and street props. The brick proof walls moved there (E6).
- **Vehicle spot:** the Hornet test group moved by (+2300, +5000), next to House A. **Unchanged:** the camera test houses A and B, the vision and see-through tests, the weapon range, the example townhouse.
- One sign per zone; all labels and signs are editor only. Map and pictures in `docs/level_design_01/gym_*`. [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md#the-gym-layout-15-december-2026)

## 15 December 2026, 00:45 · Unreal Assistant · See-through fixes: the aim inside houses, the circle beyond him, B031

- **Aim:** inside a house the cursor ray hit invisible pieces (the dropped wall above its cut, hidden floors), so he and his vision cone turned the wrong way. The ray now looks past hidden pieces, cut-away tops and the circle (`BP_SeeThrough.AimTrace`, called from the soldier's Tick; `RayFrom` moves up to the visible point). Checked on both floors at four turns: he faces the dummy within 4.4°, and 8 of 8 shots hit.
- **Circle:** it cuts only what is nearer the camera than he is, measured along the ground in the camera's direction (`CircleMarginCm` 20). New switch `CircleSkipsOuterWalls` (on): his house's outer walls only drop. At both of Mustafa's spots no wall point is cut now. The inner wall between the camera and him is still opened.
- **B031:** the "85 cm gap" of 14 December was my measuring error. The real finding is a zero-width seam in the complex collision of `SM_Kit_Wall_WindowOpen_Plaster`, at 350 cm along the wall, which only B031's placement meets. Sight, shots and aim use simple collision, which is whole. Nothing changed.
- **Changed:** `BP_SeeThrough`, `MF_SeeThrough`, `MPC_SeeThrough`, `BP_ThirdPersonCharacter` (aim only). 6 of 6 captures. [SEE_THROUGH.md](SEE_THROUGH.md#6-the-fixes-of-15-december-2026), [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md)

## 14 December 2026, 23:40 · Unreal Assistant · See-through: the near walls drop when the soldier is inside

- **Inside a house** (House B for now):
  - his floor's outer walls that face the camera drop in 0.2 s to 125 cm, which is the ground-floor sill (95) + 30;
  - the floors above and the roof hide, keeping their shadows;
  - a round hole of 250 cm opens in anything else between the camera and him.
  
  Outside, nothing changes. No transparency: a hard clip, and the cut top shows as a solid dark band.
- **New in `/Game/Shamble/Core/SeeThrough`:** `BP_SeeThrough` (placed as `SeeThrough`, folder Houses: every value in one place, changeable while playing), `MF_SeeThrough`, `MPC_SeeThrough`, and `MI_Kit_Quarter_SeeThrough` / `MI_Kit_QuarterRoof_SeeThrough`. These two copies are worn only while he is inside.
- **Changed:** `M_Kit_Quarter` and `M_Kit_QuarterRoof` got a switch `SeeThrough` (off) and the function on Opacity Mask. Still Opaque and one-sided; with the switch off they compile their old graph.
- **Test pieces** in `Lvl_Design_01`, folder Houses: 14 grey steps; the stairwell (slab `B038` hidden in Play only); two room boxes and two kit walls for the inner-wall rule (part 4, built). House B itself is unchanged.
- **Checked in Play:** four camera turns with no flicker, stairs up at 210 and down at 140, notches 125 cm wide, inner walls per room. GPU 3.37 → 3.07 ms; game thread +1.3 ms inside, 0.07 ms outside. 8 of 10 captures. [SEE_THROUGH.md](SEE_THROUGH.md)

## 14 December 2026, 22:30 · Unreal Assistant · The Hornet: import, look, get in, drive, fire

- **New in `/Game/Shamble/Vehicles/Empire/Hornet`:**
  - `SK_Hornet` (LOD0, plus LOD1 to LOD3 as custom levels; 305 × 101 × 306 cm; axle 63.15; muzzle kept; switches at 0.672, 0.336 and 0.134 from Astra's bands);
  - four maps at 2048;
  - `M_Hornet` (lit, with the vision fade) and `MI_Hornet_Empire` (#993486);
  - `BP_Hornet` and `ABP_Hornet`.
- **Looks to decide:** five captures. Plum on screen #8E3E81. Stencil 2 inks twice as much as 4. 2048 and 1024 look the same at the game camera. Halftone and glints are barely visible. Stencil 2 and 2048 are in use.
- **Driving:** E in and out; W/S/A/D, measured at exactly 12 m/s, 7, 14 and 2.5 m/s², 4 m/s reverse, 140°/s. Climbs the 15 cm curb, stops at the 55 cm step. Doesn't fit the kit's doorways (245 cm, Hornet 275 to 306 cm). The camera follows the hidden soldier. The keys are read by the Hornet, not `IMC_Default`.
- **Animation and gun:**
  - Bone axes found and written down. The lean spring reaches −12° and +27.5°.
  - The gun's limits match Astra's marker table.
  - Pellets: 8 × 12 at 5 m, none at 25 m. Slug: 120 at 35 m, with a 30° kick, a 6 cm slide, −3 m/s and the weak moment.
  - About 0.5 ms a frame.
- **Also changed:** `BPC_Vision` got `EyeSource` (cone from the gun while riding) and `VehicleTag` (vehicles block sight). Seven test actors in `Targets/Hornet`. LEVEL_DESIGN_01.md now lists the vision and Hornet test actors and `PPV_Vision`.
- **Not changed:** the camera, comic look, lighting, project settings, the rifle, the vision rule's cone, lines and fade, the kit, the soldier's Blueprint. 12 of 12 captures. At 22:15 the editor's own Save stored 18 packages mid-work. [HORNET.md](HORNET.md)

## 14 December 2026, 21:05 · Unreal Assistant · The vision shade is off by default, key B

- **Mustafa's decision:** the shade (the darker ground he cannot see) is a debugging view, and the game runs with it off. `bShadeOn` in `BPC_Vision` now defaults to off.
- **Key B** switches it in Play (`ShadeKey`). V still switches the debug view, independently.
- **Off costs nothing:** the component also switches the volume `PPV_Vision` off. It finds the volume by the tag `VisionShade` (`ShadeVolumeTag`). `PPV_Vision` is saved off and tagged.
- **Checked in Play:** off at start, 0.010 ms a frame, and the GPU dump shows no shade pass. B: on, 2.36 ms, pass present. B again: off.
- **Saved:** `BPC_Vision`, `BP_ThirdPersonCharacter` (its `Vision` component took the new defaults), and `PPV_Vision`. No capture used. [VISION.md](VISION.md#5-part-2-the-shade)

## 14 December 2026, 20:55 · Unreal Assistant · The vision rule: you only see the enemies your soldier sees

- **New** `BPC_Vision` in `/Game/Shamble/Core/Vision`, on `BP_ThirdPersonCharacter` as `Vision`. It applies the rule:
  - eyes 165 cm above his feet;
  - a 190° cone;
  - a free line to an enemy's head or chest;
  - `HeightCounts` off by default, so the floor, roof or ledge either of you stands on doesn't hide;
  - a 0.1 s fade.
  
  Every number is a variable. Press V in Play for the debug view. The dummies count as enemies.
- **Tested** with six cases (dummies in `Lvl_Design_01` → `Targets/Vision`). Corner: he appears when the eye line clears the corner (x = 5863). Window and waist-high wall: shown. Roof: shown off, hidden on from under 21 m. Balcony: shown. Behind the back: hidden past 95°.
- **Part 2:** the shade. A fan of eye-height traces (one per degree) feeds `RT_VisionRays`; `M_PP_VisionShade` in the new volume `PPV_Vision` darkens the unseen ground and lower walls by `ShadeStrength` 0.3. It runs after tonemapping, as a flat multiply; the comic look is untouched.
- **Cost a frame:** rule 0.065 ms with 3 dummies, 0.48 ms with 30. Shade 2.2 ms at 1°, 1.1 ms at 2°.
- **Also changed:** `M_TargetDummy` to Masked, for the dissolve.
- **Not changed:** the camera, the comic look, lighting, project settings, the rifle, the kit, the decals. 9 of 10 captures used. [VISION.md](VISION.md)

## 14 December 2026, 20:10 · Astra · Brick variety

- Added `BP_RaisedBricks` and `SM_Kit_Brick_Raised_A`, `SM_Kit_Brick_Raised_B`, `SM_Kit_Brick_Raised_C`, `SM_Kit_Brick_Raised_D` in `/Game/Shamble/Proofs/Brick/Variety`. Meshes use M_Kit_Quarter, Nanite off and no collision. Four static instance groups inherit wall slot 0, Custom Depth off, Cast Shadow on, NoCollision. Amount 8, Depth 3 cm, Seed 17.
- Added `Marks/T_Kit_Quarter_Clean` with the original atlas settings and `MI_Kit_Quarter_Clean` with just Atlas swapped. Added `T_Kit_BrickMarks` (1024², sRGB, BC7, Never Stream on), `M_Kit_BrickMarks` (translucent deferred decal) and `MI_Kit_Mark_01`, `MI_Kit_Mark_02`, `MI_Kit_Mark_03`, `MI_Kit_Mark_04`, `MI_Kit_Mark_05`, `MI_Kit_Mark_06`, `MI_Kit_Mark_07`, `MI_Kit_Mark_08` with separate AtlasRect values, Mirror 0.
- No existing assets, levels, project settings or comic materials changed. The Play comparisons used a separate copy. [Placement, decals and 16° turn](Placement_Guides/Bricks.html)

## 14 December 2026, 19:33 · Astra · Townhouse leaf knots

- Reimported `SM_Fol_Moss_Swag`, `SM_Fol_Moss_Cornice`, `SM_Fol_Moss_Cascade`, `SM_Fol_Moss_Sill`, `SM_Fol_Moss_Corner`, `SM_Fol_Ivy` in /Game/Shamble/Level-Kit/Foliage/Meshes.
- Replaced the solid starts and curtain pads with overlapping leaves. Preserved the trails, wind weights on them, material slots and collision. No settings switched, no actor or level saved. [Foliage guide](FOLIAGE.md#place-a-leaf-knot)

## 14 December 2026, 19:03 · Astra · Vine starts and adjustable leaf edges

- Added `SM_Fol_Moss_Swag_A` and `SM_Fol_Moss_Swag_B` in `/Game/Shamble/Proofs/Foliage` with one `MI_Fol_VinedMoss` slot, Nanite off and no collision. Added matching static actors to `Lvl_Design_01` → `Shelf` with shadow casting and custom depth on, stencil 3 and NoCollision.
- Added `M_Fol_Edge`, `MI_Fol_Ivy`, `MI_Fol_Moss`, `MI_Fol_VinedMoss`, `MI_Fol_Leaf` and `MI_Fol_MossClump` under `Level-Kit/Foliage/Materials`. Defaults 1.30 cm, #383D24, strength 1. Added `T_Kit_Ivy_Edge` and `T_Kit_VinedMoss_Edge` under Textures with Do Scale Mips for Alpha Coverage off, all other texture settings inherited.
- Changed slot 0 on `SM_Fol_Ivy`, `SM_Fol_Moss`, `SM_Fol_Moss_Cascade`, `SM_Fol_Moss_Corner`, `SM_Fol_Moss_Cornice`, `SM_Fol_Moss_Sill`, `SM_Fol_Moss_Swag`, both proofs, `SM_Fol_Leaf_01`–`16` and `SM_Fol_MossClump_01`–`11` to their family instances. Kept both old materials.
- In `Lvl_Design_01` switched Render CustomDepth Pass on and stencil 0 → 3 for `SM_Fol_Ivy2`, `SM_Fol_Moss_Swag2`, `SM_Fol_Moss_Sill2` and `SM_Fol_Moss_Cascade2`. Added [FOLIAGE.md](FOLIAGE.md) and its README link. No project settings changed.

## 14 December 2026, 18:04 · Astra · Townhouse brick fidelity proof

- Added `T_Kit_Quarter_BrickA` and `T_Kit_Quarter_BrickB` in `/Game/Shamble/Proofs/Brick`. Both duplicate `T_Kit_Quarter` settings exactly, including 8192², sRGB on, default compression, Compress Without Alpha on, Never Stream off, World LOD group, bias 0 and group mips.
- Added `MI_Kit_Quarter_BrickA` and `MI_Kit_Quarter_BrickB` in the same folder. Both inherit `M_Kit_Quarter` and override only `Atlas` with the matching A or B texture. A uses full mortar shading. B halves the added shading.
- Proofs only. No settings switched on existing assets or in the project. No levels, actors, decals or kit files saved. [Gameplay comparison and slot 0 instructions](file:///D:/ChetGTP/outputs/Environment/Brick_Proof/Fidelity/Review.html)

## 14 December 2026, 17:39 · Astra · Straight sliding balconies

- Added `Sliding/BP_Kit_BalconySliding` and `Sliding/BP_Kit_BalconySliding_Plaster` under `/Game/Shamble/Level-Kit/Structures/Townhouse`. Both sides visible, independently editable from 0 to 100%, default 50%, travel 72 cm.
- Both Blueprints use a static root, wall, railing and track, movable leaves, shadows on and custom depth on with stencil 4. Wall and railing use BlockAll. Track and leaves use NoCollision.
- Added `Meshes/SM_Kit_Balcony_SlideTrack` (collision generation off, zero hulls) and `Meshes/SM_Kit_Balcony_SlideRailing` (collision import on, one convex hull per UCX, four total). Both use scene conversion, imported normals and tangents, existing materials, UV0 and UV1. Combine meshes, new materials, textures, animations, lightmap UV generation and Nanite off.
- Added [Mustafa’s placement guides](Placement_Guides/index.html) and [balcony instructions](Placement_Guides/Sliding.html). Linked from README. No existing Content, maps or project settings changed.

## 14 December 2026, 16:04 · Mansard Proof A applied

- Reimported and saved `T_Kit_QuarterRoof` from the 4096² sRGB kit source. Proof A keeps the original green `#75988A`.
- Verified all 12 roof meshes and the 25 roof placements on the shelf and both houses in a copy of the saved level, including Play. Only the texture package changed under Content.
- See [Mansard rollout](LEVEL_DESIGN_01.md#mansard-rollout) for the import check and captures.

## 14 December 2026, 14:47: Astra's two roof paint proofs under the comic look

- **New** in `/Game/Shamble/Proofs/Roof`: `T_Kit_QuarterRoof_ProofA` and `_ProofB` (Astra's files, 4096, every setting of `T_Kit_QuarterRoof`) and `MI_Kit_QuarterRoof_ProofA` and `_ProofB` (parent `M_Kit_QuarterRoof`, only `Atlas` overridden). Astra's original `T_Kit_QuarterRoof.png` is the file imported last night (same time and MD5).
- **Compared in Play only:** the roof material swapped on all 40 slots, six captures at House B's roof and the shelf's roof rows. Sheet: [roof_proof_sheet.jpg](level_design_01/roof_proof_sheet.jpg).
- **Seen:** lit slope current #719385, A #6E8D7D, B #839B82 (House B). Seams read as lines in A and B; the longer rust marks read as rust but 56 to 72% of the marks are 1 to 3 px specks; darker hips and rim make the roof's shape stronger, the outer edge more so in A.
- **Not changed:** `T_Kit_QuarterRoof`, both kit materials, the houses, the shelf, any setting. Write-up: [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md), "Roof paint proof".

## 14 December 2026, 14:40: ground-floor z-fighting checked; House A added to the brick and walk checks

- **Z-fighting inside both houses at the bottom floor** (Mustafa, from his Play session of 14:15 to 14:20): that was the slab-on-floor flicker fixed by the 1 cm raise at 14:21. Checked: no two ground-floor faces of either house, or of the level floor, share a plane, a facing and an area. A control with the floor moved to z = 1 in the calculation finds every slab. Nothing changed.
- **House A** (asked for in last night's version of the brick task): sunlit brick from the default camera, median per wall, 13.1 to 21.6 degrees before, 13.8 to 14.8 after; no extra capture. The soldier walks in and out of its front door at 630 cm/s with a 1 cm step.
- No asset or level changed. Write-up: [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md), "One red for all brick" and "The ground-floor flicker".

## 14 December 2026, 14:27: one brick red, test houses 1 cm up, folder move checked after the restart

- **Checked after the restart (editor started 13:45):** `Lvl_ThirdPerson` (118 actors) and `Lvl_Design_01` (369) load with no missing mesh, material or texture and no redirector under `/Game`. In Play the soldier holds the rifle on `HandGrip_R`; one shot takes `Target_Near_8m` from 100 to 50.
- **Changed:** `M_Kit_Quarter` and `M_Kit_QuarterRoof`, `Variation Hue (turns)` from 0.015 to 0. Brightness 0.07 and Instance Variation 1.0 kept; no material instance overrides them. Sunlit brick on House B, median per wall: 11.7 to 21.3 degrees before, 12.8 to 14.3 after. This holds for every kit piece, also in `Lvl_ThirdPerson`.
- **Changed:** `House_A` and `House_B` raised by 1 cm (z 0 to 1). The level floor no longer shows through the ground-floor slab: 46% (B) and 62% (A) of the visible slab before, 0 after. Walks through House B's corner entrance and front door: 630 cm/s, nothing pushed sideways, a 1 cm step up.
- **Saved:** the two materials and the two house actor files, nothing else. 2 captures. Write-up: [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md), "Colour variation of the kit pieces" and "The two test houses".

## 14 December 2026, 01:40: handoff file and a Blueprint guide for Mustafa

- **New:** [HANDOFF.md](HANDOFF.md) for the chats that take over: who is who, how Mustafa asks for work, what was done on 13 and 14 December and by which method, what is open.
- **New:** [BLUEPRINTS_FOR_MUSTAFA.md](BLUEPRINTS_FOR_MUSTAFA.md): the rifle, dummy, soldier and animation Blueprints as a map, how to watch a graph run in Play, which values are safe to change, and what to check when something stops working. Every default in it was read from the assets.
- **Kept:** the Play scripts and mesh readings of the Quarter kit update were copied from `Saved/QuarterUpdate/` to `docs/tools/quarter/`, because Lore does not track `Saved/`.
- **Not changed:** no asset and no level. Nothing was unsaved in the editor.

## 14 December 2026, 01:20: Townhouse Quarter kit updated from Astra's folder; new shelf rows and two test houses

- **Reimported** from `D:\ChetGTP\outputs\Environment\Quarter_UE`: the 34 foliage meshes, the two open windows, the two open doorways and `T_Kit_Ivy` (now 4096 wide). Materials, collision, Nanite off, LOD and texture settings read the same before and after; the assets now remember the new source folder.
- **New** in `/Game/Shamble/Level-Kit/Structures/Townhouse`: 40 meshes (roofs, cut corner, balconies, pilasters, shutters, railing, column doorways), `T_Kit_QuarterRoof` and `M_Kit_QuarterRoof` (a copy of `M_Kit_Quarter` with the roof texture). All 40 match Astra's table in triangles and collision boxes.
- **`Lvl_Design_01`:** six new shelf rows with the 40 pieces and their labels; House A (66 pieces) and House B (115) built from the recipes under the empty actors `House_A` and `House_B`, folder `Houses`. 369 actors.
- **In the game:** the soldier walks through House B's corner entrance and front door at full speed without touching anything. A shot through an open window and one through an open balcony each hit the dummy behind.
- **Seen and left as it is:** the ground-floor slabs flicker against the level floor (same height); pilasters and chimneys get no ink line where they meet a wall or the deck; streaky shadows on House B's roof.
- Write-up and pictures: [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md), "The new shelf rows" and "The two test houses".

## 14 December 2026, 00:44: all content moved under /Game/Shamble

- **Moved:** every asset outside `/Game/Shamble` into the layout of [FOLDERS.md](FOLDERS.md): one Characters folder, one Maps folder with all four levels, the Quarter kit split into Structures/Townhouse, Foliage and Rubble. 305 assets and 4 levels; the old-to-new table is in FOLDERS.md.
- **Levels:** `Lvl_ThirdPerson` and `LV_SupplyCrateStack_Pieces` were copied to `/Game/Shamble/Maps` (118 and 193 actors, same counts as the originals) and the originals deleted. `Lvl_ShambleCameraTest` was renamed.
- **Changed:** Project Settings > Maps & Modes: Editor Startup Map, Game Default Map and the default Game Mode now name the same assets at their new paths.
- **Removed:** all redirectors, including the 71 in `/Game/Kit/Quarter`, and the emptied old folders.
- **In the game:** nothing differs. Both levels load with no missing mesh or material, and Play starts the same soldier, rifle, camera and Game Mode; a shot still hits the dummy.
- **Backup** of Content, Config and docs from before the move: `Project DingerDoot/_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`. Asset paths in older entries below are the old ones.

## 14 December 2026, 00:25: he carries the rifle across his body and aims only on right mouse

- **Changed:** `ABP_Soldier_Rifle`. Without right mouse he walks and stands as before, with both hands on the rifle held across the body: butt at the right hip, muzzle up past the left shoulder, as in Mustafa's reference drawing. The aiming pose shows only while right mouse is held, the same moment the aim line shows.
- **How:** the template has no such pose, so the two hands are placed by six values (category Carry Stance in the animation Blueprint). The switch between the two takes 0.2 s.
- **In the game:** barrel at 45° when carrying, at the asked pitch within 1° when aiming. A click 0.1 s after pressing right mouse already fires and hits.
- Pictures: [stance_carry_and_aim.jpg](weapon_fire/stance_carry_and_aim.jpg). Write-up: [WEAPON_AMK9.md](WEAPON_AMK9.md), section "The two stances".

## 13 December 2026, 23:57: the AMK-9 is in his hand and shoots

- **New, the rifle:** `SM_AMK9` (4 detail levels), `M_AMK9` and two textures imported from `D:\ChetGTP\outputs\Weapons\AMK9` into `/Game/Shamble/Weapons/AMK9`, with `BP_Weapon_AMK9`. The soldier spawns one at Begin Play on his `HandGrip_R` socket and now uses `ABP_Soldier_Rifle` (a copy of `ABP_Unarmed` with the template's rifle pose and aim offset).
- **New, firing:** `IA_Fire` on left mouse in `IMC_Default`. `BP_ThirdPersonCharacter` passes the click to the rifle while right mouse is held. The rifle: one shot per 1.2 s, aim point raised 120 cm on floors, a Visibility trace from the Muzzle socket for 200 m, a chest-to-muzzle wall check, 50 point damage, a tracer and a hit mark, `MM_Rifle_Fire`.
- **New, targets:** `BP_TargetDummy` and three of them in `Lvl_Design_01`, folder `Targets` (8 m, 15 m, and behind the ground-floor open window of the example house).
- **In the game:** checked with real key presses: no shot without right mouse; the bolt time holds; the near dummy goes 100, 50, down, and is back after 3 s; a shot through the open window hits, one at brick stops, and he cannot shoot through a wall he stands against.
- **Not changed:** the camera component and its Data Asset, post-process, lighting, project settings, the shelf, `Lvl_ThirdPerson` (its soldier has the rifle too, through the character Blueprint).
- Full write-up: [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) for the graphs, [WEAPON_AMK9.md](WEAPON_AMK9.md) for the import.

## 13 December 2026, 22:42 · Brick relief in Lvl_Design_01

- Saved A, B and C in `Proof_Brick` at 6 m intervals. The three proof assets live under `/Game/Shamble/Proofs/Brick`.
- B changes the outline at the ledge and foot. C brings out the brick courses most in sunlight. The original kit and shelf are unchanged.
- See the [gameplay sheet and slow-turn findings](BRICK_PROOF.md).

## 13 December 2026, late: kit colour variation explained; nothing changed

- **Found:** `M_Kit_Quarter` turns the hue and scales the brightness of each kit piece by a random amount taken from the piece's world position. The colour belongs to the place: a wall moved 4 m went from hue 6.8 to 16.1.
- **Already adjustable:** the amounts are parameters in the material: `Variation Hue (turns)` 0.015, `Variation Brightness` 0.07, `Instance Variation` 1.0. No parameter was added and no default changed.
- **Shown:** four versions from the game camera on one sheet (as now, hue at half, hue off, both off), made with temporary material instances in Play only. Sunlit brick hue as now 6.8 to 21.3; with the hue shift off 13.9 to 14.5.
- **Not changed:** no asset, no level, no setting. `M_Kit_Quarter` still carries its date of 12 Dec 2026 17:54.
- **Open:** Mustafa chooses the values. `Wall_Door` and `Wall_DoorOpen` were not captured in every version.
- Full write-up: [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md), section "Colour variation of the kit pieces".

## 13 December 2026, night: design level Lvl_Design_01

- **New:** `/Game/Shamble/Maps/Lvl_Design_01`, made from `Lvl_ThirdPerson` as a template: World Partition with streaming off, One File Per Actor, same Game Mode. `Lvl_ThirdPerson` was not changed.
- **In it:** the five light actors and both Post Process Volumes (no setting differs), a 160 x 160 m floor with `MI_Floor_Paper`, a Player Start at the centre, a shelf of 21 pieces with editor-only labels, and the townhouse 48 m east as an example. No template shapes, no painted foliage, no sky sphere.
- **In the game:** Play starts the conscript on the floor with the Shamble camera at its default view. That view shows 7 of the 21 shelf pieces whole; a 6 m grid of 21 does not fit one view.
- **Look against `Lvl_ThirdPerson`:** ink and sunlit surfaces the same; shaded brick 16 to 44% brighter, with a different tint per wall piece. Cause not tested.
- **Foliage:** the 27 Foliage Types read Cull Distance 0-0 and take instances in the new level (script test, removed again).
- Full write-up: [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md).

## 13 December 2026, evening: Motion Blur off; folder rules written

- **Changed:** `PPV_ComicLook` in `Lvl_ThirdPerson`: Motion Blur Amount override from off to on, value from 0.5 to 0.
- **Changed:** Project Settings > Rendering > Default Settings > Motion Blur from on to off (`r.DefaultFeature.MotionBlur=False` in `Config/DefaultEngine.ini`).
- **In the game:** no motion blur. A frame taken while turning is still softer than one standing still (sharpness 359 against 542; with Motion Blur on it was 298 against 640). Anti-aliasing is TSR; not changed.
- **New rule:** [FOLDERS.md](FOLDERS.md) sets the target layout under `/Game/Shamble/`. New assets go there from now on; existing assets were not moved.
- No asset was created. How the sharpness check is done: [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md).

## 13 December 2026: painted foliage no longer culled by distance

- **Wrong:** the 183 painted moss clumps and leaves around the townhouse were cut by distance (clumps at 40 m, leaves at 20 m). The game camera sees ground from 40.5 m, so leaves never showed and clumps popped at the bottom edge of the picture.
- **Changed:** Cull Distance on 27 Foliage Types in `/Game/Level-Kit/Quarter/Foliage`: `FT_Fol_MossClump_01` to `_11` from 2500-4000 to 0-0, `FT_Fol_Leaf_01` to `_16` from 1200-2000 to 0-0.
- **Changed:** the 4 Instanced Foliage Actors in `Lvl_ThirdPerson` (51 components) from Start / End 1200 / 2000 and 2500 / 4000 to 0 / 0, and saved.
- **In the game:** every painted clump and leaf is now drawn at any distance; nothing else was touched. Cost: 183 instances of 2 triangles.
- **Known error in the write-up:** the "doorway" readings were taken with the soldier 3 m too high. Street and inside readings are correct.
- Full write-up: [FOLIAGE_POPPING.md](FOLIAGE_POPPING.md). Level and method notes: [LEVEL_NOTES.md](LEVEL_NOTES.md), [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md).
