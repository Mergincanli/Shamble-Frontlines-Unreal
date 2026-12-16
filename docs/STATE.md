# Project state

> Since 14 December 2026, 00:44, all content lives under `/Game/Shamble/`. Asset paths in this file from before then are the old ones; the old-to-new table is in the project's `docs/FOLDERS.md`.

Last updated: 16 December 2026, 12:40. Facts come from the files and reports checked from 13 to 16 December. Since 14 December, 16:04 they come mostly from the project's change log and write-ups (`unreal-project/`), with Astra's and the Unreal Assistant's numbers as they reported them. The comic-look slider values are from 12 December and were not read again. `MI_PP_ComicLook` was saved again on 14 December, 18:28, with no task in the change log, so check the editor if a number matters.

## Unreal project

- Engine: Unreal Engine 5.9, Blueprint only. Project **ShambleFrontlinesUnreal** (renamed from TestSlop on 12 December) in `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal`.
- Three levels. `Lvl_ThirdPerson` (Third Person template) holds the first test street: `unreal-project/LEVEL_NOTES.md`. `/Game/Shamble/Maps/Lvl_Design_01` (made 13 December), called the Gym since 15 December, is the clean design level: a 160 x 160 m paper floor with the same light and look. Since 15 December, 01:15 it holds a museum of every asset (seven category rows, each item labelled with its name, what it is and its size), a wall gallery (E1 to E7, from a bare brick front to a street front dressed with flora and street props) and a vehicle spot next to House A, besides the two test houses, the example townhouse, the weapon range and the vision and see-through tests: `unreal-project/LEVEL_DESIGN_01.md`. The folder move was checked after an editor restart on 14 December, 14:20: both levels load with nothing missing and no redirector, and the rifle still fires.
- **Map 01 blockout** (16 December): `/Game/Shamble/Maps/Lvl_Map01_Blockout`, built by one script from `Map01_Layout.json`, traced from Mustafa's sketch and made exactly symmetric (`unreal-project/Claude outputs/Map01/`). The ground with six lakes; water at −0.6 m with invisible shore walls that stop soldiers and vehicles, not sight or shots; the centre and three hills at 3.5 m; six ramps of 15°; nine cover blocks; twelve labelled 7 m structures; nine `BP_HarvesterSpot` (Team, Kind; `Core/HarvesterSpot`); three tagged team starts, with Play starting at C through `BP_StartTagGameMode`. From start C at 6.3 m/s: 20.4 s to the nearest centre ramp, 43.6 s to start A; the narrowest gap is 10.9 m. A rebuild deletes the `Map01` folders, so dress it in other folders. No navigation mesh, vision shade or see-through actor yet. Write-up: `unreal-project/MAP01.md`; questions Q37 to Q42.
- **In-game menu** (15 December, 14:30): `WBP_GameMenu` in `/Game/Shamble/UI/Menu`, `IA_Menu` on Escape and P. Resume, Options with Graphics Quality (Low, Medium, High, Ultra) and Main Menu as a placeholder; the game keeps running. `Config/DefaultScalability.ini` keeps the resolution at 100%, view distance and foliage full and the sun's shadows on at every level, and caps the detail level (High LOD1, Medium LOD2, Low LOD3; on Ultra Unreal chooses by distance). Lumen goes off below High (Unreal's own). The check per level waits for an editor restart. Write-up: `unreal-project/MENU.md`; questions Q56 and Q57.
- The project has its own `docs` folder, written by the Unreal Assistant and Claude. `unreal-project/` here is a text copy of it.
- Content folders: everything is under `/Game/Shamble/` since 14 December, 00:44, in the layout of `unreal-project/FOLDERS.md`, which also has the old-to-new table.
- Unreal Assistant: the editor's Assistant panel, running local Claude Code. On Opus 5.5 since 14 December, in a new chat that started from the project's `docs/README.md` and `docs/HANDOFF.md` (the previous chat's handover of 01:40). The project's `docs\Claude outputs` holds a copy of this repo's `HANDOVER.md` from 00:41; the live one is here. Use effort High or Medium for routine work, and Xhigh only for hard problems. Its chats are not visible elsewhere, so it writes a file for every task.
- Unreal Canvas: Claude Code is connected as its agent. Image generation in Canvas needs a provider API key (for example a Gemini key from Google AI Studio).

## Camera

- Component `BPC_ShambleFollowCamera` on the player character, with its numbers in the Data Asset `DA_ShambleCamera`. Presets: Classic, Tactical, Iso, IsoPlus and Foxhole.
- Default view: 24.5 m up, 34.7 m back, 30.7 degrees down, 13 degree vertical lens, 42.5 m from the soldier's feet.
- At 1920 x 1080 a 1.8 m soldier is about 169 px tall, 1 m is about 112 px, and the ground in the picture is 40.5 to 61 m from the camera.
- Controls: right mouse aims, middle mouse turns the camera, F6 opens the tuning panel.
- Full write-up, with known problems: `unreal-project/CAMERA_BUILD.md`.

## Comic look (post-process)

- Volume `PPV_ComicLook` (unbound) with the blendable `MI_PP_ComicLook` (parent `M_PP_ComicLook`).
- `M_PP_ComicOutput`, the old "Replacing the Tonemapper" pass, was removed from the volume because it most likely crashed the editor when Play stopped. Nothing uses it any more, so it can be deleted.
- Unreal's tonemapper stays in place but neutral: Tone Curve Amount 0, Blue Correction 0, Expand Gamut 0. Bloom, Lens Flare, Vignette, Film Grain and Chromatic Aberration are off, and exposure is manual at EV100 0.
- **Exposure Compensation must stay at 0** on this volume, or colours come out twice as bright.
- Parameters on `MI_PP_ComicLook`, as reported on 12 December:
  - Colour Fidelity 1
  - Wobble Strength 0.23 and Boil Speed 0 (Mustafa's choice: a little wobble, no boil)
  - Band Softness 0.03. Number of bands: 2 is boldest, 3 is the middle ground, and 4 or more starts to look like normal shading.
  - Hatching AO Radius 50 cm, AO Strength 4, Edge Inset 4 cm, Stroke Width 2.2 cm, Density 9 strokes per metre, Angle 45°, Hatching Strength Props 0
  - Debug Hatch Mask: red shows the cast-shadow area, yellow shows high ambient occlusion
  - Outline thickness and outline colour (dark brown)
- Custom stencil values (`r.CustomDepth = 3`): 1 crates, 2 characters (no hatching), 3 foliage (no ink, no hatching), 4 Townhouse kit (outer silhouette only, no wobble). The value sits on the placed component, not on the mesh asset.
- No hatching shows at the game camera: it fades out at 40 m and the camera is 42.5 m away.
- **Motion blur is off** since 13 December, about 19:44: `r.DefaultFeature.MotionBlur=False` in the project settings, and `PPV_ComicLook` now overrides Motion Blur Amount. The Unreal Assistant's check was still running when this was written.
- Sun: DirectionalLight source angle 0.03°, for hard shadows. A pitch of about −40° was suggested to give the hatching room to fade.
- Floor: `MI_Floor_Paper` (sRGB 234, 226, 206) on the Floor actor only.

## Vision and seeing inside buildings

- **Vision rule** (14 December, 20:55): `BPC_Vision` in `/Game/Shamble/Core/Vision`, on the soldier as `Vision`. Eyes 165 cm above his feet, a 190° cone, a free line to an enemy's head or chest, a fade of 0.1 s. `HeightCounts` is off, so the floor, roof or ledge either soldier stands on doesn't hide. The dummies count as enemies. V shows the debug lines. It costs 0.065 ms a frame with 3 dummies and 0.48 ms with 30. Tests in `Lvl_Design_01`, folder `Targets/Vision`. Write-up: `unreal-project/VISION.md`.
- **The shade**, the darker ground outside his sight (`PPV_Vision` with `M_PP_VisionShade`), is a debug view, off by default since 21:05; key B switches it. Off it costs nothing, on about 2.2 ms. It runs after the tonemapper, so the comic look is untouched. Only `Lvl_Design_01` has it.
- **See-through** (14 December, 23:40; fixed 15 December, 00:45): `BP_SeeThrough` (placed as `SeeThrough`, every value in one place, changeable while playing), `MF_SeeThrough`, `MPC_SeeThrough` and the material copies `MI_Kit_Quarter_SeeThrough` and `MI_Kit_QuarterRoof_SeeThrough`, in `/Game/Shamble/Core/SeeThrough`. `M_Kit_Quarter` and `M_Kit_QuarterRoof` got a switch `SeeThrough`, off by default.
  - Inside a house, his floor's outer walls that face the camera drop in 0.2 s to 125 cm (the ground-floor sill at 95 plus 30). The floors above and the roof hide but keep their shadows. A round hole of 250 cm opens anything else between the camera and him. Outside, nothing changes. No transparency: a hard cut with a solid dark band on top.
  - Since the fix the circle cuts only what is nearer the camera than he is, measured along the ground (`CircleMarginCm` 20), and his house's outer walls only drop (`CircleSkipsOuterWalls` on).
  - The cursor ray skips hidden and cut-away pieces (`BP_SeeThrough.AimTrace`), so he faces where you point: within 4.4° on both floors, and 8 of 8 shots hit.
  - Write-up: `unreal-project/SEE_THROUGH.md`. Its limits are under "Known problems".

## Characters

- `SKM_Conscript_CDX`: the conscript made by Astra in Blender (`D:\ChetGTP\outputs\SKM_Conscript_CDX.fbx`), on the `SK_Mannequin` skeleton and set as the mesh on `BP_ThirdPersonCharacter`. Manny's animations work on him.
- Fixed again in Blender on 13 December (coat weights, mask). That version is not reimported yet.
- Colour check after the earlier fix: coat (121, 20, 24), boots (33, 32, 35). His colour texture has an sRGB override.
- A second conscript, `Conscript_ColourCheck`, stands in the test street next to the crate stack.
- An earlier Claude-built version (`C:\Users\MErgi\Downloads\SKM_Conscript.fbx` and `.blend`) is superseded.

## Weapons

- **AMK-9 rifle**, the first weapon. Astra rebuilt it from the web game's model: one rigid static mesh, four detail levels (4,198 / 2,214 / 1,204 / 664 triangles), 112 cm long, pivot at the pistol grip, one material, two 2048 textures. Files: `D:\ChetGTP\outputs\Weapons\AMK9`. The bolt is not a separate part.
- **In Unreal since 13 December, 23:57:** `/Game/Shamble/Weapons/AMK9` (`SM_AMK9`, `M_AMK9`, `BP_Weapon_AMK9`, socket `Muzzle`). The soldier spawns one at Begin Play on his `HandGrip_R` socket and uses `ABP_Soldier_Rifle`.
- **Shooting, version one:** right mouse aims, left mouse fires (`IA_Fire`), only while aiming. One shot per 1.2 s. The aim point is raised 120 cm when it lies on a floor. A Visibility trace runs 200 m from the muzzle, a chest-to-muzzle check stops shots through a wall he leans on, 50 damage, a tracer and a hit mark. Tunable variables sit in the category "Tuning" on the rifle. Write-ups: `unreal-project/WEAPON_AMK9.md` and `unreal-project/WEAPON_FIRE_BLUEPRINTS.md`.
- **Ammo and the reload** (16 December, 11:35): a magazine of 5, unlimited reserve; R reloads (`IA_Reload`), and an empty rifle reloads by itself. One round goes in at a time, on one clock (`BPC_HandlingClock`, numbers in `DA_AMK9_Handling`): the bolt opens at 0.00 s, the fired case drops at 0.67 s (only when the last round was fired), rounds go in from 1.44 s every 0.45 s, the bolt closes 0.43 s after the last and the rifle is ready 0.30 s later: 3.97 s from empty. `SetReloadRate` and `JumpToBoltClose` work at any moment and every step is broadcast (`OnReloadEvent`), ready for the active reload. Test hook: R again during a reload makes the rest 1.5× faster (`DebugActiveReload`). A temporary readout, "4 / 5" (`WBP_AmmoReadout`).
- **Sound** (16 December, 11:35), in `/Game/Shamble/Audio/Weapons/AMK9` and `/Game/Shamble/Audio/Mix`: `MS_AMK9_Shot` at the muzzle, long outdoors and short inside an Audio Volume tagged Indoor (over House A and B); `MS_AMK9_Handling` for the reload and for the bolt after every shot (`BoltCycleSounds`), the round sounds alternating A and B. Shots carry to 250 m, at most 12 at once, through a limiter; reloads to 30 m, 8 dB under. You hear from the soldier's eyes (`BPC_AudioListener`), not from the camera. Audio costs 0.15 ms a frame. Listening checklist and limits: `unreal-project/WEAPON_AMK9_SOUND.md`; questions Q50 to Q55.
- **Aim line** (15 December, 12:50): `BP_AimLine` and `M_AimLine` in `/Game/Shamble/Core/AimLine`, `BPI_ShotLine` in `/Game/Shamble/Weapons`. While right mouse is held, a thin magenta line runs from the muzzle of the weapon in use to the first thing the shot would hit, with a dot there; with no hit it fades out 3 m past the aim point. It is a real translucent, unlit mesh seen only by its owner, so it shows in a packaged game too. Every weapon answers `GetShotLine`: the rifle from its `Muzzle` socket, the Hornet from its `muzzle` bone. A new weapon needs a `Muzzle` socket and the interface. It replaced the old debug line from the chest.
- **Targets:** `BP_TargetDummy` (100 health, back after 3 s), three in `Lvl_Design_01`.
- **Simple on purpose, still to do:** since 14 December, 00:25 he carries the rifle across his body and takes the aiming pose only on right mouse, but there is no rifle walk or strafe set yet (the template has them), the front hand is not fitted to this rifle, and the barrel does not swing sideways to the target. There is no reload animation yet.

## Vehicles

- **Hornet**, the Empire's tier-one vehicle: a one-wheeler with a gun box on top. Built by Astra in Blender. **In Unreal since 14 December, 22:30**, in `/Game/Shamble/Vehicles/Empire/Hornet`: `SK_Hornet` (four detail levels, one skeleton, one slot), `M_Hornet` and `MI_Hornet_Empire`, `BP_Hornet` (get in, drive, aim, fire) and `ABP_Hornet` (wheel, lean, gun turn and nod, all procedural). Write-up: `unreal-project/HORNET.md`.
  - **Driving:** E gets in and out. W forward, S brakes then reverses, A and D turn; measured 12 m/s top speed, 4 m/s reverse, 140°/s. It climbs the 15 cm curb and stops at the 55 cm step. It doesn't fit the kit's doorways (245 cm; the Hornet is 275 to 306 cm). The camera follows the hidden soldier. The Hornet reads its own keys, not through `IMC_Default`.
  - **Gun:** tap left mouse for pellets (8 × 12 damage at 5 m, none at 25 m), hold for the slug (120 at 35 m, with a kick that tips the body back). It turns ±60°, 40° up and 17.5° down; the decision says 25° down (Q34). While he rides, his vision cone comes from the gun, and vehicles block sight.
  - **Looks, still to choose** (Q33, Q07): stencil 2 and 2048 textures for now. The plum reads #8E3E81 on screen.
  - **Cost:** about 0.5 ms a frame for one Hornet driving and firing.
  - **Test group:** `Lvl_Design_01`, folder `Vehicles/Hornet`, at the vehicle spot next to House A since 15 December.
- Size: 3.05 x 1.01 x 3.06 m with the aerial, after scaling up 1.5 times on 13 December. Wheel radius and axle height 0.6315 m.
- Four detail levels: 17,728, 8,900, 3,996 and 1,452 triangles. One material slot.
- Six bones: `root`, `wheel_roll`, `chassis` (leans around the axle), `head_turn`, `head_nod` and `muzzle` (an attach point with no weights).
- Tested in Blender: lean 12° forward, 12° back and 30° back; the gun turns a full circle with the nod at rest.
- Textures: 4096 px masters, `T_Hornet_BC`, `_ID` (red = faction mask), `_ART` and `_N` (Blender convention, so flip green in Unreal). They show at 2048 in Unreal (Maximum Texture Size): never below 2K (Q31, answered 15 December).
- Colour: `FactionPrimary` #993486. The lit purple on the "11" frame reads #8A397A in Astra's proof render.
- The hull is 48 cm wide. That is fine: the soldier disappears into the Hornet when he gets in, so it needs no room for a body.
- Decided on 13 December: a turret with a limited arc, a spring lean on the chassis bone, and the 3,996-triangle level as the main model if it looks the same in Unreal. At the import it didn't quite: that level (LOD2) has a simpler tread and trim, while LOD0 and LOD1 look the same. The game camera shows LOD1 (Q33). See `DECISIONS.md`.
- Files: `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`, with the folders `FBX`, `Textures`, `Review`, `Source` and `_archive`. The four FBX files (centimetres, scale 1) were checked independently before the move.

- **Leaper**, the Soviets' four-legged walker with a driver's cabin and a twin gun on top. Built by Astra in Blender (14 December, with a second pass after): 6.50 m between the planted leg tips, 5.01 × 7.50 × 4.46 m with its legs, 29 bones, the graphite knee bands, a rig that lets the gun dip 45° and turn 60° to each side. **In Unreal since 15 December, 23:35**, in `/Game/Shamble/Vehicles/Soviets/Leaper`: `SK_Leaper` (four levels, 31,876 / 15,984 / 7,124 / 2,800 triangles, 29 bones), `M_Leaper` and `MI_Leaper_Soviets` (#D41414, normal strength 0.44, vision fade), textures at 4096. The FBX was exported by script from a copy of `Leaper_GAME.blend` (Blender 5.2.3) into Astra's new `FBX` folder; her originals are unchanged.
  - **The legs** (16 December, 00:55): `CR_Leaper` solves each leg as Astra's rig does (the yaw to the foot target, then the two-bone hinge, no stretch, her limits), run in `ABP_Leaper`. Against `Rig.json` it matches to 0.0001°.
  - **`BP_Leaper`** (a Pawn): E gets in as the driver, W, S, A and D drive, L shows the debug view. It steps in diagonal pairs (0.25 s steps, a 41 cm lift walking and 30 cm turning, a 6.5 cm bob), the hull follows the feet up to 15°, and it steps up to 110 cm. Planted feet slide at most 0.06 cm on flat ground up to 8 m/s; at 6 m/s over rubble 7 cm, clean at 5 m/s. `CR_Leaper` costs 0.10 ms; `BP_Leaper`'s whole tick 0.38 to 0.43 ms while walking.
  - **Placed:** `Leaper_Test` in `Lvl_Design_01` at (−400, 3000), folder `Vehicles/Leaper`, and a 10 m test lane north of House A (`Vehicles/Leaper/Lane`).
  - **Not built yet, Part 3:** the gunner's seat and gun, the leap and its knock-down, the arc lines. Questions first: Q43 to Q49.
  - **Known:** the root bone has a scale of 100 since the import (Q49); the legs block sight as well as shots until there is a shot channel (Q47); the collision shapes are rough (straight leg capsules, no turret box yet).
  - Decided: the gunner's arc of 120°, a 45° dip on the mount with 35° as the game limit, the leap and its knock-down as in `DECISIONS.md`.
  - Write-up: `unreal-project/LEAPER.md`. Astra's package: `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper`.

## Kits and foliage

- **Townhouse Quarter kit**, by Astra (`D:\ChetGTP\outputs\Environment\Quarter_UE`). In Unreal: the first import of 12 December, built into the test street and the example house, and brought up to date with Astra's folder on 14 December, 01:20. Specs: `KIT_SPEC.md`.
- **Reimported on 14 December, 01:20:** all 34 foliage meshes and `T_Kit_Ivy` (now 4096 wide) (rebuilt vines, leafy ground moss, the settled green-brown leaf edge), the two open windows (shutters and sills now stick out like the first window), and the two open doorways (square pillars, curved top with a wedge stone). The round-column doorway is kept as `SM_Kit_Wall_DoorOpen_Columns` and its plaster twin.
- **New on 14 December, in Unreal since 01:20: roofs, cut corner, balconies, pillars, shutters.** In `/Game/Shamble/Level-Kit/Structures/Townhouse`; all 40 match Astra's table in triangles and collision boxes. `M_Kit_QuarterRoof` is a copy of `M_Kit_Quarter` with the roof texture, so the kit's colour rules apply to the roof too. 40 pieces, 38 new FBX files, one new texture `T_Kit_QuarterRoof` (4096, about 3.5 texels per cm) and a second material slot `M_Kit_QuarterRoof`. Astra's audit passed 84 of 84 checks. The list and the rules are in `KIT_SPEC.md`; how to place them is in Astra's `PLACEMENT.md` in the kit folder.
- **Sliding balconies** (Astra, 14 December, 17:39): `BP_Kit_BalconySliding` and `BP_Kit_BalconySliding_Plaster` in `/Game/Shamble/Level-Kit/Structures/Townhouse/Sliding`, with the meshes `SM_Kit_Balcony_SlideTrack` and `SM_Kit_Balcony_SlideRailing`. Both leaves slide from 0 to 100% on their own (default 50%, travel 72 cm). Astra's placement guides (balconies, bricks, decals, the townhouse) are in `unreal-project/Placement_Guides/`.
- **Torn plaster decals** (Astra, 14 December): 30 patches and three joints (J1 to J3) as material instances in `/Game/Shamble/Level-Kit/Structures/Townhouse/Decals/Instances`. How to place them: `unreal-project/Placement_Guides/Decals/PLACEMENT.md`. The wall gallery shows them on a plaster front.
- **Two test houses**, built in `Lvl_Design_01` on 14 December from Astra's recipes (`Quarter_UE\Recipes\HouseA.json`, 66 pieces, and `HouseB.json`, 115), folder `Houses`. The soldier walks through House B's corner entrance and front door without touching anything; a shot through an open window and one through an open balcony hit the dummy behind. Since 14 December, 14:27 both houses stand 1 cm up: the level floor no longer shows through the ground-floor slab (46% of the visible slab on B and 62% on A before, none after), and the walks still pass at full speed. Seen and left: pilasters and chimneys get no ink line where they meet a wall or the deck, and House B's roof has streaky shadows.
- **Brick depth proof** (13 December, 22:42): three versions of the plain wall stand in `Lvl_Design_01`, folder `Proof_Brick`. B (a projecting ledge and plinth, 428 triangles) changes the outline. C (a normal map) separates the bricks most in sun and fades in shade. Decided on 14 December: the plinth only (Q24); that evening raised bricks came back as an option (below). Since 15 December the three walls stand in the wall gallery (E6). Write-up: `unreal-project/BRICK_PROOF.md`.
- **Brick fidelity proof** (Astra, 14 December, 18:04): `T_Kit_Quarter_BrickA` (full mortar shading) and `T_Kit_Quarter_BrickB` (half), 8192 like the kit atlas, with `MI_Kit_Quarter_BrickA` and `_BrickB`, in `/Game/Shamble/Proofs/Brick`. Dark mortar: today 1.9% of the wall, A 19.1%, B 12.3%. Mustafa likes all three, picked per wall.
- **Brick variety proof** (Astra, 14 December, 20:10), in `/Game/Shamble/Proofs/Brick/Variety`: `BP_RaisedBricks` places separate raised bricks (`SM_Kit_Brick_Raised_A` to `_D`) on a wall, with Amount (8), Depth (3 cm) and Seed (17). Custom depth is off on them, so no ink line and no flicker. Also a clean atlas (`T_Kit_Quarter_Clean`, a fourth 8K atlas, with `MI_Kit_Quarter_Clean`) and mark decals (`T_Kit_BrickMarks` at 1024, `M_Kit_BrickMarks`, `MI_Kit_Mark_01` to `_08`). Nothing existing changed. `BP_RaisedBricks` is its own actor, so it doesn't follow a moved wall or drop with the see-through yet.
- **Kit colour:** `M_Kit_Quarter` and `M_Kit_QuarterRoof` shifted the hue and brightness of every piece by its position in the world. Since 14 December, 14:27 the hue shift is off in both (`Variation Hue (turns)` 0; `Variation Brightness` 0.07 and `Instance Variation` 1.0 kept; no instance overrides them). Sunlit brick now runs from 12.8 to 14.3 degrees on House B (11.7 to 21.3 before) and from 13.8 to 14.8 on House A (13.1 to 21.6). Decided next, not built: colour per building, through one material instance per colour (Q25).
- **Roof paint proofs** by Astra (14 December, 14:04): `Quarter_UE\Textures\T_Kit_QuarterRoof_ProofA.png` (green #75988A) and `T_Kit_QuarterRoof_ProofB.png` (sage #8DA68F), 4096, the layout of `T_Kit_QuarterRoof`. The original texture is untouched (same date and MD5 as the import). In Unreal since 14:47 in `/Game/Shamble/Proofs/Roof`: the two textures and two material instances of `M_Kit_QuarterRoof`; no level uses them. Under the comic look the lit slope measures #719385 today, #6E8D7D in A and #839B82 in B. **Proof A was applied at 16:04** (Q30): `T_Kit_QuarterRoof` reimported from the kit source, the original green #75988A kept, all 12 roof meshes and 25 roof placements checked. The proof assets can go.
- **Damage set** by Astra, stage 1 done on 14 December: 16 grey pieces in `D:\ChetGTP\outputs\Environment\Quarter_Damage_Blockout`. A six-bay test run (intact, transition, ruin, ruin, transition, intact) of 6,052 triangles: the breaks continue across the joints, the cornices end in broken stone, and the exposed masonry follows the wall's 40 x 17.5 cm brick courses. Joint gaps 0 cm, 34 of 34 wall pairings and 49 of 49 audit checks passed. All breaks are non-climbable. Blender 5.2.3; the 124 existing kit files are unchanged. Stage 2 (a paint proof on the run, stepped collision, a proof FBX) was prompted on 14 December, into `Quarter_Damage`. That folder existed on 15 December, 01:15; its report hasn't been checked here.
- **Half-timbered kit and corner breach**, by Astra: 68 meshes on a 4K atlas. Ready in Blender, not imported.
- **Foliage in the test street:** 10 placed pieces (four moss bushes, six vines) and 183 painted pieces (94 moss clumps, 89 leaves). No cull distance since 13 December: `unreal-project/FOLIAGE_POPPING.md`.
- **Foliage look:** settled on 13 December (`LOOK.md`). Astra has applied it in its folder. Proof pictures: `D:\ChetGTP\outputs\Environment\Foliage_Proof`.
- **Leaf edges as a setting** (Astra, 14 December, 19:03): `M_Fol_Edge` draws the rim, with Edge Width (1.30 cm), Edge Colour (#383D24) and Edge Strength (1) on one instance per family: `MI_Fol_Ivy`, `MI_Fol_Moss`, `MI_Fol_VinedMoss`, `MI_Fol_Leaf` and `MI_Fol_MossClump` in `Level-Kit/Foliage/Materials`. New textures `T_Kit_Ivy_Edge` (4096) and `T_Kit_VinedMoss_Edge` (2048). The old materials are kept. Four foliage pieces in `Lvl_Design_01` got custom depth and stencil 3. How to tune: `unreal-project/FOLIAGE.md`.
- **Leaf knots** (Astra, 19:33): the five vines and the ivy curtain's pads start from knots of overlapping leaves instead of solid lumps (version A of the proof meshes `SM_Fol_Moss_Swag_A` and `_B` in `/Game/Shamble/Proofs/Foliage`). Trails, wind weights, slots and collision are unchanged.
- **Street props and urban flora:** StreetProps (14 meshes) in `Level-Kit/Props/StreetProps` and UrbanFlora (18 meshes) in `Level-Kit/Foliage/UrbanFlora`, copied in from Astra's UE 5.9 packages on 15 December, 01:15.
- **Urban Flora V2** (Astra, 15 December, 10:31): 12 flora meshes replaced at the same paths (window box, climbing rose, cornice garland, hanging basket, trellis, four pots, a stone planter, a park hedge, a blossom tree) and two new scatters (blossom grass, fallen petals). Two materials, `M_Flora_Opaque` and `M_Flora_Cards_Masked`, and six textures at 2048 in `UrbanFloraV2`. Write-up: `unreal-project/level_design_01/UrbanFloraV2.md`.
- **Flower heads** (Astra, 15 December): the proof at 13:00, rolled out at 13:25 to the 14 urban flora meshes. `M_Flora_Petals` and `MI_Flora_Petals` (Petal Lines 1.00, Outline 0.88, Heart Shading 0.87) and one mask texture, `T_FloraV2_PetalMasks` (2048). 195 heads, each with its own turn and mirror. No extra triangles. At the game camera a rose is about 18 px tall. Write-up: `unreal-project/level_design_01/UrbanFloraV2.md`.
- `SupplyCrateStack`: blocked out from cubes in Unreal, textures baked, merged into one mesh (stencil 1). The editable source pieces are saved separately.

## Astra's setup

- Project rules: `AGENTS.md` in `D:\ChetGTP\outputs`, with the game camera, the look order, the palettes and the construction rules. Copy here: `ART_DIRECTION.md`.
- Two skills: `senior-tech-artist` for units and `environment-tech-artist` for the world. They exist in two folders on the PC (`C:\Users\MErgi\.codex\skills` and `D:\ChetGTP\outputs\.agents\skills`).
- The Hornet, the AMK-9 and the Leaper ran in Blender 4.3.2 in Astra's cloud workspace. The kit, the foliage, the roof proofs and the damage set ran in Blender 5.2.3 on the PC. A file saved in 5.2.3 may not open in 4.3.2 again.
- Since 14 December Astra also installs its work in the Unreal project itself and writes its own entries in the project's change log: roof proof A, the balconies, the brick and foliage proofs, the leaf knots and the urban flora. It runs its Play comparisons in a separate copy of the level.
- `AGENTS.md` got two changes on 13 and 14 December: the settled foliage rule, and a palette row "Mansard roof metal #75988A". A third change was prompted on 14 December: the "muted and light" line out, and the Townhouse brick as the reference (Q14). `ART_DIRECTION.md` here is still the copy of 13 December, 16:57.

## Tools

- Blender 5.2.3 LTS with the official Blender Lab MCP add-on 1.0.3 (localhost:9876, Auto Start on). Claude reaches it through the Blender connector.
- Claude Code CLI on the PC: used for Blender MCP work and the Lore setup.
- Astra (ChatGPT / Codex): Blender modelling, texturing and audits. Its outputs go to `D:\ChetGTP\outputs\`.
- Nano Banana (Gemini): concept art.
- Lore: version control for the Unreal project. See `LORE.md`.

## Known problems

- More than one Unreal Assistant chat worked in the project on the night of 13 December. One chat found the level and the camera component saved by another while it had them open. A chat has to reload what it changes from disk first, and two chats should not save the soldier's Blueprint or `IMC_Default` at the same time. Since 14 December Astra works in the same editor too, and twice a save came from outside the task: the editor's own Save at 22:15, and a Save run at 12:49 on 15 December.
- Nanite is on by default when a mesh is imported into this project. The rifle came in with it on and showed 1,566 instead of 4,198 triangles until it was switched off.
- See-through works in House B only. Things mounted on a wall (raised bricks, vines, decals) don't drop with it yet; the circle still cuts inner walls beside him; one cut height serves every floor; inner walls are listed by hand; the stairwell is a slab tile hidden in Play, so the kit needs a slab with an opening and real stairs. It costs 1.3 ms of game thread while he is inside. See `unreal-project/SEE_THROUGH.md`, section 5.
- The old ruin pieces (`Ruin_HalfHeight`, `Ruin_BrokenTop`, `Ruin_Corner`) don't fit their intact neighbours: bigger, more orange bricks, and the cornice ends in a straight cut at the joint. The damage set that replaces them passed its fit test on 14 December (stage 1).
- Window sills: the ground-floor sill is at 95 cm (found by the see-through build). The upper floors' sills were not measured; window `B045`'s sill is below 125 cm, so its notch shows. Ledges are matched to the ground-floor sill (Q18).
- The brick mark decals (`T_Kit_BrickMarks`) are 1024, below the texture rule of 15 December (never below 2K).
- The menu caps the static meshes' detail levels with `r.ForceLOD`, which Shipping and Test builds don't have, and the texture rule is not in the menu yet (Q56, Q57).
- Unreal puts the reverb of the listener's room on every sound, not the reverb of the shooter's room (Q55).
- The "doorway" readings in `FOLIAGE_POPPING.md` were taken with the soldier 3 m too high. The cause and the fix do not depend on them.
- Four painted foliage pieces are buried under rubble or a ramp.
- In one screenshot the conscript reads about 7% taller than the 169 px reference. Not checked in the editor.
- Build scripts for the camera sit in the project's `Saved` folder, which Lore does not track and which was wiped once at the rename.
- The Lore store exists only on the PC.
