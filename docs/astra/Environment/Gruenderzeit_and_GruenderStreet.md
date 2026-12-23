> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Environment\Gruenderzeit_and_GruenderStreet.md`, last changed on the PC on 20 December 2026 at 19:49 (Amsterdam time) and copied here on 23 December 2026 at 01:30. Word for word below this note. The PC's file is the master. Which links work from GitHub: see the note on top of [README.md](../README.md).

# Gründerzeit building and GründerStreet pavement

## 20 December 2026 · 19:43 CET · Astra · Industrial brickwork installed

[Short bay comparison](../../Environment/Gruenderzeit/Viaduct/WorksReview/index.html#wall) · [Assembly guide](ViaductInd.md) · [360 cm export](../../Environment/Gruenderzeit/Building/FBX/SM_Kit_Gruend_Upper_WindowPediment_BrickTrim_360.fbx)

The 29th building mesh is the 360 cm window bay. Place it at X scale 1. Its existing insert keeps X scale 0.9 and local offset (118.8, 0, 80). Use the 400 cm bay and the regular insert on the longer runs. The 400 cm BrickTrim window and matching corner have updated UVs for both brick finishes.

## Installed 20 December 2026 · Street signs and factory joints

[Open the comparison and video](../../Environment/Gruenderzeit/District/Polish/Review.html) · [Settings, actor IDs and directions](../../Environment/Gruenderzeit/District/Polish/AUDIT.md). Copy **District** recursively plus **Street names** for 652 entries. Search **N001** or **N002** and edit StreetName in Details. Choose PlateMaterial for stone or enamel. Keep P127 clear. Use E121–E161 and V044–V048 together for the factory. Never alternate stone and BrickTrim bays within one facade. Separate different families with a full-width party-wall pilaster. Preserve the signed corner scales and Z 700 eaves. Older rollout totals are historical.

**Approved 19 December 2026 · Installed 20 December 2026 · Blender 5.2.3 LTS and Unreal Engine 5.9.0**

[Art handover](../README.md) · [Building catalogue](../../Environment/Gruenderzeit/Building/Review.html) · [Street catalogue](../../Environment/Gruenderzeit/Street/Review.html) · [Assembly plan](../../Environment/Gruenderzeit/Street/Views/UE_Plan.png)

## Library layout

**20 December 2026.** [Open the Gründerzeit library](../../Environment/Gruenderzeit/index.html). Each phase has one working set. Open SOURCE to edit an assembly and GAME to inspect the triangulated masters. Keep the matching FBX, Textures and Proof directories together.

| Folder | Contents |
|---|---|
| [Building](../../Environment/Gruenderzeit/Building/) | The approved V1.1 corner and courtyard, 29 meshes, both brick finishes, damage and trim options. |
| [Street](../../Environment/Gruenderzeit/Street/) | All 13 paving and furniture pieces including both covers and the original lamp tip. |
| [Viaduct](../../Environment/Gruenderzeit/Viaduct/) | All 29 railway and factory pieces. Straight and curved components, single and dual tracks, portals and both finishes. |
| [District](../../Environment/Gruenderzeit/District/index.html) | The four installed examples, comparison controls and searchable placements. |

The old backups were checked against this set. Only superseded copies and earlier check reports were retired. Original comparisons and installation records remain available. Hidden NTFS junctions preserve old source paths for Unreal reimports. Do not copy their contents as additional kits. The Unreal Content Browser paths are unchanged.

## Use the installed district

In **ShambleFrontlinesUnreal → Content → Shamble → Maps**, open `L_Gruender_District` for Quarter daylight, `L_Gruender_District_Klinker` for dark brick, `L_Gruender_District_Dusk` for lit Quarter or `L_Gruender_District_Klinker_Dusk` for dark brick under the same lights. Right-click **District Overview** in the Outliner and choose **Pilot**. Stop piloting and press **Play** to start at the shop with the project soldier. The camera only takes over when selected.

[Compare both bricks and find a piece on the plan](../../Environment/Gruenderzeit/District/index.html) · [Original concept](../../Environment/Gruenderzeit/District/Concept.png) · [Live installation and checks](../../Environment/Gruenderzeit/District/Report.md)

![Quarter district in Unreal](../../Environment/Gruenderzeit/District/Quarter_Wide.png)

1. **Copy the assembly.** Stop Play and select the contents of the **District** folder including all subfolders and the **Street names** folder. Copy and paste the selection as one group to preserve relative positions. The [652 source transforms](../../Environment/Gruenderzeit/District/Placements.json) already include the single 12 cm lift under the corner building. The 213 building pieces include the courtyard and cupola P191. The 348 street pieces include the 228 original placements and E001–E120 extending the cobbled yard.
2. **Keep the factory together.** Select the 41 wall, insert and return actors E121–E161 from **District → Factory** along with V044–V048 from **District → Viaduct**. The other V actors form the arcade and rail equipment. The [railway guide](ViaductInd.md#use-the-installed-railway-and-works) covers the turnout and the curved alternatives.
3. **Choose the finish.** For Klinker change Element 0 on all 213 building and 41 factory actors to `MI_Kit_Gruend_Klinker`. On V001–V007, V032–V033 and V044–V048 use `MI_Kit_Viaduct_Klinker`. Restore `MI_Kit_Gruend_QuarterBrick` and `M_Kit_Viaduct` respectively for Quarter. Leave the street and all Element 1 glass alone. Both dusk levels keep all 83 warm glass assignments. [Compare both dusk finishes](../../Environment/Gruenderzeit/District/index.html#compare-dusk) or see [the fourth level checks](../../Environment/Gruenderzeit/District/Report.md#klinker-at-dusk).
4. **Copy the optional details separately.** The top-level **Dressing** folder holds planting, courtyard grates and four contact wires. Keep the lights, surround, camera and player start in the example if the destination has its own setup. For dusk, warm glass and light pools are separate. See [settings](../../Environment/Gruenderzeit/District/Report.md#setting-and-lighting).
5. **Find the masters.** Look under `/Game/Shamble/Level-Kit/Structures/Gruenderzeit` for 26 building meshes, `Props/GruenderStreet` for 13 street meshes and `Structures/Viaduct` for 29 rail and industrial meshes. The intact district uses 52 types. The damaged upper wall and alternate plain brick trim are available beside the installed building parts. The 14 curved parts have their own examples.

## Earlier isolated proof projects

Open [GStreetProof.uproject](../../Environment/Gruenderzeit/Street/Proof/GStreetProof.uproject) to inspect the approved street against the earlier shop staging. The five-map building study and this street viewer are retained for comparisons.

![The approved street corner in daylight](../../Environment/Gruenderzeit/Street/Views/UE_Daylight.png)

## What was made

| Kit | Contents | Files |
|---|---|---|
| Phase 1 · Gründerzeit V1.1 | 29 meshes for the corner building, shopfronts, upper bays, balcony, stair, floors, courtyard, mansard, chimney and copper cupola. Includes the approved breach and both brick finishes. | [Editable assembly](../../Environment/Gruenderzeit/Building/Kit_Gruend_SOURCE.blend) · [Game masters](../../Environment/Gruenderzeit/Building/Kit_Gruend_GAME.blend) · [FBXs](../../Environment/Gruenderzeit/Building/FBX/) · [Textures](../../Environment/Gruenderzeit/Building/Textures/) |
| Phase 2 · GründerStreet | 13 meshes comprising six road and pavement pieces, three lanterns, café board, bin, manhole and cellar grate. The last two ship separately. | [Editable assembly](../../Environment/Gruenderzeit/Street/Kit_GStreet_SOURCE.blend) · [Game masters](../../Environment/Gruenderzeit/Street/Kit_GStreet_GAME.blend) · [FBXs](../../Environment/Gruenderzeit/Street/FBX/) · [Textures](../../Environment/Gruenderzeit/Street/Textures/) |

The revised tower has a taller copper dome, ribbing, lantern arcade and spire above a stone drum aligned to the mansard. The stair has a lighter rail and brass details. The shared casement now puts the grip indoors across all 47 placements. The installed district pairs the tower with the approved 563 cm vault and original portals.

## View or edit the assets

1. **Explore the building.** Open [GruendProof.uproject](../../Environment/Gruenderzeit/Building/Proof/GruendProof.uproject). In `/Game/Gruend/Proof`, open `L_Gruend_Variants` for both brick treatments or `L_Gruend_Cutaway` for the exposed ground floor and stair. The cutaway is staged. This proof includes no automatic occupancy system.
2. **Check lighting.** In the street project, switch between `L_GStreet_Day`, `L_GStreet_Dusk` and `L_GStreet_Uninked` under `/Game/GStreet/Proof`. Pilot `Camera_Game` at 1920 × 1080. The figure, comparison building, extra lights and backdrop are staging. The compact viewer omits the gameplay pawn used for movement tests.
3. **Edit in Blender.** Work in a copy of SOURCE. The assembled instances share mesh data. Editing a shared mesh changes all its copies. Make an independent mesh copy first for a one-off variation. The street SOURCE leaves the building plot open. GAME contains the triangulated masters with applied transforms and matching UCX hulls.
4. **Reuse a piece.** Each FBX carries a single render mesh and its applicable collision. In a separate test project, use import scale 1, scene conversion on and Force Front XAxis off. Import the normals and tangents, use full precision UVs, preserve UV0 for paint and UV1 for lightmaps, and enable Auto Generate Collision only for files with authored hulls in this UE 5.9 import path. Use one convex hull per UCX. Compare the resulting hulls with the [installed inventory](../../Environment/Gruenderzeit/District/Report.md#mesh-inventory-and-import-settings). Keep arches clear and the wall lamp and thin covers collision-free.
5. **Connect the atlas.** Use sRGB for base colour, linear masks for ORM and DirectX normals with Flip Green off. ORM stores ambient occlusion, roughness and metallic in red, green and blue. The FBX folder contains geometry. For the authored shaders and texture settings, inspect the proof project's Materials and Textures folders.

## Assemble the corner

Use centimetres. **Set the road and pavement origins to Z 0. Lift the complete building by 12 cm once.** The pavement mesh already includes the +12 cm deck and +15 cm kerb. A second 12 cm lift on the pavement creates a step at the doorway.

Use the [combined placement list](../../Environment/Gruenderzeit/Street/Placements.json) to reproduce all 441 actors. Its 213 building and courtyard records already include the lift. The other 228 records are street pieces. The [building-only list](../../Environment/Gruenderzeit/Building/Placements.json) starts at zero and includes a separate study row. When adapting that list, omit the `Study` group and add 12 cm to each remaining Z coordinate. Do not mix the two recipes.

| ID in the combined list | Piece | Unreal XYZ, cm | Yaw |
|---|---|---:|---:|
| P001 | Ground chamfer | 0, 0, 12 | 0° |
| P060 / P127 | Upper chamfers | 0, 0, 362 / 712 | 0° |
| P191 | Cupola | 0, 0, 1062 | 0° |
| P058 / P126 | Stair flights | 350, −585, 12 / 362 | 0° |
| S001 | Pavement chamfer | −160, 160, 0 | 0° |
| S002 | Front drain bay | 240, 160, 0 | 0° |
| S009 | West drain return | −160, −640, 0 | +90° |
| S013 | Rounded corner | −160, −2040, 0 | +90° |
| S091 / S103 | Adjacent cobble tiles | −160 / 240, 560, 0 | 0° |
| S205 | Blank signpost | −107, −256, 12 | 0° |
| S206 | Slim lantern | 345, 106, 12 | 0° |
| S214 | Wall lamp | 817, 5.45, 244 | +90° |
| S217 | Café board | 710, 49, 12 | +10° |
| S220 | Iron bin | −97, −369, 12 | +76° |
| S223 | Round manhole | 255, 336, 0 | −13° |
| S226 | Cellar grate | 573, 61, 12 | 0° |

- Straight bays run along local +X. The room or pavement interior is +Y in Blender. Negate Y and yaw once when converting Blender coordinates to Unreal. The table and JSON files already use Unreal coordinates.
- Repeat walls every 400 cm with 40 cm depth and 350 cm between floors. The roof connects on the same grid. The decorative cupola extends beyond it. Use the recorded scale for the closing bays and paired inserts.
- Repeat cobbles every 400 cm without rotating the pattern. Carry the road under kerb turns. Omit a second GroundEdge kerb there. The road skirt ends at −20 cm and the lifted wall skirts finish at −3 cm.
- Place the furniture and standing lanterns on the +12 cm deck. Mount the wall lamp with local +X facing away from the wall. The approved pivot is 1.5 cm above the rear plate's bounding midpoint. The two cover types sit 1.5 cm proud visually and have no collision. Keep both offsets and the original 1.3 cm lantern spike.

## Switch finishes and lighting

**Brick.** In the building proof, assign `MI_Kit_Gruend_QuarterBrick` for the default 20 courses per storey or `MI_Kit_Gruend_Klinker` for 28 courses. Change material slot 0 only. Leave the glass slot alone. The plain and pediment BrickTrim bays add pilasters and dentils. Both keep the same grid. See [both finishes](../../Environment/Gruenderzeit/Building/Views/UE_Variants_SideBySide.png) and the [variant placements](../../Environment/Gruenderzeit/Building/Variants.json).

**Windows.** Fit `Upper_WindowInsert` with the cream bar facing the street and brass grip facing the room. A straight pediment bay takes the insert at local (132, 0, 80) cm. Use the [inside and outside comparison](../../Environment/Gruenderzeit/Building/Views/Blender_Casement.png) to check orientation. Remove the separate shop glass insert for an open arch.

**Dusk.** Keep `M_Kit_GStreet` on slot 0. On the three lanterns, switch slot 1 from `M_Kit_GStreet_LanternGlass` to `MI_Kit_GStreet_LanternGlass_Dusk`. The dusk instance uses Amber 5.4. Separate proof lights create the pools on the paving. The building uses `MI_Kit_Gruend_Glass_Dusk` at Amber 0.85. Compare [dusk](../../Environment/Gruenderzeit/Street/Views/UE_Dusk.png) with [uninked daylight](../../Environment/Gruenderzeit/Street/Views/UE_Uninked.png).

## Checks to repeat after an edit

- For the installed district, repeat the [live checks](../../Environment/Gruenderzeit/District/Report.md#verification-on-20-december-2026). Every map passed 40 street and stair probes, seven rail and utility lanes, 12 arch clearance tests and seven rail obstruction controls. These were collision probes in Play. The earlier movement runs below used isolated projects.

- Verify the doorway and both turns at the gameplay camera. The [building audit](../../Environment/Gruenderzeit/Building/AUDIT.md) records eight movement runs in the zero-height building test. The [street audit](../../Environment/Gruenderzeit/Street/AUDIT.md) covers the raised approach.
- The [19 December recheck](../../../workshop/gstreet/approved-check/Verification.md) reproduced the approved three views pixel for pixel. All 320 direct joins and ten movement runs passed. The 3,492 swept segments reached a maximum slope of 35.54° against the 40° limit.
- Watch the [slow camera turn](../../Environment/Gruenderzeit/Street/Views/UE_Daylight_Turn.mp4) for a slight sparkle on the fine lantern tip. The owner retained that silhouette. Preserve it in future revisions.
- These tests cover the saved assets and specific routes. Navigation, simultaneous online use, streaming and the runtime cost of a full street remain open. The [game-thread optimization](../Performance/GT48_Optimization.md) was tested on a separate workload.
