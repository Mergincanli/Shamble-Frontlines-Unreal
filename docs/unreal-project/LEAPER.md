# The Leaper: the Soviets' four-legged walker

Written 15 December 2026, from 23:17, by the Unreal Assistant (Claude). Every number here was read from the assets or measured in Play that evening. The task, word for word: [prompts/2026-12-15_unreal-assistant_leaper.md](prompts/2026-12-15_unreal-assistant_leaper.md).

Astra's delivery is in `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper`: Handoff.md, Mesh_and_Unreal.md, Animation.md, Paint.md and Rig.json. It is read-only for us, except the subfolder `FBX\`, which we made.

**Status:**
- **Part 1, done:** in Unreal and checked (sections 1 to 7).
- **Part 2, done (16 December 2026, 00:55):** the legs solved in Unreal, proved against Rig.json, the driver's seat, collision, the walk, the test lane, the debug view and the measurements (sections 8 to 18).
- **Part 3 (gunner, leap, knock-down, arc lines):** not started.

## In short

| What | Where |
| --- | --- |
| The mesh | [SK_Leaper](unreal-asset:/Game/Shamble/Vehicles/Soviets/Leaper/SK_Leaper.SK_Leaper): four levels, one skeleton (`SK_Leaper_Skeleton`, 29 bones), one slot |
| The material | `M_Leaper` (lit master) and `MI_Leaper_Soviets` |
| The textures | `T_Leaper_BC`, `T_Leaper_ID`, `T_Leaper_ART`, `T_Leaper_N`, all 4096 |
| The legs | [CR_Leaper](unreal-asset:/Game/Shamble/Vehicles/Soviets/Leaper/CR_Leaper.CR_Leaper) (the leg solve), run in [ABP_Leaper](unreal-asset:/Game/Shamble/Vehicles/Soviets/Leaper/ABP_Leaper.ABP_Leaper) |
| The walker | [BP_Leaper](unreal-asset:/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper): seat, keys, walk, hull, collision, debug view; every number in Tuning |
| Placed | `Lvl_Design_01`, folder `Vehicles/Leaper`: `Leaper_Test`, now a `BP_Leaper`, at (−400, 3000, 0), facing +y, next to the Hornet's test group |
| The test lane | `Lvl_Design_01`, folder `Vehicles/Leaper/Lane`: a 10 m street north of House A (section 14) |
| Pictures | [leaper/](leaper/) |
| Scripts | [tools/leaper_1215/](tools/leaper_1215/) |

**All assets are in `/Game/Shamble/Vehicles/Soviets/Leaper`.**

## 1. The FBX export (Blender 5.2.3, in the background)

- **The file:** a copy of `Leaper_GAME.blend` in `FBX\_work`. Its SHA-256 matched Astra's `Checks/SHA256SUMS.txt`.
  - After the export, the original GAME and SOURCE files and the copy were checked again: unchanged. The blend file is never saved.
- **The run:**
  - `blender.exe --factory-startup --disable-autoexec -b <copy> --python export_fbx.py -- <Leaper>\FBX Armature`
  - The script is [tools/leaper_1215/export_fbx.py](tools/leaper_1215/export_fbx.py). Its report is `export_report.json` in the same folder and in `FBX\`.
- **What it does:**
  1. Puts the armature in Rest Position.
  2. Switches on one level at a time; LOD1 to LOD3 are off in the viewport when the file opens, as Astra says.
  3. Selects the rig and that level only, and exports with Astra's settings, every one of which Blender 5.2.3 recognised:
     - `use_selection` on; `object_types` ARMATURE and MESH; `global_scale` 1;
     - `apply_unit_scale` on; `apply_scale_options` FBX_SCALE_UNITS; `use_space_transform` on;
     - `axis_forward` Y; `axis_up` Z; `bake_space_transform` off;
     - `mesh_smooth_type` FACE; `use_tspace` on; `use_mesh_modifiers` off; `use_triangles` off;
     - `add_leaf_bones` off; `use_armature_deform_only` off; `bake_anim` off; `embed_textures` off;
     - `armature_nodetype` NULL; `primary_bone_axis` Y; `secondary_bone_axis` X.
- **The files:** `FBX\SK_Leaper_LOD0.fbx` to `SK_Leaper_LOD3.fbx`, each with the rig.
  - In Blender: 29 bones, 15 that deform; the scene is metric at scale 1, frame 1, and no action is on the rig.

### The extra bone, and the fix

- **What happened:** the first import came in with 30 bones. `RIG_Leaper` was the root, with `root` under it.
- **Why:** Unreal's FBX reader turns Blender's armature node into a bone unless that node is named "Armature". The check is in `FbxAPI.cpp`, `GetSkeletonNode`, and is the same in the ufbx reader. 5.9 uses the FBX SDK reader (`use_ufbx_parser` is off).
- **The fix:** the export script renames the rig object to `Armature`, in memory only, before it writes the files. No bone, mesh, weight or name inside the model changes, and the blend file is never saved. The second import has 29 bones with `root` first. The 30-bone import was deleted.
- **Note:** a rig node named anything else will always become an extra bone in this importer.

## 2. Import

- **LOD0:** `SK_Leaper_LOD0.fbx` through Interchange as a skeletal mesh, with:
  - a new skeleton;
  - the FBX translator's scene and unit conversion on, and Force Front X Axis off (its defaults in 5.9);
  - uniform scale 1, and the file's normals and tangents;
  - Nanite off;
  - no materials, textures, animations or physics asset created.
  - Renamed afterwards to `SK_Leaper` and `SK_Leaper_Skeleton`, as for the Hornet.
  - Script: [import_leaper.py](tools/leaper_1215/import_leaper.py). One pipeline option of the Hornet's script, "import meshes in bone hierarchy", doesn't exist in 5.9's pipeline; it was left out.
- **LOD1 to LOD3:** imported as custom levels 1 to 3 of `SK_Leaper` (the Skeletal Mesh Editor subsystem's `import_lod`). They share the skeleton and the one slot.

### Checked after import

| Check | Expected (task and Astra) | Found |
| --- | --- | --- |
| Bones | one root named `root`, 29 in all | 29, `root` first, no wrapper bone |
| Non-deforming bones | `ik_foot_*`, `leg_*_tip`, `muzzle_l`, `muzzle_r`, `exhaust_l`, `exhaust_r`, `headlight` | all 13 present, plus `root`: 14 |
| LOD0 size | 501.25 × 749.99 × 445.50 cm | 501.25 × 749.99 × 445.50 cm |
| Facing, ground | headlight end towards +X, blade tips at Z 0 | x −250.0 to +251.25 with `headlight` at x +251.25; z 0 to 445.5; the four `leg_*_tip` at z 0 |
| Sections | one | one per level, slot `M_Leaper` |
| `body` | (0, 0, 143) | (0, 0, 143) |
| `leg_fl_yaw` | (137, −181.6, 138) | (137, −181.6, 138) |
| `ik_foot_fl` | (204.3, −325, 0), the driver's front left | (204.33, −325, 0): front (+X) and left (−Y in Unreal) |
| `turret_yaw` | (−61, 0, 267) | (−61, 0, 267) |
| `muzzle_l` | (124.5, −11.7, 382.5) | (124.5, −11.7, 382.5) |
| Triangles, levels 0 to 3 | 31,876 / 15,984 / 7,124 / 2,800 | 31,876 / 15,984 / 7,124 / 2,800 |
| Render vertices, levels 0 to 3 | (Blender: 17,212 / 8,996 / 4,080 / 1,630) | 65,608 / 36,945 / 16,532 / 6,228, split at UV and normal seams |

**All 29 bones against Rig.json:** each reference-pose position equals Rig.json's head × 100 with Y negated, as Blender's left (+Y) becomes Unreal's −Y. The largest difference is 0.0001 cm (`leg_rr_lower`). Every parent matches Rig.json's hierarchy, and no bone is missing or extra (`check_leaper.py`, then a direct comparison).

### Level switches

- **Kept at Unreal's import values:** LOD1 at screen size 0.5, LOD2 at 0.25, LOD3 at 0.125. Astra gives no pixel bands for the Leaper.
- **Measured at the default game camera** (horizontal field of view 22.9°; the bounding sphere is 503 cm across): the parked Leaper's screen size is **0.97 to 1.07**, 41 to 46 m from the camera. So the camera shows **LOD0**.
- **Where LOD1 would start:** about 88 m from the camera, which is beyond what the default camera shows.

## 3. Textures

| Texture | Source | Colour | Compression | Other |
| --- | --- | --- | --- | --- |
| `T_Leaper_BC` | `T_Leaper_BC.png`, 4096 | sRGB | Default | Maximum Texture Size 4096, group World |
| `T_Leaper_ID` | `T_Leaper_ID.png`, 4096 | linear | Masks | 4096, World |
| `T_Leaper_ART` | `T_Leaper_ART.png`, 4096 | linear | Masks | 4096, World |
| `T_Leaper_N` | `T_Leaper_N.png`, 4096 | linear | Normal map | **Flip Green Channel on** (Astra's Blender +Y flipped once for Unreal), 4096, World |

`Soviets_Albedo` and `ORM` were not imported: they are Astra's fixed-colour path, and the tint must not be applied twice. Script: [import_textures.py](tools/leaper_1215/import_textures.py).

## 4. The material

`M_Leaper` is lit, so the comic look does the shading. It is **Masked** only for the vision fade, as `M_Hornet`. Unlike the Hornet's, it has no halftone or glint layer: Astra's Leaper maps don't have one.

| Output | From |
| --- | --- |
| Base Color | `BC` × lerp(white, `FactionPrimary`, `ID` red) |
| Roughness | `ID` green |
| Metallic | `ID` blue |
| Ambient Occlusion | `ART` red. Blender's extra pigment multiply, lerp(0.23, 1, ART red), is left out, as Astra says when the engine's occlusion input is used |
| Normal | lerp((0, 0, 1), `N`, `NormalStrength`), the same blend as Blender's Normal Map node at that strength. The green is flipped once, in the texture |
| Opacity Mask | `DitherTemporalAA(1 − VisionHidden)`, `VisionHidden` = Custom Primitive Data 0, as `M_Hornet` and `M_TargetDummy` |

Parameters in `MI_Leaper_Soviets`:

| Parameter | Value | Notes |
| --- | --- | --- |
| `FactionPrimary` | #D41414 (linear 0.658375, 0.006995, 0.006995) | Astra's Soviet red |
| `NormalStrength` | 0.44 | As in Astra's Blender preview |

Script: [make_material.py](tools/leaper_1215/make_material.py).

## 5. Placed in the Gym

- **`Leaper_Test`**, a Skeletal Mesh Actor in `Lvl_Design_01`, folder `Vehicles/Leaper`.
  - At (−400, 3000, 0), yaw 90: facing +y, like the Hornet's group.
  - Its legs span x −775 to −25, and its body y 2750 to 3251.
  - The floor there is at z 0.
  - It stands about 3.5 m east of `Hornet_Test`, clear of the curb (y 4000) and of the 5 m dummy.
- **Custom depth on, stencil 2,** as on the Hornet.
- **No collision and no Blueprint yet.** `BP_Leaper` comes in Part 2 and will take its place. *(Part 2: done; the Skeletal Mesh Actor was replaced by a `BP_Leaper` with the same label, place and folder.)*

## 6. How it looks

Captures at the default game camera, 1920 × 1080, in Play. The camera was turned with the middle-mouse drag to look exactly along −y (front) and +x (side). Script: [play_look.py](tools/leaper_1215/play_look.py).

**From the front,** with the conscript, the Hornet and the 5 m dummy:

![The Leaper from the front](leaper/leaper_front_conscript_hornet.jpg)

**From the side,** looking at its left side. The Hornet was moved in front of the Leaper's nose for this picture, in Play only:

![The Leaper from the side](leaper/leaper_side_conscript_hornet.jpg)

**LOD0 to LOD3 forced, side by side.** Two captures of `Leaper_Test` and a temporary copy (`TMP_Leaper_LOD`, deleted afterwards), joined. The Hornet, the dummies and the soldier were hidden for these:

![LOD0 to LOD3](leaper/leaper_lod0_to_lod3.jpg)

**What I see (looks are yours to decide):**
- The Soviet red reads strongly under the comic look. The graphite knee bands, the steel blades and the twin gun stand out.
- LOD0 and LOD1 look the same at this size. LOD2 loses small details on the hull top.
- LOD3 is visibly blockier: the knee drums become boxes and the hull is simpler. The camera never shows it (section 2).

**Captures:** 6 of 6. The first LOD pair cut the blade tips at the bottom edge, so the two LOD captures were taken again with the soldier 5 m nearer the camera. Raw files are in `Saved/Leaper_1215/captures` (not tracked by Lore).

## 7. Saving

- **Mesh and skeleton:** both were saved by my renames after import (23:20, the 30-bone import, deleted later; and 23:22).
- **A Save I didn't call:** at 23:26 it stored the mesh, the four textures, the material and the instance. It opened no dialog of mine and came from the editor; Lore backed the files up.
- **The level:** I saved the `Leaper_Test` actor and the new Outliner folder at 23:31. Nothing else was dirty.


# Part 2 · Legs and walking

Written 16 December 2026, 00:55. All in `Lvl_Design_01`, in Play, no C++, no project setting, no plugin. Captures: 7 of 8.

## 8. What Part 2 made

| Asset or actor | What it is |
| --- | --- |
| `CR_Leaper` | The leg solve: for each leg, the yaw bone and then the two-bone hinge, as Astra's rig. The five angle limits are its Tuning variables |
| `ABP_Leaper` | The animation: puts the `body` bone and the four `ik_foot_*` bones where `BP_Leaper` says, turns `turret_yaw` and `gun_pitch`, then runs `CR_Leaper` |
| `BP_Leaper` | A Pawn. The seat (E), the keys, the walk, the hull, the shot capsules on the legs, the debug view (L), and the test hooks. Every number is in the Tuning category |
| `Leaper_Test` | Now a `BP_Leaper`, at the same place (−400, 3000, 0), facing +y, folder `Vehicles/Leaper` |
| The test lane | 32 actors in folder `Vehicles/Leaper/Lane` (section 14) |

**The rules from the task, kept:** the legs are solved in Unreal, not baked; Astra's proof action is not imported. The actor moves the Leaper; the `root` bone stays on the actor and carries no travel. Nothing in the comic look, lighting, project settings, camera, vision numbers, see-through, kit, foliage or `IMC_Default` changed. The soldier and the Hornet are untouched (they come in Part 3).

## 9. The leg solve: `CR_Leaper`, run in `ABP_Leaper`

**ABP_Leaper's AnimGraph, in order:**
1. The rest pose, into the mesh's space.
2. `body`: lifted by `BodyZ` and turned by `BodyPitch` and `BodyRoll` (Transform (Modify) Bone, added in the mesh's space). The hull carries height, pitch and roll.
3. `ik_foot_fl`, `ik_foot_fr`, `ik_foot_rl`, `ik_foot_rr`: put on the four foot targets (replaced, in the mesh's space).
4. `turret_yaw` and `gun_pitch`: turned by `TurretYaw` and `GunPitch`, which come from `BP_Leaper`'s `TurretYawDeg` and `GunPitchDeg`. These are set from outside: they are 0 until the gunner comes in Part 3. Checked in Play: + turns the turret right, as Unreal's yaw; + raises the gun.
5. `CR_Leaper` (a Control Rig node).

**Why the inputs travel as bones:** the Control Rig node would not take the rig's variables as pins from text or Python here. So `CR_Leaper` reads the `body` and `ik_foot_*` bones, the way Astra's rig reads its foot controls. Her targets are bones too.

**CR_Leaper, Forward Solve:** the function `SolveLeg` runs once per leg (FL, FR, RL, RR):
1. **Yaw:** `leg_XX_yaw` turns about the hull's up axis (its own X) until the leg faces the foot target. At most ±40° (`LegYawLimitDeg`).
2. **Upper and blade:** a two-bone solve in the leg's plane, knee up, no stretch (law of cosines). It puts the head of `leg_XX_tip` on the target.
   - The upper leg turns about its own X, at most 46° up / 38° down (`UpperUpLimitDeg`, `UpperDownLimitDeg`).
   - Then the blade turns about its own X, at most 50° out / 10° in (`BladeOutLimitDeg`, `BladeInLimitDeg`).
   - A target out of reach is pulled in to the reach.
3. Every bone turns about its own X only, the hinge. Nothing else in the leg moves.

**The skeleton's root bone carries a scale of 100.** Since the Part 1 import, the bones count in metres; the Hornet's root has scale 1. Every position is right (Part 1 checks), and the solve works in the mesh's space, so this changes nothing there. But anything attached to a Leaper bone must keep its own size (absolute scale), and its offset is written in metres. The hull box and the leg capsules do this.

Script: [make_cr_leaper.py](tools/leaper_1215/make_cr_leaper.py); the AnimGraph and Event Graph as text: [ABP_Leaper.dsl](tools/leaper_1215/ABP_Leaper.dsl).

## 10. The hinge axes in Unreal

Found in Play (`play_proof.py`): one pose turns and bends every leg, and each bone's turn is read relative to its parent and its rest.

| Bone | Turns about | That axis in the mesh, at rest | The bone runs along |
| --- | --- | --- | --- |
| `leg_XX_yaw` (all four) | its own X | (0, 0, 1): the hull's up | the leg's outward line, e.g. FL (0.425, −0.905, 0) |
| `leg_fl_upper`, `leg_fl_lower` | its own X | (0.905, 0.425, 0): level, across the leg | its own −Y |
| `leg_fr_upper`, `leg_fr_lower` | its own X | (−0.905, 0.425, 0) | its own −Y |
| `leg_rl_upper`, `leg_rl_lower` | its own X | (0.905, −0.425, 0) | its own −Y |
| `leg_rr_upper`, `leg_rr_lower` | its own X | (−0.905, −0.425, 0) | its own −Y |

- **The turns are pure:** in that pose, each turn's axis is (±1, 0, 0) in the bone's own space to four decimals.
- **The sign:** Unreal reads every leg angle with the opposite sign to Rig.json, because the axes are mirrored (Y negated). The magnitudes are the same.
- **Bone lengths:** upper leg 175.93 cm, blade 275.60 cm, the same for all four legs.

## 11. The proof against Rig.json

**How:** `BP_Leaper`'s pose override (`bPoseOverride`, `PoseFoot`, `PoseBodyZ`, `PoseBodyPitch`, `PoseBodyRoll`) feeds ABP_Leaper and CR_Leaper in Play.
- The feet sit on their rest spots under `root`, at each sample's control height.
- The body gets the sample's offsets. Blender's pitch + is nose down, Unreal's is nose up; roll + is the left side up in both.
- The solved bones are read, and each angle is measured as Rig.json does: around the bone's own X, from its parent and rest.

| Sample | Largest difference, FL | FR | RL | RR | Tips off target |
| --- | --- | --- | --- | --- | --- |
| Stand | 0.0000° | 0.0000° | 0.0000° | 0.0000° | 0.000 cm |
| Crouch | 0.0000° | 0.0000° | 0.0000° | 0.0001° | 0.000 cm |
| Raised | 0.0000° | 0.0000° | 0.0000° | 0.0001° | 0.000 cm |
| Pitch + | 0.0001° | 0.0001° | 0.0001° | 0.0001° | 0.000 cm |
| Pitch − | 0.0001° | 0.0001° | 0.0001° | 0.0000° | 0.000 cm |
| Roll + | 0.0001° | 0.0001° | 0.0001° | 0.0000° | 0.000 cm |
| Roll − | 0.0001° | 0.0000° | 0.0000° | 0.0000° | 0.000 cm |
| Air, feet on their rest spots | 24.1° | 24.1° | 24.1° | 24.1° | 0.000 cm |
| Landing, feet on their rest spots | 16.6° | 16.6° | 16.6° | 16.6° | 0.000 cm |
| Air, the proof's own feet | 0.0001° | 0.0000° | 0.0001° | 0.0001° | 0.000 cm |
| Landing, the proof's own feet | 0.0000° | 0.0000° | 0.0001° | 0.0000° | 0.000 cm |

- **Under 0.5° on every leg:** it matches, for the seven samples where Astra's feet stand on their rest spots.
- **Air and Landing:** her proof moves the feet outward (about 97 cm at Air, 59 cm at Landing; frames 33 and 49 of `Leaper_SOURCE`, read from a copy, never saved). With the feet on their rest spots the legs can only differ. Given her proof's own foot positions, the solve matches to 0.0001°.
- Scripts: [play_proof.py](tools/leaper_1215/play_proof.py) (results [proof_results.json](tools/leaper_1215/proof_results.json)), [solve_check.py](tools/leaper_1215/solve_check.py) (the same math in plain Python), [read_proof_frames.py](tools/leaper_1215/read_proof_frames.py).

## 12. BP_Leaper: the seat, the keys, vision and collision

**Parts:**
- `Mesh`, the root: the Leaper, with `ABP_Leaper`, stencil 2, no collision. It sits on the ground under the Leaper's middle, where the `root` bone is.
- `Hull`: a box 490 × 300 × 240 cm, hidden. At Begin Play it moves onto the `body` bone, 72 cm above it (`HullBoxLiftCm`), so it rises, pitches and rolls with the hull.
- `VisionEye`: in the cabin, 220 cm ahead of the hull box's middle and 25 cm up. At the parked spot that is (−400, 3220, 240).
- Eight leg capsules, made at Begin Play.

**Event Tick, in a row:**
1. **MeasureSlide** (only while `bMeasureSlide` is on, for tests).
2. **CheckEnterKey**.
3. **ReadKeys**.
4. **UpdateWalk**, **UpdateHull**, **WriteFeet**. In the proof, **ApplyPose** instead.
5. **DrawDebugView** (while the debug view is on).

**The seat, as on the Hornet (checked in Play with the real keys, `play_seat.py`):**
- **In:** E within 450 cm of the Leaper's middle (`EnterRangeCm`), with no wall between his chest and the middle.
  - He hides, stops colliding and moving, and rides attached to the root, 92.15 cm above the ground under the middle (`RiderHeightCm`).
  - He stays the possessed pawn, so the game camera follows him, and so the Leaper.
  - His rifle hides and leaves his hands.
- **Measured on entering:** he sat at (0, 0, 92.2) from the root; the controller still held him; his rifle was hidden and his `Weapon` empty.
- **Out:** E again. He goes to the first free spot 520 cm from the middle (`ExitDistanceCm`), trying right, left, behind, in front.
  - Free means: a 35 × 88 cm capsule fits, there is a floor within +50 / −300 cm of the Leaper's ground, and no wall between.
  - He comes back visible and walking, with his rifle and his own vision.
  - Measured: out 520.0 cm to the right, walking, rifle back.
- **Keys:** W walks forward (6 m/s), S backward (3 m/s), A and D turn (60°/s).
  - W with A or D shares it out: half speed and half turn, so the outer feet keep up.
  - L switches the debug view.
  - Like the Hornet, the Leaper reads these keys itself, from the player controller; they are not in `IMC_Default`. The `Tuning|Keys` variables change them.
- **Measured with the real keys:** W for 2 s: 11.2 m. D for 1 s: +58.8°. A for 1 s: −50.2°. S for 1 s: 2.9 m back.
- **His vision:** `EyeSource` is set to `VisionEye`. The cone starts in the cabin and faces the hull's way, and his own Leaper is on his pass-through list.
  - Measured: eye at (−400, 3220, 240), facing 90°, like the hull.
  - From the cabin, a head 15 m ahead is seen.
- **Everyone else's sight:** the Leaper is tagged `Vehicle`, so the vision rule does not pass through it.
  - Measured with the rule's own eye-line test, from 12 m south: a head and a chest 12 m north of it, behind the hull, are not seen.
  - The same 12 m off to the side are seen.

**Collision (checked in Play):**

| Shape | Size | Where | Blocks | Measured |
| --- | --- | --- | --- | --- |
| `Hull` box | 490 × 300 × 240 cm (extent 245, 150, 120) | on `body`, its middle 72 cm above the bone (215 cm above the ground at rest) | everything except the camera: soldiers, vehicles, sight, shots | a shot stops on it; the soldier stops at its side (his capsule touching); the Hornet stops at its side |
| 4 upper-leg capsules | radius 28 cm, 232 cm long | on `leg_XX_upper`, along the bone | the Visibility channel only (shots, and sight: see below) | a shot hits it; soldiers walk through |
| 4 blade capsules | radius 16 cm, 308 cm long | on `leg_XX_lower`, along the bone | the Visibility channel only | a shot hits it; the soldier walked through a blade |
| — | | under the hull between the legs | nothing | a level shot 50 cm up across the Leaper hit nothing |

- **"The legs block shots only" needs a choice from you:** the rifle's shots and the vision rule's sight lines both trace the Visibility channel, so anything that blocks one blocks the other.
  - For now the legs block Visibility: shots stop on them, and so does an enemy's sight line that crosses one.
  - The clean way is a new trace channel for shots. That is a project setting, so I didn't add it.
- **The capsules are straight:** they run along the bones, so the blade's outward bow is only partly covered. The hull box doesn't cover the turret and gun above it.

**The debug view (L):**
- Planted feet: green.
- Feet in the air: yellow, with where they will land in red and a line from where they lifted.
- The spots under the hull: white.
- Above the hull: the pair in the air, its progress, the speed, the turn, the steps taken, and BLOCKED when the way ahead is shut.

Blueprint as text: [BP_Leaper.dsl](tools/leaper_1215/BP_Leaper.dsl); components and variables: [make_bp_leaper.py](tools/leaper_1215/make_bp_leaper.py) and [fix_bp_leaper.py](tools/leaper_1215/fix_bp_leaper.py).

## 13. The walk

**Each frame (UpdateWalk, UpdateHull, WriteFeet):**
1. **Speed and turn from the keys.** They ramp up and down: `AccelCmS2` 1200 (0 to 6 m/s in half a second), `TurnAccelDegS2` 240 (0 to 60°/s in a quarter second).
2. **The ground ahead of the two leading feet (ProbeAhead).** It starts at each leading foot's spot under the hull and checks every 100 cm (`ProbeStepCm`), up to where that foot would land plus 60 cm (`ProbeMarginCm`). At each check:
   - **A floor:** a line down from 115 cm above the last floor to 150 cm below it. A floor higher than 110 cm above the last one (`MaxStepUpCm`), or none within 150 cm below (`MaxStepDownCm`), and the way isn't free from there on.
   - **No wall:** a line from the last check to this one, 115 cm above both floors. On a slope it runs along the slope.
   - **Where the way isn't free,** the speed is held down so the feet land 60 cm short of it. In front of it, the Leaper stops (`bBlocked`).
3. **The actor moves and turns,** flat. Its height comes from the feet.
4. **The pair in the air** travels for `StepTimeS` (0.25 s) from where it lifted to where it lands, easing in and out.
   - It lifts 41 cm (`StepHeightWalkCm`), or 30 cm when turning on the spot (`StepHeightTurnCm`), plus half the height difference.
   - **Where it lands:** re-aimed every frame (AimSwingFeet), at its spot under the hull where the hull will be when it lands, plus half a step on (`StepLead` 0.5). The height is the ground a line finds there.
   - **Planted feet never move.**
5. **When no pair is in the air** (also in the frame one lands), the next diagonal pair steps when one of its feet:
   - would be 35 cm from its spot under the hull a step from now (`StepTriggerCm`), or
   - the hull will have turned 8° from the turn its spot was set for (`StepTurnTriggerDeg`).
   - The pair that didn't step last goes first. Pair FL+RR, then FR+RL; one pair in the air at a time.
6. **The hull:**
   - **Height:** the average ground under the four feet. A foot in the air counts between where it lifted and where it lands.
   - **Pitch and roll:** the front pair against the rear pair, and the left pair against the right pair, each at most 15° (`MaxTiltDeg`).
   - **The bob:** 6.5 cm (`BobCm`) in the middle of each walking step. None when turning on the spot, as in Astra's proof (her turn frames have no bob).
7. **The feet** go into the mesh's space (`FootLocal`) for ABP_Leaper.

**What the first version did, and what changed:**
- **The first run:** a start, a stop, reversing a turn and walking while turning slid up to 111, 129, 301 and 195 cm, because speed and turn changed at once. At 6 m/s on flat ground, steps of 0.3 s slid 3 to 11 cm. And the exact 1 m ledge stopped it: its top was read a hair above 100 cm.
- **Changed:**
  - the ramps;
  - the trigger looks a step ahead;
  - the foot in the air is re-aimed every frame;
  - the next pair starts in the same frame;
  - W with A or D share it out;
  - `StepTimeS` 0.3 → 0.25;
  - `MaxStepUpCm` 100 → 110.
- **The offline check:** before these changes, a small simulation of the gait (start, steady, stop) and the reach analysis showed why. See [gait_check.py](tools/leaper_1215/gait_check.py): at rest height a planted foot can travel 105 cm back and 222 cm forward of its spot before a leg limit (front legs; the rear legs mirrored). So a centred stance is at most 210 cm, and 6 m/s needs steps of 0.35 s or less.

## 14. The test lane

North of House A, just east of the vehicle spot, in folder `Vehicles/Leaper/Lane`. The street runs north (+y), 10 m wide between two rows of kit walls. Script: [build_lane.py](tools/leaper_1215/build_lane.py).

| Piece | Where | Size |
| --- | --- | --- |
| `Lane_Wall_W01` to `W11`, `Lane_Wall_E01` to `E11` | inner faces at x 700 and 1700, y 3500 to 7900 | `SM_Kit_Wall_Brick`, 400 × 40 × 350 cm each, copied from the museum's (stencil 4 and collision kept) |
| `Lane_Curb_15cm` | y 4400 to 4430 | 15 cm high, across the street |
| `Lane_Rubble_1` to `5` | y 4686 to 5350 | the kit's `SM_Kit_BrickRubble`, scaled up: 71 to 94 cm high |
| `Lane_Step_45cm` | y 5800 to 6200 | 45 cm |
| `Lane_Ledge_100cm` | y 6700 to 7100 | 1 m, a vertical face both ends |
| `Lane_Slope_20deg` | from the ledge's top edge (y 7100) down to the street (y 7375) | 20° |
| `Lane_Block_130cm` | y 7700 to 7900, closing the street | 130 cm: higher than 1 m |

- The curb, step, ledge, slope and block are Engine cubes with the World Grid material, like the Hornet's curb and step.
- **Looks are yours to decide;** these are test pieces.
- **The Leaper, walking north at 6 m/s:**
  - over the curb, the rubble and the step;
  - up the ledge and down the slope (across the lane runs the hull pitched between −14.6° and +14.0°);
  - it stops in front of the 130 cm block, the hull's front about 58 cm short of it.
- **Back south:** up the slope, down the ledge, out of the lane.

## 15. Measured

**Planted-foot slide** (`play_walk.py`, results [walk_results.json](tools/leaper_1215/walk_results.json) and [walk_results_lane500.json](tools/leaper_1215/walk_results_lane500.json)):
- Each frame, every planted foot's blade tip (the head of `leg_XX_tip`, in last frame's pose) is compared with the spot the foot was put down on.
- The table gives the largest distance in the run, start and stop included.

| Run | Largest slide |
| --- | --- |
| Flat, 6 m/s for 5 s, then stop | 0.03 cm; stopping 0.00 cm |
| Flat, 4.5 / 6 / 7 / 8 m/s | 0.03 / 0.06 / 0.04 / 0.00 cm |
| Turning on the spot, 60°/s right, then left | 0.00 / 0.06 cm |
| W with D (3 m/s and 30°/s) | 0.02 cm |
| Backward, 3 m/s | 0.01 cm |
| The lane at 6 m/s, north / south | curb 0.00 / 0.02, rubble **6.37 / 7.23**, step 0.00 / 0.00, ledge 0.01 / 0.00, slope 0.01 / 0.00 cm |
| The lane at 5 m/s, north / south | ≤ 0.05 cm everywhere, except the ledge and slope going south: 0.69 cm |
| The lane at 4 m/s, both ways | ≤ 0.04 cm everywhere, the slope included |

- **The fastest clean speed:**
  - **On flat ground** it is clean at every speed tried, up to 8 m/s.
  - **Over the rubble** 6 m/s slides up to 7.2 cm. **5 m/s is the fastest clean speed over the whole lane** (under 1 cm).
  - **On the 20° slope** it is clean at 6 m/s.
  - **Why the rubble:** the feet land at different heights, the hull tilts, and at 6 m/s some stances reach a leg limit.

**The smallest blade-to-leg gap: 5.71 mm** (Geometry Script, in Unreal, [gap_check.py](tools/leaper_1215/gap_check.py)):
- **What turns:** on SK_Leaper's LOD0, each vertex goes with the bone that carries most of its weight. The blade (the piece the lower bone carries from the knee to the tip) is turned about the knee hinge to a given angle.
- **How it is measured:** the smallest distance to the upper leg, both ways, with each triangle cut into 36 so the vertex-to-surface distance reaches the surface-to-surface one.
- **Results:** at the blade's fold limit (10° in) **5.71 mm**; at rest 53.54 mm; at the opening limit (50° out) 183.72 mm. All four legs give the same.
- **The same as Astra's record** (`Checks/KneePoses.json`: Bent 5.710658 mm, Extended 183.722064 mm).
- **In the walk:** every leg's blade reached the fold limit (−10.0°) in the lane runs. The solve never folds it further, so 5.71 mm is the smallest gap. It opened to at most 20.4°.

**Cost** (one Leaper, Play in the editor, `stat dumpave` over 120 frames, [play_cost.py](tools/leaper_1215/play_cost.py)):

| What | ms a frame |
| --- | --- |
| `CR_Leaper` (`ControlRig_Evaluate`; the rig's own run 0.094) | **0.10** |
| The whole anim graph evaluation | 0.12 |
| ABP_Leaper's update (game thread) | 0.055 |
| The foot traces themselves: 14 line traces at 6 m/s (12 for the probe, 2 for landing) | **0.053** |
| The functions that make them: ProbeAhead ×2, GroundAt ×2 (Blueprint included) | 0.15 to 0.20 |
| BP_Leaper's whole tick, walking at 6 m/s | 0.38 to 0.43 |

- Animation is normally evaluated on a worker thread. For the rig's figure it was moved to the game thread in Play only (`a.ParallelAnimEvaluation 0`, then back to 1).
- Timed one by one from Python: one ground trace 0.004 ms; one probe to 330 cm (8 traces) 0.063 ms.
- Standing still, there are no probe or landing traces.

## 16. Pictures (Part 2)

At the game camera, 1920 × 1080, the soldier inside, so the camera follows the Leaper ([play_captures.py](tools/leaper_1215/play_captures.py), [play_captures_debug.py](tools/leaper_1215/play_captures_debug.py)). The see-through cuts the near lane wall, as for any kit wall.

**The 1 m ledge:** front feet on the ledge, rear feet on the street, hull pitched 13.75°.

![The 1 m ledge](leaper/leaper_p2_ledge_1m.jpg)

**The 20° slope:** rear feet on the ledge top, front feet on the slope, hull pitched −12.8°.

![The slope](leaper/leaper_p2_slope_20deg.jpg)

**Walking over the rubble at 3 m/s:**

![Rubble](leaper/leaper_p2_rubble.jpg)

**The debug view (L)** on the rubble, mid-step:
- FR and RL in the air (yellow), where they will land (red);
- a planted foot (green); the spots under the hull (white);
- the step state above the hull.

![Debug view](leaper/leaper_p2_debug_view.jpg)

**Stopped in front of the 130 cm block:**

![Stopped](leaper/leaper_p2_stopped_at_130cm.jpg)

**The driver's vision from the cabin:** the vision debug view (V); every eye line starts at the cabin.

![Vision from the cabin](leaper/leaper_p2_vision_from_cabin.jpg)

**Captures: 7 of 8.** HighResShot leaves out debug lines and text, so the debug view and the vision cone were taken again with `Shot showui` and cropped to 1920 × 1080. The first vision capture (without its lines) is not used. Raw files are in `Saved/Leaper_1215/captures`.

## 17. Numbers (all in Tuning, all instance-editable)

| Variable | Default | What it does |
| --- | --- | --- |
| **BP_Leaper, Tuning\|Walk** | | |
| `WalkSpeedCmS` / `BackSpeedCmS` | 600 / 300 | Walking speed forward / backward, cm/s |
| `TurnRateDegS` | 60 | Turning, degrees a second |
| `AccelCmS2` / `TurnAccelDegS2` | 1200 / 240 | How fast the speed and the turn change |
| `StepTimeS` | 0.25 | Seconds one pair is in the air |
| `StepHeightWalkCm` / `StepHeightTurnCm` | 41 / 30 | Foot lift walking / turning on the spot (Astra) |
| `BobCm` | 6.5 | Hull rise in the middle of a walking step (Astra) |
| `StepTriggerCm` / `StepTurnTriggerDeg` | 35 / 8 | When a foot steps |
| `StepLead` | 0.5 | How far ahead a foot lands, in steps |
| `MaxTiltDeg` | 15 | Most hull pitch and roll |
| `MaxStepUpCm` / `MaxStepDownCm` | 110 / 150 | Highest step up / deepest step down |
| `ProbeStepCm` / `ProbeMarginCm` | 100 / 60 | The ground check ahead: its spacing, and the free ground kept in front of the landing feet |
| `FootTraceUpCm` / `FootTraceDownCm` | 160 / 400 | A landing foot's ground line, above and below its last height |
| **BP_Leaper, Tuning\|Seat** | | |
| `EnterRangeCm` / `ExitDistanceCm` / `RiderHeightCm` | 450 / 520 / 92.15 | As on the Hornet |
| **BP_Leaper, Tuning\|Collision** | | |
| `UpperLegRadiusCm` / `BladeRadiusCm` / `HullBoxLiftCm` | 28 / 16 / 72 | The shot capsules and the hull box |
| **BP_Leaper, Tuning\|Keys** | W, S, A, D, E, L | Forward, back, left, right, in/out, debug view |
| **CR_Leaper, Tuning** | | |
| `LegYawLimitDeg` | 40 | Yaw, each way |
| `UpperUpLimitDeg` / `UpperDownLimitDeg` | 46 / 38 | Upper leg |
| `BladeOutLimitDeg` / `BladeInLimitDeg` | 50 / 10 | Blade |

Test hooks, category `Leaper|Test`: `bExternalInput` (tests now, an AI driver later: `MoveY` and `TurnInput` set from outside), `bPoseOverride` and `PoseFoot` / `PoseBody*` (the proof), `bMeasureSlide` and `MaxSlideCm` (the slide), `TurretYawDeg` and `GunPitchDeg` (set from outside, Part 3).

## 18. Saving (Part 2)

- **Saved at 00:47:45, one call, after reading the dirty list.** The log shows exactly these 37 packages:
  - `BP_Leaper`, `ABP_Leaper` and `CR_Leaper`;
  - the 32 lane actors and the new `Leaper_Test`;
  - one Outliner folder object.
- **Deleted on save:** the Part 1 Skeletal Mesh Actor's file.
- **Nothing else** was dirty, and no other save came in between (autosaves only, to `Saved/Autosaves`).

## What's open

1. **A shot channel?** "The legs block shots only" needs a trace channel for shots, separate from sight. That is a project setting, so it's your call. Until then the legs block Visibility: shots and sight both.
2. **`MaxStepUpCm` 110:** the task says "up to about 1 m". At exactly 100, the lane's 1 m ledge read a hair above the limit and stopped the Leaper. 110 lets 1 m through and stops at 1.1 m (the lane's block is 130 cm). Say if you want a different line.
3. **6 m/s over rubble** slides up to 7 cm; 5 m/s is clean over the whole lane. Choices:
   - keep 6 m/s;
   - slow it on uneven ground;
   - make `StepTimeS` shorter (faster legs).
4. **The root bone's scale of 100** (since the Part 1 import). It works; only bone attachments must allow for it. A re-import with the scale on the armature would make it 1, as on the Hornet, but would touch every Leaper asset. Your call.
5. **Air and Landing in Rig.json** match only with Astra's own foot positions (section 11). Worth knowing for the leap in Part 3.
6. **Collision shapes** are approximations: straight leg capsules, and no box for the turret yet.
7. **Part 3:** the gunner, the leap, the knock-down, the arc lines.
