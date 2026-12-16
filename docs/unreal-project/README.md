# docs

Read in this order. Stop as soon as you have what you need.

**[Mustafa’s placement guides](Placement_Guides/index.html)** · [Decals and sizes](Placement_Guides/Decals/Review.html#guide) · [Windows and balconies](Placement_Guides/Openings/Openings.html) · [Walls and roofs](Placement_Guides/Townhouse/Placement.html)

**[Foliage guide](FOLIAGE.md)** · Vine starts and leaf edges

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
12. **[VISION.md](VISION.md)**: the vision rule (you only see the enemies your soldier sees) and the darker shade on what he cannot see. The shade is a debugging view, off by default; B switches it in Play. Covers `BPC_Vision`, its variables, the six tests, and the cost a frame.
13. **[HORNET.md](HORNET.md)**: the Empire's Hornet. It covers:
    - the import, level switches, textures and material;
    - the looks that are Mustafa's to decide;
    - getting in and out (E), driving, the bone axes, the lean and the gun;
    - every number to tune, the tests and the cost.
14. **[SEE_THROUGH.md](SEE_THROUGH.md)**: inside a house, the near walls drop, the floors above hide and a circle opens around the soldier. It covers:
    - the rules;
    - every value and where to change it (the `SeeThrough` actor, also during Play);
    - how the near walls, rooms and inner walls are picked;
    - the tests, the cost, and what is still open.
15. **[MENU.md](MENU.md)**: the placeholder in-game menu (Escape or P) and Graphics Quality. It covers:
    - what each level does, and every line of `Config/DefaultScalability.ini`;
    - how the menu blocks input, and how the editor gets its own quality back after Play;
    - the checks done, what waits for a restart, and how to add a setting.
16. **[LEAPER.md](LEAPER.md)**: the Soviets' four-legged walker, in three parts. Part 1 (15 December 2026) covers:
    - the FBX export from Blender, and the import with its checks;
    - the textures, the material and the level switches;
    - where it stands in the Gym, and the pictures.

    Part 2 (16 December 2026) covers:
    - the leg solve (`CR_Leaper` in `ABP_Leaper`), the hinge axes, and the proof against Astra's Rig.json;
    - `BP_Leaper`: the seat (E), the keys, vision, collision, the debug view (L);
    - the procedural walk, the test lane north of House A, and the measurements (slide, blade gap, cost).
17. **[WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md)**: the AMK-9's sounds, ammo and its round-by-round reload (16 December 2026). It covers:
    - the waves, the two MetaSounds, the mix, the indoor Audio Volumes, and the listener on the soldier;
    - the reload clock (`BPC_HandlingClock`), its event table and how to change it in `DA_AMK9_Handling`;
    - how the next weapon gets its own events, the Play checks, Mustafa's listening checklist, and what's open.
18. **[MAP01.md](MAP01.md)**: Map 01's blockout in `Lvl_Map01_Blockout` (16 December 2026). It covers:
    - what was built from `Claude outputs/Map01/Map01_Layout.json`, folder by folder, and the materials;
    - `BP_HarvesterSpot`, the team starts and `BP_StartTagGameMode`, and why the camera's turn was left alone;
    - the build script and how to rebuild at another scale, the measured walks and gaps, the water and ramp checks, and what's open.

## map01/

Pictures for MAP01.md, 16 December 2026, in `Lvl_Map01_Blockout`.

- **map01_top_down.jpg**: the whole map from straight above, orthographic, 395 m across, X up like the sketch.
- **map01_base_C.jpg**, **map01_ramp_foot_centre_C.jpg**, **map01_hill_C_top.jpg**, **map01_centre.jpg**: the default game camera (turn −64) with the soldier at base C, at the foot of centre ramp C, on Hill C and on the centre.

## leaper/

Pictures for LEAPER.md, at the default game camera. Part 1, 15 December 2026:

- **leaper_front_conscript_hornet.jpg**: the Leaper from the front, with the conscript, the Hornet and the 5 m dummy.
- **leaper_side_conscript_hornet.jpg**: the Leaper's left side, with the conscript and the Hornet.
- **leaper_lod0_to_lod3.jpg**: LOD0 to LOD3 forced, side by side, with their triangle counts.

Part 2, 16 December 2026, in the test lane, the soldier driving:

- **leaper_p2_ledge_1m.jpg**: front feet on the 1 m ledge, the hull pitched 13.75°.
- **leaper_p2_slope_20deg.jpg**: rear feet on the ledge top, front feet on the 20° slope.
- **leaper_p2_rubble.jpg**: walking over the rubble.
- **leaper_p2_debug_view.jpg**: the debug view (L) on the rubble, mid-step.
- **leaper_p2_stopped_at_130cm.jpg**: stopped in front of the 130 cm block.
- **leaper_p2_vision_from_cabin.jpg**: the driver's vision from the cabin (the vision debug view).

## prompts/

Task prompts, saved word for word before the work starts: Astra's (`*_astra_*.md`) and the Unreal Assistant's (`*_unreal-assistant_*.md`).

- **2026-12-15_unreal-assistant_leaper.md**: the Leaper, all three parts.
- **2026-12-16_unreal-assistant_amk9-sound.md**: the AMK-9's sounds, ammo and reload.
- **2026-12-16_unreal-assistant_map01-blockout.md**: the blockout of Map 01.

## see_through/

Pictures for SEE_THROUGH.md, 14 December 2026, all from the default game camera in `Lvl_Design_01`.

- **see_through_1_outside_behind_house.jpg**: the soldier behind House B. The house is whole.
- **see_through_2_ground_turn0_notches.jpg** and **see_through_3_ground_turn180_notches.jpg**: the ground floor at two camera turns, window notches marked yellow.
- **see_through_4_stairs_halfway.jpg**: halfway up the grey test stairs.
- **see_through_5_first_floor_window_notch.jpg**: the first floor at window B045, its notch marked.
- **see_through_6_circle_only.jpg**: the circle alone (no wall dropped).
- **see_through_7_rooms_east.jpg** and **see_through_8_rooms_west.jpg**: inner walls drop only for the soldier's room.
- **see_through_zoom_cut_tops.jpg** and **see_through_zoom_circle_beside_him.jpg**: enlarged details of the cut tops and of the circle biting a side wall.
- **fix_1_before_facing.jpg** and **fix_1_after_facing.jpg** (15 December 2026): the aim inside House B before and after the fix. Yellow arrow: where he faces. Magenta: the line to the aim point.
- **fix_2_before_backwall.jpg** and **fix_2_after_backwall.jpg**: his back to the back wall, before (round hole above his head) and after (wall whole).
- **fix_4_after_innerwall.jpg**: an inner wall between the camera and him is still opened. The wall is below the frame; he is fully drawn.

## hornet/

Pictures for HORNET.md, 14 December 2026.

- **hornet_as_it_is.jpg**: the Hornet next to the conscript at the default camera.
- **hornet_look_sheet.jpg**: cut-outs at 2x: as it is, textures 2048 and 1024, LOD0/1/2, stencil 2 and 4, halftone and glints at 1 and 0.
- **hornet_drive_and_gun.jpg**: the lean while speeding up and braking (seen from behind), the gun at its limits, the pellet fan, the beam.
- **hornet_slug_kick_side.jpg**: side view of a full-charge slug: the purple beam and the body tipped back by the kick.

## vision/

Pictures for VISION.md, 14 December 2026.

- **vision_shade_on_off.jpg**: the shade off and on at two spots from the default camera, the Player Start and House A's front door.
- **vision_debug_view.jpg**: the debug view (key V) at House B's corner: the cone's edges, and green and red eye lines.

## weapon_fire/

Pictures for WEAPON_FIRE_BLUEPRINTS.md.

- **shot_near_dummy.jpg**: a shot at the near dummy with tracer, mark and damage number (held for 4 seconds for the picture).
- **shot_through_window.jpg**: a shot from the street through the open ground-floor window at the dummy behind it.
- **stance_carry_and_aim.jpg**: the soldier idle from the front and from behind, walking, and aiming with right mouse held.
- **aim_line_dummy_open.jpg**, **aim_line_wall.jpg**, **aim_line_floor_beside_dummy.jpg**, **aim_line_hornet.jpg** (15 December 2026): the aim line from the default camera. It ends on a dummy, on House A's front wall, and 30 m past a dummy when aiming at the floor beside it; and it comes from the Hornet's gun.
- **amk9_ammo_readout.jpg** (16 December 2026, for WEAPON_AMK9_SOUND.md): the temporary "4 / 5" readout at the bottom right after one shot.

## level_design_01/

Evidence for LEVEL_DESIGN_01.md.

- **gym_map_2026-12-15.png**: the Gym after it was put in order on 15 December 2026. Top-down map, coloured by zone: museum, wall gallery, vehicles, camera test houses, range, example.
- **gym_museum_top.jpg**: the museum rows from above, in the editor.
- **gym_gallery_E2_plaster_decals.jpg** and **gym_gallery_E7_overview.jpg**: the wall gallery in the editor. E2 with its torn-plaster decals; the rows behind E7, and the vehicle spot.
- **gym_play_E7_dressed_front.jpg**: the dressed street front E7 in Play, from the default camera.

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
- **vision_1214/**: from the vision rule of 14 December 2026, 20:55 (VISION.md).
  - `BPC_Vision.dsl`: the component's graphs as text.
  - `make_bp.py` and `make_shade.py`: create the assets.
  - `play_rule.py`: the six cases, the corner walk, the fade and the V key.
  - `play_cost.py`: 3 and 30 dummies, with `stat dumpave`.
  - `play_shade.py`, `play_shade2.py` and `play_debugshot.py`: the texture check and the captures.
  - `play_toggle.py` and `shade_toggle.dsl`: the shade made off by default with key B (21:05), and its check in Play.
  - Their result files. They write to `Saved/Vision_1214/`.
- **hornet_1214/**: from the Hornet of 14 December 2026, 22:30 (HORNET.md).
  - `BP_Hornet_final.dsl` and `ABP_Hornet_final.dsl`: the graphs as text.
  - Making the assets: `import_hornet.py`, `make_material.py` and `make_bp_hornet.py`.
  - Parts of the graphs as written: `hornet.dsl`, `hornet_keys.dsl`, `abp_*.dsl` and `vision_ride.dsl`.
  - The Play checks: `play_look.py`, `analyse_look.py`, `play_drive.py`, `play_gun.py` and `play_last.py`.
  - Their result files. They write to `Saved/Hornet_1214/`.
- **seethrough_1214/**: from the see-through cutaway of 14 December 2026, 23:40 (SEE_THROUGH.md).
  - `BP_SeeThrough_final.dsl`: the Blueprint's graphs as text.
  - Making the assets: `make_material.py` (the function, the collection, first version of the kit change), `make_mi.py` (kit back to Opaque with the switch, the two see-through copies), `make_bp.py`, `make_bp2.py` and `make_part4.py`.
  - The Play checks: `play_logic.py`, `play_logic2.py`, `play_cost.py`, `play_cost_after.py`, `play_captures.py` and `play_part4.py`.
  - `houseB_pieces.json` (House B's 115 pieces with position, yaw and tags) and the result files. They write to `Saved/SeeThrough_1214/`.
- **aimline_1215/**: from the aim line of 15 December 2026 (WEAPON_FIRE_BLUEPRINTS.md, "The aim line").
  - `aimline.dsl`, `rifle_shotline.dsl`, `hornet_shotline.dsl` and `soldier.dsl`: the graphs as written.
  - `make_assets.py` and `apply.py`: making the assets and applying the graphs.
  - `play_aimline.py`, `play_aimline2.py` and `play_fade.py`: the Play checks, with their result files.
- **leaper_1215/**: from the Leaper, 15 and 16 December 2026 (LEAPER.md).
  - `export_fbx.py`: the Blender export (run on a copy, never saving it), and its `export_report.json`.
  - `import_leaper.py`, `check_leaper.py`, `import_textures.py`, `make_material.py`: the import, the checks, the textures and the material.
  - `play_look.py`: the captures and the screen size at the default camera, with `look_results.json` and `look_results_lods2.json`.
  - Part 2, the legs and the walk:
    - `make_cr_leaper.py`: builds `CR_Leaper` (the leg solve).
    - `make_bp_leaper.py`, then `fix_bp_leaper.py`: `BP_Leaper`'s parts, variables and defaults.
    - `BP_Leaper.dsl` and `ABP_Leaper.dsl`: the graphs as written.
    - `build_lane.py`: the test lane, and `Leaper_Test` as a `BP_Leaper`.
    - `solve_check.py`, `read_proof_frames.py` (with `proof_frames.json`), `play_proof.py` (with `proof_results.json`): the proof against Rig.json.
    - `gait_check.py`: how far a planted foot can travel before a leg limit.
    - `play_walk.py` (with `walk_results.json` and `walk_results_lane500.json`): the slides.
    - `play_seat.py` (with `seat_results.json`): the seat, collision and sight.
    - `gap_check.py`: the blade-to-leg gap.
    - `play_cost.py` (with `cost_results.json`): the cost.
    - `play_captures.py` and `play_captures_debug.py`: the pictures.
- **menu_1215/**: from the in-game menu, 15 December 2026 (MENU.md).
  - `make_assets.py`: the fresh reload, `IA_Menu`, the keys in `IMC_Default` and the layout of `WBP_GameMenu`.
  - `make_vars.py`: the variables and the `OnKeyDown` override.
  - `play_menu.py` and `play_menu.json`: the Play check of the menu (no captures).
- **gym_1215/**: from putting the Gym in order, 15 December 2026 (LEVEL_DESIGN_01.md, "The Gym layout").
  - `inventory.py`: every asset against Astra's sources and the level.
  - `museum.py`: the museum rows, labels and signs.
  - `gallery.py`: the wall gallery, the vehicle move and the zone signs.
  - `play_gym.py`: the Play check.
  - The logs, and the actor lists from before (`shelf_before.json`, `actors_before.json`).
- **seethrough_1215/**: from the see-through fixes of 15 December 2026 (SEE_THROUGH.md, section 6).
  - `BP_SeeThrough_final.dsl` and `soldier_tick.dsl`: the graphs as written.
  - Making the changes: `make_fix.py`.
  - The Play checks: `play_before.py`, `play_after.py`, `play_after2.py` and `play_spots.py`.
  - B031's collision: `bug3.py`.
  - Their result files. They write to `Saved/SeeThrough_1215/`.
- **map01_1216/**: from the Map 01 blockout, 16 December 2026 (MAP01.md).
  - `build_map01.py`: builds the whole blockout from the layout JSON (`SCALE` and heights as inputs).
  - `make_level.py` and `look_actors.t3d`: the one-time steps that made the level, and the look actors copied from `Lvl_Design_01`.
  - `make_spot.py`, `BP_HarvesterSpot.dsl` and `BP_StartTagGameMode.dsl`: the spot Blueprint, its enums and the game mode.
  - `routes.py` and `routes.json`: the routes from start C and their narrowest gaps, worked out from the JSON.
  - `play_checks.py` (parts `walks`, `water`, `ramps`) with `play_walks.json`, `play_water.json` and `play_ramps.json`; `captures.py` for the five pictures.
- **amk9sound_1216/**: from the AMK-9's sounds, ammo and reload, 16 December 2026 (WEAPON_AMK9_SOUND.md).
  - `BP_Weapon_AMK9.dsl`, `BPC_HandlingClock.dsl`, `BPC_AudioListener.dsl`, `WBP_AmmoReadout.dsl` and `soldier_reload.dsl`: the graphs as written.
  - Making the assets: `make_mix.py` (import and mix), `make_metasounds.py` (the two MetaSounds), `make_parts.py` (the data asset, the clock, the listener, the readout, `IA_Reload`), `rifle_parts.py` (the rifle's components and variables) and `place_volumes.py` (the two Audio Volumes).
  - The Play checks: `play_sound.py` (the event logs, the Fill order, fire and the Hornet during a reload, the listener, House B), `play_voices.py` (voices, cost, the cut) and `play_bolt.py` (the bolt after a shot, R when full), with their result files.
- **weapon_dsl/**: the graphs of the rifle, the dummy, the soldier and the rifle animation as text, read back from the assets after the folder move. Also `carry_solve.py` and `carry_run.py`, which turn "where the rifle should be" into the Carry Stance values. Described in WEAPON_AMK9.md.
