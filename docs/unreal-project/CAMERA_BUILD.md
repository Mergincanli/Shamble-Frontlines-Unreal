# How the Shamble camera was built in Unreal

Written 13 December 2026 by the advisor chat (Claude), for Mustafa and for any chat or tool that picks this up.
Project: `ShambleFrontlinesUnreal` (Unreal Engine 5.9, Blueprint only). Spec it was built from: `ShambleCamera.md` (12 December 2026, browser game at commit 3557a84).

## Summary

- The camera is **one Blueprint component**, `BPC_ShambleFollowCamera`, on the player character. It runs the 12 steps of the spec once per frame and places an ordinary Camera component. There is no Spring Arm and no C++.
- Its numbers live in **one Data Asset**, `DA_ShambleCamera`, plus five preset assets. **F6** opens the tuning panel.
- It was built by the Unreal Assistant (Opus) on 13 December between 02:04 and 02:57. The camera's Blueprints, Data Assets, widgets and input assets were last saved at 02:53 to 02:55, after the last recorded edit. Nothing in `Content/` has changed since.
- **It matches the spec's numbers**: a 1.8 m figure is 168.75 px tall with its feet 84.5% of the way down a 1920 × 1080 screen (spec: 168.7 px, 84.5%).
- **Three things to know first**: at this camera the comic look draws no hatching at all; the painted foliage has cull distances that sit right at the camera's distance; and the build scripts and measurements live only in `Saved/`, which Lore does not track.

## How this was written

Nothing was opened in the Unreal editor for this write-up, and nothing in the project was changed. It rests on two sources:

| Source | What it gave |
| --- | --- |
| The project files, read from outside the editor | Asset paths, variable and function names, stored values, key mappings, cull distances, the scripts and result files in `Saved/ShambleCamera/`, the saved screenshots |
| The build chat's exported transcript (`Documents\Claude Logs\ShambleFrontlinesUnreal Opus session\`) | The readable Blueprint text of each graph, the reasons for each choice, the checks it ran |

Blueprint graphs cannot be read as text from the asset files. The step-by-step logic below comes from the Blueprint text in the transcript (last full read at 02:42, plus two small later edits). Every variable, function and value named here was confirmed present in the asset files as they are on disk today.

Where a number is the build chat's and not re-measured, the table says so. "Not measured" means nobody measured it.

## 1. What was built and where

Content paths are under `Content/`; `/Game/` is the same folder inside Unreal.

### New assets

| Asset | Type | What it is |
| --- | --- | --- |
| `/Game/ShambleCamera/BPC_ShambleFollowCamera` | Blueprint Actor Component | The camera logic. Ticks in Post Physics. Its `Settings` default is `DA_ShambleCamera`. |
| `/Game/ShambleCamera/PDA_ShambleCamera` | Blueprint class (Primary Data Asset) | The camera file as 30 variables: 28 numbers, `bAngleAuto`, and the aim word `AimCamera`. Its class defaults are the browser file's values in Unreal units. Also holds the panel's helper functions. |
| `/Game/ShambleCamera/E_ShambleAimCamera` | Enum | The aim word: Pitch, Pan, Off (stored as 0, 1, 2). |
| `/Game/ShambleCamera/DA_ShambleCamera` | Data Asset | **The live camera numbers.** Stores no overrides today, so it equals the class defaults. |
| `/Game/ShambleCamera/DA_ShambleCamera_Classic`, `_Tactical`, `_Iso`, `_IsoPlus`, `_Foxhole` | Data Assets | The five presets. |
| `/Game/ShambleCamera/UI/WBP_ShambleCameraPanel` | Widget Blueprint | The tuning panel. |
| `/Game/ShambleCamera/UI/WBP_ShambleCameraRow` | Widget Blueprint | One slider row of the panel. |
| `/Game/ShambleCamera/Test/Lvl_ShambleCameraTest` | Level | Plain test level: floor, a 180 cm red pole (`Figure_180cm`), sun, sky light, Player Start, and the fixed `FirstLookCamera`. |
| `/Game/ShambleCamera/Test/MI_Test_Red`, `MI_Test_Grey` | Material Instances | Pole and floor colours for the test level. |
| `/Game/Input/Actions/IA_Aim`, `IA_CameraTurn`, `IA_ShambleCameraPanel` | Input Actions (Boolean) | Aim, turn, panel. |

### Template assets that were changed

| Asset | What changed |
| --- | --- |
| `/Game/ThirdPerson/Blueprints/BP_ThirdPersonCharacter` | Spring Arm (`CameraBoom`) deleted. `FollowCamera` moved onto the capsule and set up for this lens. New component `ShambleCamera` (the follow camera). New Tick logic, new input events, `Move` rewritten. Details below. |
| `/Game/ThirdPerson/Blueprints/BP_ThirdPersonPlayerController` | Shows the mouse cursor, sets input mode to Game and UI with the mouse not locked, and no longer adds `IMC_MouseLook`. |
| `/Game/Input/IMC_Default` | Three mappings added: right mouse, middle mouse, F6. |

Unchanged but involved: `BP_ThirdPersonGameMode` (sets this character and controller, and is the project's default game mode, so the camera is active in every level that uses the default), and `IA_Move`, `IA_Jump`.

### The character, in detail

- **Components**: `CapsuleComponent` (70 cm wide, 180 cm tall) → `FollowCamera`; `Mesh` (the conscript, `SKM_Conscript_CDX`, with the mannequin's `ABP_Unarmed`); `ShambleCamera`; `CharacterMovement`.
- **`FollowCamera` settings**: absolute location and rotation on, Use Pawn Control Rotation off, Override Aspect Ratio Axis Constraint on, Maintain Y-Axis FOV, Aspect Ratio 1.777778, Constrain Aspect Ratio off, Field Of View 22.90.
- **Movement settings**: Max Walk Speed 630 (was 600), Orient Rotation To Movement off (was on), Use Controller Rotation Yaw off.
- **New variables**: `bShowAimLine` (on), `AimTraceCm` (40000), `AimDeadZoneCm` (30), `WalkSpeed` (630), `AimWalkSpeed` (347), `AimPoint`, `bHasAimPoint`, `RayFrom`, `RayDir`, `bRayOk`, `CameraPanel`.

### The follow camera component, in detail

| Group | Variables |
| --- | --- |
| Camera | `Settings` (the Data Asset), `BodyHeightCm` (180), `CameraAspectRatio` (1.777778), `Camera` (found on the owner at Begin Play) |
| Input | `bAimHeld`, `bTurnHeld` (set by the character) |
| State | `Position`, `Look`, `PlaceTarget`, `LookTarget`, `bPlaced`, `PushX`, `PushY`, `Share`, `Turn`, `TurnTarget`, `bTurning`, `LastMouseX`, `bHaveTableTurn`, `LastTableTurnDeg` |
| Debug | `bDebugCursorOverride` (off), `DebugCursorX`, `DebugCursorY` |

Functions: `UpdateCamera` (the whole frame), `Alpha`, `Push`, `OnScreen`, `Keeps`, `PartKept`, `CameraYawDeg`, `Snap`, `ResetTurn`.

### Input

| Key | Action | What it does |
| --- | --- | --- |
| W A S D (also arrow keys, left stick) | `IA_Move` | Move along the camera's ground axes |
| Right mouse, held | `IA_Aim` | Aim: the calm zone shrinks, speed drops to 347, the aim line shows |
| Middle mouse, held and dragged | `IA_CameraTurn` | Turn the camera around the soldier |
| **F6** | `IA_ShambleCameraPanel` | **Open or close the tuning panel** |
| Space (also gamepad bottom face button) | `IA_Jump` | Jump, as in the template |

All of these are in `IMC_Default`, which the player controller adds at Begin Play.

### The tuning panel (F6)

- A dark panel at the top left with the title "Shamble camera (F6 closes)".
- **Preset buttons**: classic, tactical, iso, iso-plus, foxhole. A preset copies six values (height, distance, turn, lens, aim word, slide reach), then the camera snaps and the mouse turn goes back to 0.
- **reset**: every number, the auto tick and the aim word back to the class defaults (the browser file's values), then snap and turn back to 0.
- **auto angle** tick box (the spec's "auto" for the angle override) and **aim line** tick box.
- **aim word** buttons: pitch, pan, off.
- **28 sliders**, one per number, with the spec's ranges in Unreal units. A slider writes straight into `DA_ShambleCamera`; the camera reads the asset every frame.

### Data Asset values on disk

`DA_ShambleCamera` (class defaults of `PDA_ShambleCamera`), all confirmed in the file:

| Field | Value | Field | Value |
| --- | --- | --- | --- |
| HeightCm | 2450 | LookForwardRangeCm | 1590 |
| DistanceCm | 3470 | LookBackRangeCm | 980 |
| TurnDeg (Unreal yaw) | -64 | LookSideMaxCm | 370 |
| LensVerticalFovDeg | 13 | CameraShiftForwardCm | 0 |
| bAngleAuto | on | CameraShiftBackCm | 130 |
| AngleOverrideDeg | 30 | CameraShiftSideCm | 0 |
| LookHeightCm | 120 | TurnFollowRate | 14 |
| CameraFollowRate | 7 | TurnRadPerPixel | 0.006 |
| LookFollowRate | 5 | AimCamera | Pitch |
| DeadZoneX | 0.6 | AimEaseRate | 7 |
| DeadZoneY | 0.52 | AimDeadZoneScale | 0.45 |
| EdgePushRate | 2.5 | AimFlattenFloorDeg | 36 |
| LookAheadBaseCm | 340 | AimSlideReachCm | 980 |
| LookAheadMinCm | 450 | AimViewMargin | 0.92 |
| LookAheadMaxCm | 490 | LookAheadGain | 0.55 |

Presets, as stored:

| Preset asset | Height | Distance | Turn | Lens | Aim word | Slide reach |
| --- | --- | --- | --- | --- | --- | --- |
| Classic | 2400 | 1600 | 0 | 52 | Pitch | 1600 |
| Tactical | 1550 | 1050 | 0 | 52 | Pitch | 1600 |
| Iso | 4000 | 5660 | -45 | 15 | Pitch | 1600 |
| IsoPlus | 4150 | 6550 | -45 | 12 | Pitch | 1600 |
| Foxhole | 5200 | 4200 | -45 | 18 | Pan | 1600 |

### Work files (not in Content, not tracked by Lore)

`Saved/ShambleCamera/` holds the build chat's scripts and evidence:

| File | What it is |
| --- | --- |
| `build_first_look.py`, `build_data.py`, `build_panel_widgets.py`, `pda_fns.dsl`, `pda_meta.dsl` | Scripts and generated Blueprint text that built the test level, the Data Asset class and the panel |
| `measure_camera.py`, `cursor_step.py`, `measure_moving.py`, `input_checks.py` | The measuring scripts |
| `results_cursor.json`, `results_moving.json` | The measured tables |
| `FirstLook_1920x1080.png` (and `_marked`), `Look_Spawn_1920x1080.png`, `Look_Street_1920x1080.png`, `Look_Compare_Tactical_18m_1920x1080.png`, `AimLine_PIE.png`, `Panel_F6_PIE.png`, `crop_*.png` | Screenshots |

## 2. How it works, step by step

### Who runs when, each frame

1. **The character's Tick** (before physics): sets the walk speed, finds the aim point, turns the soldier, draws the aim line.
2. **Character Movement** moves the capsule.
3. **The follow camera's Tick** (Post Physics): runs `UpdateCamera`.
4. Unreal updates its cameras and draws the frame.

So the aim point is found with the camera as the last frame drew it, as in the browser game.

### Following the soldier

- At Begin Play the component finds the character's Camera component, sets it to absolute location and rotation, and sets the lens (Maintain Y-Axis FOV, Aspect Ratio from `CameraAspectRatio`, no black bars).
- Each frame it needs an owner that is a Character with a Player Controller, a valid `Settings` asset and a Camera. If any is missing, the camera stays where it stood.
- **Feet** = the actor's location minus the capsule's half height.
- **Ground axes** come from the yaw `TurnDeg` + the mouse turn: Forward = (cos, sin, 0), Right = (-sin, cos, 0). Forward is away from the camera.
- **Look target** = feet + Forward × look-ahead + Right × (PushX × LookSideMax) + up × LookHeight.
- **Camera target** = feet + Forward × (shift - Distance) + Right × (PushX × CameraShiftSide) + up × Height.
- The camera's `Position` and its `Look` point each glide toward their target at their own rate (7 and 5 per second). On the first frame, or after `Snap`, both are placed at once.
- Last, the Camera component is put at `Position`, turned to look at `Look` (no roll), and its Field Of View is set to 2 × atan(tan(lens / 2) × `CameraAspectRatio`): 22.90 for the 13° lens.

### The calm zone and the lean

- The mouse position becomes a cursor from -1 to 1 on each axis (x right, y up). If Unreal reports no mouse position, the cursor counts as the middle.
- `Push(cursor, calm zone)` is 0 inside the calm zone, then a smoothstep to 1 at the screen's edge, with the cursor's sign.
- `PushX` and `PushY` glide toward that value at `EdgePushRate` (2.5 per second, about one second to settle).
- **Sideways**: the look point slides up to `LookSideMaxCm` (370).
- **Forward and back**: look-ahead = `LookAheadBase` + PushY × range × `LookAheadGain`, then held between `LookAheadMin` (450) and `LookAheadMax` (490), with the max winning. The range is the forward range when PushY is 0 or more, the back range below 0. The camera's own shift uses `CameraShiftForward` or `CameraShiftBack` the same way.
- **Angle override**: only when `bAngleAuto` is off. The look point slides along the ground until the view meets `AngleOverrideDeg`.

### The easing

One formula everywhere, the browser game's own: each frame covers `1 - e^(-rate × dt)` of the remaining way, with `dt` held between 0 and 0.1 s. `FInterpTo` is not used.

### The aim modes

- Holding right mouse sets `bAimHeld`. The aim share `Share` glides to 1 (or back to 0) at `AimEaseRate`, and is set to exactly 0 once it drops under 0.0001.
- Both calm zones scale by `1 - Share + AimDeadZoneScale × Share`, so 0.45 of their size when fully aimed. This happens with every aim word.
- If `Share` is above 0 and the word is not Off:
  - **Pitch**: works out the angle of the cursor's ray through the resting view, tips the view toward it but never flatter than `AimFlattenFloorDeg` (36°), keeps only the part of the tip that leaves feet and head on screen, and slides the look point to match. With today's numbers the resting view (30.7°) is already flatter than the floor, so nothing tips.
  - **Pan**: slides camera and look point together by (Forward × PushY + Right × PushX) × `AimSlideReachCm` × Share, keeping only the part that leaves feet and head on screen.
- "On screen" is the spec's test: in front of the camera and inside `AimViewMargin` (0.92) of the half screen, for the feet and for the feet plus `BodyHeightCm`. `PartKept` returns 1 if the whole move passes, otherwise 12 rounds of halving.

### The middle-mouse turn

- Holding middle mouse sets `bTurnHeld`. From the second held frame on, `TurnTarget` grows by (mouse X now - mouse X last frame) × `TurnRadPerPixel`. A drag to the right turns the view right.
- `Turn` glides to `TurnTarget` at `TurnFollowRate` (14 per second). It stays where it is left.
- If `TurnDeg` in the Data Asset changes, the mouse turn and its target go back to 0. `ResetTurn` does the same on a preset or reset.

### The aim trace, the facing and the aim line (in the character)

- The cursor's ray comes from `DeprojectMousePositionToWorld`.
- A line trace on the **Visibility** channel runs along it for `AimTraceCm` (400 m), simple collision, ignoring the soldier. A hit is the aim point.
- With no hit and a ray that points down, the aim point is where the ray crosses the height of his feet.
- If there is an aim point further than `AimDeadZoneCm` (30 cm) from him across the ground, the soldier is turned to face it at once. This happens every frame, aiming or not.
- While aiming and with `bShowAimLine` on, a magenta debug line was drawn from 30 cm above the capsule's centre (about chest height) to the aim point, 1 unit thick, for one frame. **Replaced on 15 Dec 2026** by `BP_AimLine`: a real line from the muzzle of the weapon in use to where its shot would stop. `bShowAimLine` still switches it. See WEAPON_FIRE_BLUEPRINTS.md, "The aim line".

### Movement

- `Move` adds movement input along the Right and Forward vectors of the yaw `CameraYawDeg` (the eased yaw, turn included). W is always away from the camera.
- Max Walk Speed is set every frame: `AimWalkSpeed` (347) while aiming, otherwise `WalkSpeed` (630).

## 3. Where it differs from ShambleCamera.md, and why

The frame logic is the spec's Part 2 and its C++ sketch, step for step. These are the differences.

| What | Spec | Built | Why |
| --- | --- | --- | --- |
| Language | "One small C++ component" | Blueprint component | The project has no C++. Mustafa's prompt allowed Blueprint in that case. |
| The numbers | A struct in a Data Asset | A Blueprint Data Asset class with one variable per field | Same reason. Editable while playing, as asked. |
| Field count | "27 numbers and the word" | 28 numbers, an auto tick box and the word | The spec's "number or auto" angle field is split in two, as its own sketch does. |
| Absolute camera | `SetUsingAbsoluteLocation` and `Rotation` | `SetAbsolute(true, true, false)` | The first two cannot be called from Blueprint. |
| Mouse buttons | The sketch reads the buttons directly | Input Actions on the character set `bAimHeld` and `bTurnHeld` | The spec says the game would use Enhanced Input actions. |
| Aim word check | Compares the enum | Compares the stored numbers 0, 1, 2 | The Blueprint compare node would not take the enum's names. |
| Cursor | Top Down template's free cursor | Third Person controller changed to show the cursor, Game and UI input mode, mouse not locked | The project is built on the Third Person template. |
| Floor for the aim point | A fixed floor height for the level | The height of the soldier's feet | No level floor height exists in the Blueprint. Consequence: on stairs or in a jump the fallback plane moves with him. |
| Panel key | Backquote | F6 | Backquote opens Unreal's console. |
| Panel extras | "Copy values" and hold-for-a-tip on each slider | Not built | The build prompt asked only for sliders, the aim word, presets and a reset. |
| Reset on a new soldier | Snap, and the mouse turn stays | A new pawn gets a new component, so its turn starts at 0 | A side effect of the state living on the character. Not tested. |
| Sprint | 9.58 m/s row in the tables | No sprint exists | The prompt said to add the speed only if a sprint exists. The row was checked by stepping the camera. |
| Soldier's turning | "Turns to face" the aim point | Snaps to face it each frame | The simplest form. No turn speed was specified. |
| Near and far planes | Browser: 0.1 m and 500 m | Unreal's defaults, nothing set | Not part of the build prompt. |
| Extra: debug cursor | Not in the spec | `bDebugCursorOverride` with `DebugCursorX`, `DebugCursorY` | Scripts cannot move the real mouse pointer. The measurements used this stand-in. Off by default. |
| Extra: aim line | Not in the spec | Magenta debug line while aiming | Asked for in the build prompt. |
| Extra: test level | Not in the spec | `Lvl_ShambleCameraTest` | For the first look and the measurements. |

Also: the spec was not in the project. The prompt said `Docs/ShambleCamera.md`, but no Docs folder existed then, so the build chat read `C:\Users\MErgi\Downloads\ShambleCamera.md`. It is still not in `docs/`.

## 4. The measured numbers

At 1920 × 1080, standing still, cursor in the middle.

| What | Spec | Unreal | Who measured, and how |
| --- | --- | --- | --- |
| Soldier's height (1.8 m from the feet point) | 168.7 px, 15.6% | **168.75 px, 15.62%** | Build chat. Projection of the live follow camera in Play. Checked against Unreal's own screen projection in the 1485 × 1222 Play window: 190.9 px of 1222, also 15.62%. |
| Feet on screen | 960, 912.8 px, 84.5% down | **960.0, 912.8 px, 84.52% down** | Build chat, same method. Saved in `results_cursor.json` ("middle"). |
| First look: the 180 cm pole in the screenshot | about 169 px, foot 84.5% down | **169 px, foot 84.5% down** | Advisor chat, by counting pixels in `FirstLook_1920x1080_marked.png`: the red pole fills rows 744 to 912. The build chat counted 743 to 913 including the soft ends. |
| The conscript as drawn, cap to lower boot | not in the spec | **201 px** (rows 732 to 932) | Advisor chat, by counting pixels in `Look_Spawn_1920x1080.png`. Includes the ink line. See the note below. |
| The conscript's cap top above the feet point | not in the spec | about 181 px | Same screenshot, against the feet point at 912.8. |
| 1 m across at the feet | 111.9 px | 111.92 px | Build chat. |
| View angle below level | 30.73° | 30.727° | Build chat. |
| Soldier's height on a 2560 × 1080 window | about 169 px | not measured | The spec asks for this check. Only the 1485 × 1222 window was tested. |
| Any of this in a packaged build | n/a | not measured | Everything was measured in Play in the editor. |
| Re-measured today in the editor | n/a | not measured | This write-up had no editor access. |

**Note on the conscript.** The camera is right, but the conscript model reads about 7% taller on screen than the 169 px reference. His cap top sits about 181 px above the feet point (about 178 px without the ink line), which suggests the model with its cap is near 190 cm, not 180 cm. His nearer boot also reaches 20 px below the feet point because the camera looks down at him. The model's true height was not checked in the editor.

The build chat's other tables, all within 0.75% of the spec and with no row off by more than 5%:

| Table | Result | Where |
| --- | --- | --- |
| Cursor and aim, standing still (9 rows) | Every row matches to the pixel after rounding. View angle stayed between 29.912° and 30.727° (spec: 29.91° to 30.73°). | `results_cursor.json` |
| Moving at 60 frames a second | Walk: camera lags 0.849 m, look point 1.208 m, feet at y 839.5 or x 1090.6. Sprint and aimed walk match as well. | `results_moving.json` |

How "Moving" was measured: Play in the editor ran at an uneven 18 to 60 frames a second, so the build chat stepped the camera's own `UpdateCamera` at exactly 1/60 s while moving the soldier at constant speed. It is the real Blueprint, but not live play.

Controls checked with real key presses in Play: W for 3 s moved him 18.5 m straight away from the camera; right mouse took the aim share to 1.0 and the speed to 347; a 37 px middle-mouse drag turned the view 12.76°; F6 opened and closed the panel; presets, sliders and reset worked.

## 5. What hides, fades or culls things

Between the camera and the soldier, or near the camera. The camera hangs 42.5 m from his feet; the ground on screen is between 40.5 m and 59.7 m from the camera.

| Thing | Where it is set | Effect at this camera |
| --- | --- | --- |
| **The camera build itself** | `BPC_ShambleFollowCamera`, `BP_ThirdPersonCharacter` | **Nothing.** No Spring Arm, no collision probe, no fading, no cut-away. A roof or wall between camera and soldier simply covers him. |
| **Hatching fade** | `M_PP_ComicLook`, "Hatching Fade Distance" = 4000 (not overridden in `MI_PP_ComicLook`) | Hatching fades out between 16 m and 40 m of depth. All ground on screen is at or past 40 m, so **no hatching shows**. Seen by the build chat in its look check; at 18.7 m it showed fine. |
| **Ink-line depth rule** | `M_PP_ComicLook`, "Depth Edge Ratio" 0.06 and "Depth Edge Minimum Step" 40 cm | A depth line needs a step of about 2.5 m at 42 m. Sills, shutters, rubble and window frames get no drawn ink line; their painted lines remain. |
| Ink-line fade | `M_PP_ComicLook`, "Outline Fade Distance" = 20000 | Fades lines between 100 m and 200 m. No effect here. |
| **Painted moss clumps** | 11 Foliage Types `FT_Fol_MossClump_*`, Cull Distance 2500 to 4000 | Set to fade out between 25 m and 40 m from the camera. That band ends right where this camera's view begins. **First suspect for the ivy popping** when the camera turns. |
| **Painted leaves** | 16 Foliage Types `FT_Fol_Leaf_*`, Cull Distance 1200 to 2000 | Set to be gone by 20 m. At face value never drawn at this camera. |
| Foliage in the level | 4 Instanced Foliage Actors in `Lvl_ThirdPerson` carry those distances | Same as the two rows above. |
| Placed vines and kit pieces | 103 Static Mesh Actors in `Lvl_ThirdPerson` | No max draw distance is set on any of them. |
| Level streaming | `Lvl_ThirdPerson` is World Partition with streaming disabled | Nothing streams out. The level has no HLOD actors and no Cull Distance Volumes. |
| The soldier's own mesh | `BP_ThirdPersonCharacter` | Nothing hides it. It writes custom stencil 2 (characters: no hatching). |
| The aim line | `BP_AimLine`, two translucent unlit meshes seen only by their owner (since 15 Dec 2026; before that a debug line in the character's Tick) | Shows in packaged builds. The comic look runs before translucency, so it is neither inked nor banded. |
| Near clip plane | Project config | Not set, so Unreal's default. Irrelevant at 40 m. |

Not checked, and worth checking in the foliage-popping task:

- **How the 13° lens changes those cull distances.** Unreal can scale distance culling and mesh detail by the lens, and the Camera component's "Use Field Of View for LOD" is at its default. The cull distances above are written as plain metres; what they amount to through this lens was not measured.
- **Mesh levels of detail on the kit and foliage meshes.** The kit was imported with "import LODs" on. How many levels each mesh has was not checked.
- **Unreal's own occlusion culling.** Not changed from default. It can make things pop when the camera turns while he stands inside a building.

The hatching fade (11 December) and the foliage distances (12 December) were both chosen before this camera existed.

Not built, by Mustafa's instruction: the cut-away of the building he is inside, the see-through window behind buildings, ally outlines through walls, and the vision cone (LOOK_V2 §13).

## 6. Known problems and unfinished work

**Camera**

1. **The real mouse was never tested by the build chat.** Its measurements used the debug cursor. The real-mouse path uses the same maths. Mustafa has since said the camera looks right by hand.
2. **Panel changes stay after Play stops.** Sliders, presets and the aim word write into `DA_ShambleCamera` itself, and Unreal does not mark it as unsaved. During the build a panel write ended up saved in the asset by accident (since fixed, and the asset is clean on disk). Press reset before stopping Play if a preset was only a quick look. To keep a tweak on purpose, right-click `DA_ShambleCamera` and choose Save.
3. **Reset goes to the class defaults, not to the saved asset.** If tuned values are ever saved into `DA_ShambleCamera`, the panel's reset will still jump back to the browser file's numbers in `PDA_ShambleCamera`.
4. **Sliders store single-precision numbers.** A value set with a slider is saved as, for example, 0.6000000238 and not 0.6. Harmless, but it shows up in exact comparisons.
5. **Turn speed assumes a Windows display scale of 100%.** `TurnRadPerPixel` 0.006 is per browser pixel. At 125% it should be 0.0048, at 150% 0.004.
6. **No sprint.** The 9.58 m/s row is checked only by stepping.
7. **The aim point's fallback floor follows his feet.** See the differences table.
8. **The debug cursor hook is still in the component.** Off by default. While it is on, both the lean and the aim ray ignore the real mouse.
9. **The panel shows decimal commas** (0,6). It follows the Windows number format.
10. **Template leftovers in the character**: the `Aim` function and the `IA_Look` and `IA_MouseLook` events still change the controller's rotation, which nothing uses any more. The gamepad right stick is still mapped to `IA_Look`. The touch controls are still there. Harmless.
11. **Not built, as instructed**: screen shake, recoil kick, zoom, the camera reset on respawn, gamepad aiming, player-facing camera settings.

**Look, as the build chat saw it at this camera** (no post-process setting was changed)

12. **Hatching is gone completely.** See section 5.
13. **Ink lines looked heavy on the soldier to the build chat.** Outline Thickness 1.5 draws about a 3 px line at any distance: fine on houses, about half an arm's width on a 169 px soldier. This is its opinion, not a fix to make: the look brief wants units outlined thicker than buildings (silhouette about 5.5 px at 1080p), and that brief decides.
14. **Wobble cannot be seen.** At 0.23 it moves lines by under a quarter of a pixel, over a noise pattern wider than the soldier.
15. Cast-shadow edges look soft and grainy, and the template's grey grid adds thin lines that compete with the ink.
16. **The conscript reads taller than the 169 px reference.** See section 4.

**Housekeeping**

17. **The scripts, results and screenshots are only in `Saved/ShambleCamera/`.** `.loreignore` excludes `Saved/`, so Lore does not track them, and the Saved folder has been emptied before when the project was renamed. The comic-look build script and the kit stencil script that the build chat's notes point to (`Saved/ComicPP/`, `Saved/QuarterKit/`) are not in the project today.
18. **The readable Blueprint text exists only in the build chat's transcript.** The Unreal Assistant can read it out again from the assets at any time.
19. **`ShambleCamera.md` is not in `docs/`.** The spec this camera is judged against should sit beside this file.
20. **`Content/Kit/Quarter/` holds 71 redirectors** (all 71 files) left from moving the kit to `Content/Level-Kit/Quarter/`. Not a camera problem; noted because it was found on the way.
