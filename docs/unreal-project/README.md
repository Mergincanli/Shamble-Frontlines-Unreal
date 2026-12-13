# docs

Read in this order. Stop as soon as you have what you need.

1. **[README.md](README.md)**: this list.
2. **[CHANGELOG.md](CHANGELOG.md)**: what changed in the project and when, newest on top. Add your own entry on top.
3. **[LEVEL_NOTES.md](LEVEL_NOTES.md)**: what `Lvl_ThirdPerson` contains and what the game camera shows at three spots. Check its dates table against the files before trusting it.
4. **[CAMERA_BUILD.md](CAMERA_BUILD.md)**: how the Shamble follow camera was built, its numbers, and what hides or culls things at this camera.
5. **[FOLIAGE_POPPING.md](FOLIAGE_POPPING.md)**: why the painted foliage popped, the proof, the fix of 13 December 2026, and the verification. Its doorway readings have a known height error, stated at the top.
6. **[HOW_TO_MEASURE.md](HOW_TO_MEASURE.md)**: how to capture and read what the camera draws in Play, with the pitfalls. Read before measuring anything.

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
