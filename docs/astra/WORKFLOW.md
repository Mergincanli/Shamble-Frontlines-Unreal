> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Blender Modeler V1\WORKFLOW.md`, copied on 18 December 2026 at 20:12 (Amsterdam time); last changed on the PC that day at 20:04. Word for word below this note. The PC's file is the master. Which links work from GitHub: see the note on top of [README.md](README.md).

# Working from the current assets

[Start here](README.md) · [Why the art changed](ART_NOTES.md) · [Visual guide](index.html)  
Practical notes for the next Codex chat · reviewed 16 December 2026

**Working on a unit?** Go to [Vehicle workflow](#vehicle-workflow) for source selection, material checks, pose comparison, Unreal import and the Play lane.

**Weapon build · 18 December 2026.** The [approved SMG plan](../../Weapons/SMG/Concept/Plan.md) and [actual delivery](../../Weapons/SMG/HANDOFF.md) keep targets separate from measured counts. Use the actual AMK9 game library for scale and [its current Unreal notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/weapons/WEAPON_AMK9.md) for attachment conventions. Check the magazine side after axis conversion. Refit the hand offsets to the current soldier. Unreal integration remains open.

The saved-file [mesh audit](../../Weapons/SMG/Review/Geometry.json) compares positions and UV pairs bidirectionally and checks each LOD’s contact graph. Shortening a steel wrap for the close-up left a break at LOD2 and LOD3. Extending only the simplified saddle fixed it. Repeat the check on all levels after every local change. Count split vertices as well as triangles. Hard edges cost vertices.

**SMG correction · 18 December 2026.** The previous pose rolled the SMG 111° to clear the sleeve. Collision checks passed even though the hold was upside down. Reject that setup. Check orientation and clearance independently. Test [magazine centres across each LOD](../../Weapons/SMG/Review/Orientation.json) for forward curvature with no vertical travel. Compare the equipped basis with the known-good AMK-9 and project the sights, grip and guard onto the reference up axis. The [corrected hold](../../Weapons/SMG/Review/Upright.json) has 0° relative roll. Reposition the copied arms and hand targets around the correctly oriented prop.

A single frame can miss sleeve clipping. Check that the source action is evaluated and use the actual posed body and hands at every level. The [corrected Run 05 A study](../../Weapons/SMG/Review/Pose.md) clears the two-handed sequence over 659 samples. Other stances and engine attachment still need verification.

## Which copy to trust

| Location | Role |
|---|---|
| `D:\ChetGTP\outputs\AGENTS.md` | Project-wide decisions, gameplay camera, palette and installation rules. Read before art work. |
| [Flower_Rollout source](../../Environment/Flower_Rollout/Flora_Kit_V2_SOURCE.blend) · [game](../../Environment/Flower_Rollout/Flora_Kit_V2_GAME.blend) · [FBXs](../../Environment/Flower_Rollout/FBX/) | Current V2 meshes with the approved flower data. Under `/Game/Shamble/Level-Kit/Foliage/` the meshes stayed in `UrbanFlora/Meshes`. Slot 0 uses `UrbanFloraV2/Materials/MI_Flora_Petals`. Keep `M_Flora_Cards_Masked` on the leaf slot. Fallen petals have only one slot. |
| [StreetProps](../../Environment/StreetProps/) | Installed in `/Game/Shamble/Level-Kit/Props/StreetProps`. The earlier isolated test is still useful for measured import results. |
| [Quarter_UE](../../Environment/Quarter_UE/) | Current delivery source. The two large libraries are [structure and roof](../../Environment/Quarter_UE/Townhouse_Quarter_Roof.blend) and [kit and foliage](../../Environment/Quarter_UE/Townhouse_Quarter_Vined_Moss.blend). Check which owns a mesh before exporting. The track and slide railing have their own Blender files. |
| [FBX](../../Environment/Quarter_UE/FBX/) · [Textures](../../Environment/Quarter_UE/Textures/) · [Recipes](../../Environment/Quarter_UE/Recipes/) | Stable import files and placement data. Keep names, pivots, UVs and collision unless the brief changes them. The original open windows take priority over same-named alternatives in the roof library. |
| `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` | Live game. Read [docs](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/README.md), [folder rules](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/FOLDERS.md), [level notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEVEL_DESIGN_01.md) and [recent changes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md). Content is rooted at `/Game/Shamble`. Use the actual asset path when an older page disagrees. |
| [Workshop](../../../workshop/) | Build and test history. Scripts may hardcode a private project, old directory, input hash or one-time export. Inspect before reusing. Never point an old batch job at production by default. |
| [Output docs](./) versus [Unreal placement library](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Placement_Guides/index.html) | This packet passes context between chats. The Unreal guides are for placing pieces and choosing settings. Keep links between them. |

In the 14 December Quarter snapshot 89 source FBXs correspond by name to 54 Townhouse meshes, 34 foliage meshes and one `SM_Kit_BrickRubble` in `Level-Kit/Rubble/Meshes`. Counts will change. Earlier audits and stage-specific hashes describe their own dates. For instance the older [base audit](../../Environment/Quarter_UE/Audit.html) predates the [door](../../Environment/Quarter_UE/Audit_Openings.html), [roof](../../Environment/Quarter_UE/Audit_Roof.html), [decal](../../Environment/Quarter_UE/Decals/Review.html) and [leaf-knot](../../Environment/Quarter_UE/Foliage_Audit.html) revisions. Use each newer page for its subject. The [file snapshot](checks/README.md) can flag later edits without opening either editor.

## Gym locations

Use [the level guide](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEVEL_DESIGN_01.md) and [Gym map](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/gym_map_2026-12-15.png) for `Lvl_Design_01`. The old opening chooser still illustrates movement, but its shelf coordinates predate the rearrangement. [Map 01](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/MAP01.md) is a separate blockout. Confirm which level a request concerns.

| Museum row Y in cm | Find here |
|---:|---|
| −1500 | Plain walls, windows and doors |
| −2600 | Balconies, both slide Blueprints, railing and cut corners |
| −3700 | Pilasters, loose shutters, slide parts, original ruins and rubble |
| −4800 | Roofs, valleys, narrow house and deck |
| −5900 | Vines, Urban Flora, scatter and swag proofs A and B |
| −6900 | Street furniture and painted leaves and clumps |
| −7800 | Plaster and brick-mark decals laid flat |

For an assembled check use E7 at (−5600, 7000) for the street or E6 at (−6000, 4800) for the brick options. E4 at (−7600, 7000) shows the older ruins. Use the [Stage 2 six-bay run](../../Environment/Quarter_Damage/Review.html) for the approved damage shapes. When placing from the Museum, copying a known actor preserves its component settings. Verify custom depth and stencil on the actual copy. Expect street props 1, plants 3 and Townhouse kit 4.

## A practical pass

1. **Define the boundary.** Identify the pieces and properties the latest brief allows. Distinguish a source revision, separate proof, Unreal installation and level placement. Honour a stage stop, time checkpoint or capture cap for the job that specifies it. Past approvals belong to their own tasks.
2. **Freeze the baseline.** Inspect the current files, dependencies and owner edits. Take the baseline from the same world location. Before an in-place revision, put affected originals in a verified ZIP under `_archive`. Build and test in a copy. Keep unrelated work intact.
3. **Prove the smallest useful difference.** Start with one affected piece and a repeated assembly. Change one variable per comparison. Use a matched wall, camera, scale, light, exposure, grade and framing. At 1× inspect silhouette and gameplay first. At 3× inspect the same pixels. A closer camera answers a different question.
4. **Inspect the failure cases.** Check front, oblique, grazing and inside views. Standard four turns are 64°, 154°, 244° and 334°. Include stacked storeys, returns, tops and undersides. Compare sun and shade, ink on and a clean geometry view. Check against a 1.80 m redcoat. For palette work check the other teams too.
5. **Verify the saved result.** Reopen the actual file, round-trip changed exports, compare bounds, contact pivot, visible triangles, normals, slot order, every UV channel the material reads, vertex colours and collision. Compare lightmaps on their own. An extra UV can encode a direction or ID, so a packing test alone is insufficient. Check all affected variants. Test real entrances, navigation and visibility in Unreal where required. A render does not prove traversal. Report measured, visually checked and still untested items separately.
6. **Hand it over.** Give the page or sheet first and the paths, settings, costs and one clear limitation next. For a proof, preserve the baseline and stop. For a rollout verify the full affected family on disk, including placements or overrides where relevant. Report the Blender version actually used. Most recent environment deliveries used Blender 5.2.3 LTS and Unreal 5.9.0.

## Conscript run checks · 16 December 2026

**Run 07 A · 18 December 2026 · Motion study only.** [Read-only Blender measurements](../../Character/A_Rifle_Study/BlenderAudit/Findings.json) found a constant barrel direction over three strides. The muzzle and both grips moved together by 3.2 cm fore-aft relative to chest translation in the first measured stride. Check rotation separately from hand travel. The proposed two-hand swing remains unbuilt. A and B are unchanged.

**Run 07 · 18 December 2026 · Local proof.** Measure the first visible trouser row below the belt and visible thigh area across the same poses. Cross-check at the gameplay camera where the angle changes what reads. [Straight-on coverage](../../Character/Run_07/Coverage/README.md) shows 49% less exposed thigh in steady running. Pin the narrow top fold while widening the panels. The [saved Blender scene](../../Character/Run_07/Blender/README.md) cleared both legs across 659 samples. Average waist-to-hem length variation held at 0.29 cm including half-frames. The [Unreal replay](../../Character/Run_07/README.md) used the isolated December 16 map copy with matching cameras. No live graph or runtime cloth test.

**Run 06 · 18 December 2026 · Local proof.** Keep one fixed fabric pattern across all poses. Let the front edges separate and bind the ink to its own panel. Check length, diagonal strain, lining contact at half-frames, the belt in rear view and the heel’s path. [Blender](../../Character/Run_06/Blender/README.md) found no leg crossings at 659 samples. Across 31 paths the average length range fell from 21.35 to 0.28 cm. Local shear and contact at the front overlap and waist remain. [Unreal](../../Character/Run_06/README.md) replayed B with the previous camera path and speed in the December 16 map copy. The separate Geometry Caches are review assets. Live graph and runtime cloth are untested.

**Run 05 · 18 December 2026 · Local proof.** [Start and stop checks](../../Character/Run_05/Feet/README.md) track a fixed low sole patch in world space within every continuous near-floor window. Peak travel including half-frames fell from 34.19 to 0.0634 cm on entry and 41.44 to 0.0942 cm in braking. Check recovery steps against a fixed camera and ground marks. Test the grip against both the prop and adjacent fingers. [Cloth review](../../Character/Run_05/ReviewCloth/Measured.json) measured the same eight connected edges at 62.1 and 52.5 cm, five movie frames apart. A clean collision test can still leave visible length changes. [Reviewed files](../../Character/Run_05/README.md). Live integration remains untested.

**Run 04 · 18 December 2026 · B only.** [Low carry and checks](../../Character/Run_04/README.md). B keeps the 120-tick cycle, 630 cm/s travel and prior coat. A low prop can miss the torso while still cutting into the moving hem. Check the entire prop, the empty fist and the sleeves against the belt pouch, coat and legs. The reopened B passed all 659 sampled poses including half-frames. The loaded sole test measures steady support only. Some skid remains during acceleration and braking. [Blender guide](../../Character/Run_04/Blender/README.md) · [Private Unreal caches](../../Character/Run_04/CacheDelivery/README.md). The geometry replay covers a flat lane. Live integration remains untested.

**Run 03 · 18 December 2026 · Local proof.** [Reopened Blender checks and staged UE replay](../../Character/Run_03/README.md). Hand overlap alone missed fingers passing through the prop. Inspect individual pads and reject intersecting triangles. Check the moving hem against both legs, boots and free hand. Test the saved Blender action at keys and half-frames. A’s independently interpolated wrists crossed the prop at six half-frames until both were constrained to it. The final 1,318 samples cleared the prop and coat checks. At 630 cm/s A’s 50 ms loaded sole drift fell from 5.66 to 0.025 cm. The two private UE caches include geometry corrections that the old animation sequences lack. The films use the December 16 map copy. Recheck the newer live character and prop Blueprints before any future integration.

**Run 02 · Saved proofs only.** [Both actions and two unassigned Unreal sequences](../../Character/Run_02/README.md) are ready. Each sequence contains the solved body motion. The attached visual is separate. Use the paired Blender scene or the movies to see both together. Keep the 60 Hz replay frame rate after FBX import and check it again on reopen. Confirm both hand and prop transforms. A clean shoulder can still hide a floating hand. [Contact strips](../../Character/Run_02/QA/Report.html) separate expected hand contact from other crossings across the start, loop and stop. No rollout.

Read [the private run test](../../Character/Run_01/README.md) before changing any locomotion asset. Check both the Character folder and the historical outputs root. Verify the import hash and exported skin. A package move can postdate the latest FBX. Confirm facing and the actual sample weights in [Play](../../Character/Run_01/UEChecks/Forward_debug.png). Holding a world direction with a centred cursor produced a strafe in the control run.

Track the joint and the actual skinned sole separately. Recheck the toe during push-off, loop closure, run entry and the return to idle. The comparison uses the installed skin throughout. B needs the copied forward sequence plus the temporary arm adjustment on the spawned pawn. The native clip alone will not reproduce that arm pose. Preserve the shared graph and skeleton. [Measurements](../../Character/Run_01/UEChecks/Pair2/evidence.json) · [Soles](../../Character/Run_01/UEChecks/Pair2/Soles.json). No rollout or approval.

## Camera and Unreal checks

Use the [camera table](../../AGENTS.md) exactly. Perspective, vertical sensor fit, square pixels, zero roll, 1920 × 1080, vertical FOV 13°. Camera 24.5 m above and 34.7 m behind the feet. Aim 4.5 m ahead at 1.2 m high. This gives about 30.73° down. A 1.80 m figure is about 169 px tall. An engine log can show about 22.9° horizontal FOV at 16:9. Never substitute 13° horizontal.

- For engine evidence follow [HOW_TO_MEASURE.md](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HOW_TO_MEASURE.md) and its [capture tools](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/tools/). Check rendering after streaming settles. The first roof shelf image was soft during streaming. Compare resident mips before blaming the source paint.
- Keep the camera and grade fixed. Capture settled frames with `HighResShot 1920x1080`. During the turn use normal `Screenshot` and the following tick’s camera pose. Check the real Play viewport dimensions first. One attempt produced 1684 × 550 even though the stills were 1080p. A private window layout achieved true 1920 × 1080. Never copy those editor preferences to the owner’s project.
- Record colour, scene depth, custom depth and custom stencil for the same frame. The project’s EXR reader uses camera-to-surface distances in metres. Half-float precision here is coarse compared with a 3 cm brick. Use geometry checks for exact placement. Restore temporary capture variables and window settings. Use a fresh output directory.
- Verify the feet against a known floor before a capture. In an [earlier foliage investigation](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/FOLIAGE_POPPING.md) a trace above a doorway put the soldier 3 m too high. Those doorway measurements were withdrawn. Painted foliage also had a distance cutoff while the placed meshes stayed visible. When something pops, check the placement method and the visibility distance as well as the material.
- Kit walls normally write stencil 4, characters 2, vegetation 3. Raised brick instances leave Custom Depth off so the wall supplies stencil 4. Check the placed component as well as the asset. Four foliage actors previously had 0 while the shelf was correct. Vision shade is a separate debugging overlay, off by default per the later [vision notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/VISION.md). Record the state if lighting looks different.

**Before a live installation**, follow [the project rules](../../AGENTS.md). Respect an explicit editor hold until released. If unsure whether the Unreal Assistant is working in the editor, ask Mustafa and wait. A previous job’s clearance is historical. Use a separate copy for preparation. Read dirty packages first. Load only the intended clean targets fresh from disk. If a target has unsaved work, protect it. Recheck the dirty list before saving. Save only the explicit changed packages. During the six-mesh leaf-knot rollout a reload marked 22 dependent actor packages dirty. Only the six meshes were saved. Never save or discard unrelated work to make the list empty.

Reopen or read back the delivered packages, compare the affected files and check that protected ones stayed intact. For an installation add a dated **Astra** entry at the top of [Unreal’s changelog](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md), listing every asset and setting changed. Update the [placement hub](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Placement_Guides/README.md) when a tool changes. A documentation-only job in outputs does not need an Unreal edit.

## Environment checks

[See what the six skill upgrades caught](checks/Environment-skill.md). Start from the failure in the brief, choose the relevant [skill checks](../../.agents/skills/environment-tech-artist/SKILL.md) and preserve a known faulty example. Run the same measurement on a corrected sample. Keep missing evidence visible. The 16 December tests used saved Unreal frames and Blender 5.2.3 LTS.

## Prove a rollout

The petal update is a useful worked example. The three proof plants established the look. Finding every affected mesh and preserving the rest required different tests.

1. **Find the family before editing.** Compare the brief, [mesh inventory](../../Environment/Flower_Rollout/Checks/mesh_inventory.json), material use and actual head geometry. Beyond the ten named examples, the inventory revealed `ParkHedge_2m`, `Pot_HerbStone`, `Scatter_BlossomGrass` and `Scatter_FallenPetals`. The last has two complete flowers among twelve loose petals. The six older V1 ground meshes were outside the V2 set. For narrower briefs flag extra candidates separately.
2. **State what may change.** Here UV2 carries local coordinates. UV3 and UV4 encode contour normal, type and variation. Keep that choice consistent on every corner of a head through each LOD. Compare positions, original UV0 and UV1, normals, wind colours, section order, screen thresholds and hulls before and after. Match the [FBX records](../../Environment/Flower_Rollout/Checks/mesh_fbx.json) to [Unreal source and rendered geometry](../../Environment/Flower_Rollout/Checks/Geometry_UE59.json) after reopening. This job covered 38 mesh levels, 145,434 triangle corners per pass and eight hulls.
3. **Resolve the manual reviews.** [Each Blender audit](../../Environment/Flower_Rollout/Checks/mesh_scorecard.md) reported 27 passes, 33 reviews and zero failures. Compare mount pivots to the originals, including their offsets. Test each hanging sprig from its attachment to its free tip. The lowest vertex can be the moving end. Static fallen petals need no sway. Check retained hulls against the brief.
4. **Rehearse the save.** The original V2 rebuild needed actor updates. The later petal pass needed none. A direct reimport dirtied 22 actors during rehearsal. The [approved install](../../Environment/Flower_Rollout/Checks/Installed.json) replaced 14 packages and added three. [Readback](../../Environment/Flower_Rollout/Checks/Audit.json) showed clean dirty lists at both ends. All 51 actor and label packages, the level and the six original textures stayed unchanged. Compare against the actual starting list even when it is nonempty.
5. **Separate appearance from performance.** Compare the [matched turn](../../Environment/Flower_Rollout/Review.html#motion) before making a motion claim. Across 50 frames and 8.76° of yaw, seven rose centres showed a peak brightness step of 0.83 → 0.85 on a 255 scale. The [95th percentile change in fine detail](../../Environment/Flower_Rollout/Checks/Turn.json) rose from 1.585 to 2.323. Watch the fine tips on playback. This covers one short turn.

| D3D12 SM6 maximum representative instructions | Pixel | Vertex | Samplers |
|---|---:|---:|---:|
| [Original opaque](../../Environment/Flower_Rollout/Checks/Shader.json) | 206 | 153 | 4 |
| [Fixed proof](../../Environment/Flower_Rollout/Checks/ProofShader.json) | 305 | 163 | 5 |
| [Varied production petals](../../Environment/Flower_Rollout/Checks/Shader.json) | 367 | 163 | 5 |

No triangles were added. The new shader still costs more instructions. The automatic sample count misses custom gradient lookups. Report GPU time separately when measured. Keep visual approval, verified installation and runtime performance as separate findings.

## Vehicle workflow

**16 December 2026** · [Appearance](ART_NOTES.md#vehicle-appearance) · [Visual guide](index.html#vehicles) · [Footprint comparison](checks/Leaper-contacts.html)

Choose the section for the brief. For a paint correction, keep the rig, mesh, UVs and cameras fixed. For an import diagnosis, start with the actual exported copy and importer report. Respect the owner’s stop point.

### 1 · Identify the source and freeze the comparison

- **Leaper.** [SOURCE](../../Vehicles/The%20Soviets/Leaper/Leaper_SOURCE.blend) carries the proof cameras and assigned action. [GAME](../../Vehicles/The%20Soviets/Leaper/Leaper_GAME.blend) opens in bind with that action retained but unassigned. Both keep IK. Blender 4.3.2 saved the Stage 2 files. The Unreal Assistant later exported a copy of GAME with Blender 5.2.3. Compare [checksums](../../Vehicles/The%20Soviets/Leaper/Checks/SHA256SUMS.txt) before resaving. Archive affected originals and verify the archive.
- **Scale.** Measure the full rest mesh, then separately measure ground contacts. Leaper LOD0 is 501.25 × 749.99 × 445.50 cm. Its feet span 408.66 × 650 cm. The 382 cm height belongs to the blockout. [Hornet](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HORNET.md) grew by 1.5× after the artwork fit. Its imported bounds are 305.13 × 100.80 × 305.60 cm including the aerial, axle 63.15 cm above ground.
- **Proof.** Check pivots, clearance and silhouette in grey. Keep artwork alignment separate from the [gameplay camera](#camera-and-unreal-checks). Save a matched front and side with the soldier before adding paint. For an existing asset, reuse the accepted camera and crop.

### 2 · Follow the colour through the saved material

| Route | Verify on the mesh |
|---|---|
| Adjustable team colour | Decode BC and the team input from sRGB once. In linear RGB use `BC × lerp(white, FactionPrimary, ID.r)`. ID.g is roughness, ID.b metallic and ART.r ambient occlusion. Keep masks linear. Hornet uses ART.g for halftone and ART.b for glints. Leaper leaves those channels unused. |
| Fixed Soviet preview | [Soviets_Albedo + ORM + N](../../Vehicles/The%20Soviets/Leaper/Paint.md) already includes the tint. A second multiply darkens the red. Compare against the live route before compression. Keep the chips and steel neutral. |
| Both | Convert the Blender +Y normal for Unreal once. Check relief in grazing light. Keep the game’s ink and cel bands in the post-process. Check the actual texture cap and loaded mip first. The reports show 4096 for Leaper and 2048 for Hornet from 4096 masters. |

### 3 · Reproduce a pose before judging the solver

Use a copy of SOURCE in Pose Position. Scrub [A_Leaper_PoseProof](../../Vehicles/The%20Soviets/Leaper/Animation.md) at 24 fps. Key the four `ik_foot_*` controls. Read contact at the **head** of each `leg_*_tip`. Its tail extends below ground. For chassis motion with planted feet move `body` independently of `root`.

**The height-only test missed a wrong pose.** With X and Y left at rest, Unreal reached the supplied targets with zero reported error. The joints still differed by 24.1° in the air and 16.6° at landing. Restoring the original foot positions reduced the largest difference on the tested poses to 0.0001° ([Unreal §11](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEAPER.md)).

| Frame | Front-left solved tip X, Y, Z in Blender cm | What to compare |
|---|---|---|
| 1 · Stand | 204.33, 325.00, 0.00 | Set the baseline and check all four sides. |
| 33 · Air | 245.42, 412.52, 120.42 | The foot moved 96.69 cm across the ground plane as well as rising. |
| 49 · Land | 229.40, 378.41, 0.00 | Same height as frame 1, but 59.00 cm farther out in the plane. |
| 65 · Recover | 204.33, 325.00, 0.00 | The stance closes only after landing. |

These are rounded **solved tips** from the [review diagram](../../Vehicles/The%20Soviets/Leaper/Leaper_Review.html). [Rig.json](../../Vehicles/The%20Soviets/Leaper/Rig.json) records sampled heights and angles. For a solver test, read target heads at source precision, solved heads, root and body transforms from the evaluated scene in one named space. Compare joint rotations as well as target error. The [existing reader](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/tools/leaper_1215/read_proof_frames.py) shows which data the Unreal Assistant extracted.

- **Travel.** Frames 65–129 walk and 145–177 turn. Frame 417 ends 92 cm forward and 20° turned. For a loop, check closure after accounting for intended travel. In the Unreal implementation the actor carries travel. Applying the Blender root travel as well would double it.
- **Stance.** Track each planted tip against its touchdown position in world space, including between keys. In this proof, front right and rear left hold at 65–97 and 145–161. The opposite pair hold at 97–129 and 161–177. Log maximum slide and penetration per foot and interval.
- **Clearance.** The 417 whole frames checked IK tracking on both rigs. [Two Stage 2 LOD0 poses](../../Vehicles/The%20Soviets/Leaper/Checks/KneePoses.json) checked specific interfaces, including a 5.71 mm minimum gap at full bend. Unreal §15 reproduced that gap at the fold limit. The 833-sample sweep belongs to Stage 1. When geometry or motion changes, check affected LODs through the movement and sample near contacts more densely. Report the exact coverage.

### 4 · Check a pilot import when requested

1. Start with the intended rig and LOD0 from a duplicate of GAME. Use the [Blender setup](../../Vehicles/The%20Soviets/Leaper/Mesh_and_Unreal.md) alongside the [actual Unreal 5.9 import](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEAPER.md). Keep animation and leaf bones off for this base mesh. Retain all 29 named nodes, including 14 non-deforming ones. A deform-only export can remove necessary controls.
2. Compare the entire parent list and reference pose. A first import produced 30 nodes because `RIG_Leaper` became a parent. With this importer, renaming the **armature object** to `Armature` in memory on the export copy produced one `root` and 29 nodes. Leave the saved rig and bone names intact.
3. Check +X forward, left and right, bind and ground height. In this pipeline Blender metres became Unreal centimetres via `(100x, −100y, 100z)`. The front-left rest control is (204.33, −325, 0) cm. All 29 positions agreed within 0.0001 cm, yet root scale was 100 on Leaper and 1 on Hornet. Measure the size and offset of a known attachment independently. Check the latest decision (Q49) before proposing a reimport.
4. Force each level at the same camera. Compare slots, skeleton, contacts, holes, shading and silhouette, then test automatic switches in motion. Leaper LOD0 has 17,212 Blender vertices and 65,608 Unreal render vertices after seam splits. Compare triangles separately.

| Asset and report | Bones | Triangles · LOD0 / 1 / 2 / 3 | Inspect first |
|---|---:|---|---|
| [Leaper](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEAPER.md) | 29 | 31,876 / 15,984 / 7,124 / 2,800 | [Four levels](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/leaper/leaper_lod0_to_lod3.jpg). Watch hull detail at LOD2 and the roundness of the knees at LOD3. |
| [Hornet](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HORNET.md) · [project state](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/blob/78e5d0f822a33c4a241777e32a8d285b8cfb90e2/docs/STATE.md) | 6 | 17,728 / 8,900 / 3,996 / 1,452 | Include the unweighted marker. Check the tyre silhouette, axle, print and chosen level at the gameplay camera. |

### 5 · Test the ground and hand over the result

**Drive the same lane both ways.** In Lvl_Design_01 use `Vehicles/Leaper/Lane`. [Play measurements §15](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEAPER.md) showed at most 0.06 cm slide on the tested flat runs. At 6 m/s the [rubble](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/leaper/leaper_p2_rubble.jpg) gave 6.37 cm north and 7.23 cm south. At 5 m/s the entire lane stayed within 0.69 cm. Record speed, direction, terrain, stance and joint limits. The speed choice remains with Mustafa (Q46).

**Check what the next chat can open.** Verify the destination mount and file sizes before asking for another archive. Test extraction and hashes from the receiving side where possible. If a preview is session-bound or a ZIP cannot be read, send the handoff, relevant guides, rig measurements, review HTML and referenced stills separately. That is enough for review. A fresh geometry or animation audit needs the matching source files.

**Record the boundary.** Give the date, exact file or revision, tool version, test coverage, result and unresolved decision. Separate Blender evidence, Unreal import, Play measurements and owner approval. A later successful import supersedes an old “pending” line for that step alone. [Project reports at 78e5d0f](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/tree/78e5d0f822a33c4a241777e32a8d285b8cfb90e2/docs/unreal-project/) document this snapshot. Check newer local records before editing.

## Townhouse numbers worth keeping close

- **Contact grid.** 400 cm bay, 350 cm storey, 40 cm wall. The outside bottom-left pivot is independent of projections. In Unreal local +X runs along the wall, +Y faces out and −Y goes inside. Blender XYZ becomes X, −Y, Z. Negate Blender Z rotation for yaw. Recipe files are already converted. Start runs 40 cm from the outer corner. The two test houses in the design level were raised 1 cm to stop the ground slab fighting the floor. Keep the recipe’s relative dimensions.
- **Pilasters.** Joint pivot 26 cm to the left seen from the street. Widths 52 / 38 / 52 cm at base, square shaft and capital. The foot ends at 59 cm. The top-storey capital spans Z 310–350. The doorway’s shorter version has shaft Z 59–215 and capital Z 215–255. Preserve the 35 cm stone rhythm.
- **Corner and roof.** The cut replaces the core, two pilasters and one bay on each side. Its two 200 cm returns and diagonal meet the next full bays. Use the cut slab. At wall top H, the crown is H + 250, flat tile base H + 222, deck and chimney base H + 230. Use NarrowEnd and NarrowMid for House A. Inside elbows need Inner, ValleyWest and ValleySouth. Check the [placement table](../../Environment/Quarter_UE/PLACEMENT.md) for exact rotations.
- **Atlas contract.** The generic 4096² target in AGENTS is for new work. Preserve the shipped 8192² `T_Kit_Quarter` at about 5.04 texels/cm on walls, the 4096² roof atlas, and the 4096² plaster decal atlas at 4.8 texels/cm. Plaster decal RGB and coverage are on the left. The right half carries a brick mask in alpha. The independent small wear atlas is 1024². Use sRGB for colour and keep separate masks linear.
- **Import.** Scale 1, scene conversion on, Force Front XAxis off, authored normals and tangents, no mesh combining, Nanite off for this kit. UV0 colour, UV1 lightmaps. Preserve supplied charts. The tested UE 5.9 importer needed Auto Generate Collision and One Convex Hull per UCX on meshes with UCX. Count hulls after import. Keep generation off for collision-free decoration and loose shutters.
- **Brick tool.** `/Game/Shamble/Proofs/Brick/Variety/BP_RaisedBricks` targets `SM_Kit_Wall_Brick`. Amount 8, Depth 3 cm, Seed 17. On a zero-yaw wall the brick skin is Y −0.8. For r = 0…16, centres are Z = 43.75 + 17.5r cm. Even rows use X 40…360 by 40 and odd rows X 20…380 by 40. Changing Amount preserves existing picks. After moving a wall or changing its material, nudge Amount and return it to refresh. Windows and doors need exclusions for openings and trim. Corners need separate face grids with edge checks.
- **Foliage.** Under `/Game/Shamble/Level-Kit/Foliage/Materials` use `M_Fol_Edge` and its Ivy, Moss, VinedMoss, Leaf and MossClump instances. Keep both original atlas alphas for coverage. The `_Edge` textures store colour and edge distance. The retired `M_Fol_Ivy` and `M_Fol_VinedMoss` are retained. The leaf-knot pass raised the 16-placement LOD0 estimate from 18,119 to 30,164 triangles if all are visible. This does not measure GPU time, overdraw or shadow cost.

## Damage Stage 3

Only start on request. The [approved Stage 2 project](../../Environment/Quarter_Damage/Quarter_Damage.blend) is the baseline. Keep the [blockout](../../Environment/Quarter_Damage_Blockout/) and the existing production ruins recoverable. The old review images can still show the earlier corner remnants. The [later patch pass](../../Environment/Quarter_UE/Decals/Review.html) refreshed copied brick backgrounds while preserving the original break paint. Inspect the present atlas before regenerating anything.

1. Reopen [the Stage 2 review](../../Environment/Quarter_Damage/Review.html). Reproduce the six-bay control with overlays hidden. Use `SM_Kit_Wall_` plus these suffixes from left to right.

   | X in cm | 0 | 400 | 800 | 1200 | 1600 | 2000 |
   |---|---|---|---|---|---|---|
   | Bay | Brick | TransitionR | Brick_Ruined | Window_Ruined | TransitionL | Window |

2. Preserve the four painted shapes. [Brick exports](../../Environment/Quarter_Damage/Proof/FBX/) and [plaster exports](../../Environment/Quarter_Damage/Proof/Plaster/) share filenames. Keep finishes in separate namespaces until a production naming plan is agreed. Slot 0 uses `M_Kit_Quarter`. Slot 1 uses the [damage atlas](../../Environment/Quarter_Damage/Proof/Textures/T_Kit_QuarterDamage.png). Do not substitute the clean wear proof or a mortar option across the set.
3. The twelve remaining surfaces belong to two damaged walls, six broken stone ends (left and right cornice, floor band and plinth), one broken corner pillar and three overlays (crack, exposed brick, rubble skirt). The loose rubble pile was a suggestion only.
4. Review J1 at X 400 and J3 at X 1200 from both sides, in sun and shade, at 1× and 3×. Follow the joints over all five joins. The 24 m run needs a wider canvas to show everything at the same projection. Keep the native 1080p crop too.
5. The previous Blender pass checked 34 compatible pairings, 101 UCX boxes across the set and 67 in the run. The crown shortfall reached 25 cm. No box should stand above its masonry or bridge a hole. Keep the jagged silhouette, the 3,000-triangle ceiling and the non-climbable intent. Verify collision, navigation, mips, grade and cost in Unreal before claiming an engine pass. Vault height is unset.

## Street props · 14 December 2026

[The placement guide](../../Environment/StreetProps/PLACEMENT.md) gives the pivots, cable points and two import paths. Use [the workshop](../../../workshop/street/) for editable build methods. The three geometry modules feed iron.py, unwrap.py, bake.py and build.py. Inspect the scripts before reuse. Preserve a revision separately. The packaged source contains the editable profiles and previews.

The 14 props share about 120.19 m² of faces. At 5 px/cm that would need more than 30 million occupied texels. The single 4096² layout has 74.254% coverage and no overlaps. It prioritises paper and amber panes. Check the areas before promising uniform density. Adjacent mating caps on the rail and bench needed a separate coplanar face test because a bounding volume tree missed parallel contacts. Repeat [the geometry check](../../../workshop/street/check_geometry.py) on the saved triangulation.

UE 5.9 reloaded all 34 hulls, 17 slots, four textures and both material graphs in a clean commandlet process. Use [the verified package list](../../Environment/StreetProps/Checks/StreetProps_UE59.json). The [project changelog](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md) records the Unreal Assistant’s installation on 15 December. All 20 package hashes matched on 16 December. See [E7 in Play](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/gym_play_E7_dressed_front.jpg) for placement. A still leaves motion, navigation, traversal and frame cost open.

## Where the useful code lives

These are references for inspecting the method. The `Lab`, `Readback` and `Verify` trees are disposable tests. Do not copy their Content or settings wholesale.

| Job | Starting points |
|---|---|
| Petal variation | [Angle assignment](../../../workshop/bloom/mesh/angles.py) · [Geometry verification](../../../workshop/bloom/check/verify.py) · [Detail checks](../../../workshop/bloom/check/details.py) · [Motion measurement](../../../workshop/bloom/measure.py) |
| Urban flora V2 | [Stems and petals](../../../workshop/florav2/flowers.py) · [Wall plants](../../../workshop/florav2/mounted.py) · [Courtyard](../../../workshop/florav2/nursery.py) · [Masks](../../../workshop/florav2/art/cards.py) · [Assembly](../../../workshop/florav2/construct.py) · [Geometry audit](../../../workshop/florav2/check/audit.py) · [Fit](../../../workshop/florav2/fit/verify.py) · [FBX](../../../workshop/florav2/export/export.py) · [Final isolated import](../../../workshop/florav2/ue_final/CheckPackage.ps1) |
| Urban flora V1 | [Mesh profiles](../../../workshop/flora/garden.py) · [Botanical masters](../../../workshop/flora/art/botany.py) · [Card cuts and layout](../../../workshop/flora/pack.py) · [Native LOD export](../../../workshop/flora/export/export.py) · [Fit](../../../workshop/flora/fit/verify.py) · [QA](../../../workshop/flora/check/run.ps1) · [UE settings](../../../workshop/flora/ue/check.py) |
| Roof and openings | [Geometry](../../../workshop/openings/form.py) · [Roof placements](../../../workshop/quarter_finish/placement3.py) · [Slider assembly](../../../workshop/quarter_slide/assemble.py) |
| Brick and weathering | [Original painter](../../../workshop/repeat_ink.py) · [Projection](../../../workshop/verify/transfer.py) · [Plaster removal](../../../workshop/quarter_patches/clean/stage.py) · [Joint UV correction](../../../workshop/brick_fidelity/joint/wrap.py) |
| New brick tool | [Blueprint](../../../workshop/brick_variety/make.py) · [Grid graph](../../../workshop/brick_variety/lay.dsl) · [Saved controls](../../../workshop/brick_variety/extended.json) · [Motion measurements](../../../workshop/brick_variety/play/Viewport1_motion.json) · [Mark extraction](../../../workshop/brick_variety/bakeproof.py) |
| Foliage | [Parent material](../../../workshop/foliage_edge/parent.py) · [Leaf placement](../../../workshop/foliage_edge/knot/model/design.py) · [Deployment checks](../../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/Checks.json) |
| Damage | [Piece contract](../../../workshop/quarter_damage02/contract.py) · [Surface projection](../../../workshop/quarter_damage02/bake.py) · [Collision checks](../../../workshop/quarter_damage02/ucx_validate.py) |

## Keep the next handover short

When a decision changes, update the status row first. Check the visible caption in [the gallery](index.html) and any older note that might send the next chat to an obsolete source. Keep a dated older view if it helps explain the change. Verify the copyable chat starter matches the README.

A useful milestone entry answers four questions in a few lines. What did the owner see or approve? Which files actually changed? Which comparison would expose a repeat of the mistake? What still needs to be tested? Link the saved evidence and identify the environment it came from. A screenshot from a rehearsal can look identical to one from the live project.

## Earlier installation records

**Petal proof · 15 December 2026.** The [three copies](../../Environment/Flower_Proof/README.md) preserve UV0, lightmaps, normals and wind colours. The material reads extra UV2–4 data on every LOD. It cannot simply be assigned to the original meshes. The [nine-level readback](../../Environment/Flower_Proof/Checks/Geometry_UE59.json) checks 32,838 corners per pass. During a cold load a 2048² mask can temporarily report 32² and text actors can have 128 cm placeholder extents. Check asset registry dimensions first, then verify the actual size and label bounds after reloading from disk. [Compare motion](../../Environment/Flower_Proof/Review.html#motion) before promising small strokes are stable.

The [original proof staging log](../../Environment/Flower_Proof/Checks/Shelf_readback.json) belongs to a separate copy. The live level never received those three extra samples or their labels.

**Production petals · 15 December 2026.** [Read the installed result](../../Environment/Flower_Rollout/README.md) and [shader counts](../../Environment/Flower_Rollout/Checks/Shader.json). Preserve the current [14 FBXs](../../Environment/Flower_Rollout/FBX/) and all three extra UV channels. Check the [rotation ledger](../../Environment/Flower_Rollout/Checks/mesh_heads.json) against UE source and render data on every LOD. Confirm identical angular choices and mirror flags within each head. The nearest pairs have opposite handedness. A direct FBX reimport marked 22 actors dirty in rehearsal. The [verified package reload](../../../workshop/bloom/ue/swap.py) kept the editor clean. Rehearse on a copy, read dirty packages first, refresh only the clean target meshes, compare actor hashes and check the saved result in a fresh copy. The scripts use this job’s exact source hashes. Never rerun them blindly.

**Urban flora V2 installation · 15 December 2026.** [Saved package list and PIE evidence](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/UrbanFloraV2.md). Use the existing UrbanFlora/Meshes paths for these 14 meshes. Keep the six shared scatter paints and references intact. The V2 material and texture path is UrbanFloraV2. The original source-only ZIP uses a separate namespace for its meshes.

Use [a disk copy](../../../workshop/florav2/installation/stage.py) to compare saved actor state with the live editor before a replacement. Loaded mesh packages can be locked on Windows. The successful update used [Unreal reimport](../../../workshop/florav2/installation/importer.py) of the audited FBXs, plus native packages only for new assets. Actor duplication required a full editor during rehearsal. Use RenderOffScreen and leave rendering enabled for that step. A commandlet sufficed to verify a second fresh copy of the saved 38 levels and all 145,434 triangle corners per pass. The 20 affected actor files carry the new bounds. Twelve museum descriptions, the two extra samples and their labels were saved too. Dirty lists were empty before and after the install. [Saved checks](../../../workshop/florav2/installation/verify_result.json) · [Geometry](../../../workshop/florav2/installation/samples_final/final_corner_check.json) · [Pre-install backup](../../_archive/UrbanFlora_PreInstallV2_20261215.zip). The earlier SeeThrough index warnings remain separate.

**Urban flora V2 before the petal pass · 15 December 2026.** Inspect every hero in front, three-quarter and side views. Check the three heights of the tree and the silhouettes in [the guide](../../Environment/UrbanFlora_V2/Audit.html#pieces). Use the [new readback](../../Environment/UrbanFlora_V2/Checks/UrbanFloraV2_UE59.json) for the batch with window box Z −71 to +24 cm. The final isolated project is workshop/florav2/ue_final. The earlier ue folder covers the shorter trail. Rebuild only in a fresh staging area. Before export check each opaque chart across all simultaneous meshes, each reused cutout within itself and each mesh’s entire UV1 separately. The material density figures include small solid-colour swatches. Compare the same FBX corners to both source and render data on a fresh process. V2 has 38 levels and eight hulls, with PCG assignment verified for both new scatters. Only the twelve heroes need three levels. [Review flags and runtime limitations](../../Environment/UrbanFlora_V2/Checks/Review.md).

For Urban Flora V1 use the [saved readback](../../Environment/UrbanFlora/Checks/UrbanFlora_UE59.json) and [scorecard](../../Environment/UrbanFlora/Checks/Review.md). Match the FBX LODGroup to the asset name and keep UCX outside that group. Import colour as Replace, preserve normals and tangents, and compare both the source and render buffers after reopening. Per-sprig roots are the correct wind test on hanging plants. Check each atlas separately across all concurrent pieces. Keep the same UVs between mutually exclusive levels where possible. A passed transient PCG selector is evidence of assignment only. This delivery used a disposable project and two shader targets. The Gym retains six V1 scatter meshes. The twelve original hero paths now contain V2. Avoid reimporting the V1 package over them.

For a new review, the opening chooser shows useful interactive controls. The damage page shows joints and collision. The brick guide compares matched frames with a location toggle. Reuse those patterns when they help someone decide. Keep labels short, include actual sizes and pivots, offer full-resolution links and identify which views came from Blender or Play.
