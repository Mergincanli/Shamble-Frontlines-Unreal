# Project state

Last updated: 13 December 2026, 19:55. Facts come from the files and reports checked that day. The comic-look slider values are from 12 December and were not read again, so check the editor if a number matters.

## Unreal project

- Engine: Unreal Engine 5.9, Blueprint only. Project **ShambleFrontlinesUnreal** (renamed from TestSlop on 12 December) in `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal`.
- Level `Lvl_ThirdPerson` (Third Person template) holds the test street. What it contains and what the camera shows: `unreal-project/LEVEL_NOTES.md`.
- The project has its own `docs` folder, written by the Unreal Assistant and Claude. `unreal-project/` here is a text copy of it.
- Content folders are still the early ones (`Characters`, `Kit`, `Level-Kit`, `PostProcess`, `ShambleCamera`, `SupplyCrateStack`, `ThirdPerson`). The move to `/Game/Shamble/` is decided and not done yet.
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

## Kits and foliage

- **Townhouse Quarter kit**, by Astra (`D:\ChetGTP\outputs\Environment\Quarter_UE`): imported and built into the test street. 13 kit meshes and 34 foliage meshes. Specs: `KIT_SPEC.md`.
- **Half-timbered kit and corner breach**, by Astra: 68 meshes on a 4K atlas. Ready in Blender, not imported.
- **Foliage in the level:** 10 placed pieces (four moss bushes, six vines) and 183 painted pieces (94 moss clumps, 89 leaves).
- Painted foliage has had no cull distance since 13 December. Before that the leaves never showed at the default camera. Write-up: `unreal-project/FOLIAGE_POPPING.md`.
- **Foliage look:** Astra rebuilt the five vine pieces with solid lumps on 13 December (673 to 1,420 triangles each). Unreal still has the older flat-card versions. The look was settled that evening (`LOOK.md`): a painted green-brown leaf edge and leafy ground moss. Astra's proof pictures are in `D:\ChetGTP\outputs\Environment\Foliage_Proof`, the chosen version in its `GreenBrown` folder. Astra applies it to the kit; the foliage in Unreal does not have it yet.
- `SupplyCrateStack`: blocked out from cubes in Unreal, textures baked, merged into one mesh (stencil 1). The editable source pieces are saved separately.

## Astra's setup

- Project rules: `AGENTS.md` in `D:\ChetGTP\outputs`, with the game camera, the look order, the palettes and the construction rules. Copy here: `ART_DIRECTION.md`.
- Two skills: `senior-tech-artist` for units and `environment-tech-artist` for the world. They exist in two folders on the PC (`C:\Users\MErgi\.codex\skills` and `D:\ChetGTP\outputs\.agents\skills`).
- The Hornet job ran in Blender 4.3.2. The foliage job ran in Blender 5.2.3.

## Tools

- Blender 5.2.3 LTS with the official Blender Lab MCP add-on 1.0.3 (localhost:9876, Auto Start on). Claude reaches it through the Blender connector.
- Claude Code CLI on the PC: used for Blender MCP work and the Lore setup.
- Astra (ChatGPT / Codex): Blender modelling, texturing and audits. Its outputs go to `D:\ChetGTP\outputs\`.
- Nano Banana (Gemini): concept art.
- Lore: version control for the Unreal project. See `LORE.md`.

## Known problems

- Inside the townhouse the soldier is hidden at almost every camera turn. The cut-away is not built.
- The "doorway" readings in `FOLIAGE_POPPING.md` were taken with the soldier 3 m too high. The cause and the fix do not depend on them.
- Four painted foliage pieces are buried under rubble or a ramp.
- In one screenshot the conscript reads about 7% taller than the 169 px reference. Not checked in the editor.
- Build scripts for the camera sit in the project's `Saved` folder, which Lore does not track and which was wiped once at the rename.
- The Lore store exists only on the PC.
