# How to measure what the game camera draws

Written 13 December 2026 by the Unreal Assistant (Claude). This is the method behind [FOLIAGE_POPPING.md](FOLIAGE_POPPING.md), written so the next chat can repeat it in minutes. Everything runs in Play in the editor (UE 5.9), through the editor's Python tool.

## In short

1. Set the Play window setting to 1920 x 1080 and start Play in a floating window.
2. Switch on the buffer dump (three console variables, below).
3. Put the soldier on a spot, switch on the debug cursor, and turn the camera by dragging the cursor while `bTurnHeld` is on.
4. Standing still: `HighResShot 1920x1080`. Moving: plain `Screenshot`. Both write the picture plus depth, custom depth and custom stencil of the same frame.
5. Project sample points of each piece into the frame and read the buffers at those pixels.
6. Put every console variable and the Play window setting back.

The scripts in [tools/](tools/) do steps 2 to 5. A full circle of 36 settled steps takes about 2.5 minutes; a moving turn of 120 frames about 2.5 minutes including the reading.

## Captures

### Buffer dump (needed for both kinds)

```
r.BufferVisualizationOverviewTargets SceneDepthWorldUnits,CustomDepthWorldUnits,CustomStencil
r.BufferVisualizationDumpFrames 1
r.BufferVisualizationDumpFramesAsHDR 1
```

Every screenshot then also writes `<name>_SceneDepthWorldUnits.exr`, `<name>_CustomDepthWorldUnits.exr` and `<name>_CustomStencil.exr`. The list of buffers comes from the Overview Targets variable; Custom Depth and Custom Stencil are not in the default list.

### Settled capture

```
HighResShot 1920x1080 filename="D:/.../Saved/FoliagePopping/<run>/<spot>_<step>.png"
```

- Always 1920 x 1080, whatever the window size.
- The files are complete by the next tick; the script still waits until their sizes stop changing.
- About 1.3 s per capture.

### Moving capture

```
Screenshot
```

- Records the frame being played, at the window's own size (1920 x 1082 here).
- Ignores `filename=`. Files go to `Saved/Screenshots/WindowsEditor/ScreenShot00001.png` and up, with the three buffer files beside them. List the folder before and after, then move the new files. Files that were already there (`ScreenShot00000.png`, `HighresScreenshot00000` to `00004.png`) are Mustafa's: leave them.
- Costs one hitch of about 260 ms; the game keeps running.
- A screenshot asked for at tick t shows tick t + 1. Log the camera pose every tick and take the pose one tick after the request.

### Why HighResShot cannot be used while moving

`HighResShot` freezes the game and redraws the same view several times before it captures (`r.HighResScreenshotDelay`, default 4). Measured: the frame counter jumps by 6 while world time moves by one tick. So the camera is standing still in every HighResShot: no motion blur, and nothing that lags a frame can show. Asking for one every tick stops the world ticking and drops most requests (2 of 16 produced files).

## Turning the camera

On the `ShambleCamera` component of the player pawn (set with `set_editor_property(name, value, unreal.PropertyAccessChangeNotifyMode.NEVER)`):

| Property | Use |
| --- | --- |
| `bDebugCursorOverride` | on: the real mouse is ignored |
| `DebugCursorX`, `DebugCursorY` | the cursor, -1 to 1; keep `DebugCursorY` at 0 |
| `bTurnHeld` | on: the middle mouse button is held |
| `Turn`, `TurnTarget` | read only: the turn in radians. `TurnTarget` cannot be set from a script |
| `Position`, `PlaceTarget`, `Look`, `LookTarget` | read only: to check the camera has settled |

**Conversion: 0.0303 cursor units = 10 degrees** in a 1920-wide window. In general `radians = cursor change x (window width / 2) x TurnRadPerPixel`, which is `x 5.76` here (960 x 0.006).

One 10 degree step:

1. `bTurnHeld` off, `DebugCursorX = -0.02`, wait 3 ticks.
2. `bTurnHeld` on, wait 3 ticks (the first held tick only records the cursor).
3. `DebugCursorX = -0.02 + 0.0303`, wait 3 ticks.
4. `bTurnHeld` off, wait 2 ticks.
5. Settled when `|Turn - TurnTarget| < 0.00001` and `Position`, `Look` are within 0.1 cm of their targets, held for 30 ticks. About 2 s.

- The calm zone is |x| < 0.6. Stay inside it or the view leans.
- A full circle in one unbroken drag fits: from -0.545 to +0.545. The moving capture moves the cursor by 0.5 degrees of turn per tick and takes a screenshot every 6th tick, so 120 frames are 3 degrees apart. In the tick before each capture the camera was turning 0.38 degrees.
- `ResetTurn` and `Snap` (component functions) put the turn back to 0 and place the camera at once.
- Placing the soldier: `set_actor_location(Vector(x, y, floor + 92.15), False, True)`. **Give the floor height yourself** (street 0, doorway 0, inside 1). See the pitfalls.

## Reading a capture

### The files

- The `.exr` files are scanline OpenEXR, ZIP compressed in blocks of 16 lines, four half-float channels in the order A, B, G, R. `cv2.imread` returned nothing for them in the editor's Python; `read_exr` in `fp_tools.py` reads them with `zlib` and `numpy`. Reading and judging one capture takes under a second.
- The editor's Python has `numpy`, `scipy`, `cv2` and `PIL`. It has no `matplotlib`.

### Depth

- **`SceneDepthWorldUnits` and `CustomDepthWorldUnits` hold the straight-line distance from the camera, in metres.** Not the depth along the view axis, and not centimetres.
- Nothing there reads 65504.
- Half floats step by 3.1 cm between 32 and 64 m. A tolerance of 8 cm worked.
- Custom depth is the nearest surface that writes custom depth. In this level the kit walls write it too (stencil 4), so foliage behind a kit wall does not show in it.

### Stencil

The Custom Stencil buffer comes as a colour picture. Colours in the `.exr` (R, G, B):

| Stencil | Colour |
| --- | --- |
| 0 | 0, 0, 0 |
| 2 characters | 0.239, 0.956, 1.025 |
| 3 foliage | 0.001, 1.24, 0.447 |
| 4 kit | 0.873, 0, 0.071 |

Stencil 1 (the crates) was not looked at.

**The number label.** The stencil picture prints a three-digit label (for example "003") in a black box in cells where there is a stencil (which cells exactly is my reading, not checked). The cells are a 20 x 20 grid of the frame: 96 x 54 pixels at 1080. The box covers rows 16 to 37 and columns 24 to 71 of each cell, about a fifth of the picture where labels are drawn. The digits have their own colours.

- Pixels under a label have no readable stencil. Mask them, with a 3 pixel margin, and leave them out.
- No console variable was found that switches the labels off.
- `label_box.npy` in `tools/` holds the box mask; `calibrate_labels()` rebuilds it from any frame with a large stencil-4 area.

### Play window size

- With the setting at 1920 x 1080 the Play view is **1920 x 1082**.
- When Play ends, the editor writes the window's size back into the setting (it became 1095). **Set `new_window_width` and `new_window_height` on `LevelEditorPlaySettings` before every Play start**, and put them back to what you found at the end. It was 1280 x 720 before the foliage work and 1920 x 1080 when the evening check started.
- `r.SetRes` did not change the window.
- In a 1082-high frame the labels drift by up to 2 pixels against the 54-pixel rows. The mask scales its rows by 1080 / height.

### Projection

With the frame H pixels high and W wide: `f = (H / 2) / tan(6.5 degrees)`; in camera space (X forward, Y right, Z up) a point lands at `x = W/2 + f Y / X`, `y = H/2 - f Z / X`. Its distance to compare with the depth buffers is its straight-line distance in metres. Take the camera pose from the player camera manager (`get_camera_location`, `get_camera_rotation`).

## Judging a piece drawn or missing

What the tables in FOLIAGE_POPPING.md used:

1. **Points.** 400 random points on each painted card, 2,000 on each placed piece, from the mesh triangles (`ProceduralMeshLibrary.get_section_from_static_mesh`).
2. **Solid points only.** The foliage textures are mostly transparent around the leaf shape. Read the texture's alpha at each point's UV (blurred over 16 texels) and keep points with alpha of 0.6 or more. A drawn piece then shows 90% or more of them, a culled piece none.
3. **A point is drawn** when the stencil at its pixel is 3, the custom depth there is within 8 cm of the point's distance, and custom depth is not behind scene depth.
4. **Left out:** points outside the frame; points with something more than 8 cm in front; points whose line of sight is blocked by collision (a card part inside a wall or under rubble); points under a label; points within a few pixels of another foliage piece.
5. **A piece is judged** only when at least a quarter of its solid points are left. Drawn: half or more of them are drawn. Missing: 15% or fewer. In between: "partly visible". A flat card turned edge-on to the camera is not judged.
6. **Moving frames:** check that the pose fits the frame (the foliage points must land on foliage); skip the frame if no logged pose fits.

### Shortcuts that would have been enough

- **For "is it the cull distance?":** one circle at `r.ViewDistanceScale` 1 and one at 10, comparing only the count of visible stencil-3 pixels per frame (`fol_px`). No per-piece reading needed. Inside spot, turn 150: 165,000 against 182,000.
- **For "which pieces and at what distance?":** the distance from the camera to each instance's base point, compared with the type's End Cull Distance, predicted every reading to within 0.6 m. The buffers are only needed to confirm it.
- **For the placed pieces:** the per-piece reading is the only thing that worked. `was_recently_rendered` is true for pieces hidden behind the house (shadow passes count), so it is no shortcut.
- **To see with your own eyes:** the contact sheet of 36 thumbnails per spot shows the camera's whole circle in one image.

## One-minute check: is a turning frame soft?

Used on 13 December 2026 (evening) after Motion Blur was switched off. No buffer dump and no console variable needed.

1. Start Play, put the soldier on the inside spot, switch on the debug cursor at -0.545.
2. Hold the turn and move the cursor by 0.5 degrees of turn per tick. When `Turn` passes 89.5 degrees, send one `Screenshot`; it shows the next tick. Release.
3. Drag back to exactly that turn, wait until settled plus 40 ticks, send a second `Screenshot`.
4. Sharpness of each = variance of the Laplacian of the grey picture (`cv2.Laplacian(gray, cv2.CV_64F).var()`).

| Inside spot, turn 90 | Standing still | Turning |
| --- | --- | --- |
| Motion Blur on (afternoon, turning 0.38 degrees in the frame) | 640 | 298 |
| Motion Blur off (evening, turning 0.5 degrees in the frame) | 542 | 359 |

- The two frames do not show exactly the same picture: while turning, the camera trails its settled position, so the view is shifted. Compare sharpness, not pixels.
- The standing-still value differed between the two sessions (640 and 542) at the same view. Not looked into; one frame each.
- The frames of the evening check are in `Saved/MotionBlurCheck/` (not tracked by Lore).

## Trying material values without changing an asset

Used 13 December 2026 (late) for the kit's colour variation. Six captures, two Play sessions.

1. In Play, call `create_dynamic_material_instance(0, material)` on each piece's mesh component and `set_scalar_parameter_value(name, value)` on each instance. Only the Play world changes; `get_scalar_parameter_value` reads a value back.
2. `set_material(0, None)` puts the mesh's own material back. It all ends with the Play session anyway.
3. A Static piece can be moved in Play after `set_mobility(MOVABLE)`; set it back to Static afterwards.
4. **Brick hue of a wall:** project a strip of its front into the frame (Projection, above), keep the brick-coloured pixels (hue 345 to 45 degrees, saturation 0.35 or more, brightness 0.45 or more) and take the median hue. Strips used: 12 to 55 cm and 345 to 388 cm along the wall, 100 to 290 cm up; the whole width for a plain brick wall.
5. Check the pose before every capture and stop the script if it is off, so a bad frame costs no capture.

## Real key presses and aiming at a thing

Used 13 December 2026 (night) for the firing checks. Four captures, six Play sessions.

1. **Keys:** the tool `InputToolset.ApplyInput` presses a key for the player with no window focus: `{"entries": [{"key": {"keyName": "LeftMouseButton"}, "value": {"x": 1, "y": 0, "z": 0}}], "durationSeconds": 0.05}`. Its result says whether a handler ran (`handledTicks`) and which action the key maps to.
2. **Hold one key while tapping another:** start the hold as a task (`asyncio.ensure_future(call_tool(...RightMouseButton, 10 s))`), tap inside it, then `await` the task.
3. **Aim at a world point:** project the point with the camera pose (Projection, above), write the result into `DebugCursorX` and `DebugCursorY` (x right, y up, both -1 to 1), wait 0.45 s, and repeat about seven times. The camera leans toward the cursor, so one pass is not enough. Then read the soldier's `AimPoint` to confirm.
4. **Turn the camera by a known angle:** one held drag of `0.0303 x degrees / 10` cursor units, done before right mouse is pressed (aiming shrinks the calm zone to 0.27).
5. **Effects shorter than a capture:** set the instance's time variables long (4 s) in the Play world, fire, wait 0.25 s, then `HighResShot`. Say so beside the picture.
6. **Read results, do not look for them:** health, shot counter and the hit mark's world position answer most checks without a capture.

## Pitfalls that cost a rerun

1. **The soldier's height.** The first `place()` traced down from z = 300 to find the floor. At the doorway that point is inside the wall above the door, so every doorway run has the soldier 3 m too high. Found only afterwards. Fixed in `tools/fp_tools.py` (fixed floor heights); **check the pawn's z in the result file after a run.**
2. **Depth is straight-line distance in metres.** Reading it as view depth made pieces near the picture's edges look 40 to 100 cm off.
3. **Transparent card parts.** Judging all sample points gave false "missing" when the few usable points fell on the transparent part. Use solid points only.
4. **Depth alone under a label.** Judging label-covered points by custom depth gave false "drawn" for clumps standing 5 to 9 cm in front of a kit wall. Leave label-covered points out.
5. **Label drift in the 1082-high window.** A 1 pixel mask margin was too little; use 3 pixels and scale the rows.
6. **Too little of a piece visible.** A sliver peeking out from under a bush or an edge reads as "missing". Require a quarter of the piece.
7. **Overlap.** A neighbour's leaves at the same depth read as this piece being drawn. Hiding the placed pieces (in Play only) to read the painted ones under them only helps if the overlap rule also ignores the hidden pieces.
8. **Reloading the script while a run is ticking** crashes the run: running code picks up the new functions with its old data. Reload only between runs.
9. **The editor ticks slowly between tool calls.** A run driven by a tick callback only moves at full speed while a tool call is open. Keep a call open that sleeps and polls (115 s worked).
10. **Background `asyncio` tasks do not run between calls.** Use `unreal.register_slate_post_tick_callback` and a generator that yields once per tick.
11. **A pose that does not fit its frame.** In one moving frame of the first set of turns the picture did not match any logged pose, and the pieces in it read as missing. The fit check catches it.
12. **Play window size changes by itself** (above). It made one after-fix run 15 pixels taller than the before run.
13. **The real mouse moves the camera and the soldier.** Without `bDebugCursorOverride`, one Play session came back with the camera turned 57 degrees and the soldier 0.5 m from the Player Start, and `ResetTurn` drifted to 4.8 degrees within seconds. Switch the debug cursor on (X = 0, Y = 0) in the first tick of Play, before reading a pose or capturing. It cost three captures on 13 Dec (night).
14. **A level made with New Level From Template must be loaded again before Play.** Until then Play holds only the actors made after creation.
16. **A click sent right after a `HighResShot` is lost.** The game is frozen while the picture is taken, and a 0.05 s press falls into that. Fire first, capture after, or wait a second.
17. **Nothing can be spawned into the Play world from the Python tool.** For a line-up of poses, put temporary actors (labelled `TMP_`) in the editor level, start Play, capture, stop, delete them, and do not save in between. A temporary Camera Actor made the same way can be the view target for a close-up (`set_view_target_with_blend`); note that the aim ray then comes from that camera.
18. **A close-up without another camera:** `HighResShot 5760x3240` and crop. The soldier is then about 510 pixels tall.
15. **A script can wait inside one call.** `await asyncio.sleep(...)` in the Python tool lets the editor and the game tick, so a short check (start Play, settle, one `HighResShot`, stop) fits in one call without the tick callback.

Smaller ones: `execute_python` takes the script as `{"content": ..., "language": "Python"}`; `TurnTarget` cannot be set; the stencil view mode (`viewmode visualizebuffer` with `r.BufferVisualizationTarget CustomStencil`) is not needed once the dump is on.

## Console variables: what to touch and how to put it back

| Variable | Default | Touched for |
| --- | --- | --- |
| `r.BufferVisualizationOverviewTargets` | `BaseColor,Specular,SubsurfaceColor,WorldNormal,SeparateTranslucencyRGB,,,WorldTangent,SeparateTranslucencyA,,,Opacity,SceneDepth,Roughness,Metallic,ShadingModel,,SceneDepthWorldUnits,SceneColor,PreTonemapHDRColor,PostTonemapHDRColor` | the dump |
| `r.BufferVisualizationDumpFrames` | 0 | the dump |
| `r.BufferVisualizationDumpFramesAsHDR` | 0 | the dump |
| `r.BufferVisualizationTarget` | empty | only if the stencil view mode is used |
| `r.ViewDistanceScale` | 1 | the cull distance test |
| `r.AllowOcclusionQueries` | 1 | the occlusion test |
| `r.HighResScreenshotDelay` | 4 | leave alone |

- Put them back with the `Engine.ConsoleSubsystem.SetCVarValue` tool after Play has stopped, and read each back with `GetCVarValue`.
- Wrap a test value so it is restored even if the run fails (`multi()` in `fp_tools.py` does this with `try / finally`).
- Also put back: `bDebugCursorOverride` off (it ends with the Play session anyway), the Play window setting to 1280 x 720, any placed piece hidden in Play.
- Values set from the console keep "set from the console" priority until the editor restarts.

## The tools

Copied from `Saved/FoliagePopping/` on 13 December 2026, because `Saved/` is not tracked by Lore and has been wiped before.

- **[tools/fp_tools.py](tools/fp_tools.py)**: runs inside the editor's Python during Play. It places the soldier, turns the camera, takes settled (`sweep`) or moving (`moving`) captures, reads the buffers and writes one result file per run with every piece's state at every step.
  Start a run with `start(sweep(...))` or `start(chain([...]))` and poll `status()`. It differs from the copy in `Saved/` in one place: the fixed `place()`. That was run once since, at the inside spot (soldier at z = 93.2, as intended); the doorway has not been run with it.
- **[tools/fp_report.py](tools/fp_report.py)**: reads the result files only, no Play needed. It applies the judging rules, and makes the tables, the CSV files and the before/after images.
  `counts`, `distances`, `pops`, `per_step`, `coverage` and `side_by_side` are the entry points.
- **tools/label_box.npy**: the label box mask that `fp_tools.py` loads. Not asked for, added because the script cannot read a stencil picture without it.

Before a first run:

- Both scripts have `ROOT` pointing at `Saved/FoliagePopping`, where runs are written and `label_box.npy` is looked for. Create the folder and copy the mask there, or change `ROOT`.
- `fp_tools.py` needs the two foliage textures as `ROOT/tex/T_Kit_Ivy.tga` and `ROOT/tex/T_Kit_VinedMoss.tga`. Export them with `unreal.AssetExportTask` (object = the texture, filename = the `.tga`, automated, no prompt) and `unreal.Exporter.run_asset_export_task`.
- The three spots are in `SPOTS` and `GROUND_Z`. The piece list is built from whatever foliage is in the Play world.
- Leftovers from earlier versions that nothing uses any more: `refine`, `single`, `summarise`.
