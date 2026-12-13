# Changelog

Newest entry on top. One entry per piece of work, six lines at most, with a link to the full write-up.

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
