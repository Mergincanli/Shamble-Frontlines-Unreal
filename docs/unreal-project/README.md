# docs

Read in this order. Stop as soon as you have what you need.

1. **[README.md](README.md)**: this list.
2. **[CHANGELOG.md](CHANGELOG.md)**: what changed in the project and when, newest on top. Add your own entry on top.
3. **[FOLDERS.md](FOLDERS.md)**: where assets go under `/Game/Shamble/`, and the rule for moves. Read before creating or moving any asset.
4. **[LEVEL_NOTES.md](LEVEL_NOTES.md)**: what `Lvl_ThirdPerson` contains and what the game camera shows at three spots. Check its dates table against the files before trusting it.
5. **[LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md)**: what `Lvl_Design_01` contains, how to use its shelf of pieces, the stencil values, and how its look compares with `Lvl_ThirdPerson`. Check its dates table too.
6. **[WEAPON_AMK9.md](WEAPON_AMK9.md)**: where the AMK-9 rifle comes from, how it was imported, and how it sits in the soldier's hand. Check its dates table.
7. **[WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md)**: how the rifle fires, Blueprint by Blueprint and node by node, with every variable, five things to try, and what was checked in Play. Written for Mustafa to read.
8. **[CAMERA_BUILD.md](CAMERA_BUILD.md)**: how the Shamble follow camera was built, its numbers, and what hides or culls things at this camera.
9. **[FOLIAGE_POPPING.md](FOLIAGE_POPPING.md)**: why the painted foliage popped, the proof, the fix of 13 December 2026, and the verification. Its doorway readings have a known height error, stated at the top.
10. **[HOW_TO_MEASURE.md](HOW_TO_MEASURE.md)**: how to capture and read what the camera draws in Play, with the pitfalls. Read before measuring anything.

## weapon_fire/

Pictures for WEAPON_FIRE_BLUEPRINTS.md.

- **shot_near_dummy.jpg**: a shot at the near dummy with tracer, mark and damage number (held for 4 seconds for the picture).
- **shot_through_window.jpg**: a shot from the street through the open ground-floor window at the dummy behind it.

## level_design_01/

Evidence for LEVEL_DESIGN_01.md.

- **default_view_shelf.jpg**: Play in `Lvl_Design_01`, default camera from the Player Start, with the shelf.
- **house_thirdperson_vs_design01.jpg**: the townhouse from the inside spot in `Lvl_ThirdPerson` (left) and in `Lvl_Design_01` (right).
- **kit_colour_four_versions.jpg**: three shelf walls and two ruins from the game camera with the kit's colour variation as now, hue at half, hue off, and both off; brick hue printed on each piece.
- **kit_colour_move_test.jpg**: `SM_Kit_Wall_Brick` before and after a 4 m move, with its brick hue.

## foliage_popping/

Evidence for FOLIAGE_POPPING.md and LEVEL_NOTES.md.

- **after_street_contact.jpg**: 36 thumbnails of the full camera circle at the street spot, after the fix.
- **after_doorway_contact.jpg**: the same at the doorway spot (soldier 3 m too high).
- **after_inside_contact.jpg**: the same at the inside spot.
- **street_step15_before_after.jpg**: street spot, turn 150, before and after the fix, whole frame.
- **street_step15_zoom_before_after.jpg**: the same, zoomed on the front wall.
- **street_step17_before_after.jpg**: street spot, turn 170, whole frame.
- **street_step17_zoom_before_after.jpg**: the same, zoomed.
- **inside_step17_before_after.jpg**: inside spot, turn 170, whole frame.
- **baseline_missing_readings.csv**: every painted piece that was in the picture and not drawn before the fix, with step and distance (1,121 rows).
- **baseline_per_step.csv**: per step before the fix: pieces drawn, missing, hidden.
- **after_per_step.csv**: the same after the fix.
- **turn_pixel_counts.csv**: foliage pixel count per frame of the moving turns, before and after.

## tools/

Described in HOW_TO_MEASURE.md.

- **fp_tools.py**: runs in the editor's Python during Play: turns the camera, captures, reads the buffers, writes result files.
- **fp_report.py**: turns result files into tables, CSV files and before/after images; needs no Play session.
- **label_box.npy**: the mask of the stencil number label that `fp_tools.py` loads.
- **weapon_dsl/**: the graphs of the rifle, the dummy, the soldier's two new parts and the rifle animation, as the text they were written from. Described in WEAPON_AMK9.md.
