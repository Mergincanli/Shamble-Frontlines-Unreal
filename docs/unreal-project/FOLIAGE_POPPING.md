# Foliage popping on the townhouse: cause, proof, fix

Written 13 December 2026 by the Unreal Assistant (Claude), for Mustafa.
Project `ShambleFrontlinesUnreal` (Unreal Engine 5.9), level `/Game/ThirdPerson/Lvl_ThirdPerson`, camera `DA_ShambleCamera` at its defaults.

## Correction, found later the same day

**Every "doorway" reading in this report was taken with the soldier 3 m too high.** My script looked for the floor by tracing down from z = 300, which at the door is inside the wall above the opening. The soldier ended up wedged in that wall (feet at z = 302, showing in the first-floor window) and the camera 3 m above where it belongs.

- Affected: every doorway row, before and after, settled and moving, and the doorway line of the default-camera table.
- Not affected: the street and inside spots, the scale test (inside spot), the occlusion test (inside and street), the fix, and the read-back of the cull distances.
- The cause and the fix stand: before and after used the same raised pose, and the doorway readings still show pieces at 45 to 52 m going from missing to drawn.
- Not redone. The doorway circle should be run again with the soldier on the floor; the script copy in `docs/tools/` has the placement fixed. See [LEVEL_NOTES.md](LEVEL_NOTES.md) and [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md).

## Summary

- **Cause: the Cull Distance on the 27 painted Foliage Types.** Moss clumps were culled beyond 40 m and leaves beyond 20 m. The camera hangs 42.5 m from the soldier and the nearest ground in the picture is 40.5 m away, so leaves were never drawn and clumps were drawn only in a strip about half a metre deep at the bottom edge of the picture. Clumps crossing that line pop in and out when the camera turns or moves.
- **Proven with `r.ViewDistanceScale` alone.** At 0.5 no painted piece is drawn, at 10 every one is, and at 2.5 the leaves cut off at exactly 50.0 m (20 m x 2.5). The 13 degree lens does not change the distances.
- **The 10 placed pieces never dropped out**, in 283 settled readings and 947 moving readings before the fix. Occlusion culling off changed nothing, and every `SM_Fol_` mesh has a single LOD, so there is no second cause.
- **Fix applied and saved:** Cull Distance 0-0 on all 27 Foliage Types. The 4 Instanced Foliage Actors took the new values (Start 0 / End 0 on all 51 components, 183 instances), read back in the editor, after reloading the level from disk, and in Play.
- **After the fix: no piece missing at any step.** 1,347 settled readings and 4,283 moving readings, all drawn, with one flagged leaf reading that turned out to be a reading error (the leaf is in the picture).
- **Motion Blur is on in Play.** A frame taken while turning is about half as sharp as the same view standing still.

Three things to know:

- 23 of the 183 painted instances could never be read on their own (they overlap a neighbour, or sit under rubble or behind the ruin walls). None of them was ever read as missing. See section 5.
- The foliage pixel count cannot show a single clump popping: at 3 degrees per frame the count changes by thousands of pixels just from pieces entering and leaving the picture. The per-piece record is the real test. See section 5.
- At the default camera with no turn, the house is behind the camera at the street spot and seen from the back at the doorway spot, so few painted pieces are in view there. See section 6.

## What was already known

Confirmed from the assets and the level, not re-tested:

- **Camera:** not re-opened. Consistent with everything measured: no piece ever disappeared for any reason other than its cull distance, and the Play camera carries no post-process blendables.
- **Materials:** `M_Fol_Ivy` and `M_Fol_VinedMoss` are Masked and two-sided, with nothing connected to World Position Offset or Pixel Depth Offset. The opacity mask is the texture's alpha directly (clip 0.333), so nothing fades.
- **Level:** 118 actors, no Cull Distance Volume and no HLOD actor among them. The streaming setting was not re-checked.
- **Group A:** 183 instances (94 clumps, 89 leaves) in 4 Instanced Foliage Actors, 51 components. Foliage Types read 2500-4000 (11 clump types) and 1200-2000 (16 leaf types) before the fix.
- **Group B:** 10 Static Mesh Actors (`Moss_Base_A`, `_C`, `_EastSide`, `_Ruin`, `Vine_Cascade_PartyWall`, `Vine_Corner_East`, `Vine_Cornice_Roof_B`, `Vine_Ivy_EastSide`, `Vine_Sill_1F_A`, `Vine_Swag_C`), max draw distance 0 on all.

## 1. Baseline, nothing changed

Three spots: street (15 m in front of the door), doorway (soldier 3 m too high, see the correction at the top), inside on the ground floor. At each, 36 steps of 10 degrees through the debug-cursor middle-mouse drag, camera fully settled, one 1920 x 1080 capture per step. How a piece is read as drawn or missing is in "How it was measured".

| Spot | Clumps drawn | Clumps missing | Leaves drawn | Leaves missing | Placed drawn | Placed missing |
| --- | --- | --- | --- | --- | --- | --- |
| Street | 0 | 77 | 0 | 274 | 28 | 0 |
| Doorway | 0 | 97 | 0 | 172 | 127 | 0 |
| Inside | 8 | 175 | 0 | 326 | 128 | 0 |
| **All 108 steps** | **8** | **349** | **0** | **772** | **283** | **0** |

Each number is a reading: one piece in one step, inside the picture, at least a quarter of it in clear view.

**Real distances, measured from the camera to the piece's base point:**

| Piece | Set to | Drawn | Missing | Appears and vanishes at |
| --- | --- | --- | --- | --- |
| Moss clumps | 25-40 m | 40.33 to 40.57 m (8 readings) | 40.39 to 59.76 m (349 readings) | **about 40.4 to 40.6 m** |
| Leaves | 12-20 m | never | 40.56 to 59.68 m (772 readings) | **20.0 m** (measured at scale 2.5, section 2) |

- The lens does not scale these. They are the plain End distances.
- There is no fade. A clump shows 98 to 100% of its solid points right up to the cut, then none. The Start distances (25 m and 12 m) have no visible effect.
- The clump cut sits 0.4 to 0.6 m past 40 m. My reading, not measured further: the engine cuts on the clump's bounds, and the cards are 30 to 100 cm wide.

Every missing reading, with piece name and distance, is in [baseline_missing_readings.csv](foliage_popping/baseline_missing_readings.csv) (1,121 rows). The per-step summary is the appendix below and [baseline_per_step.csv](foliage_popping/baseline_per_step.csv).

## 2. The suspect, tested with r.ViewDistanceScale only

One full circle per scale. Scale 10 was run at all three spots, the others at the inside spot.

| Scale | Clump end / leaf end | Clumps drawn / missing | Leaves drawn / missing | Farthest drawn, nearest missing |
| --- | --- | --- | --- | --- |
| 0.5 | 20 m / 10 m | 0 / 182 | 0 / 327 | nothing drawn |
| 1 (inside only) | 40 m / 20 m | 8 / 175 | 0 / 326 | clumps 40.57 m, 40.39 m |
| 1.25 | 50 m / 25 m | 187 / 0 | 0 / 318 | clumps drawn out to 47.95 m, the farthest in view |
| 2.5 | 100 m / 50 m | 188 / 0 | 290 / 5 | **leaves 50.00 m, 50.24 m** |
| 10 (all spots) | 400 m / 200 m | 362 / 0 | 697 / 0 | drawn out to 59.76 m, the farthest in view |

The popping follows the scale exactly, so the cull distance is the cause for group A. At scale 2.5 the leaves between 30 m and 50 m show 92 to 94% of their solid points, the same as up close: no fade there either.

## 3. Placed pieces: occlusion culling and LOD

No placed piece still popped after step 2, so there was nothing to chase. What was checked anyway:

- **Occlusion culling.** One slow moving turn at the inside spot (120 frames) with `r.AllowOcclusionQueries 0`, against the same turn at the default:

  | | Placed drawn / missing | Clumps drawn / missing | Clump pops |
  | --- | --- | --- | --- |
  | Occlusion queries on | 435 / 0 | 26 / 552 | 5 |
  | Occlusion queries off | 438 / 0 | 26 / 550 | 5, the same 4 clumps |

  `stat initviews` at the inside spot, default view: 333 primitives processed, 47 frustum culled, 14 occlusion queries, 3 occluded.
- **Bounds.** No placed piece has its bounds fully inside a wall. Share of each bounds box that overlaps kit wall boxes: `Moss_Base_A`, `_EastSide`, `_Ruin` 26%, `Vine_Swag_C` 35%, `Moss_Base_C` 38%, `Vine_Corner_East` 43%, `Vine_Cascade_PartyWall` 64%, `Vine_Cornice_Roof_B` 74%, `Vine_Ivy_EastSide` 77%, `Vine_Sill_1F_A` 78%.
- **LOD.** All 34 `SM_Fol_` meshes (16 leaves, 11 clumps, `SM_Fol_Ivy`, `SM_Fol_Moss`, and the Cascade, Corner, Cornice, Sill and Swag pieces) have exactly 1 LOD and no Nanite. There is nothing to switch, so `r.ForceLOD` was not run.

Not run: FreezeRendering and the Show Bounds view. With no placed piece dropping out there was nothing for them to explain; the bounds overlap above is computed from the actors.

## 4. The fix

Only the proven cause was changed, in place.

| Asset | Property | Old | New |
| --- | --- | --- | --- |
| `FT_Fol_MossClump_01` to `_11` (11 Foliage Types in `/Game/Level-Kit/Quarter/Foliage`) | Cull Distance | 2500-4000 | 0-0 |
| `FT_Fol_Leaf_01` to `_16` (16 Foliage Types, same folder) | Cull Distance | 1200-2000 | 0-0 |
| 4 Instanced Foliage Actors in `Lvl_ThirdPerson` (`_0_0_0` and `_-1_0_0` leaves, `_0_0_-1` and `_-1_0_-1` clumps), 51 components | Instance Start / End Cull Distance | 1200 / 2000 and 2500 / 4000 | 0 / 0 |

- The foliage actors took the new values as soon as the types changed. They were saved as well (4 external actor files), so the level on disk carries 0 / 0.
- Read back three times: in the editor, after reloading the level from disk, and in Play. Each time 51 components, 183 instances, Start 0 / End 0.
- Saved: 27 Foliage Type files and 4 foliage actor files. Nothing else is modified and nothing is left unsaved.
- Not touched: post-process settings, project settings, camera Data Assets, kit meshes, materials.

Cost: 183 instances of 2 triangles each.

If a cull distance is wanted again later, it has to clear the farthest ground in the picture for every camera preset. At the default camera the farthest painted piece in view was 59.8 m away.

## 5. Verification

### Same three spots, same 36 steps

| Pass | Clumps drawn / missing | Leaves drawn / missing | Placed drawn / missing |
| --- | --- | --- | --- |
| Before (section 1) | 8 / 349 | 0 / 772 | 283 / 0 |
| **After** | **365 / 0** | **699 / 0** | **283 / 0** |
| After, placed pieces hidden in Play only | 883 / 0 | 797 / 0 | hidden |

- **Zero pieces of A or B missing at any of the 108 steps.**
- The third pass hides the 10 placed pieces in the Play session only, so painted instances that sit inside the moss bushes can be read.
- 8 readings across the two after passes (7 leaves, 1 clump) came out "partly visible" (31 to 48% of the solid points). The leaves are 8 to 15 cm, about 10 pixels wide at 46 to 56 m, and each piece is fully drawn in the steps on either side. The scale-10 run shows the same thing.

**Per instance, over every after-fix run:**

| | Instances |
| --- | --- |
| Read as drawn with at least a quarter of the piece in clear view | 141 |
| Read as drawn on a smaller clear part only | 19 |
| Never readable on their own | 23 |
| Ever read as missing | 0, apart from the one reading error below |

The 23 overlap a neighbouring clump or leaf so closely that the two cannot be told apart, or are hidden from every angle. Four of them are covered for good: `MossClump_07 [-1_0_-1] #1` and `Leaf_12 [-1_0_0] #2` under `Rubble_Inside`, `Leaf_16 [-1_0_0] #3` under `Rubble_Street`, `Leaf_16 [0_0_0] #1` under the ramp `SM_Ramp12`.

### One slow continuous turn at each spot, 120 frames

The camera turns without stopping. The drag moves the turn by 0.5 degrees per frame (30 degrees a second at 60 frames a second) and every sixth frame is captured, so the 120 frames are 3 degrees apart and cover the full circle. In the frame before each capture the camera was turning 0.38 degrees.

| Spot | Before: clumps drawn / missing | Before: leaves | Before: clump pops | After: clumps | After: leaves | After: placed | After: clump pops |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Street | 0 / 253 | 0 / 904 | 0 (never drawn) | 247 / 0 | 773 / 1 | 90 / 0 | 0 |
| Doorway | 0 / 298 | 0 / 600 | 0 (never drawn) | 301 / 0 | 521 / 0 | 420 / 0 | 0 |
| Inside | 26 / 552 | 0 / 1,078 | **5** | 596 / 0 | 897 / 0 | 438 / 0 | **0** |

- A pop is a piece going from drawn to missing, or back, between two consecutive readings.
- The one "missing" leaf reading after the fix is `Leaf_08 [0_0_0] #0` in frame 42 of the street turn, half hidden behind the rim of a grey platform. I looked at the picture of that frame: the leaf is there. The same reading repeats with occlusion culling off. It is a reading error of the stencil view, not a dropped leaf.
- 10 more leaf readings were "partly visible", as in the settled passes.

**Foliage pixel count per frame** (pixels where foliage is the visible surface):

| Spot | Before: lowest to highest | After: lowest to highest | Largest change between frames, before / after | Largest single-frame dip or spike, before / after |
| --- | --- | --- | --- | --- |
| Street | 0 to 26,678 | 0 to 50,284 | 4,235 / 5,471 | 2,131 / 2,201 |
| Doorway | 29,114 to 118,979 | 33,874 to 148,999 | 11,677 / 13,445 | 4,904 / 4,830 |
| Inside | 30,983 to 150,912 | 32,694 to 194,041 | 13,616 / 18,706 | 6,284 / 6,929 |

This count does not settle the "no jump" question on its own. At 3 degrees per frame it changes by thousands of pixels because whole pieces enter and leave the picture or pass behind walls, and one clump is only a few hundred to about 1,500 pixels. The after numbers are larger simply because more foliage is drawn. The per-piece record above is the test that can see a pop, and it shows none. The full series is in [turn_pixel_counts.csv](foliage_popping/turn_pixel_counts.csv).

### Before and after, street spot

Settled captures at the same step, default settings both times.

Step 15 (turn 150 degrees), zoomed 2x on the front wall:

![Street spot, step 15, zoom, before and after](foliage_popping/street_step15_zoom_before_after.jpg)

Step 15, whole frame:

![Street spot, step 15, before and after](foliage_popping/street_step15_before_after.jpg)

Step 17 (turn 170 degrees): [whole frame](foliage_popping/street_step17_before_after.jpg), [zoom](foliage_popping/street_step17_zoom_before_after.jpg). Inside spot, step 17: [whole frame](foliage_popping/inside_step17_before_after.jpg).

## 6. The report items

### The cause, with its numbers

The Cull Distance on the painted Foliage Types: clumps 2500-4000, leaves 1200-2000. Measured cut: clumps about 40.4 to 40.6 m, leaves 20.0 m, no lens factor, no fade. The nearest ground in the picture is 40.5 m from the camera. Sections 1 and 2.

### Which pieces popped, and why

- **Moss clumps that popped** (drawn in some frames, missing in others, all at 40.3 to 40.8 m at the bottom edge of the picture, inside spot): `MossClump_03 #1`, `MossClump_05 #1`, `MossClump_06 #1`, `MossClump_09 #0` and `MossClump_09 #1`, all in foliage actor `0_0_-1` along the front wall. In the settled circle three of them were caught drawn (40.33 to 40.57 m); in the moving turn four of them popped 5 times.
- **Moss clumps never drawn at all:** 45 of the 50 clumps that could be read before the fix. They were always beyond 40.6 m.
- **Leaves never drawn at all:** all 60 leaves that could be read. They would need the camera within 20 m.
- **Placed pieces:** none popped.

Why: each painted instance is cut when it is farther from the camera than its type's End Cull Distance, and this camera sits right on that line for clumps and far beyond it for leaves.

### Every asset changed

The table in section 4: 27 Foliage Types (Cull Distance to 0-0) and the 4 Instanced Foliage Actors of the level that carry those values.

### Every console variable touched

All read back at their defaults after the work.

| Variable | Set to during the work | Now |
| --- | --- | --- |
| `r.ViewDistanceScale` | 10, 0.5, 1.25, 2.5 | 1 |
| `r.AllowOcclusionQueries` | 0 (two moving turns) | 1 |
| `r.BufferVisualizationDumpFrames` | 1 (to write depth and stencil with each capture) | 0 |
| `r.BufferVisualizationDumpFramesAsHDR` | 1 | 0 |
| `r.BufferVisualizationOverviewTargets` | SceneDepthWorldUnits, CustomDepthWorldUnits, CustomStencil | the engine's default list |
| `r.BufferVisualizationTarget` | CustomStencil (one test) | empty |
| `r.HighResScreenshotDelay` | 0 (one test) | 4 |

- Never changed: `r.ForceLOD` (-1), `foliage.ForceLOD` (-1), `r.MotionBlurQuality` (4).
- These variables now count as "set from the console" until the editor restarts, which only matters if a scalability setting tries to change them in this session.
- One Play session was briefly put in the Buffer Visualization view mode and back to Lit. That session has ended.
- Editor preference: the Play window size was 1280 x 720, was set to 1920 x 1080 for the captures, and is back at 1280 x 720.

### How many foliage instances are drawn at the default camera now

- **All 183 are submitted at any distance:** Start 0 / End 0 on all 51 components, read back in Play.
- **In the picture at the default view (no turn):**

  | Spot | Painted instances inside the picture | Hidden behind the building or other geometry | Read as drawn | Before the fix |
  | --- | --- | --- | --- | --- |
  | Street | 0 (the house is behind the camera) | 0 | 0 | 0 |
  | Doorway (soldier 3 m too high) | 38 | 38 (the camera looks at the back of the house) | 0 | 0 |
  | Inside | 125 | 118 | 6, and 1 not readable | 0 drawn, 6 missing |

- **Most painted instances read as drawn in one picture over the full circle:** 37 at the street spot, 23 at the doorway, 36 inside. With the placed pieces hidden: 67, 37 and 55. Before the fix: 0, 0 and 2.

### Motion Blur in Play

**On.** Not changed.

- `r.MotionBlurQuality` 4, `r.DefaultFeature.MotionBlur` 1, no override on either Post Process Volume or on the camera (amount 0.5, max 5% of the screen), show flag not forced.
- Measured at the inside spot with plain screenshots, same views, sharpness as variance of the Laplacian:

  | Turn | Standing still | Turning at 0.38 degrees per frame |
  | --- | --- | --- |
  | 30 degrees | 698 | 329 |
  | 90 degrees | 640 | 298 |
  | 150 degrees | 531 | 289 |

- I did not switch Motion Blur off to separate it from the temporal anti-aliasing smear (TSR is on as well), so the halving is the two together.

## How it was measured

- **Camera.** The soldier is placed at the spot; the turn is the real middle-mouse path, driven with `bDebugCursorOverride` and `DebugCursorX` (0.0303 cursor units = 10 degrees in a 1920-wide window). The cursor stays inside the calm zone.
- **Settled captures.** `HighResShot 1920x1080` of the Play view, which also writes the scene depth, custom depth and custom stencil of the same frame.
- **Moving captures.** Plain `Screenshot` during an unbroken drag. It records the frame being played, without freezing or re-rendering, with the same three buffers. `HighResShot` cannot do this: it freezes the game and redraws the view while it captures. The Play window was 1920 x 1082.
- **Reading a piece.** 400 points are spread over each painted card and 2,000 over each placed piece. Only points on the solid part of the texture are used. A point counts as drawn when the stencil at its pixel is 3 (foliage), the custom depth there matches the point's own distance within 8 cm, and that surface is the visible one. Points behind something, inside a wall or under rubble (checked with a line of sight trace), under a stencil number label, or within 4 pixels of another foliage piece are left out.
- **Judging a piece.** At least a quarter of its solid points must be left. Drawn: at least half of them show the piece. Missing: at most 15%. Anything else is not judged, and is not counted as drawn.
- **The same rules for every run**, applied when the tables were compiled.

Limits:

- A reading that cannot be judged is left out, so the tables count clear readings, not every piece in the frustum.
- Before the fix, 50 of 94 clumps and 60 of 89 leaves were readable at some step. The rest were hidden, overlapping, or inside a placed bush in every capture.
- The stencil view prints a number label over about a fifth of the picture. Pieces under a label are skipped in that frame.
- Everything was measured in Play in the editor, not in a packaged build.

## Files

- This report: `docs/FOLIAGE_POPPING.md`.
- `docs/foliage_popping/`: the five before/after images and four tables (`baseline_missing_readings.csv`, `baseline_per_step.csv`, `after_per_step.csv`, `turn_pixel_counts.csv`).
- `Saved/FoliagePopping/` (about 326 MB, not tracked by Lore, safe to delete): the scripts `fp_tools.py` and `fp_report.py`, the result files of every run, the 1920 x 1080 captures of the baseline and after circles, and the frames of the moving turns.

## Appendix: the baseline step by step

Settled circle before the fix. Only steps where a piece could be judged are listed; at the other steps no foliage was in clear view (at the street spot the house is outside the picture for steps 0 to 8 and 23 to 35). "Missing" is inside the picture and not drawn, with the nearest and farthest distance from the camera. The last column is the same step after the fix. Every single reading is in `foliage_popping/baseline_missing_readings.csv`.

| Spot | Step | Turn | Clumps missing | Leaves missing | Clumps drawn | Placed drawn / missing | After the fix: missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Street | 9 | 90 | 1 (53.7 m) | 2 (52.7 to 53.3 m) | 0 | 0 / 0 | 0 |
| Street | 10 | 100 | 3 (52.9 to 54.8 m) | 8 (50.6 to 54.3 m) | 0 | 1 / 0 | 0 |
| Street | 11 | 110 | 4 (53.1 to 54.3 m) | 12 (51.6 to 55.1 m) | 0 | 1 / 0 | 0 |
| Street | 12 | 120 | 6 (52.9 to 56.0 m) | 16 (52.5 to 55.5 m) | 0 | 1 / 0 | 0 |
| Street | 13 | 130 | 6 (54.0 to 55.5 m) | 24 (52.7 to 55.7 m) | 0 | 2 / 0 | 0 |
| Street | 14 | 140 | 10 (54.5 to 57.5 m) | 28 (53.5 to 56.3 m) | 0 | 2 / 0 | 0 |
| Street | 15 | 150 | 10 (55.3 to 59.0 m) | 30 (53.6 to 57.2 m) | 0 | 3 / 0 | 0 |
| Street | 16 | 160 | 10 (55.0 to 59.8 m) | 32 (53.4 to 56.7 m) | 0 | 4 / 0 | 0 |
| Street | 17 | 170 | 9 (54.1 to 59.5 m) | 32 (53.0 to 57.5 m) | 0 | 4 / 0 | 0 |
| Street | 18 | 180 | 6 (53.5 to 56.7 m) | 24 (52.1 to 57.9 m) | 0 | 3 / 0 | 0 |
| Street | 19 | 190 | 4 (53.2 to 59.5 m) | 22 (52.6 to 58.0 m) | 0 | 2 / 0 | 0 |
| Street | 20 | 200 | 5 (52.9 to 59.2 m) | 22 (52.4 to 59.7 m) | 0 | 2 / 0 | 0 |
| Street | 21 | 210 | 3 (55.2 to 58.4 m) | 14 (53.0 to 57.3 m) | 0 | 2 / 0 | 0 |
| Street | 22 | 220 | 0 | 8 (54.0 to 56.5 m) | 0 | 1 / 0 | 0 |
| Doorway | 0 | 0 | 0 | 0 | 0 | 1 / 0 | 0 |
| Doorway | 1 | 10 | 0 | 0 | 0 | 1 / 0 | 0 |
| Doorway | 2 | 20 | 0 | 0 | 0 | 1 / 0 | 0 |
| Doorway | 3 | 30 | 0 | 0 | 0 | 1 / 0 | 0 |
| Doorway | 4 | 40 | 0 | 0 | 0 | 1 / 0 | 0 |
| Doorway | 5 | 50 | 0 | 0 | 0 | 1 / 0 | 0 |
| Doorway | 6 | 60 | 0 | 3 (47.3 to 49.2 m) | 0 | 1 / 0 | 0 |
| Doorway | 7 | 70 | 4 (45.4 to 49.2 m) | 7 (45.7 to 49.0 m) | 0 | 4 / 0 | 0 |
| Doorway | 8 | 80 | 5 (46.3 to 49.0 m) | 8 (45.6 to 48.8 m) | 0 | 4 / 0 | 0 |
| Doorway | 9 | 90 | 5 (45.8 to 48.5 m) | 6 (46.3 to 48.4 m) | 0 | 4 / 0 | 0 |
| Doorway | 10 | 100 | 4 (45.6 to 48.0 m) | 7 (45.8 to 47.9 m) | 0 | 6 / 0 | 0 |
| Doorway | 11 | 110 | 5 (45.4 to 47.6 m) | 7 (46.4 to 47.2 m) | 0 | 6 / 0 | 0 |
| Doorway | 12 | 120 | 4 (45.4 to 47.0 m) | 6 (45.9 to 46.5 m) | 0 | 6 / 0 | 0 |
| Doorway | 13 | 130 | 3 (46.2 to 46.3 m) | 0 | 0 | 6 / 0 | 0 |
| Doorway | 14 | 140 | 3 (46.0 to 46.2 m) | 0 | 0 | 5 / 0 | 0 |
| Doorway | 15 | 150 | 9 (46.4 to 47.4 m) | 2 (47.2 to 47.3 m) | 0 | 5 / 0 | 0 |
| Doorway | 16 | 160 | 9 (46.5 to 48.6 m) | 3 (47.7 to 48.3 m) | 0 | 5 / 0 | 0 |
| Doorway | 17 | 170 | 13 (46.0 to 49.6 m) | 5 (46.0 to 49.3 m) | 0 | 6 / 0 | 0 |
| Doorway | 18 | 180 | 7 (46.9 to 50.5 m) | 14 (46.0 to 50.2 m) | 0 | 7 / 0 | 0 |
| Doorway | 19 | 190 | 5 (45.2 to 50.6 m) | 17 (45.7 to 50.5 m) | 0 | 7 / 0 | 0 |
| Doorway | 20 | 200 | 4 (45.5 to 50.6 m) | 15 (45.7 to 50.5 m) | 0 | 7 / 0 | 0 |
| Doorway | 21 | 210 | 3 (45.7 to 48.9 m) | 14 (45.9 to 51.4 m) | 0 | 7 / 0 | 0 |
| Doorway | 22 | 220 | 3 (45.9 to 51.6 m) | 17 (45.7 to 51.8 m) | 0 | 6 / 0 | 0 |
| Doorway | 23 | 230 | 4 (45.3 to 49.9 m) | 18 (45.6 to 52.2 m) | 0 | 6 / 0 | 0 |
| Doorway | 24 | 240 | 3 (46.8 to 50.4 m) | 20 (45.7 to 52.8 m) | 0 | 6 / 0 | 0 |
| Doorway | 25 | 250 | 0 | 1 (50.3 m) | 0 | 3 / 0 | 0 |
| Doorway | 26 | 260 | 0 | 0 | 0 | 2 / 0 | 0 |
| Doorway | 27 | 270 | 0 | 0 | 0 | 2 / 0 | 0 |
| Doorway | 28 | 280 | 0 | 0 | 0 | 2 / 0 | 0 |
| Doorway | 29 | 290 | 0 | 0 | 0 | 2 / 0 | 0 |
| Doorway | 30 | 300 | 1 (47.8 m) | 0 | 0 | 2 / 0 | 0 |
| Doorway | 31 | 310 | 1 (47.5 m) | 0 | 0 | 2 / 0 | 0 |
| Doorway | 32 | 320 | 2 (46.1 to 46.4 m) | 2 (46.5 to 46.8 m) | 0 | 1 / 0 | 0 |
| Doorway | 35 | 350 | 0 | 0 | 0 | 1 / 0 | 0 |
| Inside | 0 | 0 | 4 (41.1 to 41.9 m) | 2 (41.2 to 44.0 m) | 0 | 1 / 0 | 0 |
| Inside | 1 | 10 | 1 (40.9 m) | 1 (42.8 m) | 0 | 1 / 0 | 0 |
| Inside | 2 | 20 | 0 | 0 | 0 | 1 / 0 | 0 |
| Inside | 3 | 30 | 0 | 0 | 0 | 1 / 0 | 0 |
| Inside | 4 | 40 | 0 | 0 | 0 | 1 / 0 | 0 |
| Inside | 5 | 50 | 0 | 0 | 0 | 1 / 0 | 0 |
| Inside | 6 | 60 | 0 | 4 (40.9 to 45.9 m) | 0 | 1 / 0 | 0 |
| Inside | 7 | 70 | 3 (43.5 to 47.5 m) | 17 (40.6 to 47.4 m) | 0 | 3 / 0 | 0 |
| Inside | 8 | 80 | 3 (42.8 to 47.0 m) | 15 (40.7 to 46.8 m) | 0 | 4 / 0 | 0 |
| Inside | 9 | 90 | 7 (40.8 to 46.4 m) | 16 (40.6 to 46.1 m) | 0 | 4 / 0 | 0 |
| Inside | 10 | 100 | 8 (40.6 to 45.5 m) | 15 (40.6 to 45.3 m) | 0 | 5 / 0 | 0 |
| Inside | 11 | 110 | 9 (40.4 to 44.8 m) | 12 (41.3 to 44.5 m) | 0 | 5 / 0 | 0 |
| Inside | 12 | 120 | 8 (41.3 to 43.9 m) | 11 (41.0 to 43.5 m) | 0 | 6 / 0 | 0 |
| Inside | 13 | 130 | 12 (41.0 to 43.1 m) | 12 (40.8 to 42.6 m) | 0 | 6 / 0 | 0 |
| Inside | 14 | 140 | 17 (40.8 to 42.7 m) | 11 (40.6 to 42.6 m) | 0 | 6 / 0 | 0 |
| Inside | 15 | 150 | 13 (40.4 to 43.9 m) | 3 (40.7 to 43.8 m) | 2 | 6 / 0 | 0 |
| Inside | 16 | 160 | 14 (40.4 to 45.2 m) | 13 (40.6 to 44.9 m) | 2 | 7 / 0 | 0 |
| Inside | 17 | 170 | 14 (40.8 to 46.4 m) | 22 (40.6 to 46.1 m) | 1 | 8 / 0 | 0 |
| Inside | 18 | 180 | 10 (41.1 to 47.4 m) | 23 (40.6 to 47.2 m) | 1 | 7 / 0 | 0 |
| Inside | 19 | 190 | 8 (40.8 to 47.7 m) | 22 (40.7 to 46.3 m) | 1 | 7 / 0 | 0 |
| Inside | 20 | 200 | 5 (41.8 to 45.6 m) | 24 (40.9 to 47.9 m) | 1 | 7 / 0 | 0 |
| Inside | 21 | 210 | 6 (40.8 to 46.5 m) | 23 (41.1 to 48.8 m) | 0 | 7 / 0 | 0 |
| Inside | 22 | 220 | 7 (40.6 to 47.2 m) | 23 (40.6 to 49.7 m) | 0 | 6 / 0 | 0 |
| Inside | 23 | 230 | 6 (40.9 to 48.0 m) | 27 (40.9 to 50.5 m) | 0 | 6 / 0 | 0 |
| Inside | 24 | 240 | 2 (40.6 to 41.3 m) | 21 (40.9 to 51.3 m) | 0 | 2 / 0 | 0 |
| Inside | 25 | 250 | 0 | 1 (42.3 m) | 0 | 2 / 0 | 0 |
| Inside | 26 | 260 | 0 | 1 (41.0 m) | 0 | 2 / 0 | 0 |
| Inside | 27 | 270 | 0 | 0 | 0 | 2 / 0 | 0 |
| Inside | 28 | 280 | 0 | 0 | 0 | 2 / 0 | 0 |
| Inside | 29 | 290 | 0 | 1 (41.6 m) | 0 | 2 / 0 | 0 |
| Inside | 30 | 300 | 0 | 0 | 0 | 2 / 0 | 0 |
| Inside | 31 | 310 | 2 (46.9 to 47.4 m) | 0 | 0 | 3 / 0 | 0 |
| Inside | 32 | 320 | 5 (43.2 to 46.3 m) | 1 (46.4 m) | 0 | 3 / 0 | 0 |
| Inside | 33 | 330 | 3 (44.6 to 45.0 m) | 0 | 0 | 0 / 0 | 0 |
| Inside | 34 | 340 | 4 (43.0 to 44.0 m) | 2 (45.9 to 46.1 m) | 0 | 0 / 0 | 0 |
| Inside | 35 | 350 | 4 (42.1 to 42.9 m) | 3 (42.2 to 45.1 m) | 0 | 1 / 0 | 0 |
