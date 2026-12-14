# Changelog

Newest entry on top. One entry per piece of work, six lines at most, with a link to the full write-up.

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
