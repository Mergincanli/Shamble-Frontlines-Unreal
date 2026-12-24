> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\WORKFLOW.md`, last changed on the PC on 24 December 2026 at 01:50 (Amsterdam time) and copied here on 24 December 2026 at 12:30. Word for word below this note. The PC's file is the master. Which links work from GitHub: see the note on top of [README.md](README.md).

# Working from the current assets

## 24 December 2026 · Headquarters · Rear equipment

Reference for the split kit from 24 December onward. [Assembly notes](../Environment/Soviet_Base/Signal_Station/HANDOFF.md) · [Blender and FBX](../Environment/Soviet_Base/Signal_Station/Checks/RearBlender/Verification.md) · [Unreal](../Environment/Soviet_Base/Signal_Station/Checks/RearUE/After/Comparison.json) · [Verified split backup](../Environment/_archive/2026-12-24_Headquarters_before_rear.zip).

Keep crossover pipes attached to their own side of a split. Cap the two ends and narrow the roof fitting a little so its sides cannot coincide with the wall socket. Check all 16 wall and roof LOD combinations and each component hidden alone. A roof extension can change the bounds radius even when the footprint is unchanged. Check the original switch distances on both sides of each threshold using paired normal buffers. Compare lit frames separately to catch smaller paint offsets.

The revised split kit uses 20,983 / 10,500 / 4,800 / 2,088 triangles. Rear-view building draw calls stayed at 59 in isolated Play. Preserve both updated exterior sheets alongside the new back and roof. The earlier unmodified-roof guidance applies only to the initial split. No live installation or gameplay code was part of this review.

## 24 December 2026 · Checking outdoor weapon echoes

The first [Garand echo](../Sounds/_archive/Garand_Echo_Revision_2026-12-24_First.zip) met the decay targets but sounded stretched. Listen for a steady pitched ring after the first second, including after a burst. The [second pass](../Sounds/Garand_Echo_Revision/Listen.html) uses irregular reflections at original speed, with the original fade still audible underneath. Use Echo only to compare both at equal playback gain.

Compare the first half-second sample for sample. The revised takes measured −18.5, −25.85 and −35.95 dB relative to the first 100 ms using 100 ms stereo RMS windows beginning at 1, 2 and 3 s. Digital silence begins at 4.15–4.18 s. Eight shots 0.30 s apart stayed below clipping with either take first at both distances. This was an offline test.

## 24 December 2026 · Approved audio handoff

The [approved file map](../Sounds/Approved/Weapon_Audio_2026-12-24/Approved.json) separates identical filenames by room. At 20–50 m the usual far blend can introduce a distant Small take too early. Enforce the 50 m minimum at playback. Test 49 m and 50 m. Once the source files have been updated, use the [pre-edit originals](../Sounds/_archive/Weapon_Audio_2026-12-24_Originals.zip) for any casing rebuild to avoid processing a cleanup twice.

## 23 December 2026 · Weapon listening checks

[Room measurements](../Sounds/Indoor_Revision/Checks/Review.md) · [Casing measurements](../Sounds/AmmoFalling_Revision/Checks/Review.md)

A final fade can still sound cut off. Measure the loss across 100 ms at every sample start down to -40 dB and listen through the handoff from the outdoor body to the room. Use each distance's own recording. Recheck the volume reverb with Claude before approving the in-game balance. For high ringing metal, compare at matched levels and then at actual levels. A 24 kHz listening copy misses the rifle casing's 15.3 kHz ring.

## 23 December 2026 · Sound tool checks

[Project skill](../.agents/skills/sound-tech-artist/SKILL.md) · [Test record and line audit](../Sounds/_work/skill-test/Report.md) · [Manifest](../Sounds/_work/skill-test/SHA256.txt) · [Offline page](../Sounds/_work/skill-test/Listen.html)

On this PC use Blender's Python 3.13.13 with NumPy 2.3.4 and `-B` to keep the skill folder unchanged. Compare the full file list and hashes after use. Keep the matching `sound_check.py` available when rebuilding a recipe that calls `loudest()` or `load()`. Check a music loop's sample join separately from the level of its downbeat. Save the report before any listening test. A decoded WAV and a picture alone provide no evidence of hearing.

## 23 December 2026 · Headquarters · 86 cm wall split

[All 15 captures](../Environment/Soviet_Base/Signal_Station/Headquarters.html) · [Conscript before](../Environment/Soviet_Base/Signal_Station/Review/Split/Occluded.png) · [After](../Environment/Soviet_Base/Signal_Station/Review/Split/Both_Near.png) · [Claude handoff](../Environment/Soviet_Base/Signal_Station/HANDOFF.md) · [UE checks](../Environment/Soviet_Base/Signal_Station/Checks/SplitUE/Audit.json) · [Blender checks](../Environment/Soviet_Base/Signal_Station/Checks/SplitBlender/Scorecard.md)

Keep the low mesh and four upper walls together, with identity transforms, matched extended bounds and shared screen sizes. Test all forced level combinations at the corners, then confirm automatic LOD in Play. Forcing different levels can make a rib overhang the cut. Reassign each full-height wall hull intact. The floor and thresholds keep four hulls. Do not disable collision when hiding the upper walls and the corresponding leaves. Recheck first hits on Shot, all 48 exits with 15 occupied places, door movement and the cursor separately. Camera visibility measurements do not certify gameplay vision. Claude owns the live logic. The prior V2 is installed. This geometry revision remains an isolated handoff.

## 23 December 2026 · Check tiny props in the real post-process

[Isolated proof](../Weapons/Casings/Review.html#game) · [Pixel measurements](../Weapons/Casings/Checks/Ink.csv) · [Six paired captures](../Weapons/Casings/Checks/Pairs.csv)

Custom Depth off can still leave scene ink. Hold transforms fixed, capture Off, 2, 3, repeat Off and hide the objects for a ground reference. Check several rotations. Verify the review crops match the original RGB one for one. For the casing test, repeat profiling with the recommended setting. Alternate which state comes first within pairs, count each render pass and report noisy GPU results as such. Five instanced shapes added five draws each in prepass, base pass and Custom Depth with stencil 3. This covers stationary props only.

## 23 December 2026 · Signal Station V2 · Check the assembled station and all three exits

[Compare V1 and V2](../Environment/Soviet_Base/Signal_Station/Review.html#compare) · [V2 brief](../Environment/Soviet_Base/Signal_Station/Prompt/2026-12-23_astra_signal_station_v2.md) · [Local transforms](../Environment/Soviet_Base/Signal_Station/HANDOFF.md) · [Swept volumes](../Environment/Soviet_Base/Signal_Station/Checks/Blender/Verification.json) · [Unreal collision](../Environment/Soviet_Base/Signal_Station/Checks/UE/cover.json) · [Play measurement](../Environment/Soviet_Base/Signal_Station/Checks/UE/Audit.json)

[Corner and hall revision](../Environment/Soviet_Base/Signal_Station/Review.html#refinement) · [Previous V2 archive](../Environment/_archive/2026-12-23_SignalStation_V2_before_corners.zip)

The one-piece V2 was subsequently approved and installed. Its original test follows. Count the bunker, roof, radar and six leaves together. The nine placements total 20,948 / 10,478 / 4,646 / 1,880 triangles against the station’s limits of 21,000 / 10,500 / 4,800 / 2,200 at LOD0–3. In the isolated Unreal editor, one visible station added 0.332 ms GPU time and 28 RHI draw calls versus the same view with the station hidden. The 13° gameplay view matched forced LOD1. Keep test movement within the verified lanes and review the [Gate 03 diagnostic](../Environment/Soviet_Base/Signal_Station/HANDOFF.md#gate-03-diagnostic) before using large movement steps.

Check cabinet spacing after adding pilasters. From the room, inspect each row in order. Count neighboring designs, confirm gauges and maps face inward and compare panel assignments at LOD0 through LOD2. The 27 panel assignments remain stable through LOD2, with no identical adjacent faces inside any bay. A pair of fans flanks a front pilaster. The packed geometry leaves at least 2.95 cm between the cabinet edges and the pilasters. At LOD0 all five valve hubs align with their painted centers. The narrowest sampling on the cabinet faces is 2.52 texels/cm, rounded. Both interior maps have an 8 px bleed around all 21 charts.

In the [earlier V2 proof](../Environment/_archive/2026-12-23_SignalStation_V2_before_corners.zip), a 411 cm single-frame query at Gate 03 hit the bunker before the expected contact. Keep this diagnostic separate from short-step movement and check the new handoff for current results.

Use `M_SignalStation_Ext` for the 4096² exterior and `M_SignalStation_Int` for the 2048² interior. Each uses sRGB base color and a linear occlusion, roughness and metallic map. Keep both pairs together. Check the 8 px bleed on each side of the 16 px gap between charts. Reuse trim on matching surfaces and keep the three stencils and crest on independent UVs. Inspect the 20° turn for lattice shimmer and compare draw and GPU costs under the same camera and lighting.

### Gate and occupancy checks

Use the same leaf geometry on three pairs of hinges. Mirror Y and yaw between Blender and Unreal, including each end’s closed heading. Test the six leaves in mixed levels of detail. Moving a keeper box across the seam blocked a ray but collided with the opposite leaf. Matching the convex keeper to the shaped lip resolved both. Keep the whole wheel on the right. Check upper gaskets against actual headroom.

Test all 16 starting positions against all three gates while holding the other 15 occupied. Repeat the 48 paths at each mesh level and on the hulls. Separately sweep a real player in Play and show the squad inside. The roof and receiver lift off together for inspection.

The [archived V1 study](../Environment/_archive/2026-12-23_SignalStation_V1.zip) used one local pawn and 15 unpossessed characters. Its isolated visibility timing included editor waits. Neither test establishes a 48-client baseline. No live change was made.

## 23 December 2026 · Check alternate finishes under the same lighting

[Colour checks](../Weapons/M64_DarkWalnut/Checks/Colour.json) · [Protected areas](../Weapons/M64_DarkWalnut/Checks/Freeze.json) · [Unreal checks](../Weapons/M64_DarkWalnut/Checks/UEEvidence.json)

Place the existing family reference, approved model and colour variant in one native gameplay frame. Sample lit wood and a control patch on the steel, then inspect grain up close. The nine padded M64 wood charts contained every colour change. The four FBXs and ORM stayed byte-identical. Cold reopen preserved all 36 checked base colour settings. Two automation conditions failed at startup before Play. Play logged no errors. Both viewers passed after extracting the verified 62-file ZIP. For simultaneous use in Unreal give the new texture and material unique paths before assigning them.

## 23 December 2026 · Soviet HQ V2 · Rechecking a moving entrance

[Controller and pivots](../Environment/Soviet_Base/HQ_Bunker/HANDOFF.md) · [Blender geometry and budget](../Environment/Soviet_Base/HQ_Bunker/Checks/Blender/Scorecard.md) · [Swept paths](../Environment/Soviet_Base/HQ_Bunker/Review/UE/Capsule.svg) · [Engine evidence](../Environment/Soviet_Base/HQ_Bunker/Checks/UE/Audit.json)

V2 replaces the split V1 wheel with a complete right-leaf wheel and rabbet. Use the new relative offsets in the handoff. Both doors follow the same normalized time. Check clearance through the entire motion across independently chosen levels, including collision. Verify tread height and lock protrusion at the chamber, then test the actual capsule in both directions. The occupied opening passed 360 contact checks and the clip decoded to 180 unique frames. Runtime interruptions and networking remain open.

Keep the original [reference mask](../Environment/Soviet_Base/HQ_Bunker/Checks/Reference.json) and camera fixed. Check marking occlusion in perspective as well as chart ownership. The final 01 passed three sightlines at every level. In Play, compare automatic and forced world-normal buffers at the same mark. LOD1 matched all 2,073,600 pixels. The single-building visibility test measured +0.0614 ms GPU and +18 RHI draws. The 48-player match still needs separate measurement. The V1 turn, old pivots and 59-hull guidance are superseded.

## 23 December 2026 · Fit each carried prop to the game camera

[LOD evidence](../Weapons/M64/Checks/UEEvidence.json) · [48 static carries](../Weapons/M64/Checks/UEDensity.json) · [Rebuild guide](../Weapons/M64/HANDOFF.md)

A borrowed 0.51 switch put the M64 on LOD0 at the player and LOD1 just 2.1 m farther into the same view. The M64 proof uses 1 / 0.75 / 0.19 / 0.075. Compare automatic World Normal captures against every forced level at the actual lens, both in hand and free. All 48 display proxies matched LOD1. Keep the prior weapons' settings intact. A single editor timing sample cannot predict networked cost.

Check contacting closed shells for coplanar faces on both sides, including hidden trim. Inspect the smallest LOD separately for a detached guard and drift at the muzzle. The M64 needed its port faces triangulated consistently in both scenes. Compare the resulting rest surfaces, report the worst difference on retained editable quads, then reopen the FBXs and inspect both sides under the game grade.

## 23 December 2026 · Verify the downloaded comic texture

The [public site](https://mergincanli.github.io/Comic-VFX-Studio/) publishes the root of main from [its separate checkout](../../workshop/Comic-VFX-Studio/). Keep the public street illustration in that checkout. The offline studio embeds game artwork and Blender metadata in js/street.js. Never copy that file into the public build. Check the outgoing files and commit history before pushing. [Live verification](../Tools/ComicWordStudio/Proof/Pages.json) covers the demo, pop, six fonts, 16 presets, single PNG and full 2048² atlas.

[Studio guide](../Tools/ComicWordStudio/README.md) · [Independent PNG check](../Tools/ComicWordStudio/tests/verify.cjs) · [Sample manifest](../Tools/ComicWordStudio/Proof/Words_Manifest.json)

Canvas round-trips discard RGB at zero alpha. Write the dilated RGBA bytes directly to PNG. Reopen the download as raw bytes, test gutters and enclosed counters against opaque colours in their own cell, then check every border at mips 0–5 without rounding away tiny leaks. The new 16-slot pack has its own indices. Keep slots 12–15 reserved in the original kit. Browser checks leave texture compression, temporal stability, occlusion and the coarser mip tail open in Play.

## 22 December 2026 · Checking small held props

[UE evidence](../Weapons/Sidearms/Checks/UEEvidence.json) · [48 static carriers](../Weapons/Sidearms/Checks/Density.json) · [Grip fit](../Weapons/Sidearms/Checks/UEProximity.json)

In the isolated sidearm proof, the first offscreen viewport came up at 1014 × 550. Read back the actual viewport and raw screenshot dimensions before taking measurements. Include the local-player LOD factor at the 13° lens. At small footprints temporal jitter can change which forced level looks closest. Preserve normal AA in lit captures, compare a separate unjittered World Normal pass with the forced controls and restore AA. The lineup and held views matched LOD2 exactly in that diagnostic. Distinguish nearest hand samples from individual finger contact. Verify underneath the hand and through every level. Count Custom Depth separately from the base pass. These 48 static props added 48 Custom Depth draws even with one shared material. No network or GPU budget conclusion follows.

## 22 December 2026 · Checking comic blast exports

For [pass 3](../VFX/ComicBlast_Kit/Review.html), retire the parent on the exact tick two copies start their complementary local cuts. Count both full meshes. The [420-tick audit](../VFX/ComicBlast_Kit/Checks/BreakReadback.json) includes a 25 cm radius check at the rising centre without sparks, cards or scenery. Fire persisted through all 118 samples from .36 to .75 s. Check that the signed cut follows rotation and that the [spark bases](../VFX/ComicBlast_Kit/Checks/Sparks.csv) slow along fixed directions. See [puff curves](../VFX/ComicBlast_Kit/Checks/PuffKeys.csv) and [masked material](../VFX/ComicBlast_Kit/Masks.md).

For the [second Blender pass](../VFX/ComicBlast_Kit/Review_Pass2.html), isolate the peak by temporarily matching the ground material. Both [PNG comparisons](../VFX/ComicBlast_Kit/Checks/AgingPixels.json) showed zero changed pixels. Check active instances and triangle counts over the entire 300 Hz source, including small puffs separating from older scraps. The [420-sample check](../VFX/ComicBlast_Kit/Checks/AgingReadback.json) found a high of nine puffs and 1,528 triangles. Use every fifth sample at real speed and every sample at one fifth speed, both at 60 fps. Keep the decal out of the smoke shader. The [per-puff keys](../VFX/ComicBlast_Kit/Checks/AgingCurves.json) and [equations](../VFX/ComicBlast_Kit/Masks_Pass2.md) describe the masked material for Fable after approval.

[FBX readback](../VFX/ComicBlast_Kit/Checks/Meshes.json) · [Mask samples](../VFX/ComicBlast_Kit/Masks.md) · [Cell map](../VFX/ComicBlast_Kit/Words.md)

Import the star and shards with linear vertex colours. An sRGB conversion on the green edge-distance field turned the flash mostly brown even though the geometry and normals matched. Check the cream centre again in the saved PNG. This job uses the twelve original colour cuts in 512² cells on a 4 × 4 grid. Protect the last mips separately. Keep the proof in Blender until approved.

## 22 December 2026 · Reimporting wooden chairs

[Import record](../Environment/Interior%20Props/WoodenChairs/Installation/Checks/Import.json) · [Live sockets and traces](../Environment/Interior%20Props/WoodenChairs/Installation/Checks/Capture.json) · [Recovery](../Environment/Interior%20Props/WoodenChairs/Installation/Report.md)

Importing 21 separate lower LODs dropped the four socket helpers. Preserve their original objects, attach and normalize them after the last LOD, then read all four local transforms on disk and in Play. For this follow camera divide every Proof starting size by 22.9009377/90. Compare the automatic frame against each forced level and test both sides of each transition. Use actual pawn movement if a component reports the unregistered profile Custom. The live row passed 38 simple traces, four complex opening controls and 28 movement checks. Held and network cases remain open.

## 22 December 2026 · Approved BreakRifle installed

[Installed asset checks](../Weapons/BreakRifle/Checks/Installation.json) · [Claude handoff](../Weapons/BreakRifle/HANDOFF.md)

The editor opened between preflight and installation. Recheck availability right before writing. After confirmation, check dirty maps and packages, check names on disk and in the registry, then add the dependency set together at its tested package path. Verify the complete animation in the editor and compare closed, extracted and returned poses. Confirm the pre-existing content hashes after the load. Keep the approved animation name even when it contains `Proof`.

## 22 December 2026 · Verifying a weapon in motion

[BreakRifle checks](../Weapons/BreakRifle/Checks/) · [Hand fit](../Weapons/BreakRifle/Checks/UEStaticHeld.json) · [Rig readback](../Weapons/BreakRifle/Checks/UESkin.json)

Verify the static and skeletal imports triangle by triangle including winding and UVs, then compare mesh-space sockets at rest and after decompression. Check the whole motion at every level. The closed bounds missed the lowered muzzle by over 15 cm here. Only SK needed an extension. Test for clipping between keys as well as at the extremes. A display proxy with the rifle baked about its feet needs the original grip transform recovered from matching vertices. Preserve rotation and position and keep the replacement at unit scale. A successful carry proof leaves gameplay IK and attachment logic open. The isolated final project remains in `workshop/br22/test/Lab`. For a fresh skeletal audit recreate the disposable Skin content from a copy with the static material and meshes only.

## 22 December 2026 · Rechecking the Gym lindens

[Stage 3 checks and rollback](../Environment/Linden/Installation/Report.md) · [Installed packages](../Environment/Linden/Installation/Installed.json) · [Gym views](../Environment/Linden/Installation/Review.html)

The approved ZIP holds 16 assets. Each species has its own bark material. Both use the same foliage material. Preserve those three parents when moving the two meshes, five instances and six textures from the proof to `/Game/Shamble/Level-Kit/Foliage/Linden`. Reopen the packages and check the references, all four imported levels and the trunk hulls.

Record dirty packages before placing actors. World Partition saves each new actor and its Outliner folder separately. Match their package names against the preflight inventory and save only the additions. Compare the original blossom and surrounding foliage against the backup after reload.

In Play at 34.7 m, compare automatic selection with forced LOD2 on Ultra. Trace the same shot channel through a leafy branch and the trunk. Record both hits and misses separately from the visibility study. Check Play Guard for Blueprint warnings and runtime errors.

## 22 December 2026 · Option B locked for all trees

Use Render CustomDepth Pass ON with stencil 3 for all vegetation trees, including every proof, material swap and duplicated component. Never run another Custom Depth OFF comparison. Verify the saved actors and Play separately. Preserve the approved leaf contours. Leave sway off pending cost approval.

[Isolated variant checks](../Environment/Linden/Variants/Report.md) · [Actual UE screen sizes](../Environment/Linden/Variants/Checks/UE/screen_size.json) · [Overlap](../Environment/Linden/Variants/Review.html#checks). Check the camera-facing anchor order against the side and reverse. A clean frontal shot can still hide a broad core facet at −83°. Keep the same seed, phase and anchors across levels. Compare forced meshes against automatic selection in the same native player view. Test soldier visibility before choosing a compact-tree position.

Mustafa approved the Stage 2 variants and confirmed editor availability for this installation. Check availability again before a future install.

## 22 December 2026 · Linden normals and game-camera selection

[Open the isolated proof](../Environment/Linden/Look/Review.html) and [LOD evidence](../Environment/Linden/Look/Checks/UE/screen_size.json). At the 13° lens, UE 5.9 also applies a player scale of 22.90094° / 90° in this Play setup. Using lens projection alone kept LOD0. Verify automatic selection against forced levels in lit and World Normal frames before reusing thresholds on another camera. Keep project settings fixed.

Use [the saved canopy generator](../Environment/Linden/Look/SM_Flora_Tree_Linden.blend) with Curated off for different seeds, guides or spacing until the order is rebuilt. The near and broad paintings share stem axes. Confirm the subset of stations, linear colours and normals after the FBX round trip. At import verify the authored box points after reload. A scratch trial lost the UCX when automatic generation was disabled on the base in Interchange. [Readback and limits](../Environment/Linden/Look/Report.md)

## 20 December 2026 · Industrial course checks

Run the [factory audit](../../workshop/gp20/rail/audit_works.py), [wall course test](../../workshop/gp20/rail/audit_works_beds.py) and [chimney joint test](../../workshop/gp20/rail/audit_stack_seams.py) in Blender background mode. The scripts default to the saved kits. The [projection code](../../workshop/gp20/rail/works_bond.py) also lives in the Viaduct SOURCE file. Check both wall widths, corner joins, chimney cap and rear face in [the matched Play views](../Environment/Gruenderzeit/Viaduct/WorksReview/index.html). When comparing saved actor counts, account for the one temporary close-up camera in each staged Works map.

## 20 December 2026 · Verify the animated hands after the asset import

Sample local finger translations as well as rotations. The old run changed the metacarpal positions even when the wrists were exact. Reset rifle-specific elbow and wrist translations before the SP-70 IK solve. Test unpossessed exhibits with MOVE_None and check slot 0 on the attached weapon. Compare automatic weapon LOD to forced levels in a stationary test copy. [Checks and rollback](../Character/The%20Allies/Peacekeeper/SP70_Integration/README.md)

## 20 December 2026 · Verify the large viaduct arches

Run [audit_large_arch.py](../../workshop/gp20/rail/audit_large_arch.py) in Blender 5.2.3 background mode with factory startup and Python exit code 1. It compares GAME with the binary FBXs and measures both brick finishes on eight meshes. For an alternate export append two hyphens and the kit directory. Keep the matching [bend generator](../../workshop/gp20/rail/bend.py) in sync with the SOURCE text block.

Check local brick width, height and skew at the crown, both spring lines, jambs and both radii. Review the exposed end panels separately. Reopen the two bend maps, verify all 14 affected assignments per finish, and repeat the Play sweeps. [Matched close-ups and installed gameplay](../Environment/Gruenderzeit/Viaduct/ArchReview/index.html) · [Readback and original comparison](../Environment/Gruenderzeit/Viaduct/Checks/LargeArch.json).

## 20 December 2026 · Verify brick proportions

Measure UV0 per centimetre along and around a vault. Compare the ratio as well as overlap and padding. Use an eye-level camera inside the passage for both finishes. A clean edge check alone missed the earlier 47% stretch. [Measured example](../Environment/Gruenderzeit/Viaduct/Checks/VaultBond.json).

## 20 December 2026 · Repeatable district checks

[Audit, diagnostic stills and readback](../Environment/Gruenderzeit/District/Polish/AUDIT.md). Compare native mesh contacts, FBX tangent lengths, ground coverage, effective actor materials and trim families separately. Scan all four Districts, Works pair, Bends pair and Curves. Reopen fresh packages, verify one highest directional priority and run full Play checks including the log. Retain the joint pan and walkthrough, matched views and hashes. Rebase the local post-process copy deliberately if the shared comic shader changes.

**20 December 2026 update.** [Townhouse Quarter](../Environment/Townhouse%20Quarter/index.html) is the building source. [Verify the source and its old import name](Cleanup/CleanupTownhouseQuarter.md) after an export. A save that replaces an NTFS hard link may separate the two paths. The original texture and roof tools still use the holding files. Leave the hidden links in place.

[Start here](README.md) · [Why the art changed](ART_NOTES.md) · [Visual guide](Links/ArtHandover.html)  
Practical notes for the next Codex chat · reviewed 16 December 2026

## Flag and insignia checks · 19 December 2026

The early concept had an extra star and the wing touched a star. In the [Allies V01 masters](../Insignia/Allies/V01/Source/), keep the ring at 30° intervals, count the twelve stars, and check each wingtip against its nearest point. Compare [320 px](../Insignia/Allies/V01/Review/Flag_320.png), [96 px](../Insignia/Allies/V01/Review/Insignia_96.png) and [48 px](../Insignia/Allies/V01/Review/Roundel_48.png) at actual size. Verify exported PNG colors, transparency and clear margins. These tests cover flat artwork. A game-camera test remains open. The verbatim [brief](prompts/2026-12-19_astra_allies_flag.md) is staged here because the Unreal prompt folder denied writes.

## Workshop cleanup · 20 December 2026

**GT48 follow-up, 16:32 CET.** [Use the checked reconstruction](Cleanup/CleanupGT48.md) to create independent historical cook trees, Build B and local trace copies before rerunning tests. Build A is complete. Both sets of five different packages and all published evidence remain. Keep `perf59/game/Content`. These instructions supersede earlier references to complete cook trees, a complete B build or raw traces inside gt48.

The [owner and asset guides](Cleanup/CleanupWorkshop.md) account for all 43 workshop folders and 49 loose files at 15:08 CET. [Both completed passes](Cleanup/CleanupHistory.md) reduced workshop allocation from 67.58 GB to 37.90 GB. The remaining totals include usable work. Compare relative paths and file hashes, then check script readers and standalone reimport paths before retiring a test copy. For example, the [flower projects](Cleanup/CleanupFlowers.md) share identical Content while the [GT48 builds](Cleanup/CleanupGT48.md) differ on five files. Future removals remain with the relevant chats. The inventory changed documentation only.

[Storage and recovery notes](../../workshop/gruender_library/Storage.md) cover the 19.11 GB removed. Use the current [Gründerzeit library](../Environment/Gruenderzeit/index.html) for the modular parts. Historical railway and district Stage project copies are gone. Use the saved package manifests if rebuilding a historical test. Keep raw performance traces, frozen perf59 source, project descriptors, packaged baselines and opt1. Re-export the timing tables before running old event analyses. An existing GT48 export directory no longer implies events.tsv exists.

## Gründerzeit library · 20 December 2026

**Later workshop cleanup.** Recovered 10.54 GB of working space. The packaged builds, finished turn videos and all 68 modular parts are preserved. The raw turn frames, traversal copies and scratch project content are retired. Repeating those tests requires fresh captures or restaging. Keep [the standalone reimport sources](../../workshop/gruend11/kit/), [Studio.blend](../../workshop/gstreet/Studio.blend), the installation manifests and the [remaining build inputs](../../workshop/gruender_library/Storage.md).

[Start here](../Environment/Gruenderzeit/index.html) for the four physical folders. The [directory guide](Environment/Gruenderzeit_and_GruenderStreet.md#library-layout) links the current masters. Keep the hidden links in place for absolute Unreal reimport references and older tools. They share the original files. All six Blender files opened with packed textures. Use each current SHA256.txt to verify its folder. Prior installation JSON describes the files at the time of those tests, including the retired ZIPs.

Historical packaging and gallery scripts that read old ZIPs record how prior versions were built. Do not rerun them as release instructions. Use the current Review.html files, the three isolated Proof projects and the original scripts for individual checks. See the [library verification tools](../../workshop/gruender_library/).

## Klinker dusk · 20 December 2026

The original three district examples are approved. [Klinker at dusk](../Environment/Gruenderzeit/District/Report.md#klinker-at-dusk) adds one map. Start from the saved Quarter dusk level in isolation. Match Element 0 by actor ID against daylight Klinker and save under a new map name. Verify the 264 changes separately from the 83 lit glass slots. Reload both sources and the new map, compare all 706 actors, then check the [matched player views](../Environment/Gruenderzeit/District/index.html#compare-dusk) and route results. [Verification scripts](../../workshop/viaduct/district/KD/)

## Three-phase district · 20 December 2026

[Use the installed district](Environment/Gruenderzeit_and_GruenderStreet.md#use-the-installed-district) or [look up a pivot](../Environment/Gruenderzeit/District/index.html). All 68 approved mesh types are in Unreal. The district adds the remaining 19 building and 13 street meshes. Keep the original 646 transforms together. The 441 corner placements already lift the building to the pavement. Six street surface types leave CustomDepth off. Place the remaining modules on stencil 4, plants on 3 and keep the covers and wall lamp nonblocking.

For future checks, stage with the latest Content and Config, compare all default slots and UCX counts, then reload the saved examples in a fresh process. Check the doorway, two stairs, round kerb, utility door, deck, turnout and open pane on V046. Test at the street and arch with the gameplay camera before switching to the overview. Read the [verified results and limits](../Environment/Gruenderzeit/District/Report.md) and [scripts](../../workshop/viaduct/district/). The first test looked for the overview before the map loaded. Resolve the camera in the correct Play world after loading each map.

## Viaduct and works · Phase 3 · 20 December 2026

**All 29 meshes installed.** [Choose one of five editable levels](Environment/ViaductInd.md#use-the-installed-railway-and-works). The 13 additional Phase 3 meshes reuse the installed atlas. Copy the 37 wall actors with V044–V048 so the sawtooth roofs have their approved supports. In each finish, compare the [saved placements and material slots](../Environment/Gruenderzeit/Viaduct/Installation/Works/installed.json) to the approved source. Check the unobstructed utility passage, both switch branches, correctly blocked buffers, intact roof slopes and open damaged pane. The [live checks](../Environment/Gruenderzeit/Viaduct/Installation/Works/Report.md) document all three new maps.

**Installed in UE 5.9.0 · 23:51 CET.** [Use the two new Maps levels](Environment/ViaductInd.md#use-the-installed-bridge) for the S-curve. Only its 16 mesh types belong to this rollout. Copy the Bends subfolders to carry stencil 4. When rechecking, load from disk and compare [the 67 saved actors](../Environment/Gruenderzeit/Viaduct/Installation/installed.json) in each finish, the 15 masonry overrides and the occupied road and deck in Play. Run both collision types and negative controls. Check the original file hashes before and after deployment. [Evidence, diagnostics and recovery](../Environment/Gruenderzeit/Viaduct/Installation/Report.md)

**Curved viaduct approved.** Mustafa approved both hands of the bridge, the four track curves and Klinker. Use the [bridge planner](../Environment/Gruenderzeit/Viaduct/Review.html#bridgeplan) or the [manual placement guide](Environment/ViaductInd.md#build-a-curved-viaduct) to reproduce [all 67 actors](../Environment/Gruenderzeit/Viaduct/Bends.json). Set road Z, place the entry support then its matching exit, and keep both curved guards on the dual track pivot. The short and long guards include their own offsets. At alternate interior joints, give the original portal the next track’s position and yaw. Keep full precision through position and yaw accumulation. [Check one arch](Environment/ViaductInd.md#one-arch-in-unreal) before extending a run.

The library now has 29 meshes. Use Blender collections 06 and 07 for the curved bridge masters and collision. The [Quarter and Klinker bend maps](../Environment/Gruenderzeit/Viaduct/Checks/UE_Bends.md) supplement the five approved proof maps. Verify the [imported guard profile and four corners of each mast foot](../Environment/Gruenderzeit/Viaduct/Checks/UE_BendsAlignment.json). Test each road along local Y at the exit pivot. A correctly seated portal alone cannot confirm the 450 cm vehicle envelope.

Mustafa approved the 563 cm vault and the original portal steelwork. The [assembly guide](Environment/ViaductInd.md) also covers the 15 original meshes, four approved track curves and the nine original Klinker assignments. Keep the 646 district placements separate from the [43-piece curve study](../Environment/Gruenderzeit/Viaduct/Curves.json). The [comparison slider](../Environment/Gruenderzeit/Viaduct/Review.html#klinker) uses the same camera and light for each material. The [planner](../Environment/Gruenderzeit/Viaduct/Review.html#planner) produces Unreal pivots and yaw for any starting transform on a level plane.

Use the current [SOURCE](../Environment/Gruenderzeit/Viaduct/Kit_Viaduct_SOURCE.blend) scene selector to switch between the original district, Works | Klinker and Yard | Modular curves. Each curve is a separate left or right mesh with scale 1. Rotate the 15° outlet displacement by the entry yaw before accumulating the next angle. Six matching pieces should move 1600 cm on each axis in the local entry frame. Test all rail contacts and the S return with [CurveFit](../Environment/Gruenderzeit/Viaduct/Checks/CurveFit.json) and [Unreal sweeps](../Environment/Gruenderzeit/Viaduct/Checks/UE_Additions.md). Keep the original three maps and their new neighbours in the isolated project.

Check a vehicle's upper corners against the curved soffit. Passing the crown and base dimensions alone can leave a blocked route. Use matching simple and triangle sweeps in both directions, a solid-pier control and a player walk through the recessed pier. Disable collision on staging figures at actor and component level before the [movement test](../Environment/Gruenderzeit/Viaduct/Checks/UE_Proof.md). Preserve the rail gauge across the switch, then check the separate ballast shoulders in [the scorecard](../Environment/Gruenderzeit/Viaduct/AUDIT.md).

## GründerStreet · Phase 2 · 19 December 2026

Use the [building and street guide](Environment/Gruenderzeit_and_GruenderStreet.md) for the project files, assembly coordinates, material slots and lamp settings.

Phase 2 is approved with the original lantern spike. [On 19 December](../../workshop/gstreet/approved-check/Verification.md), Mustafa confirmed the covers should stay 1.5 cm above the supporting surfaces with collision off. Keep the wall light pivot 1.5 cm above the rear plate bounds midpoint. All 177 manifest files matched and all 10 crossing runs passed again. The [isolated street proof](../Environment/Gruenderzeit/Street/Review.html) uses GroundEdge grade at 0 cm. Seat the building at Z 12 and the 400 cm corner at Unreal (−160, 160, 0). The +15 cm kerb follows the apron. [The plan](../Environment/Gruenderzeit/Street/Views/UE_Plan.png) and [placement ledger](../Environment/Gruenderzeit/Street/Placements.json) identify the actors. The isolated proof uses a comparison building and a scale figure. The district uses the complete building and project pawn. The two Blender files and 13 FBXs contain street parts only.

The [contact checks](../Environment/Gruenderzeit/Street/Checks/Surfaces_03_Evidence.json) compare phase, physical joints and bearing at the doorway. For sloped UCX boxes, quantise the base and three vectors on the same binary grid before forming the corners. The [movement test](../Environment/Gruenderzeit/Street/Checks/UE_Traversal.json) covered both directions on five paths plus 13 bearings on the rounded kerb. See [the build scripts](../../workshop/gstreet/) and [Unreal notes](../Environment/Gruenderzeit/Street/Checks/UE_Proof.md). Navigation, multiplayer, streaming and performance remain unverified. See the combined installation above.

## Gründerzeit · 19 December 2026

The approved [Phase 1 V1.1 package](../Environment/Gruenderzeit/Building/Review.html) includes a linked [editable assembly](../Environment/Gruenderzeit/Building/Kit_Gruend_SOURCE.blend) and a [triangulated shelf](../Environment/Gruenderzeit/Building/Kit_Gruend_GAME.blend). The current audits are [source run 14](../Environment/Gruenderzeit/Building/Checks/Audit_SOURCE_14.json) and [game run 13](../Environment/Gruenderzeit/Building/Checks/Audit_GAME_13.json). Run 12 precedes the [interior grip](../Environment/Gruenderzeit/Building/Checks/UE_Casement.json). Compare [locked meshes](../Environment/Gruenderzeit/Building/Checks/GripLock_GAME.json) before export. Recheck both [exported UV channels](../Environment/Gruenderzeit/Building/Checks/FBX.json) after repacking. The new ribs needed a second packing pass to restore 17 px spacing. For isolated thumbnails, record the evaluated visibility list and transparent bounds for every frame.

The 239 [original placements](../Environment/Gruenderzeit/Building/Placements.json) include a study at X 4200 cm. The [38 comparison placements](../Environment/Gruenderzeit/Building/Variants.json) use a separate map. Switch material slot 0 between MI_Kit_Gruend_QuarterBrick and MI_Kit_Gruend_Klinker. Keep glass separate. Check full-size doors independently of scaled closures. Form each rotated UCX box from a common corner and three quantized basis vectors. V1 testing caught inverted side extrusions on the sign and awning as well as diagonal corner precision errors.

The [five-map project](../Environment/Gruenderzeit/Building/Proof/GruendProof.uproject) is a viewing proof. [Eight movement tests](../Environment/Gruenderzeit/Building/Checks/UE_Traversal.json) used an isolated copy of Day with the earlier project character. See [test notes](../Environment/Gruenderzeit/Building/Checks/UE_Proof.md), [V1.1 scripts](../../workshop/gruend11/) and [V1 scripts](../../workshop/gruend/). Automated cutaway activation, navigation and performance remain unverified. The factory shares seven wall and insert types with the full corner in the installed district.

The [owner's approval](../Environment/Gruenderzeit/Building/Prompt/2026-12-19_astra_gruenderzeit_casement.md) took effect after verifying the interior grip. The [cleanup record](../Environment/Gruenderzeit/Building/Checks/Cleanup.json) lists the retired ZIPs and protected files. The review retains the matched camera images. Use the approved V1.1 files as the next baseline. The archived V1 checksums describe earlier work. For a fresh check of the approved delivery use [the manifest](../Environment/Gruenderzeit/Building/Checks/SHA256.txt).

## Character sources

**19 December 2026 · After the folder move.** Use [the asset library](README.md) to choose the subject. [Imperial Soldier](Characters/Imperial_Soldier.md) covers the independent edit and export scenes, paint masks, 88-bone rig, offline fit action and the remaining Unreal checks. For weapon holds and animated clothing use [Animation Tech Artist](../.agents/skills/animation-tech-artist/SKILL.md).

- [The Soviets → Conscript](Characters/Conscript.md) has the original CDX unit alongside one [current run kit](../Character/The%20Soviets/Conscript/Current/README.md). Use its fitted scene, paired A/B tracks and native package templates for animation.
- For a new hold, start with the actual Play weapon and [current driver](../Character/The%20Soviets/Conscript/Current/Logic/README.md). Inspect clearance, positive contact, the forearm path and the sight line separately.
- For another character, start with the actual unit’s manifest and current Unreal docs. Compare the rig and materials, then test final weapon attachment, hand contacts, clothing, locomotion and LODs on that pawn. Record what you reopened, what you observed in Play and what Mustafa approved separately. Link the evidence beside the asset. Refresh the relevant row and gallery view here after a milestone.

**Working on a vehicle?** Go to [Vehicle workflow](#vehicle-workflow) for source selection, material checks, pose comparison, Unreal import and the Play lane.

**Weapon build · 18 December 2026.** The [approved SMG plan](../Weapons/TYPE-69/Concept/Plan.md) and [actual delivery](../Weapons/TYPE-69/HANDOFF.md) keep targets separate from measured counts. Use the actual AMK9 game library for scale and [its current Unreal notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/weapons/WEAPON_AMK9.md) for attachment conventions. Check the magazine side after axis conversion. Refit the hand offsets to the current soldier. Unreal integration remains open.

The saved-file [mesh audit](../Weapons/TYPE-69/Review/Geometry.json) compares positions and UV pairs bidirectionally and checks each LOD’s contact graph. Shortening a steel wrap for the close-up left a break at LOD2 and LOD3. Extending only the simplified saddle fixed it. Repeat the check on all levels after every local change. Count split vertices as well as triangles. Hard edges cost vertices.

**SP-70 · 20 December 2026.** A nested piece can poke through a surrounding shell even when both pass the topology audit. An enlarged LOD3 render showed brass stripes through the clips. Matching the number and orientation of the radial facets restored the steel bands. Compare all [shaded levels beside their wireframes](../Weapons/SP70/Review/Levels.png), then repeat the [FBX round trip](../Weapons/SP70/Review/FBX.json) and [grip check](../Weapons/SP70/Review/Hold.json) after the correction. Reuse earlier views only when their triangle positions, normals, UVs and paint are unchanged.

**SMG correction · 18 December 2026.** The previous pose rolled the SMG 111° to clear the sleeve. Collision checks passed even though the hold was upside down. Reject that setup. Check orientation and clearance independently. Test [magazine centres across each LOD](../Weapons/TYPE-69/Review/Orientation.json) for forward curvature with no vertical travel. Compare the equipped basis with the known-good AMK-9 and project the sights, grip and guard onto the reference up axis. The [corrected hold](../Weapons/TYPE-69/Review/Upright.json) has 0° relative roll. Reposition the copied arms and hand targets around the correctly oriented prop.

A single frame can miss sleeve clipping. Check that the source action is evaluated and use the actual posed body and hands at every level. The [corrected Run 05 A study](../Weapons/TYPE-69/Review/Pose.md) clears the two-handed sequence over 659 samples. Other stances and engine attachment still need verification.

## Which copy to trust

| Location | Role |
|---|---|
| `D:\ChetGTP\outputs\AGENTS.md` | Project-wide decisions, gameplay camera, palette and installation rules. Read before art work. |
| [Flower_Rollout source](../Environment/Flower_Rollout/Flora_Kit_V2_SOURCE.blend) · [game](../Environment/Flower_Rollout/Flora_Kit_V2_GAME.blend) · [FBXs](../Environment/Flower_Rollout/FBX/) | Current V2 meshes with the approved flower data. Under `/Game/Shamble/Level-Kit/Foliage/` the meshes stayed in `UrbanFlora/Meshes`. Slot 0 uses `UrbanFloraV2/Materials/MI_Flora_Petals`. Keep `M_Flora_Cards_Masked` on the leaf slot. Fallen petals have only one slot. |
| [StreetProps](../Environment/StreetProps/) | Installed in `/Game/Shamble/Level-Kit/Props/StreetProps`. The earlier isolated test is still useful for measured import results. |
| [Quarter_UE](../Environment/Quarter_UE/) | Current delivery source. The two large libraries are [structure and roof](../Environment/Quarter_UE/Townhouse_Quarter_Roof.blend) and [kit and foliage](../Environment/Quarter_UE/Townhouse_Quarter_Vined_Moss.blend). Check which owns a mesh before exporting. The track and slide railing have their own Blender files. |
| [FBX](../Environment/Quarter_UE/FBX/) · [Textures](../Environment/Quarter_UE/Textures/) · [Recipes](../Environment/Quarter_UE/Recipes/) | Stable import files and placement data. Keep names, pivots, UVs and collision unless the brief changes them. The original open windows take priority over same-named alternatives in the roof library. |
| `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` | Live game. Read [docs](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/README.md), [folder rules](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/FOLDERS.md), [level notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/LEVEL_DESIGN_01.md) and [recent changes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md). Content is rooted at `/Game/Shamble`. Use the actual asset path when an older page disagrees. |
| [Workshop](../../workshop/) | Build and test history. Scripts may hardcode a private project, old directory, input hash or one-time export. Inspect before reusing. Never point an old batch job at production by default. |
| [Output docs](./) versus [Unreal placement library](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/index.html) | This packet passes context between chats. The Unreal guides are for placing pieces and choosing settings. Keep links between them. |

In the 14 December Quarter snapshot 89 source FBXs correspond by name to 54 Townhouse meshes, 34 foliage meshes and one `SM_Kit_BrickRubble` in `Level-Kit/Rubble/Meshes`. Counts will change. Earlier audits and stage-specific hashes describe their own dates. For instance the older [base audit](../Environment/Quarter_UE/Audit.html) predates the [door](../Environment/Quarter_UE/Audit_Openings.html), [roof](../Environment/Quarter_UE/Audit_Roof.html), [decal](../Environment/Quarter_UE/Decals/Review.html) and [leaf-knot](../Environment/Quarter_UE/Foliage_Audit.html) revisions. Use each newer page for its subject. The [file snapshot](checks/README.md) can flag later edits without opening either editor.

## Gym locations

Use [the level guide](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/LEVEL_DESIGN_01.md) and [Gym map](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/level_design_01/gym_map_2026-12-15.png) for `Lvl_Design_01`. The old opening chooser still illustrates movement, but its shelf coordinates predate the rearrangement. [Map 01](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/MAP01.md) is a separate blockout. Confirm which level a request concerns.

| Museum row Y in cm | Find here |
|---:|---|
| −1500 | Plain walls, windows and doors |
| −2600 | Balconies, both slide Blueprints, railing and cut corners |
| −3700 | Pilasters, loose shutters, slide parts, original ruins and rubble |
| −4800 | Roofs, valleys, narrow house and deck |
| −5900 | Vines, Urban Flora, scatter and swag proofs A and B |
| −6900 | Street furniture and painted leaves and clumps |
| −7800 | Plaster and brick-mark decals laid flat |

For an assembled check use E7 at (−5600, 7000) for the street or E6 at (−6000, 4800) for the brick options. E4 at (−7600, 7000) shows the older ruins. Use the [Stage 2 six-bay run](../Environment/Quarter_Damage/Review.html) for the approved damage shapes. When placing from the Museum, copying a known actor preserves its component settings. Verify custom depth and stencil on the actual copy. Expect street props 1, plants 3 and Townhouse kit 4.

## A practical pass

1. **Define the boundary.** Identify the pieces and properties the latest brief allows. Distinguish a source revision, separate proof, Unreal installation and level placement. Honour a stage stop, time checkpoint or capture cap for the job that specifies it. Past approvals belong to their own tasks.
2. **Freeze the baseline.** Inspect the current files, dependencies and owner edits. Take the baseline from the same world location. Before an in-place revision, put affected originals in a verified ZIP under `_archive`. Build and test in a copy. Keep unrelated work intact.
3. **Prove the smallest useful difference.** Start with one affected piece and a repeated assembly. Change one variable per comparison. Use a matched wall, camera, scale, light, exposure, grade and framing. At 1× inspect silhouette and gameplay first. At 3× inspect the same pixels. A closer camera answers a different question.
4. **Inspect the failure cases.** Check front, oblique, grazing and inside views. Standard four turns are 64°, 154°, 244° and 334°. Include stacked storeys, returns, tops and undersides. Compare sun and shade, ink on and a clean geometry view. Check against a 1.80 m redcoat. For palette work check the other teams too.
5. **Verify the saved result.** Reopen the actual file, round-trip changed exports, compare bounds, contact pivot, visible triangles, normals, slot order, every UV channel the material reads, vertex colours and collision. Compare lightmaps on their own. An extra UV can encode a direction or ID, so a packing test alone is insufficient. Check all affected variants. Test real entrances, navigation and visibility in Unreal where required. A render does not prove traversal. Report measured, visually checked and still untested items separately.
6. **Hand it over.** Give the page or sheet first and the paths, settings, costs and one clear limitation next. For a proof, preserve the baseline and stop. For a rollout verify the full affected family on disk, including placements or overrides where relevant. Report the Blender version actually used. Most recent environment deliveries used Blender 5.2.3 LTS and Unreal 5.9.0.

## Conscript run checks · 20 December 2026

[Run 20](../Character/The%20Soviets/Conscript/Current/README.md) is installed. On a disposable copy, rebuild [logic](../Character/The%20Soviets/Conscript/Current/Logic/README.md), [mesh](../Character/The%20Soviets/Conscript/Current/Mesh/README.md) and [clips](../Character/The%20Soviets/Conscript/Current/Clips/README.md) in order. Change a single control once to prove an edit survives export. Compare effective graphs and defaults on cold reopen. Prove matching runtime results separately.

Use the [17 input schedules](../Character/The%20Soviets/Conscript/Current/Checks/Inputs.json) with the actual pawn. Confirm which weapon selected the carry after spawning. Match the first driver time before comparing idle or crouch. Inspect stop and restart after a turn, delayed rise, blocked rise, tap, moving and stationary aim, and the fractional release. Follow a fixed patch of the sole and both ends of the weapon. Record bone, morph, weapon and capsule changes separately.

After an installed revision, retain one editable kit, compact checks and the implementation guide. Use bounded scratch space. Capture ordinary poses as transforms and weights, stream geometry for the intervals that need surface checks and retire temporary projects after a clean independent rebuild. Keep the approved live recovery procedure separate. See [Conscript storage and revision policy](Characters/Conscript.md).

## Camera and Unreal checks

Use the [camera table](../AGENTS.md) exactly. Perspective, vertical sensor fit, square pixels, zero roll, 1920 × 1080, vertical FOV 13°. Camera 24.5 m above and 34.7 m behind the feet. Aim 4.5 m ahead at 1.2 m high. This gives about 30.73° down. A 1.80 m figure is about 169 px tall. An engine log can show about 22.9° horizontal FOV at 16:9. Never substitute 13° horizontal.

- For engine evidence follow [HOW_TO_MEASURE.md](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HOW_TO_MEASURE.md) and its [capture tools](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/tools/). Check rendering after streaming settles. The first roof shelf image was soft during streaming. Compare resident mips before blaming the source paint.
- Keep the camera and grade fixed. Capture settled frames with `HighResShot 1920x1080`. During the turn use normal `Screenshot` and the following tick’s camera pose. Check the real Play viewport dimensions first. One attempt produced 1684 × 550 even though the stills were 1080p. A private window layout achieved true 1920 × 1080. Never copy those editor preferences to the owner’s project.
- Record colour, scene depth, custom depth and custom stencil for the same frame. The project’s EXR reader uses camera-to-surface distances in metres. Half-float precision here is coarse compared with a 3 cm brick. Use geometry checks for exact placement. Restore temporary capture variables and window settings. Use a fresh output directory.
- Verify the feet against a known floor before a capture. In an [earlier foliage investigation](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/FOLIAGE_POPPING.md) a trace above a doorway put the soldier 3 m too high. Those doorway measurements were withdrawn. Painted foliage also had a distance cutoff while the placed meshes stayed visible. When something pops, check the placement method and the visibility distance as well as the material.
- Kit walls normally write stencil 4, characters 2, vegetation 3. Raised brick instances leave Custom Depth off so the wall supplies stencil 4. Check the placed component as well as the asset. Four foliage actors previously had 0 while the shelf was correct. Vision shade is a separate debugging overlay, off by default per the later [vision notes](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/VISION.md). Record the state if lighting looks different.

**Before a live installation**, follow [the project rules](../AGENTS.md). Respect an explicit editor hold until released. If unsure whether the Unreal Assistant is working in the editor, ask Mustafa and wait. A previous job’s clearance is historical. Use a separate copy for preparation. Read dirty packages first. Load only the intended clean targets fresh from disk. If a target has unsaved work, protect it. Recheck the dirty list before saving. Save only the explicit changed packages. During the six-mesh leaf-knot rollout a reload marked 22 dependent actor packages dirty. Only the six meshes were saved. Never save or discard unrelated work to make the list empty.

Reopen or read back the delivered packages, compare the affected files and check that protected ones stayed intact. For an installation add a dated **Astra** entry at the top of [Unreal’s changelog](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md), listing every asset and setting changed. Update the [placement hub](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/Placement_Guides/README.md) when a tool changes. A documentation-only job in outputs does not need an Unreal edit.

## Environment checks

[See what the six skill upgrades caught](checks/Environment-skill.md). Start from the failure in the brief, choose the relevant [skill checks](../.agents/skills/environment-tech-artist/SKILL.md) and preserve a known faulty example. Run the same measurement on a corrected sample. Keep missing evidence visible. The 16 December tests used saved Unreal frames and Blender 5.2.3 LTS.

## Prove a rollout

The petal update is a useful worked example. The three proof plants established the look. Finding every affected mesh and preserving the rest required different tests.

1. **Find the family before editing.** Compare the brief, [mesh inventory](../Environment/Flower_Rollout/Checks/mesh_inventory.json), material use and actual head geometry. Beyond the ten named examples, the inventory revealed `ParkHedge_2m`, `Pot_HerbStone`, `Scatter_BlossomGrass` and `Scatter_FallenPetals`. The last has two complete flowers among twelve loose petals. The six older V1 ground meshes were outside the V2 set. For narrower briefs flag extra candidates separately.
2. **State what may change.** Here UV2 carries local coordinates. UV3 and UV4 encode contour normal, type and variation. Keep that choice consistent on every corner of a head through each LOD. Compare positions, original UV0 and UV1, normals, wind colours, section order, screen thresholds and hulls before and after. Match the [FBX records](../Environment/Flower_Rollout/Checks/mesh_fbx.json) to [Unreal source and rendered geometry](../Environment/Flower_Rollout/Checks/Geometry_UE59.json) after reopening. This job covered 38 mesh levels, 145,434 triangle corners per pass and eight hulls.
3. **Resolve the manual reviews.** [Each Blender audit](../Environment/Flower_Rollout/Checks/mesh_scorecard.md) reported 27 passes, 33 reviews and zero failures. Compare mount pivots to the originals, including their offsets. Test each hanging sprig from its attachment to its free tip. The lowest vertex can be the moving end. Static fallen petals need no sway. Check retained hulls against the brief.
4. **Rehearse the save.** The original V2 rebuild needed actor updates. The later petal pass needed none. A direct reimport dirtied 22 actors during rehearsal. The [approved install](../Environment/Flower_Rollout/Checks/Installed.json) replaced 14 packages and added three. [Readback](../Environment/Flower_Rollout/Checks/Audit.json) showed clean dirty lists at both ends. All 51 actor and label packages, the level and the six original textures stayed unchanged. Compare against the actual starting list even when it is nonempty.
5. **Separate appearance from performance.** Compare the [matched turn](../Environment/Flower_Rollout/Review.html#motion) before making a motion claim. Across 50 frames and 8.76° of yaw, seven rose centres showed a peak brightness step of 0.83 → 0.85 on a 255 scale. The [95th percentile change in fine detail](../Environment/Flower_Rollout/Checks/Turn.json) rose from 1.585 to 2.323. Watch the fine tips on playback. This covers one short turn.

| D3D12 SM6 maximum representative instructions | Pixel | Vertex | Samplers |
|---|---:|---:|---:|
| [Original opaque](../Environment/Flower_Rollout/Checks/Shader.json) | 206 | 153 | 4 |
| [Fixed proof](../Environment/Flower_Rollout/Checks/ProofShader.json) | 305 | 163 | 5 |
| [Varied production petals](../Environment/Flower_Rollout/Checks/Shader.json) | 367 | 163 | 5 |

No triangles were added. The new shader still costs more instructions. The automatic sample count misses custom gradient lookups. Report GPU time separately when measured. Keep visual approval, verified installation and runtime performance as separate findings.

## Vehicle workflow

**16 December 2026** · [Appearance](ART_NOTES.md#vehicle-appearance) · [Visual guide](Links/ArtHandover.html#vehicles) · [Footprint comparison](checks/Leaper-contacts.html)

Choose the section for the brief. For a paint correction, keep the rig, mesh, UVs and cameras fixed. For an import diagnosis, start with the actual exported copy and importer report. Respect the owner’s stop point.

### 1 · Identify the source and freeze the comparison

- **Leaper.** [SOURCE](../Vehicles/The%20Soviets/Leaper/Leaper_SOURCE.blend) carries the proof cameras and assigned action. [GAME](../Vehicles/The%20Soviets/Leaper/Leaper_GAME.blend) opens in bind with that action retained but unassigned. Both keep IK. Blender 4.3.2 saved the Stage 2 files. The Unreal Assistant later exported a copy of GAME with Blender 5.2.3. Compare [checksums](../Vehicles/The%20Soviets/Leaper/Checks/SHA256SUMS.txt) before resaving. Archive affected originals and verify the archive.
- **Scale.** Measure the full rest mesh, then separately measure ground contacts. Leaper LOD0 is 501.25 × 749.99 × 445.50 cm. Its feet span 408.66 × 650 cm. The 382 cm height belongs to the blockout. [Hornet](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/HORNET.md) grew by 1.5× after the artwork fit. Its imported bounds are 305.13 × 100.80 × 305.60 cm including the aerial, axle 63.15 cm above ground.
- **Proof.** Check pivots, clearance and silhouette in grey. Keep artwork alignment separate from the [gameplay camera](#camera-and-unreal-checks). Save a matched front and side with the soldier before adding paint. For an existing asset, reuse the accepted camera and crop.

### 2 · Follow the colour through the saved material

| Route | Verify on the mesh |
|---|---|
| Adjustable team colour | Decode BC and the team input from sRGB once. In linear RGB use `BC × lerp(white, FactionPrimary, ID.r)`. ID.g is roughness, ID.b metallic and ART.r ambient occlusion. Keep masks linear. Hornet uses ART.g for halftone and ART.b for glints. Leaper leaves those channels unused. |
| Fixed Soviet preview | [Soviets_Albedo + ORM + N](../Vehicles/The%20Soviets/Leaper/Paint.md) already includes the tint. A second multiply darkens the red. Compare against the live route before compression. Keep the chips and steel neutral. |
| Both | Convert the Blender +Y normal for Unreal once. Check relief in grazing light. Keep the game’s ink and cel bands in the post-process. Check the actual texture cap and loaded mip first. The reports show 4096 for Leaper and 2048 for Hornet from 4096 masters. |

### 3 · Reproduce a pose before judging the solver

Use a copy of SOURCE in Pose Position. Scrub [A_Leaper_PoseProof](../Vehicles/The%20Soviets/Leaper/Animation.md) at 24 fps. Key the four `ik_foot_*` controls. Read contact at the **head** of each `leg_*_tip`. Its tail extends below ground. For chassis motion with planted feet move `body` independently of `root`.

**The height-only test missed a wrong pose.** With X and Y left at rest, Unreal reached the supplied targets with zero reported error. The joints still differed by 24.1° in the air and 16.6° at landing. Restoring the original foot positions reduced the largest difference on the tested poses to 0.0001° ([Unreal §11](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/LEAPER.md)).

| Frame | Front-left solved tip X, Y, Z in Blender cm | What to compare |
|---|---|---|
| 1 · Stand | 204.33, 325.00, 0.00 | Set the baseline and check all four sides. |
| 33 · Air | 245.42, 412.52, 120.42 | The foot moved 96.69 cm across the ground plane as well as rising. |
| 49 · Land | 229.40, 378.41, 0.00 | Same height as frame 1, but 59.00 cm farther out in the plane. |
| 65 · Recover | 204.33, 325.00, 0.00 | The stance closes only after landing. |

These are rounded **solved tips** from the [review diagram](../Vehicles/The%20Soviets/Leaper/Leaper_Review.html). [Rig.json](../Vehicles/The%20Soviets/Leaper/Rig.json) records sampled heights and angles. For a solver test, read target heads at source precision, solved heads, root and body transforms from the evaluated scene in one named space. Compare joint rotations as well as target error. The [existing reader](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/tools/leaper_1215/read_proof_frames.py) shows which data the Unreal Assistant extracted.

- **Travel.** Frames 65–129 walk and 145–177 turn. Frame 417 ends 92 cm forward and 20° turned. For a loop, check closure after accounting for intended travel. In the Unreal implementation the actor carries travel. Applying the Blender root travel as well would double it.
- **Stance.** Track each planted tip against its touchdown position in world space, including between keys. In this proof, front right and rear left hold at 65–97 and 145–161. The opposite pair hold at 97–129 and 161–177. Log maximum slide and penetration per foot and interval.
- **Clearance.** The 417 whole frames checked IK tracking on both rigs. [Two Stage 2 LOD0 poses](../Vehicles/The%20Soviets/Leaper/Checks/KneePoses.json) checked specific interfaces, including a 5.71 mm minimum gap at full bend. Unreal §15 reproduced that gap at the fold limit. The 833-sample sweep belongs to Stage 1. When geometry or motion changes, check affected LODs through the movement and sample near contacts more densely. Report the exact coverage.

### 4 · Check a pilot import when requested

1. Start with the intended rig and LOD0 from a duplicate of GAME. Use the [Blender setup](../Vehicles/The%20Soviets/Leaper/Mesh_and_Unreal.md) alongside the [actual Unreal 5.9 import](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/LEAPER.md). Keep animation and leaf bones off for this base mesh. Retain all 29 named nodes, including 14 non-deforming ones. A deform-only export can remove necessary controls.
2. Compare the entire parent list and reference pose. A first import produced 30 nodes because `RIG_Leaper` became a parent. With this importer, renaming the **armature object** to `Armature` in memory on the export copy produced one `root` and 29 nodes. Leave the saved rig and bone names intact.
3. Check +X forward, left and right, bind and ground height. In this pipeline Blender metres became Unreal centimetres via `(100x, −100y, 100z)`. The front-left rest control is (204.33, −325, 0) cm. All 29 positions agreed within 0.0001 cm, yet root scale was 100 on Leaper and 1 on Hornet. Measure the size and offset of a known attachment independently. Check the latest decision (Q49) before proposing a reimport.
4. Force each level at the same camera. Compare slots, skeleton, contacts, holes, shading and silhouette, then test automatic switches in motion. Leaper LOD0 has 17,212 Blender vertices and 65,608 Unreal render vertices after seam splits. Compare triangles separately.

| Asset and report | Bones | Triangles · LOD0 / 1 / 2 / 3 | Inspect first |
|---|---:|---|---|
| [Leaper](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/LEAPER.md) | 29 | 31,876 / 15,984 / 7,124 / 2,800 | [Four levels](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/leaper/leaper_lod0_to_lod3.jpg). Watch hull detail at LOD2 and the roundness of the knees at LOD3. |
| [Hornet](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/HORNET.md) · [project state](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/blob/78e5d0f822a33c4a241777e32a8d285b8cfb90e2/docs/STATE.md) | 6 | 17,728 / 8,900 / 3,996 / 1,452 | Include the unweighted marker. Check the tyre silhouette, axle, print and chosen level at the gameplay camera. |

### 5 · Test the ground and hand over the result

**Drive the same lane both ways.** In Lvl_Design_01 use `Vehicles/Leaper/Lane`. [Play measurements §15](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/LEAPER.md) showed at most 0.06 cm slide on the tested flat runs. At 6 m/s the [rubble](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Vehicles/leaper/leaper_p2_rubble.jpg) gave 6.37 cm north and 7.23 cm south. At 5 m/s the entire lane stayed within 0.69 cm. Record speed, direction, terrain, stance and joint limits. The speed choice remains with Mustafa (Q46).

**Check what the next chat can open.** Verify the destination mount and file sizes before asking for another archive. Test extraction and hashes from the receiving side where possible. If a preview is session-bound or a ZIP cannot be read, send the handoff, relevant guides, rig measurements, review HTML and referenced stills separately. That is enough for review. A fresh geometry or animation audit needs the matching source files.

**Record the boundary.** Give the date, exact file or revision, tool version, test coverage, result and unresolved decision. Separate Blender evidence, Unreal import, Play measurements and owner approval. A later successful import supersedes an old “pending” line for that step alone. [Project reports at 78e5d0f](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/tree/78e5d0f822a33c4a241777e32a8d285b8cfb90e2/docs/unreal-project/) document this snapshot. Check newer local records before editing.

## Townhouse numbers worth keeping close

- **Contact grid.** 400 cm bay, 350 cm storey, 40 cm wall. The outside bottom-left pivot is independent of projections. In Unreal local +X runs along the wall, +Y faces out and −Y goes inside. Blender XYZ becomes X, −Y, Z. Negate Blender Z rotation for yaw. Recipe files are already converted. Start runs 40 cm from the outer corner. The two test houses in the design level were raised 1 cm to stop the ground slab fighting the floor. Keep the recipe’s relative dimensions.
- **Pilasters.** Joint pivot 26 cm to the left seen from the street. Widths 52 / 38 / 52 cm at base, square shaft and capital. The foot ends at 59 cm. The top-storey capital spans Z 310–350. The doorway’s shorter version has shaft Z 59–215 and capital Z 215–255. Preserve the 35 cm stone rhythm.
- **Corner and roof.** The cut replaces the core, two pilasters and one bay on each side. Its two 200 cm returns and diagonal meet the next full bays. Use the cut slab. At wall top H, the crown is H + 250, flat tile base H + 222, deck and chimney base H + 230. Use NarrowEnd and NarrowMid for House A. Inside elbows need Inner, ValleyWest and ValleySouth. Check the [placement table](../Environment/Quarter_UE/PLACEMENT.md) for exact rotations.
- **Atlas contract.** The generic 4096² target in AGENTS is for new work. Preserve the shipped 8192² `T_Kit_Quarter` at about 5.04 texels/cm on walls, the 4096² roof atlas, and the 4096² plaster decal atlas at 4.8 texels/cm. Plaster decal RGB and coverage are on the left. The right half carries a brick mask in alpha. The independent small wear atlas is 1024². Use sRGB for colour and keep separate masks linear.
- **Import.** Scale 1, scene conversion on, Force Front XAxis off, authored normals and tangents, no mesh combining, Nanite off for this kit. UV0 colour, UV1 lightmaps. Preserve supplied charts. The tested UE 5.9 importer needed Auto Generate Collision and One Convex Hull per UCX on meshes with UCX. Count hulls after import. Keep generation off for collision-free decoration and loose shutters.
- **Brick tool.** `/Game/Shamble/Proofs/Brick/Variety/BP_RaisedBricks` targets `SM_Kit_Wall_Brick`. Amount 8, Depth 3 cm, Seed 17. On a zero-yaw wall the brick skin is Y −0.8. For r = 0…16, centres are Z = 43.75 + 17.5r cm. Even rows use X 40…360 by 40 and odd rows X 20…380 by 40. Changing Amount preserves existing picks. After moving a wall or changing its material, nudge Amount and return it to refresh. Windows and doors need exclusions for openings and trim. Corners need separate face grids with edge checks.
- **Foliage.** Under `/Game/Shamble/Level-Kit/Foliage/Materials` use `M_Fol_Edge` and its Ivy, Moss, VinedMoss, Leaf and MossClump instances. Keep both original atlas alphas for coverage. The `_Edge` textures store colour and edge distance. The retired `M_Fol_Ivy` and `M_Fol_VinedMoss` are retained. The leaf-knot pass raised the 16-placement LOD0 estimate from 18,119 to 30,164 triangles if all are visible. This does not measure GPU time, overdraw or shadow cost.

## Damage Stage 3

Only start on request. The [approved Stage 2 project](../Environment/Quarter_Damage/Quarter_Damage.blend) is the baseline. Keep the [blockout](../Environment/Quarter_Damage_Blockout/) and the existing production ruins recoverable. The old review images can still show the earlier corner remnants. The [later patch pass](../Environment/Quarter_UE/Decals/Review.html) refreshed copied brick backgrounds while preserving the original break paint. Inspect the present atlas before regenerating anything.

1. Reopen [the Stage 2 review](../Environment/Quarter_Damage/Review.html). Reproduce the six-bay control with overlays hidden. Use `SM_Kit_Wall_` plus these suffixes from left to right.

   | X in cm | 0 | 400 | 800 | 1200 | 1600 | 2000 |
   |---|---|---|---|---|---|---|
   | Bay | Brick | TransitionR | Brick_Ruined | Window_Ruined | TransitionL | Window |

2. Preserve the four painted shapes. [Brick exports](../Environment/Quarter_Damage/Proof/FBX/) and [plaster exports](../Environment/Quarter_Damage/Proof/Plaster/) share filenames. Keep finishes in separate namespaces until a production naming plan is agreed. Slot 0 uses `M_Kit_Quarter`. Slot 1 uses the [damage atlas](../Environment/Quarter_Damage/Proof/Textures/T_Kit_QuarterDamage.png). Do not substitute the clean wear proof or a mortar option across the set.
3. The twelve remaining surfaces belong to two damaged walls, six broken stone ends (left and right cornice, floor band and plinth), one broken corner pillar and three overlays (crack, exposed brick, rubble skirt). The loose rubble pile was a suggestion only.
4. Review J1 at X 400 and J3 at X 1200 from both sides, in sun and shade, at 1× and 3×. Follow the joints over all five joins. The 24 m run needs a wider canvas to show everything at the same projection. Keep the native 1080p crop too.
5. The previous Blender pass checked 34 compatible pairings, 101 UCX boxes across the set and 67 in the run. The crown shortfall reached 25 cm. No box should stand above its masonry or bridge a hole. Keep the jagged silhouette, the 3,000-triangle ceiling and the non-climbable intent. Verify collision, navigation, mips, grade and cost in Unreal before claiming an engine pass. Vault height is unset.

## Optimization · 20 December 2026 · Stage 1

Read [the evidence and procedure](Optimization/README.md). Compare originals before judging any candidate. Record AC, clocks, temperature and exits. Keep 60 real seconds warm-up and 180 measured separate from fixed simulation windows. The [stock control](../Performance/Stage1_2026-12-20/Fault/README.md) supersedes the earlier open shutdown diagnosis. Preserve the later ownership merge. No new live installation authorised.

## 48-character ownership · 19 December 2026 · Installed

The [optimization log and test instructions](Performance/GT48_Optimization.md) identify the five updated Blueprints, installation time, saved before and after runs and the remaining 48-client test.

[One local connection and 47 proxies](../Performance/GT48/Report.md) exposed missing client services after possession. Test the local human controller directly, because PlayerState can arrive later. Check the actual camera pose, HUD, listener, aim line, server log and tick counts. Repeat [synchronised actions](../Performance/GT48/ownership.json) using world-time steps. Keep the 48-client test open. Mustafa subsequently approved the [installed merge](../Performance/GT48/Installation/Report.md) and retirement of the trial. Preserve the active WeaponClass and identify the equipped TYPE-69 by attachment to the owning soldier at HandGrip_R. The Gym also contains an unheld gun. Verify both, transfer control back and forth after five seconds, and check one active HUD, camera, aim line and listener. Compare saved hashes and re-open the installed graphs before Play. Use variable time separately to measure cost.

## UE 5.9 profiling · 19 December 2026 · Isolated study

Use the [UE 5.9 performance standards](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/PERFORMANCE_AND_UE59_STANDARDS.md) for the current plan. Read the [capture inventory](../Performance/UE59_48/2026-12-19/Evidence.md) alongside the [flame graphs](../Performance/UE59_48/2026-12-19/Review.html). Compare solo, stationary and moving under the same trace options. Separate active work from waits. Movement and animation led the moving game thread. The SeeThrough transition spike was measured in the Gym. The project script guard passed, but 13 lighter packaged processes returned 777003. Investigate shutdown in isolation before using new timings for acceptance. Keep the 48-local-actor fixture separate from the proposed dedicated workload. [Saved game files matched the original hashes](../Performance/UE59_48/2026-12-19/data/protection.json). Live optimisations, C++, plugins, renderer changes and the network harness await separate decisions.

## GroundEdge · 19 December 2026 · Installed

**20 December 2026 · Single GroundEdge kit.** All 65 import paths resolve directly under [GroundEdge](../Environment/GroundEdge/README.md). [Only the ribbon and crater socket](../Environment/GroundEdge/Checks/Reimport.json) needed an update to source index 0. Check the actual Unreal source paths and imported MD5, compare the [kit hashes](../Environment/GroundEdge/Checks/SHA256.txt), then reopen the saved packages before retiring any junction. Remove the junction itself without recursing through it. Keep the 19 December deployment evidence as historical records. [Cleanup history](Cleanup/CleanupGroundEdge.md).

**Second pass installed · 19 December 2026.** Use `/Game/Shamble/Maps/L_GroundIntegration_Test` and the [production guide](../Environment/GroundEdge/Guides/Register.md). The [live UE 5.9 load](../Environment/GroundEdge/Checks/Live_UE59.json) covers four maps, 144 GroundEdge Gym actors and 129 reusable assets. The [file audit](../Environment/GroundEdge/Checks/Installed.json) covers the project content and configuration. The complete pre-pass ZIP and retired proof packages are under `Environment/_archive/2026-12-19_GroundEdge`. Keep proof helpers outside the game. The replacement socket supports the Gym and Tools map. Check hard and soft references before retiring any helper.

Use [two aligned RVT volumes](../Environment/GroundEdge/Guides/SurfaceNotes.md) for surface and world height. The Landscape uses eight native HeightLerp calls and the spline road uses two. Grade the supporting surface before drawing [the road](../Environment/GroundEdge/Guides/SplineRoads.md). Its ribbon writes to RVT and publishes PCG guides, leaving Landscape paint intact. For [scatter](../Environment/GroundEdge/Guides/Placement.md), tag blocking footprints `PCG_Exclude`, serialize the PCG Landscape cache including weights and wait for cleanup to finish before regeneration. Measure both generated transforms and actual collision in Play. Verify the quantized crater cut with and without the crater mesh, then test the character at both speeds.

[Six routes](../Environment/GroundEdge/Checks/routes.json) passed in the gameplay copy. [The 1080p profile](../Environment/GroundEdge/Guides/Performance.md) measured 2,419 ISM placements. The 48 local characters reached 17.68 ms p95 on the game thread. A packaged network session with moving players on the intended minimum laptop and navigation checks remain open.

**Earlier installation.** The second pass replaced proof references on 28 Gym actors and three Tools actors before moving 13 helpers and maps outside the game. The [recovery guide](../Environment/GroundEdge/Guides/Recovery.md) locates the earlier proofs and game snapshots.

### Earlier standalone handoff · 18 December 2026

**Revision 02 · 18 December 2026.** Preserve the Fable 5.2 standard of a +15 cm kerb and +12 cm sidewalk with 3 cm showing. The original shared atlas still fits [all 24 adjusted loose-stone UV charts](../Environment/GroundEdge/Source/Reference/Checks/mesh_sett_fit.json). Verify scatter size at scale 1.0 before applying random placement variation. A passing wrap test missed a broad 4 m diagonal pattern. Check the [four-metre correlation in Play](../Environment/GroundEdge/Source/Reference/Checks/ColourAndTurf.json) and compare the long field and flower plates. Dual scale turf is enabled only on the two field instances. The three-layer road branch stays fixed. Use the [current terrain comparisons](../Environment/GroundEdge/Review.html#lawn-day) and [protected artwork record](../Environment/GroundEdge/Source/Reference/Checks/Preservation.json). The [revised brief](../Environment/GroundEdge/Prompt/2026-12-18_astra_ground_edge_polish.md) remains with the kit. Earlier standalone shots can be recovered from [the consolidation ZIP](../Environment/GroundEdge/Guides/Recovery.md).

Use the [mesh table](../Environment/GroundEdge/Source/Reference/Checks/mesh_audit.csv) and [surface table](../Environment/GroundEdge/Source/Reference/Checks/Surfaces.csv). The 400 cm ground maps wrap at 5.12 px/cm. Keep ink in HIM.G. A rotated kerb end cap landed inside a neighbouring island during packing. Check rectangle containment and overlap across the entire shared atlas on saved triangles, even if individual meshes pass. [Final UV and collision checks](../Environment/GroundEdge/Source/Reference/Checks/mesh_geometry.json).

The recessed crater needs the surface and its collision cut out to a 98 cm radius. Keep simple collision on the crater. Its 33 convex hulls smooth the sides to at most 28.29°. [Contact profile](../Environment/GroundEdge/Source/Reference/Checks/Contacts.json). Ray hits alone do not verify movement. Use the flat decal on uncut ground. The 19 December request authorised the migration. Keep the original proof intact.

Wait for the Play camera to reach the saved pose and check the viewport before capture. Verify shader compilation on the target RHI in addition to reopening material graphs. A saved graph initially failed on the reserved HLSL word `line`. Preserve the blue crater rim mask and keep the opening clear. The [original brief](../Environment/GroundEdge/Prompt/2026-12-18_astra_ground_edge.md) describes the standalone proof, now retired. Use the [current route checks](../Environment/GroundEdge/Checks/routes.json).

## Street props · 14 December 2026

[The placement guide](../Environment/StreetProps/PLACEMENT.md) gives the pivots, cable points and two import paths. Use [the workshop](../../workshop/street/) for editable build methods. The three geometry modules feed iron.py, unwrap.py, bake.py and build.py. Inspect the scripts before reuse. Preserve a revision separately. The packaged source contains the editable profiles and previews.

The 14 props share about 120.19 m² of faces. At 5 px/cm that would need more than 30 million occupied texels. The single 4096² layout has 74.254% coverage and no overlaps. It prioritises paper and amber panes. Check the areas before promising uniform density. Adjacent mating caps on the rail and bench needed a separate coplanar face test because a bounding volume tree missed parallel contacts. Repeat [the geometry check](../../workshop/street/check_geometry.py) on the saved triangulation.

UE 5.9 reloaded all 34 hulls, 17 slots, four textures and both material graphs in a clean commandlet process. Use [the verified package list](../Environment/StreetProps/Checks/StreetProps_UE59.json). The [project changelog](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md) records the Unreal Assistant’s installation on 15 December. All 20 package hashes matched on 16 December. See [E7 in Play](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LevelDesign/level_design_01/gym_play_E7_dressed_front.jpg) for placement. A still leaves motion, navigation, traversal and frame cost open.

## Where the useful code lives

These are references for inspecting the method. The `Lab`, `Readback` and `Verify` trees are disposable tests. Do not copy their Content or settings wholesale.

| Job | Starting points |
|---|---|
| Petal variation | [Angle assignment](../../workshop/bloom/mesh/angles.py) · [Geometry verification](../../workshop/bloom/check/verify.py) · [Detail checks](../../workshop/bloom/check/details.py) · [Motion measurement](../../workshop/bloom/measure.py) |
| Urban flora V2 | [Stems and petals](../../workshop/florav2/flowers.py) · [Wall plants](../../workshop/florav2/mounted.py) · [Courtyard](../../workshop/florav2/nursery.py) · [Masks](../../workshop/florav2/art/cards.py) · [Assembly](../../workshop/florav2/construct.py) · [Geometry audit](../../workshop/florav2/check/audit.py) · [Fit](../../workshop/florav2/fit/verify.py) · [FBX](../../workshop/florav2/export/export.py) · [Final isolated import](../../workshop/florav2/ue_final/CheckPackage.ps1) |
| Urban flora V1 | [Mesh profiles](../../workshop/flora/garden.py) · [Botanical masters](../../workshop/flora/art/botany.py) · [Card cuts and layout](../../workshop/flora/pack.py) · [Native LOD export](../../workshop/flora/export/export.py) · [Fit](../../workshop/flora/fit/verify.py) · [QA](../../workshop/flora/check/run.ps1) · [UE settings](../../workshop/flora/ue/check.py) |
| Roof and openings | [Geometry](../../workshop/openings/form.py) · [Roof placements](../../workshop/quarter_finish/placement3.py) · [Slider assembly](../../workshop/quarter_slide/assemble.py) |
| Brick and weathering | [Original painter](../../workshop/repeat_ink.py) · [Projection](../../workshop/verify/transfer.py) · [Plaster removal](../../workshop/quarter_patches/clean/stage.py) · [Joint UV correction](../../workshop/brick_fidelity/joint/wrap.py) |
| New brick tool | [Blueprint](../../workshop/brick_variety/make.py) · [Grid graph](../../workshop/brick_variety/lay.dsl) · [Saved controls](../../workshop/brick_variety/extended.json) · [Motion measurements](../../workshop/brick_variety/play/Viewport1_motion.json) · [Mark extraction](../../workshop/brick_variety/bakeproof.py) |
| Foliage | [Parent material](../../workshop/foliage_edge/parent.py) · [Leaf placement](../../workshop/foliage_edge/knot/model/design.py) · [Deployment checks](../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/Checks.json) |
| Damage | [Piece contract](../../workshop/quarter_damage02/contract.py) · [Surface projection](../../workshop/quarter_damage02/bake.py) · [Collision checks](../../workshop/quarter_damage02/ucx_validate.py) |

## Keep the next handover short

When a decision changes, update the status row first. Check the visible caption in [the gallery](Links/ArtHandover.html) and any older note that might send the next chat to an obsolete source. Keep a dated older view if it helps explain the change. Verify the copyable chat starter matches the README.

A useful milestone entry answers four questions in a few lines. What did the owner see or approve? Which files actually changed? Which comparison would expose a repeat of the mistake? What still needs to be tested? Link the saved evidence and identify the environment it came from. A screenshot from a rehearsal can look identical to one from the live project.

## Earlier installation records

**Petal proof · 15 December 2026.** The [three copies](../_holding/2026-12-20_Environment/Flower_Proof/README.md) preserve UV0, lightmaps, normals and wind colours. The material reads extra UV2–4 data on every LOD. It cannot simply be assigned to the original meshes. The [nine-level readback](../_holding/2026-12-20_Environment/Flower_Proof/Checks/Geometry_UE59.json) checks 32,838 corners per pass. During a cold load a 2048² mask can temporarily report 32² and text actors can have 128 cm placeholder extents. Check asset registry dimensions first, then verify the actual size and label bounds after reloading from disk. [Compare motion](../_holding/2026-12-20_Environment/Flower_Proof/Review.html#motion) before promising small strokes are stable.

The [original proof staging log](../_holding/2026-12-20_Environment/Flower_Proof/Checks/Shelf_readback.json) belongs to a separate copy. The live level never received those three extra samples or their labels.

**Production petals · 15 December 2026.** [Read the installed result](../Environment/Flower_Rollout/README.md) and [shader counts](../Environment/Flower_Rollout/Checks/Shader.json). Preserve the current [14 FBXs](../Environment/Flower_Rollout/FBX/) and all three extra UV channels. Check the [rotation ledger](../Environment/Flower_Rollout/Checks/mesh_heads.json) against UE source and render data on every LOD. Confirm identical angular choices and mirror flags within each head. The nearest pairs have opposite handedness. A direct FBX reimport marked 22 actors dirty in rehearsal. The [verified package reload](../../workshop/bloom/ue/swap.py) kept the editor clean. Rehearse on a copy, read dirty packages first, refresh only the clean target meshes, compare actor hashes and check the saved result in a fresh copy. The scripts use this job’s exact source hashes. Never rerun them blindly.

**Urban flora V2 installation · 15 December 2026.** [Saved package list and PIE evidence](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Astra/UrbanFloraV2.md). Use the existing UrbanFlora/Meshes paths for these 14 meshes. Keep the six shared scatter paints and references intact. The V2 material and texture path is UrbanFloraV2. The original source-only ZIP uses a separate namespace for its meshes.

Use [a disk copy](../../workshop/florav2/installation/stage.py) to compare saved actor state with the live editor before a replacement. Loaded mesh packages can be locked on Windows. The successful update used [Unreal reimport](../../workshop/florav2/installation/importer.py) of the audited FBXs, plus native packages only for new assets. Actor duplication required a full editor during rehearsal. Use RenderOffScreen and leave rendering enabled for that step. A commandlet sufficed to verify a second fresh copy of the saved 38 levels and all 145,434 triangle corners per pass. The 20 affected actor files carry the new bounds. Twelve museum descriptions, the two extra samples and their labels were saved too. Dirty lists were empty before and after the install. [Saved checks](../../workshop/florav2/installation/verify_result.json) · [Geometry](../../workshop/florav2/installation/samples_final/final_corner_check.json) · [Pre-install backup](../_archive/UrbanFlora_PreInstallV2_20261215.zip). The earlier SeeThrough index warnings remain separate.

**Urban flora V2 before the petal pass · 15 December 2026.** Inspect every hero in front, three-quarter and side views. Check the three heights of the tree and the silhouettes in [the guide](../Environment/UrbanFlora_V2/Audit.html#pieces). Use the [new readback](../Environment/UrbanFlora_V2/Checks/UrbanFloraV2_UE59.json) for the batch with window box Z −71 to +24 cm. The final isolated project is workshop/florav2/ue_final. The earlier ue folder covers the shorter trail. Rebuild only in a fresh staging area. Before export check each opaque chart across all simultaneous meshes, each reused cutout within itself and each mesh’s entire UV1 separately. The material density figures include small solid-colour swatches. Compare the same FBX corners to both source and render data on a fresh process. V2 has 38 levels and eight hulls, with PCG assignment verified for both new scatters. Only the twelve heroes need three levels. [Review flags and runtime limitations](../Environment/UrbanFlora_V2/Checks/Review.md).

For Urban Flora V1 use the [saved readback](../Environment/UrbanFlora/Checks/UrbanFlora_UE59.json) and [scorecard](../Environment/UrbanFlora/Checks/Review.md). Match the FBX LODGroup to the asset name and keep UCX outside that group. Import colour as Replace, preserve normals and tangents, and compare both the source and render buffers after reopening. Per-sprig roots are the correct wind test on hanging plants. Check each atlas separately across all concurrent pieces. Keep the same UVs between mutually exclusive levels where possible. A passed transient PCG selector is evidence of assignment only. This delivery used a disposable project and two shader targets. The Gym retains six V1 scatter meshes. The twelve original hero paths now contain V2. Avoid reimporting the V1 package over them.

For a new review, the opening chooser shows useful interactive controls. The damage page shows joints and collision. The brick guide compares matched frames with a location toggle. Reuse those patterns when they help someone decide. Keep labels short, include actual sizes and pivots, offer full-resolution links and identify which views came from Blender or Play.
