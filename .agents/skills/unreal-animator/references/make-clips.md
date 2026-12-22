# Making clips

## 1. Choose the source

| Source | Good for | Watch |
|---|---|---|
| **The project's own set** ([list](soldier-rig.md#3-clips-that-are-here)) | Walk, jog, jump, hit, death, reload | Test these first: they already sit on the right skeleton |
| **Kimodo**, through AnimGen Offline, both enabled | Whole-body drafts: crouched walk, strafe, turn, get-up, dodge | Hands hold nothing, feet may skate, fast runs glide |
| **Control Rig in Sequencer** (`CR_Mannequin_Body`) | Shaping a draft, short actions, contacts, holds | A run from nothing by hand costs days and looks it |
| **Epic's free sets** | Starts, stops, pivots, turns | Take single clips, not the system around them (Q106). Read the licence on the asset's own page |
| **Astra in Blender** | Anything with the Conscript's coat, a new weapon hold, his run A and B | Ask for the clip and the numbers it must meet |
| **Mustafa on video**, with MetaHuman's markerless capture | His flinch, an acted gesture | A plugin, so his yes first. Experimental, one person in the picture. Put the camera on something solid and try one take |

Write the brief before you make anything: speed, direction, length, the pose it starts and ends in, which foot is down there, what the hands hold, and what the player must be able to read from above.

## 2. A first draft with Kimodo

Load `AnimGenOfflineSkill` and `KimodoSkill` first and follow them where they differ from this. Calls go through the editor's Python tool: `import animgenoffline_agent` at the top, a value on the last line, no `time.sleep`.

**Before you start.** `preflight()` says what is missing. On Mustafa's PC it reported ready on 22 December 2026, with both models downloaded. A new PC needs about 18.5 GB for them and a Hugging Face token, which Mustafa types in himself in the Editor Preferences of the plugin. Don't ask for it, read it or write it down. The text model is set to the graphics card there; it wants about 17 GB and the card has 16. If a take fails or the editor crawls, ask him to set it to the CPU.

**The call.** For the crouched walk:

```python
import animgenoffline_agent as agent
report = await agent.create_animation(
    "/Game/Sandbox/Animations/LS_CrouchWalk_01",
    skeletal_mesh="/Game/Shamble/Characters/Shared/Mannequins/Meshes/SKM_Manny_Simple",
    duration_seconds=6.0, straight_speed=315.0,
    texts=["a person runs forward in a low crouch"],
    generator_properties_json='{"QualityMode": "Override", "CfgConstraintWeight": 1.0}')
{"notes": report["notes"], "motion": report["motion"]}
```

- Pass the mesh. Without it you get the model's own body, which then needs retargeting. Check `skeletal_mesh` in the report.
- A sideways or backward move needs the path to say so: `trajectory_properties_json='{"Direction": "Left"}'`, or `Right`, `Backward`. Text alone turns him toward his travel. Check with `measure_facing`.
- Above about 300 cm/s he may glide. The last setting in the example holds him to his path more tightly; leave it out below that speed. Make several seeds and compare the feet.
- Start, stop: hold and slow-down times in `SpeedProfile`. Turn on the spot: recipe `turn_in_place`. Low hips: a pose key, then `verify_pose_drop`.
- Text: plain English, one person, one action, 3 s or more. No weapon, no style names, no "game animation". More than about 20 pose keys on one part makes it worse.
- One retry with another `RandomSeed`. If the second is wrong too, change the brief or the source, not the seed.

**Out:** `agent.scripting()` holds the export functions; `export_animation_range(section, first_frame, last_frame, path)` cuts the loop out of the take.

**What you owe Mustafa afterwards:** the foot check, a loop, the gun in his hands, and the made-for speed. A Kimodo clip as it comes out is a draft.

**Licence.** Checked on 22 December 2026: the models are open for commercial use and NVIDIA claims no ownership of what they make ([terms](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license)). That holds for the model Epic's plugin uses. The variant Kimodo-SMPLX is for research only.

## 3. Shape it

Load `SequencerControlRigSkill`. Bake the draft onto the Control Rig in a new sequence and work in layers, so the draft stays whole underneath.

1. **Key poses:** foot down, body lowest, legs passing, body highest, for each side. Get these four right and most of the move is there.
2. **Feet:** lock the planted foot over its whole contact, heel first, then the ball, then off the toe.
3. **Hips:** height, sway to the standing foot, a turn against the chest. Weight lives here.
4. **Chest and head:** the chest turns against the hips, the head stays steady. He is looking for enemies.
5. **Hands** follow the gun, not the other way round.
6. **Offsets:** arms and head a frame or two after the body, so that not everything stops at once.
7. **Curves:** look for a jump in speed. One bad key is easier to see there than in the picture.

Read the pose as a black shape from the game camera at 169 px. If the move can't be told there, more detail won't help: make the hips, the lean or the step bigger.

## 4. Loops

- One full cycle, both feet, ending one frame before it would repeat the first.
- The seam needs the same pose *and* the same speed. AnimGen Offline measures both with `get_animation_loop_seam`. A pose that matches with speeds that don't gives a hitch each round.
- From a Kimodo take: skip the first 1 to 1.5 s, key the body pose at the start, copy it to the end, generate again, then export only that range with `export_animation_range`.
- The left foot down at the start, as in the neighbours, so sync markers and blends line up.
- Keep Kimodo's 30 fps. More keys add size, not motion.

## 5. Out, in and across

- **Out of Sequencer:** use the export functions of AnimGen Offline (`export_animation`, `export_animation_range`). Sequencer's own Bake lost the travel in the 5.9 previews when he followed a path; Epic announced a fix for the release. Either way, `root_speed_cm_s` in the foot check must not be zero. An export to a path that exists overwrites that clip, so use a new number.
- **Same skeleton:** all three soldiers share `SK_Mannequin`. No retargeting between them; look only at shoulders, belly and helmet for clipping.
- **Another skeleton:** IK Rig and IK Retargeter, batch from Python. Set hips height and stride first, then feet, then hands. Speed Planting keeps feet down if the source has a speed curve. The Weapon Goals op keeps both hands on the gun. Afterwards measure the new made-for speed, since other leg lengths change it.
- **From Blender:** Astra's delivery routine, in the project's `docs/Characters/README.md`.

## 6. Settings of a finished clip

| Setting | Value | Why |
|---|---|---|
| Name, place | `A_[Name]_[Number]`, beside its neighbours, once approved. Drafts in the Sandbox | Mustafa finds and deletes drafts himself |
| Enable Root Motion, Force Root Lock | Both on for walks and runs | As Epic's jogs here: he stays on the capsule, the travel stays readable |
| Sync markers | The neighbours' names, one per foot | Without them blends cross the feet |
| Additive | Hit and recoil: as the neighbours, with a base pose of its own | A wrong base pose bends him at rest |
| Curves, notifies | Only what something reads | Each is worked out for every soldier |
| Compression, detail levels, frame stripping | Leave them | No approval |

There is no toolset for clips, montages or Blend Spaces. Use editor Python: `EditorAssetLibrary.duplicate_asset`, then `anim.controller` with `open_bracket`, `set_bone_track_keys`, `close_bracket`. That route is proven in this project (`docs/weapons/tools/breakrifle_1222/br_steps.py`). Read every changed bone back, compare it with the source, and check that the untouched ones are identical.
