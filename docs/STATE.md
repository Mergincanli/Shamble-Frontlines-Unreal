# Project state

> Since 14 December 2026, 00:44, all content lives under `/Game/Shamble/`. Asset paths in this file from before then are the old ones; the old-to-new table is in the project's `docs/FOLDERS.md`.

Last updated: 14 December 2026, 01:45. Facts come from the files and reports checked on 13 December and the night of 14 December. The comic-look slider values are from 12 December and were not read again, so check the editor if a number matters.

## Unreal project

- Engine: Unreal Engine 5.9, Blueprint only. Project **ShambleFrontlinesUnreal** (renamed from TestSlop on 12 December) in `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal`.
- Two levels. `Lvl_ThirdPerson` (Third Person template) holds the first test street: `unreal-project/LEVEL_NOTES.md`. `/Game/Shamble/Maps/Lvl_Design_01` (made 13 December) is the clean design level: a 160 x 160 m paper floor, the same light and look, a shelf of kit pieces to copy from, a copy of the townhouse, three target dummies, three brick proof walls and, since 14 December 01:20, six more shelf rows with the 40 new kit pieces and two test houses: `unreal-project/LEVEL_DESIGN_01.md`.
- The project has its own `docs` folder, written by the Unreal Assistant and Claude. `unreal-project/` here is a text copy of it.
- Content folders: everything is under `/Game/Shamble/` since 14 December, 00:44, in the layout of `unreal-project/FOLDERS.md`, which also has the old-to-new table.
- Unreal Assistant: the editor's Assistant panel, running local Claude Code. Use effort High or Medium for routine work, and Xhigh only for hard problems. Its chats are not visible elsewhere, so it writes a file for every task.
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
- **Targets:** `BP_TargetDummy` (100 health, back after 3 s), three in `Lvl_Design_01`.
- **Simple on purpose, still to do:** he stands in the aiming pose all the time, there is no carry pose and no rifle walk or strafe set yet (the template has them), the front hand is not fitted to this rifle, and the barrel does not swing sideways to the target. Mustafa gave the Unreal Assistant a carry pose to build on 14 December (rifle held across the body when idle and walking).

## Vehicles

- **Hornet**, the Empire's tier-one vehicle: a one-wheeler with a gun box on top. Built by Astra in Blender. **Not imported into Unreal yet.**
- Size: 3.05 x 1.01 x 3.06 m with the aerial, after scaling up 1.5 times on 13 December. Wheel radius and axle height 0.6315 m.
- Four detail levels: 17,728, 8,900, 3,996 and 1,452 triangles. One material slot.
- Six bones: `root`, `wheel_roll`, `chassis` (leans around the axle), `head_turn`, `head_nod` and `muzzle` (an attach point with no weights).
- Tested in Blender: lean 12° forward, 12° back and 30° back; the gun turns a full circle with the nod at rest.
- Textures: 4096 px, `T_Hornet_BC`, `_ID` (red = faction mask), `_ART` and `_N` (Blender convention, so flip green in Unreal). Cap them at 1024 in Unreal.
- Colour: `FactionPrimary` #993486. The lit purple on the "11" frame reads #8A397A in Astra's proof render.
- The hull is 48 cm wide. That is fine: the soldier disappears into the Hornet when he gets in, so it needs no room for a body.
- Decided on 13 December: a turret with a limited arc, a spring lean on the chassis bone, and the 3,996-triangle level as the main model if it looks the same in Unreal. See `DECISIONS.md`.
- Files: `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`, with the folders `FBX`, `Textures`, `Review`, `Source` and `_archive`. The four FBX files (centimetres, scale 1) were checked independently before the move.

- **Sickle (unit title: the Leaper)**, a Soviet four-legged walker with a driver's cabin and a twin gun on top. Stage 1 of 3 is done in Blender (grey blockout and rig proof, 14 December): 6.50 m between the planted leg tips, hull 5.01 m, 3.82 m tall, 22,916 triangles, 29 bones (`root`, `body`, four legs of `yaw`, `upper`, `lower`, `tip`, four `ik_foot` targets, `turret_yaw`, `gun_pitch`, two muzzles, two exhausts, a headlight). All 833 motion samples passed: stand, leap, landing, diagonal walk, turn on the spot, hull tilt, turret turn.
- Sickle, measured limits: leg yaw 40° each way, upper leg up to 46° (55° does not clear), blade from 10° folded in to 50° out, hull tilt 15° needs 38° of downward leg travel. With the gun 15° down, the turret clips both rear exhausts between about 136° and 155°. Proposed triangle ceilings: 32,000 / 16,000 / 7,200 / 2,800. The choices waiting for Mustafa are Q26 in `QUESTIONS.md`.
- Sickle files: a download in `C:\Users\MErgi\Downloads\Sickle_Stage1` (review page, Blender file, checks). Its place is `D:\ChetGTP\outputs\Vehicles\The Soviets\Sickle`. Built in Blender 4.3.2 in Astra's cloud workspace. The artwork overlay is a hand trace, because Astra did not get the artwork as a file.

## Kits and foliage

- **Townhouse Quarter kit**, by Astra (`D:\ChetGTP\outputs\Environment\Quarter_UE`). In Unreal: the first import of 12 December, built into the test street and the example house, and brought up to date with Astra's folder on 14 December, 01:20. Specs: `KIT_SPEC.md`.
- **Reimported on 14 December, 01:20:** all 34 foliage meshes and `T_Kit_Ivy` (now 4096 wide) (rebuilt vines, leafy ground moss, the settled green-brown leaf edge), the two open windows (shutters and sills now stick out like the first window), and the two open doorways (square pillars, curved top with a wedge stone). The round-column doorway is kept as `SM_Kit_Wall_DoorOpen_Columns` and its plaster twin.
- **New on 14 December, in Unreal since 01:20: roofs, cut corner, balconies, pillars, shutters.** In `/Game/Shamble/Level-Kit/Structures/Townhouse`; all 40 match Astra's table in triangles and collision boxes. `M_Kit_QuarterRoof` is a copy of `M_Kit_Quarter` with the roof texture, so the roof varies in hue by position too. 40 pieces, 38 new FBX files, one new texture `T_Kit_QuarterRoof` (4096, about 3.5 texels per cm) and a second material slot `M_Kit_QuarterRoof`. Astra's audit passed 84 of 84 checks. The list and the rules are in `KIT_SPEC.md`; how to place them is in Astra's `PLACEMENT.md` in the kit folder.
- **Two test houses**, built in `Lvl_Design_01` on 14 December from Astra's recipes (`Quarter_UE\Recipes\HouseA.json`, 66 pieces, and `HouseB.json`, 115), folder `Houses`. The soldier walks through House B's corner entrance and front door without touching anything; a shot through an open window and one through an open balcony hit the dummy behind. Seen and left: the ground-floor slabs flicker against the level floor (same height), pilasters and chimneys get no ink line where they meet a wall or the deck, and House B's roof has streaky shadows.
- **Brick depth proof** (13 December, 22:42): three versions of the plain wall stand in `Lvl_Design_01`, folder `Proof_Brick`. B (a projecting ledge and plinth, 428 triangles) changes the outline. C (a normal map) separates the bricks most in sun and fades in shade. No choice made yet: Q24. Write-up: `unreal-project/BRICK_PROOF.md`.
- **Kit colour variation:** `M_Kit_Quarter` shifts the hue and brightness of every kit piece by its position in the world. A wall moved 4 m went from hue 6.8 to 16.1. Parameters: `Variation Hue (turns)` 0.015, `Variation Brightness` 0.07, `Instance Variation` 1.0. With the hue shift off, sunlit brick sits between hue 13.9 and 14.5. No value changed yet: Q25. On 14 December Mustafa called the mixed reds on the test houses inconsistent; a prompt that sets the hue shift to 0 (brightness kept) in `M_Kit_Quarter` and `M_Kit_QuarterRoof` is waiting.
- **Half-timbered kit and corner breach**, by Astra: 68 meshes on a 4K atlas. Ready in Blender, not imported.
- **Foliage in the test street:** 10 placed pieces (four moss bushes, six vines) and 183 painted pieces (94 moss clumps, 89 leaves). No cull distance since 13 December: `unreal-project/FOLIAGE_POPPING.md`.
- **Foliage look:** settled on 13 December (`LOOK.md`). Astra has applied it in its folder. Proof pictures: `D:\ChetGTP\outputs\Environment\Foliage_Proof`.
- `SupplyCrateStack`: blocked out from cubes in Unreal, textures baked, merged into one mesh (stencil 1). The editable source pieces are saved separately.

## Astra's setup

- Project rules: `AGENTS.md` in `D:\ChetGTP\outputs`, with the game camera, the look order, the palettes and the construction rules. Copy here: `ART_DIRECTION.md`.
- Two skills: `senior-tech-artist` for units and `environment-tech-artist` for the world. They exist in two folders on the PC (`C:\Users\MErgi\.codex\skills` and `D:\ChetGTP\outputs\.agents\skills`).
- The Hornet, the AMK-9 and the Sickle jobs ran in Blender 4.3.2 in Astra's cloud workspace. The kit and foliage jobs ran in Blender 5.2.3 on the PC. A file saved in 5.2.3 may not open in 4.3.2 again.
- `AGENTS.md` got two changes on 13 and 14 December: the settled foliage rule, and a palette row "Mansard roof metal #75988A". `ART_DIRECTION.md` here is still the copy of 13 December, 16:57.

## Tools

- Blender 5.2.3 LTS with the official Blender Lab MCP add-on 1.0.3 (localhost:9876, Auto Start on). Claude reaches it through the Blender connector.
- Claude Code CLI on the PC: used for Blender MCP work and the Lore setup.
- Astra (ChatGPT / Codex): Blender modelling, texturing and audits. Its outputs go to `D:\ChetGTP\outputs\`.
- Nano Banana (Gemini): concept art.
- Lore: version control for the Unreal project. See `LORE.md`.

## Known problems

- More than one Unreal Assistant chat worked in the project on the night of 13 December. One chat found the level and the camera component saved by another while it had them open. A chat has to reload what it changes from disk first, and two chats should not save the soldier's Blueprint or `IMC_Default` at the same time.
- Nanite is on by default when a mesh is imported into this project. The rifle came in with it on and showed 1,566 instead of 4,198 triangles until it was switched off.
- Inside the townhouse the soldier is hidden at almost every camera turn. The cut-away is not built.
- The old ruin pieces (`Ruin_HalfHeight`, `Ruin_BrokenTop`, `Ruin_Corner`) don't fit their intact neighbours: bigger, more orange bricks, and the cornice ends in a straight cut at the joint. A damage set built from the intact pieces is planned (Astra prompt of 14 December).
- The "doorway" readings in `FOLIAGE_POPPING.md` were taken with the soldier 3 m too high. The cause and the fix do not depend on them.
- Four painted foliage pieces are buried under rubble or a ramp.
- In one screenshot the conscript reads about 7% taller than the 169 px reference. Not checked in the editor.
- Build scripts for the camera sit in the project's `Saved` folder, which Lore does not track and which was wiped once at the rename.
- The Lore store exists only on the PC.
