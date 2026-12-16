# Handoff: what the chat of 13 to 14 December 2026 did, and how

Written 14 December 2026, 01:40, by the Unreal Assistant (Claude Fable 5.2) at the end of one long session in the editor's assistant panel. For the chats that take over (Mustafa continues on Opus 5.5).

Everything here is from that session's own work. Where another file in `docs/` gives more detail, that file wins. This file gives the order of events, the method behind each piece of work, and what is still open.

## The project in one minute

- **Shamble Frontlines**, Unreal 5.9, Blueprint only (no C++). Project folder: `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal`.
- **Version control is Lore, not git.** Lore does not track `Saved/`. Anything worth keeping goes in `docs/`.
- **All content is under `/Game/Shamble`** since 14 Dec 2026 00:44. Layout and rules: [FOLDERS.md](FOLDERS.md).
- **Two levels matter:** `Lvl_ThirdPerson` (the test level with the first townhouse and painted foliage; [LEVEL_NOTES.md](LEVEL_NOTES.md)) and `Lvl_Design_01` (the design level with the shelf of pieces, the example house, targets and two test houses; [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md)). Both are in `/Game/Shamble/Maps`.
- **The game:** a top-down view of one soldier (the conscript, red coat) with a comic look: ink lines and flat colour from a post-process material. The Shamble camera follows him from 34.7 m behind and 24.5 m above.

### Who is who

- **Mustafa** owns the project and decides every look. He is learning Blueprints and wants to open and understand what is built: [BLUEPRINTS_FOR_MUSTAFA.md](BLUEPRINTS_FOR_MUSTAFA.md) was written for him.
- **Astra** delivers the art: meshes, textures, placement rules and audit tables. Astra's files arrive outside the project, under `D:\ChetGTP\outputs\`.
- **Other Claude chats** work in the same project, sometimes on the same night. One built the camera ([CAMERA_BUILD.md](CAMERA_BUILD.md)); one made the brick proof ([BRICK_PROOF.md](BRICK_PROOF.md)). Do not assume the files are as you left them: compare dates first.

### Source folders outside the project

| What | Where |
| --- | --- |
| The Townhouse Quarter kit | `D:\ChetGTP\outputs\Environment\Quarter_UE` (`FBX`, `Textures`, `Recipes`, `PLACEMENT.md`, `Audit_Roof.html`, `Audit_Openings.html`) |
| The AMK-9 rifle | `D:\ChetGTP\outputs\Weapons\AMK9` |
| Backup from before the folder move | `D:\Unreal Engine\Projects\Project DingerDoot\_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move` (Content, Config, docs) |

## How Mustafa asks for work

He repeated these in nearly every task of the session. Each new task has its own wording, and that wording wins; these are what to expect.

1. **Looks are his to decide.** "Don't fix looks. Show me and suggest one fix per problem." Measure, show a picture, name one possible fix, and stop.
2. **Ask before touching** any post-process, lighting or project-wide setting, the camera, and anything a task lists under "Don't change".
3. **Budgets.** A task comes with a time budget and a capture limit (6, 8 or 12 captures), and with "if a step needs a new tool, a project-wide setting or more captures, stop and ask me first". Count captures as you go.
4. **Smallest test that proves the point.** Read values instead of taking pictures where a value answers the question.
5. **Plain words in the report.** What was done, what differs, what was seen, with numbers. Say what was not done.
6. **Write it down:** an entry on top of [CHANGELOG.md](CHANGELOG.md) (six lines at most), the detail in the topic file, new dates in the dates tables, a line in [README.md](README.md) for every new file.
7. **Save only what the task changed.** In the last task he named three assets not to save (`BP_ThirdPersonCharacter`, `IMC_Default`, the camera component) because other chats had worked on them. Read the dirty list before saving and save packages by name.
8. **New assets go where FOLDERS.md says. Existing assets are moved only when he asks.**

## What was done, in order

| When | Task | Result | Full write-up |
| --- | --- | --- | --- |
| 13 Dec | Painted foliage popped in and out while the camera turned | Cause: Cull Distance on the 27 Foliage Types (2500-4000 and 1200-2000). Set to 0-0. Proven with before and after counts over a full camera circle | [FOLIAGE_POPPING.md](FOLIAGE_POPPING.md) |
| 13 Dec | "Write down what you learned" | `docs/` as it is now: README, CHANGELOG, LEVEL_NOTES, HOW_TO_MEASURE, the tools | [README.md](README.md) |
| 13 Dec evening | Motion blur off; folder rules | `PPV_ComicLook` Motion Blur Amount 0, and the project default off (Mustafa asked for it). Anti-aliasing is TSR, reported and not changed | CHANGELOG, [FOLDERS.md](FOLDERS.md) |
| 13 Dec night | Build `Lvl_Design_01` | New level from the test level as template: shelf with one of each piece, labels, the example house, Outliner folders | [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md) |
| 13 Dec late | How does the kit vary its colour per piece? | Explained and measured; nothing changed. The colour comes from the piece's world position | LEVEL_DESIGN_01.md, "Colour variation of the kit pieces" |
| 13 Dec 23:57 | Make the AMK-9 shoot | Rifle imported, `BP_Weapon_AMK9`, `BP_TargetDummy`, `IA_Fire`, three dummies in the level | [WEAPON_AMK9.md](WEAPON_AMK9.md), [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) |
| 14 Dec 00:25 | Carry the rifle across the body; aim only on right mouse | `ABP_Soldier_Rifle` with a carrying branch and an aiming branch | WEAPON_AMK9.md, "The two stances" |
| 14 Dec 00:44 | One folder tree, one Characters folder, one Maps folder | 305 assets and 4 levels moved under `/Game/Shamble`; no redirectors left; project default maps updated | FOLDERS.md |
| 14 Dec 01:20 | Bring the Quarter kit up to Astra's folder; shelf rows; two test houses | 38 meshes and 1 texture reimported, 40 meshes imported, roof texture and material, 40 shelf pieces, House A (66 pieces) and House B (115), Play checks | LEVEL_DESIGN_01.md, "The Quarter kit update" and "The two test houses" |
| 14 Dec 01:40 | Handoff | This file and BLUEPRINTS_FOR_MUSTAFA.md | |

## How things were made

### Driving the editor

- Tools come from the editor's MCP server: `call_tool(toolset_name, tool_name, arguments)`, with `describe_tools` for the schemas.
- **Most work went through the Python tool** (`editor_toolset.toolsets.python_scripting.PythonScriptingTools`, `execute_python`, script given as `{"content": ..., "language": "Python"}`).
  - The result is the value of the script's last expression: end with `json.dumps(out)`. `print` goes to the log.
  - `import` only at the top of the script. Each call starts with nothing defined.
  - `await call_tool('Toolset.Tool', **kwargs)` calls another tool from inside a script. `await asyncio.sleep(x)` lets the editor and the game run meanwhile, so a whole Play check fits in one call.
  - Keep results small: return counts and mismatches, not every row.
- **Long scripts or long Blueprint text:** write the text to a file with the Write tool, then run a few lines that read and execute it. A long tool call was cut off once. The Play scripts of the Quarter update are kept this way: `docs/tools/quarter/`.

### Blueprints

- Graphs were read and written as text with the Blueprint DSL tools (`BlueprintToolsets.BlueprintDslToolset`: Read, Write, Edit, Schema, Docs) and, for the animation Blueprint, `AnimBlueprintToolset.AnimBlueprintDslToolset`. Variables, functions and compiling: `BlueprintToolsets.BlueprintToolset`.
- In the DSL, a call that runs on a component or on another actor needs its target given with the `self` target keyword. The `.dsl` files in `docs/tools/weapon_dsl/` show the exact form; copy it from there.
- A write can report "Accessed None" errors that come from the editor's previews while the change was applied anyway. **Read the graph back** and compare; do not trust the message either way.
- Every graph of the rifle work is stored as text in `docs/tools/weapon_dsl/` (read back from the assets after the folder move). To rebuild or change a graph, start from those files.
- The carrying pose: the six Carry Stance values were solved by script from "where should the rifle be", not set by eye. `docs/tools/weapon_dsl/carry_solve.py` and `carry_run.py`; method in WEAPON_AMK9.md.

### Importing and reimporting meshes

- **Import:** `EditorToolset.StaticMeshToolset.ImportFile` with `bCombineMeshes` false, `bImportMaterials` and `bImportTextures` false, `bRecomputeNormals` false, `importUniformScale` 1, `bImportCollision` true where the file has UCX boxes.
- **Nanite is on by default for imports in this project.** Switch it off per mesh (`SetNaniteEnabled`), as PLACEMENT.md asks.
- **Pitfall, cost a redo:** changing Nanite and build settings right after an import left 39 meshes with no geometry (0 triangles, size 0), and waiting 40 s did not bring it back. What worked: reimport each mesh (below), confirm triangles above 0, then write the build settings, then read triangles and bounds back. Whether a pause before the first settings change would have avoided it was not tested.
- **Build settings** stick when set with `set_editor_property` on the struct from `get_lod_build_settings`, then `set_lod_build_settings`.
- **Reimport from a new source folder, keeping every Unreal-side setting:**

```python
im = unreal.InterchangeManager.get_interchange_manager_scripted()
params = unreal.ImportAssetParameters()
params.set_editor_property('reimport_asset', asset)
params.set_editor_property('is_automated', True)
im.scripted_import_asset_async(folder, unreal.InterchangeManager.create_source_data(new_file), params)
# then wait: while im.is_object_being_imported(asset): await asyncio.sleep(0.1)
```

- **Proving nothing changed:** read every mesh before and after into JSON (materials, Nanite, LOD count, collision counts, lightmap index, build settings, UV channels, triangles, bounds) and compare. The readings of the Quarter update are in `docs/tools/quarter/` (`before.json`, `after_reimport.json`, `new_meshes.json`).
- **Reading mesh state:** `StaticMeshEditorSubsystem` (`get_convex_collision_count`, `get_simple_collision_count`, `get_num_uv_channels`, `get_lod_build_settings`), `sm.get_num_triangles(0)`, `sm.static_materials`, `sm.get_bounds()`.
- **A material "built the same way":** duplicate the material, set its texture parameter to the new texture, recompile. `M_Kit_QuarterRoof` is `M_Kit_Quarter` with `Atlas` = `T_Kit_QuarterRoof`.

### Building in a level

- **Since 15 Dec 2026 the shelf is the museum** (`Museum/...` in `Lvl_Design_01`; LEVEL_DESIGN_01.md, "The Gym layout"). Read "shelf piece" below as "museum piece".
- **A piece is always a duplicate of a shelf piece with the mesh swapped** (`EditorActorSubsystem.duplicate_actor`, then `set_static_mesh`). That carries stencil 4, Render CustomDepth, collision, shadow and mobility. A mesh spawned fresh has none of them.
- **Stencil values:** 1 crates, 2 characters, 3 foliage, 4 kit. The comic look reads them.
- **A house from a recipe:** spawn an empty `Actor` at the pavement point, set its root to **Static** (a Static piece cannot attach to a Movable parent), then per recipe line: duplicate, swap mesh, place at parent position + `position_cm` with yaw from `rotation_deg`, name `<id>_<mesh>`, tag with the recipe group, attach keeping world position. Then read every relative transform back against the recipe.
- **Labels** are Text Render actors with Hidden In Game and Is Editor Only Actor on, duplicated from an existing label.
- **Saving a level with One File Per Actor:** the actors are separate packages. Take the dirty lists (`EditorLoadingAndSavingUtils.get_dirty_content_packages()` and `get_dirty_map_packages()`), check the names, and save exactly those.
- **A new World Partition level** is made with New Level From Template from the test level and must be loaded again before Play. Why and how: LEVEL_DESIGN_01.md, "How the level was made".
- **Moving a level or assets:** FOLDERS.md, "How a level is moved". Back up first; fix and delete redirectors; check the asset registry for stale dependencies.

### Checking in Play

Read [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md) before any Play check; it has the pitfalls. What the last task added:

- **Start and stop:** `EditorToolset.EditorAppToolset.StartPIE` with `{'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0}`, and `StopPIE`.
- **First thing in Play:** switch the camera component's debug cursor on (`bDebugCursorOverride` true, `DebugCursorX` and `Y` 0), or the real mouse turns the camera.
- **Walking with real input:** `InputToolset.InputToolset.ApplyInput` with the action `/Game/Shamble/Core/Input/Actions/IA_Move.IA_Move`. Measured at camera turn 0: value y = 1 moves him along (0.438, -0.899), x = 1 along (0.899, 0.438): movement follows the camera. Solve those two for any world direction.
- **Did he snag?** Sample position and speed 25 times a second during the walk. Free walking is 630 cm/s with 0 cm sideways drift. Always add a control: walk him at a wall and see that he stops (35 cm out, his capsule radius).
- **A shot:** hold RightMouseButton as a background task, steer the debug cursor onto the target in about eight rounds, tap LeftMouseButton, then read `ShotsFired`, the `HitMark` position and the dummy's `Health`. If the read says he was not aiming, the hold did not register: run it again.
- **Temporary things:** nothing can be spawned into the Play world from the Python tool. Put actors labelled `TMP_` in the editor level, play, delete them, and save nothing in between.
- **What the default camera can frame:** the view axis passes 3.9 m above his feet and the picture is about 10.7 m high at his distance. A house taller than that never fits. For a roof, stand him behind the house (hidden) or on the roof deck; say in the report where he stood.
- **Captures:** `HighResShot 3840x2160 filename="..."` from the game console, then wait until the file size stops changing. Crop from the large file for close-ups instead of spending another capture.
- **Scripts to reuse:** `docs/tools/quarter/play_checks.py` (walks, shots, sight lines), `play_shot2.py` (one shot with a readout of the input), `play_captures.py` (a list of spots and turns to capture). `docs/tools/fp_tools.py` has the camera helpers they load.

## Open, waiting for Mustafa

1. **Done 14 Dec 2026, 14:27.** ~~Ground-floor flicker on both test houses.~~ Mustafa asked for it: `House_A` and `House_B` are 1 cm up (z = 1). The level floor no longer shows through the slab at the two spots of the before picture, and the walks through House B's corner entrance and front door show no snag. LEVEL_DESIGN_01.md, "The ground-floor flicker".
2. **No ink line where a pilaster meets its wall** or a chimney meets the deck. Suggested: a painted dark edge in the atlas (Astra).
3. **Streaky shadows on House B's roof band and deck.** Cause not looked into.
4. **House B stands near the floor's edge;** two pictures show the dark blue beyond it.
5. **"Recompute Tangents" is still on for the four reimported walls** (`SM_Kit_Wall_WindowOpen`, `SM_Kit_Wall_DoorOpen` and their `_Plaster` versions). PLACEMENT.md asks for the file's tangents; the task said keep Unreal's settings.
6. **`T_Kit_QuarterRoof`:** "Compress Without Alpha" is off; it is on for `T_Kit_Quarter`.
7. **The balcony shot was fired at the shelf piece, not at a house.** The houses' open balconies are on storeys 2 and 3.
8. **Done 14 Dec 2026, 14:20.** ~~The folder move has not been checked across an editor restart.~~ The editor was restarted at 13:45. Both levels then loaded from disk with no missing mesh, material or texture and no redirector under `/Game`. In Play the soldier holds the rifle and one shot takes the 8 m dummy from 100 to 50. Still Mustafa's: the check-in to Lore, then deleting the backup folder.
9. **`LEVEL_NOTES.md`'s foliage readings predate the reimport** of the 34 foliage meshes. `Lvl_ThirdPerson` was not opened since.
10. **The rifle's later steps** (spread, muzzle flash, sound word, moving bolt): the list at the end of WEAPON_FIRE_BLUEPRINTS.md. Ammo and the reload were done on 16 December 2026 (WEAPON_AMK9_SOUND.md).

## Easy to get wrong

- **A kit piece changes colour when it is moved.** `M_Kit_Quarter` tints by world position. Two pictures of "the same wall" in different places will differ.
- **Copy from the shelf, never from the Content Browser,** or the piece has no stencil and gets no ink.
- **The example house stands 1 cm above the floor on purpose.**
- **Text in older docs names old asset paths** (`/Game/Level-Kit/Quarter/...`). FOLDERS.md has the old-to-new table.
- **The rifle exists only in Play.** The soldier spawns it at Begin Play.
- **`Saved/` is not safe.** It is untracked and was wiped once. Copy what matters to `docs/`.
- **Never close the editor from a chat.** The assistant runs inside it. Ask Mustafa to restart it.
- **The dates tables at the top of LEVEL_NOTES.md and LEVEL_DESIGN_01.md** tell you whether the notes still hold. Compare them with the files before trusting a number.

## Where each kind of answer is

| Question | File |
| --- | --- |
| What changed and when | [CHANGELOG.md](CHANGELOG.md) |
| Where does an asset go; where did it move from | [FOLDERS.md](FOLDERS.md) |
| What is in the test level; what the camera shows there | [LEVEL_NOTES.md](LEVEL_NOTES.md) |
| What is in the design level; the shelf; the houses; the kit update | [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md) |
| The camera's numbers and build | [CAMERA_BUILD.md](CAMERA_BUILD.md) |
| The rifle: import, socket, stances | [WEAPON_AMK9.md](WEAPON_AMK9.md) |
| The rifle: every graph, node by node | [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) |
| The rifle: sounds, ammo, the reload clock, the listener | [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md) |
| Map 01: the blockout, its build script, walks and gaps | [MAP01.md](MAP01.md) |
| The Blueprints as a map, for Mustafa | [BLUEPRINTS_FOR_MUSTAFA.md](BLUEPRINTS_FOR_MUSTAFA.md) |
| How to capture and measure in Play | [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md) |
| Why foliage popped and how it was proven | [FOLIAGE_POPPING.md](FOLIAGE_POPPING.md) |
| The brick relief proof (another chat) | [BRICK_PROOF.md](BRICK_PROOF.md) |
