# docs

Read in this order. Stop as soon as you have what you need.

**Asset paths:** on 14 December 2026 all content moved under `/Game/Shamble`. FOLDERS.md has the old-to-new table. Text written before that date still names the old paths.

**Taking over from another chat, or new to the project: read [HANDOFF.md](HANDOFF.md) right after this list.** It says who is who, how Mustafa asks for work, what was done on 13 and 14 December 2026 and by which method, and what is still open.

**Mustafa's own guide to the Blueprints:** [BLUEPRINTS_FOR_MUSTAFA.md](BLUEPRINTS_FOR_MUSTAFA.md): what exists, how a click becomes a hit, how to watch a graph run, what is safe to change.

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
11. **[BRICK_PROOF.md](BRICK_PROOF.md)**: the three brick relief walls in `Lvl_Design_01`, written by another chat.

## weapon_fire/

Pictures for WEAPON_FIRE_BLUEPRINTS.md.

- **shot_near_dummy.jpg**: a shot at the near dummy with tracer, mark and damage number (held for 4 seconds for the picture).
- **shot_through_window.jpg**: a shot from the street through the open ground-floor window at the dummy behind it.
- **stance_carry_and_aim.jpg**: the soldier idle from the front and from behind, walking, and aiming with right mouse held.

## level_design_01/

Evidence for LEVEL_DESIGN_01.md.

- **default_view_shelf.jpg**: Play in `Lvl_Design_01`, default camera from the Player Start, with the shelf.
- **house_thirdperson_vs_design01.jpg**: the townhouse from the inside spot in `Lvl_ThirdPerson` (left) and in `Lvl_Design_01` (right).
- **kit_colour_four_versions.jpg**: three shelf walls and two ruins from the game camera with the kit's colour variation as now, hue at half, hue off, and both off; brick hue printed on each piece.
- **kit_colour_move_test.jpg**: `SM_Kit_Wall_Brick` before and after a 4 m move, with its brick hue.
- **quarter_example_before.jpg**, **quarter_example_after.jpg**: the example house from the same spot before and after the reimport of 14 December 2026.
- **quarter_houseA_turn000_street.jpg**, **_turn090_roof**, **_turn180_deck**, **_turn270_street**: test House A from four camera turns.
- **quarter_houseB_turn000_corner.jpg**, **_turn090_roof**, **_turn180_deck**, **_turn270_street**: test House B from four camera turns.
- **quarter_shelf_roofs_turn000.jpg**: the soldier in front of the first roof row of the shelf.
- **quarter_zoom_floor_flicker.jpg**: the ground-floor slab flickering against the level floor, at House B's corner entrance and House A's front door.
- **quarter_zoom_floor_flicker_after.jpg**: the same two doorways before (top) and after (bottom) the houses were raised by 1 cm on 14 December 2026, 14:27.
- **quarter_houseB_turn000_corner_hue0.jpg**: House B from the spot and turn of `quarter_houseB_turn000_corner.jpg`, with `Variation Hue (turns)` 0 and the house 1 cm up.
- **quarter_houseA_turn000_street_hue0.jpg**: House A from the default camera, the spot of `quarter_houseA_turn000_street.jpg`, with `Variation Hue (turns)` 0 and the house 1 cm up.
- **roof_proof_sheet.jpg**: Astra's roof paint proofs under the comic look, 14 December 2026: columns current, A, B; rows House B's roof (turn 90) and the shelf's roof rows (turn 0). LEVEL_DESIGN_01.md, "Roof paint proof". The proof assets themselves are in `/Game/Shamble/Proofs/Roof`.
- **quarter_zoom_roof_shadows.jpg**: streaky shadows on House B's roof band and deck.
- **quarter_zoom_foliage_before_after.jpg**: the example house's ivy and moss before (top) and after (bottom) the reimport.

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
- **quarter/**: from the Quarter kit update of 14 December 2026. `play_checks.py` (walk through doorways, two shots, sight lines), `play_shot2.py` (one shot with a readout of the input), `play_captures.py` (captures from a list of spots and camera turns), their result files, and the readings of every kit mesh before and after the reimport (`before.json`, `after_reimport.json`, `new_meshes.json`). Described in HANDOFF.md, "Checking in Play".
- **followup_1214/**: from the follow-ups of 14 December 2026, 14:27 (LEVEL_DESIGN_01.md, "One red for all brick" and "The ground-floor flicker"). `check_level.py` (missing meshes, materials, textures, packages and redirectors of the open level), `play_part1.py` (rifle and one shot after the restart), `play_captures2.py` (two captures plus a map of which piece each pixel shows, made with `fu_tools.py`), `analyse.py` (brick hue and floor colour on the slab, before and after), `run_walks.py` (runs the walk part of `quarter/play_checks.py`), and their result files. They expect to run from `Saved/FollowUp_1214/`, where the captures and ray maps are; set the paths at the top if that folder is gone.
- **roof_proof_1214/**: from the roof paint proof of 14 December 2026, 14:47 (LEVEL_DESIGN_01.md, "Roof paint proof"). `play_roof.py` (the roof material swapped in Play only, three captures per spot), `roof_map.py` (which pixel shows roof paint, traced in the editor world), `analyse_roof.py` (colours, seams, rust, edges, and the sheet), and their result files. They expect `Saved/RoofProof_1214/`, where the six captures are.
- **weapon_dsl/**: the graphs of the rifle, the dummy, the soldier and the rifle animation as text, read back from the assets after the folder move. Also `carry_solve.py` and `carry_run.py`, which turn "where the rifle should be" into the Carry Stance values. Described in WEAPON_AMK9.md.
