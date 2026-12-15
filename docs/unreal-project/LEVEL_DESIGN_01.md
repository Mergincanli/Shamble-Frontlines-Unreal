# Lvl_Design_01: the design level

Made 13 December 2026 by the Unreal Assistant (Claude). Asset: `/Game/Shamble/Maps/Lvl_Design_01`.
Units are centimetres unless a line says metres. "Test level" means `Lvl_ThirdPerson`; its contents are in [LEVEL_NOTES.md](LEVEL_NOTES.md).

**Mustafa calls this level the Gym.** On 15 December 2026 it was put in order into zones: the museum, the wall gallery, the vehicle spot and the camera test houses. Start with [The Gym layout](#the-gym-layout-15-december-2026). The old shelf positions further down are superseded by it.

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The level file | `Content/Shamble/Maps/Lvl_Design_01.umap` | **14 Dec 2026 00:42** |
| The level's actors | `Content/__ExternalActors__/Shamble/Maps/Lvl_Design_01/` (370 files before the additions below) | Vision test actors at **14 Dec 2026 20:42**; `PPV_Vision` at **21:05**; Hornet test actors at **22:15** (`Hornet_Test` again at **22:29**); 2 at **14 Dec 2026 14:27** (`House_A` and `House_B`, raised 1 cm), 285 at **14 Dec 2026 01:03** (the 263 new shelf and house actors, plus 24 older actors whose mesh was reimported), 82 at **14 Dec 2026 00:33** (the folder move), 1 at 13 Dec 2026 21:23 |
| The Outliner folders | `Content/__ExternalObjects__/Shamble/Maps/Lvl_Design_01/` (22 files) | 19 at **13 Dec 2026 21:23**, 1 at **13 Dec 2026 22:42**, 1 at **13 Dec 2026 23:48** (`Targets`), 1 at **14 Dec 2026 01:03** (`Houses`) |
| The kit assets | `Content/Shamble/Level-Kit/` | see the table in [LEVEL_NOTES.md](LEVEL_NOTES.md): 44 Townhouse meshes, all 34 foliage meshes and `T_Kit_Ivy` at **14 Dec 2026 01:00**, `T_Kit_QuarterRoof` at **14 Dec 2026 16:04** |
| The two kit materials | `Content/Shamble/Level-Kit/Structures/Townhouse/Materials/` | `M_Kit_Quarter` and `M_Kit_QuarterRoof` at **14 Dec 2026 14:27** (`Variation Hue (turns)` 0) |

**Rule: compare these dates with the files first. Look again only at what changed, then update the date here.**

## How the level was made

- **From the test level as a template** (New Level From Template), then everything not wanted was deleted. The level setup is therefore the test level's own: World Partition with streaming off, One File Per Actor, Outliner folders saved with the level, no HLOD layers, Game Mode override `BP_ThirdPersonGameMode`.
- **Why not an empty level:** the level tool's World Partition level comes with streaming on and two HLOD layer assets, and streaming cannot be switched off from script. That first attempt was deleted again.
- **The test level was not changed.** Its files carry the same dates as before.
- **Reload after making a level this way.** Right after creation, Play held only the actors made since (20 of 70 meshes, no floor) and the soldier fell. After loading the level again from disk, Play was complete.

## The Gym layout (15 December 2026)

![The Gym, top-down map](level_design_01/gym_map_2026-12-15.png)

Put in order on 15 December 2026, from Mustafa's request. The camera test houses, the weapon range, the vision dummies and the example townhouse kept their positions. The scripts are in `docs/tools/gym_1215/`.

| Zone | Where (cm) | Outliner folder | What |
| --- | --- | --- | --- |
| **Museum** | x −7600 to 5900, y −7800 to −800 | `Museum/Kit`, `Foliage`, `UrbanFlora`, `StreetProps`, `Props`, `Decals`, `Labels`, `Signs` | Every placeable asset, one row per category. Each category has a sign; each item has a label with its name, what it is and its size. This is the old shelf, rearranged and completed |
| **Wall gallery** | x −7600 to −3000, y 1500 to 7800 | `Gallery/E1_...` to `E7_...` | Walls put together, decals used on walls, the brick variety walls, a street front dressed with flora and street props |
| **Vehicles** | x −2400 to −200, y 2850 to 6460 | `Vehicles/Hornet` | The Hornet test, moved as one group by (+2300, +5000), next to House A |
| **Camera test houses** | x 470 to 5950, y 2650 to 6330 | `Houses`, `Houses/HouseB_*`, `Targets/Vision` | House A and House B with the see-through and vision tests. Unchanged |
| **Weapon range** | (760, 250) and (1450, 380) | `Targets` | `Target_Near_8m` and `Target_Far_15m`, near the Player Start. Unchanged |
| **Example townhouse** | x 4090 to 5950, y −380 to 280 | `Example/...` | The house from `Lvl_ThirdPerson`. Unchanged |
| **Signs** | one per zone | `Signs` | Text Render signs, size 70 to 110, editor only |

All labels and signs are editor-only Text Render actors (Hidden In Game and Is Editor Only Actor on), like the old labels. Play shows none of them.

### The museum

[Urban flora V2](level_design_01/UrbanFloraV2.md) replaced the twelve hero designs on 15 December. The blossom grass and fallen petals are beside the tree. E7 uses the same updated meshes.

Rows run along x from x = −7600. Each row's front edge is at the y given below, and its pieces stand behind that edge (toward −y). Each label lies flat 1.4 m in front of its piece, and each category sign 4.2 m in front of the category's first piece.

| Row (front y) | Categories, left to right |
| --- | --- |
| −1500 | Walls: plain, window and door bays (13) |
| −2600 | Walls: straight balconies (6, `Balcony_Railing`, the two sliding-balcony Blueprints `BP_Kit_BalconySliding` and `_Plaster`) · the cut corner (8 walls, `FloorSlab_Cut`) |
| −3700 | Structure: corners, pilasters, slab, shutters, the two slide parts (10) · ruins and rubble (4) · props and weapons (`SM_SupplyCrateStack_Merged`, `SM_AMK9`) |
| −4800 | Roofs: edges and corners (6) · valleys, narrow house, deck (6) |
| −5900 | Foliage: kit moss and vines (7) · urban flora: wall plants, pots, trees (12) · urban flora scatter (8) · foliage proofs (`SM_Fol_Moss_Swag_A`, `_B`) |
| −6900 | Street props (14) · painted foliage: the 27 meshes of the Foliage Types (`SM_Fol_Leaf_01` to `16`, `SM_Fol_MossClump_01` to `11`) |
| −7800 | Decals, flat on the floor: torn plaster (30, `MI_Kit_Quarter_<ID>`) · brick marks (8, `MI_Kit_Mark_<ID>`) |

**Labels.** `Label_<asset>`, size 18. They give:
- the asset name;
- what it is, taken from Astra's PLACEMENT and audit files where she gives it;
- the size in cm, W × D × H.

**New in the museum on 15 December:**
- the 14 street props and 20 urban flora pieces, including the two new blossom scatters,
- the 27 painted-foliage meshes and the rifle mesh;
- the two sliding-balcony Blueprints and their two slide parts;
- the two vine-start proofs, which were on the shelf without labels;
- the 30 torn-plaster decals and 8 brick marks.

**Copy from the museum, never from the Content Browser.** A copy keeps the stencil:
- kit: 4;
- kit foliage, urban flora and painted foliage: 3;
- street props, the crate stack and the rifle: 1.

**Settings of the new pieces.**
- **Urban flora:** collision BlockAll for the pots, the planter and the tree, NoCollision for the rest, as Astra's table gives.
- **Street props:** BlockAll, except the wall lamp and the chain (NoCollision).
- **Facing:** wall plants and the wall lamp are turned +90° so they face +y like the walls.
- **Decals:** in the museum they point down at the floor, at their printed size, with Fade Screen Size 0. On walls they are used as in the gallery.

**Not in the museum:**
- the characters;
- the Hornet (in Vehicles);
- the LevelPrototyping template meshes;
- the crate stack's separate parts and bake sources;
- the half-timbered kits, which are not imported.

### The wall gallery

All walls face +y, the side the default camera looks from. Each example has a sign in front saying what it shows.

| Example | Front-left corner | What |
| --- | --- | --- |
| E1 Brick front | (−7600, 2400) | `WindowOpen`, `DoorOpen`, `WindowOpen`, with `Pilaster_Ground` on each joint |
| E2 Plaster front with torn plaster | (−5900, 2400) | A brick bay, then `WindowClosed_Plaster`, `DoorOpen_Plaster` and `WindowOpen_Plaster`, with pilasters between the plaster bays. Decals as Astra's decal PLACEMENT.md places them:<br>• J2 on the brick-to-plaster seam (400, −0.8, 175);<br>• S1 at the plinth, bottom 35;<br>• I1, an island beside the window;<br>• BL2 and T2 at corners;<br>• H2 under the cornice, top 332.5;<br>• C1, low exposed brick. |
| E3 The cut corner | (−3900, 2400) | As on House B: `CutCorner_DoorOpen` at (0, 0), the front bay at x 440, the side bay at (0, −840) yaw 90, `CornerCore` at x 840 |
| E5 Two storeys | (−7600, 4800) | Below: `DoorOpen_Columns` and `WindowBare`. Above, at 350: `BalconyOpen` (8 higher) and `WindowOpen`. `Pilaster_Ground` then `_Middle` on the joint; two `FloorSlab` at 330 |
| E6 Brick variety | (−6000, 4800) | The three brick proof walls ([BRICK_PROOF.md](BRICK_PROOF.md)), moved here from y 3307. Then a fourth bay in `MI_Kit_Quarter_Clean` with marks 01 (from the cornice), 02 (from the plinth), 07 (on a mortar bed) and 04, sized from Astra's brick variety guide |
| E4 Ruins | (−7600, 7000) | `Ruin_BrokenTop`, `Ruin_HalfHeight`, `Ruin_Corner`, `BrickRubble` |
| E7 Dressed street front | (−5600, 7000) | Three plaster bays with pilasters, dressed as UrbanFlora's and StreetProps' PLACEMENT.md say:<br>• on the wall: window boxes at wall + (200, 0, 72) yaw 90; the climbing rose at the door (44, 23.5, 0) yaw 90; the wall lamp on a pilaster at 277; the hanging basket at 260; the cornice garland;<br>• on the pavement: a bench, two bollards with the chain (left link at (5, 0, 70)), a gooseneck lamp, a hydrant, the blossom tree in its grate (grate bottom at −12), a planter, pots and an overgrown patch. |

### The vehicle spot

The Hornet test moved as one group by (+2300, +5000): same layout, same facing (+y), now next to House A. In Play the soldier gets in with E there. [HORNET.md](HORNET.md) gives the new positions.

| Actor | Now | Before |
| --- | --- | --- |
| `Hornet_Test` | (−1200, 3000) | (−3500, −2000) |
| `Hornet_Dummy_5m`, `_15m`, `_25m`, `_35m` | (−950, 3433), (−888, 4467), (−1461, 5486), (−2282, 6329) | (−3250, −1567), (−3188, −533), (−3761, 486), (−4582, 1329) |
| `Hornet_Curb_15cm`, `Hornet_Step_55cm` | (−400, 4000), (−400, 5000) | (−2700, −1000), (−2700, 0) |

### Out of date elsewhere

- **Astra's openings guide** (`Quarter_Opening_Choices/Openings.html`) still sends readers to the old shelf rows (y −2200, −3000, −3800, −4600). The museum rows above replace them.
- **"The shelf" and "The new shelf rows" below** give the positions before 15 December.

**Pictures:**
- [gym_map_2026-12-15.png](level_design_01/gym_map_2026-12-15.png): the map above.
- [gym_museum_top.jpg](level_design_01/gym_museum_top.jpg): the museum from above, in the editor. Screen up is +x, right is +y.
- [gym_gallery_E2_plaster_decals.jpg](level_design_01/gym_gallery_E2_plaster_decals.jpg): E2 with its decals, in the editor.
- [gym_gallery_E7_overview.jpg](level_design_01/gym_gallery_E7_overview.jpg): the gallery and the vehicle spot behind E7, in the editor.
- [gym_play_E7_dressed_front.jpg](level_design_01/gym_play_E7_dressed_front.jpg): E7 in Play from the default camera, with the ink on the new pieces.

## What is in the level

369 actors before 15 December 2026 (106 before the Quarter kit update of 14 December 2026). On 15 December: 61 shelf pieces and their labels were moved into the museum, 3 brick proof walls into the gallery and 7 Hornet actors to the vehicle spot. About 300 actors were added: 102 museum items, 104 labels, 23 museum and gallery signs, 6 zone signs and 61 gallery pieces and decals. Count again before trusting a total. Added before that:
- **14 December 2026, 20:42:** the six vision test actors in `Targets/Vision`.
- **20:54:** `PPV_Vision` in `Look`.
- **22:30:** the seven Hornet test actors in `Targets/Hornet`.
- **23:40:** the see-through actor `SeeThrough` in `Houses`, 14 grey test steps in `Houses/HouseB_StairsTest`, and two room boxes and two inner walls in `Houses/HouseB_RoomsTest`.
- Another chat may have added more: count again before trusting a total.

| Outliner folder | Actors |
| --- | --- |
| `Houses` | `House_A` and `House_B`, two empty actors, with 66 and 115 kit pieces attached. See "The two test houses". Also `SeeThrough` (a `BP_SeeThrough`, added 14 Dec 2026, 23:40, for [SEE_THROUGH.md](SEE_THROUGH.md)): every see-through value is on it. In Play it hides slab `B038` (no collision) as the stairwell; in the editor House B is unchanged |
| `Houses/HouseB_StairsTest` | Added 14 Dec 2026, 23:40, for [SEE_THROUGH.md](SEE_THROUGH.md): `TEST_HouseB_Step_01` to `_14`, engine cubes in `MI_Test_Grey`. Each step is 25 cm high, 29 cm deep and 400 cm wide. They run along House B's right wall, house-local x 834 to 1240, y −840 to −440, from the ground floor up to 350 cm. They stand in front of window `B019` |
| `Houses/HouseB_RoomsTest` | Added 14 Dec 2026, 23:40, for [SEE_THROUGH.md](SEE_THROUGH.md):<br>• `TEST_HouseB_Room_West` and `_East`: `TriggerBox` rooms covering House B's ground floor at house-local x 0 to 640 and 640 to 1280.<br>• `TEST_HouseB_InnerWall_01`: a `SM_Kit_Wall_DoorOpen` at house-local (640, −640), yaw 90, between the rooms.<br>• `TEST_HouseB_InnerWall_02`: the same mesh at (40, −240), yaw 0, across the west room's front.<br>None is attached to `House_B` |
| `Targets` | Three `BP_TargetDummy`: `Target_Near_8m` at (760, 250, 0), `Target_Far_15m` at (1450, 380, 0), `Target_Window` at (5640, -80, 1) behind the open ground-floor window of bay A. See [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) |
| `Targets/Vision` | Added 14 Dec 2026, 20:42, for [VISION.md](VISION.md): five `BP_TargetDummy` and one test wall. `Vision_Corner` (5930, 5640, 0) beside House B's south-east corner; `Vision_Window` (4750, 5560, 1) inside House B behind the open window `B031`; `Vision_LowWall` (2600, 1560, 0) behind `Vision_LowWall_Piece`, a `SM_Kit_Wall_Brick` scaled to 100 cm high at (2400, 1500, 0); `Vision_Roof` (5000, 5700, 1281) on House B's roof deck; `Vision_Balcony` (5240, 5290, 351) on House B's balcony `B057` |
| `Vehicles/Hornet` (was `Targets/Hornet` until 15 Dec 2026; the whole group moved by (+2300, +5000), see "The vehicle spot"; the positions in this row are the old ones) | Added 14 Dec 2026, 22:30, for [HORNET.md](HORNET.md). `Hornet_Test`, a `BP_Hornet`, at (−3500, −2000), facing +y. Four `BP_TargetDummy` in a fan in front of it: `Hornet_Dummy_5m` (−3250, −1567), `_15m` (−3188, −533), `_25m` (−3761, 486), `_35m` (−4582, 1329). Two engine cubes: `Hornet_Curb_15cm` (400 × 50 × 15 cm at (−2700, −1000)) and `Hornet_Step_55cm` (400 × 200 × 55 cm at (−2700, 0)) |
| (no folder) | `Floor`, `PlayerStart`, `WorldDataLayers`, `WorldPartitionMiniMap` |
| `Lighting` | `DirectionalLight`, `SkyLight`, `SkyAtmosphere`, `VolumetricCloud`, `ExponentialHeightFog` |
| `Look` | `PPV_ComicLook`, `PostProcessVolume`, and `PPV_Vision` (added 14 Dec 2026, 20:54: unbound, priority 2, only the vision shade `M_PP_VisionShade`; tagged `VisionShade` and saved switched off since 21:05; the vision component switches it with key B. [VISION.md](VISION.md)) |
| `Museum/...` (was `Shelf` and `Shelf/Labels` until 15 Dec 2026) | The 61 shelf pieces and their labels, plus everything added on 15 Dec 2026. See "The museum" |
| `Gallery/E1_...` to `E7_...` | Added 15 Dec 2026: the wall gallery. See "The wall gallery" |
| `Signs` | Added 15 Dec 2026: one sign per zone |
| `Example` | the townhouse: `Walls` 16, `Pillars` 8, `Slabs` 8, `Ruin` 5, `Foliage` 10 |
| `Gallery/E6_BrickVariety` (was `Proof_Brick` until 15 Dec 2026) | [Three brick walls](BRICK_PROOF.md), still 6 m apart, now at y = 4800, x = −6000, −5400, −4800 (were y = 3307.25, x = −3200 to −2000) |
| `Build` | empty, for Mustafa's work |

- **Light and look:** the seven actors are the test level's own, carried over by the template. Compared property by property with the test level: no setting differs. `PPV_ComicLook` is unbound, priority 1, one blendable, Motion Blur Amount overridden to 0.
- **Floor:** the test level's `Floor` actor (`/Engine/MapTemplates/SM_Template_Map_Floor`), scaled from 4 x 4 to 16 x 16. It spans x and y from -8000 to 8000 (160 x 160 m), top at z = 0, 50 thick. Material `MI_Floor_Paper`, a flat colour with no texture, so the scale stretches nothing. Collision `BlockAllDynamic`, Movable and no stencil, all as in the test level.
- **Player Start:** (0, 0, 92). The soldier spawns standing on the floor.
- **Not in the level:** the 53 template shapes, the 4 Instanced Foliage Actors (183 painted instances), `Conscript_ColourCheck`, and `SM_SkySphere`.
- **`SM_SkySphere`** is the sky dome from the test level's `Lighting` folder. It was not on the list of things to copy. Hiding it in Play changed the picture by 0.3 of 255 on average, so it was left out.
- **Outliner folder `Build`:** saved with the level as a folder object. Checked in the saved files, not in the Outliner panel.

## The shelf

**Superseded on 15 December 2026.** The shelf became the museum, and its pieces moved into the museum rows. The positions and rows below are the old ones; the settings and the rules (copy from it, stencils, heights) still hold.

One of each piece, to copy from. Each piece's origin sits on a 6 m grid, rotation 0, scale 1. Rows run along x.

| Row | x = -1800 | -1200 | -600 | 0 | 600 | 1200 | 1800 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| y = -200 | `SM_Kit_Wall_Brick` | `SM_Kit_Wall_Window` | `SM_Kit_Wall_WindowOpen` | `SM_Kit_Wall_WindowOpen_Plaster` | `SM_Kit_Wall_Door` | `SM_Kit_Wall_DoorOpen` | `SM_Kit_Wall_DoorOpen_Plaster` |
| y = -800 | `SM_Kit_CornerPillar` | `SM_Kit_FloorSlab` | `SM_Kit_Ruin_HalfHeight` | `SM_Kit_Ruin_BrokenTop` | `SM_Kit_Ruin_Corner` | `SM_Kit_BrickRubble` | `SM_SupplyCrateStack_Merged` |
| y = -1400 | `SM_Fol_Moss` | `SM_Fol_Ivy` | `SM_Fol_Moss_Cascade` | `SM_Fol_Moss_Corner` | `SM_Fol_Moss_Cornice` | `SM_Fol_Moss_Sill` | `SM_Fol_Moss_Swag` |

- **Names:** each actor is named after its mesh.
- **Heights:** kit pieces, crates and `SM_Fol_Moss` stand at z = 0. The six vines hang down from their origin, so they float with their lowest point on the floor: Ivy z = 350, Cascade 470.2, Corner 331, Cornice 305.2, Sill 132.8, Swag 179.7.
- **Facing:** at rotation 0 the walls show their street side toward +y, which is the side the default camera looks from.
- **Where the settings come from:** each piece is a duplicate of a townhouse piece with the same mesh. Compared with the test level's pieces, only position, rotation and scale differ.
- **Three meshes have no twin in the test level:** `SM_Kit_Wall_Door`, `SM_Kit_Wall_DoorOpen_Plaster`, `SM_Kit_Wall_WindowOpen_Plaster`. They are duplicates of a `SM_Kit_Wall_Brick` piece with the mesh swapped.
- **The crate stack** is the test level's own actor, moved here.
- **Labels:** one Text Render actor per piece, named `Label_<mesh>`, lying flat on the floor 1.5 m in front of the piece (toward +y). Text size 24, dark grey, no shadow. Hidden In Game and Is Editor Only Actor are both on; Play holds no label actor. They sit in `Shelf/Labels` so one click on the eye icon hides them all.

### The new shelf rows (14 December 2026)

The 40 new Townhouse pieces, grouped by family. Origins 8 m apart along x, rows 8 m apart, rotation 0, scale 1. The rows continue behind the first three, toward -y.

| Row | Family | Pieces, left to right | First x |
| --- | --- | --- | --- |
| y = -2200 | Window walls and column doorways | `Wall_WindowBare`, `Wall_WindowBare_Plaster`, `Wall_WindowClosed`, `Wall_WindowClosed_Plaster`, `Wall_DoorOpen_Columns`, `Wall_DoorOpen_Columns_Plaster` | -2000 |
| y = -3000 | Balcony walls | `Wall_BalconyBare`, `Wall_BalconyBare_Plaster`, `Wall_BalconyClosed`, `Wall_BalconyClosed_Plaster`, `Wall_BalconyOpen`, `Wall_BalconyOpen_Plaster` | -2000 |
| y = -3800 | Cut corner | `Wall_CutCorner`, `Wall_CutCorner_DoorOpen`, `Wall_CutCorner_BalconyBare`, `..._BalconyBare_Plaster`, `..._BalconyClosed`, `..._BalconyClosed_Plaster`, `..._BalconyOpen`, `..._BalconyOpen_Plaster`, `FloorSlab_Cut` | -3200 |
| y = -4600 | Corner, pilasters, shutters, railing | `CornerCore`, `Pilaster_Ground`, `Pilaster_Middle`, `Pilaster_Top`, `Shutter_Window`, `Shutter_Balcony`, `Balcony_Railing` | -2400 |
| y = -5400 | Roofs: edges and corners | `Roof_Straight`, `Roof_Dormer`, `Roof_Outer`, `Roof_OuterDormer`, `Roof_CutCorner`, `Roof_Inner` | -2000 |
| y = -6200 | Roofs: valleys, narrow house, deck | `Roof_ValleySouth`, `Roof_ValleyWest`, `Roof_NarrowEnd`, `Roof_NarrowMid`, `Roof_Flat`, `Roof_Chimney` | -2000 |

All names carry the prefix `SM_Kit_`. Each next piece stands 800 further along x.

- **Made like the old rows:** each piece is a duplicate of the shelf's `SM_Kit_Wall_Brick` with the mesh swapped, so stencil 4, collision, shadow and mobility are the same as on the older kit pieces. Read back on all 40.
- **Heights:** every piece stands with its lowest point on the floor. That is z = 0 except: the 12 balcony walls and `Balcony_Railing` at z = 8 (their deck hangs 8 below the origin), `Roof_Inner` at z = -22 (its geometry starts 22 above the origin).
- **Labels:** `Label_<mesh>`, a duplicate of an old label, lying 1.5 m in front of the piece's front edge and centred on its width.
- **Five pieces have no collision by design:** the three pilasters and the two loose shutters. The soldier walks through them.
- **In Play:** [quarter_shelf_roofs_turn000.jpg](level_design_01/quarter_shelf_roofs_turn000.jpg), the soldier in front of the first roof row.

### Stencil and other settings on the pieces

| Piece | Render CustomDepth Pass | CustomDepth Stencil Value | Collision | Cast Shadow | Mobility |
| --- | --- | --- | --- | --- | --- |
| Kit (`SM_Kit_`, 53: 13 old, 40 new) | on | **4** | BlockAll | on | Static |
| Foliage (`SM_Fol_`, 7) | on | **3** | NoCollision | on | Static |
| Crate stack | on | **1** | BlockAll | on | Static |
| Floor | off | none | BlockAllDynamic | on | Movable |

Characters write stencil **2** (see LEVEL_NOTES.md); no character is placed in this level.

### How to use the shelf

1. **Copy from the shelf, never from the Content Browser.** Alt-drag a shelf piece, or Ctrl+D, or copy and paste. The copy keeps stencil, collision and shadow settings. A mesh dragged from the Content Browser has the custom depth pass off and stencil 0.
2. **Move the copy to `Build`.** A copy starts in the `Shelf` folder, next to its original.
3. **Leave the shelf pieces where they are**, at rotation 0 and scale 1.
4. **Mirrored pieces:** scale X = -1, as on the example house.
5. If a mesh does come from the Content Browser, set the first two columns of the table by hand.

## The example

- The townhouse from the test level: 34 kit pieces, 3 rubble piles and the 10 hand-placed foliage pieces. No painted foliage.
- **Moved by (+4800, -1200, 0)**, nothing else changed. Every position in LEVEL_NOTES.md holds after adding that offset.
- Front wall outer face along y = -200, from x = 4640 to 5840. All of it lies within x 4092 to 5951, y -380 to 280, z -19 to 737.
- It stands 41 to 59 m east of the Player Start.

## The Quarter kit update of 14 December 2026

Source: Astra's folder `D:\ChetGTP\outputs\Environment\Quarter_UE` (`FBX`, `Textures`, `Recipes`, `PLACEMENT.md`, `Audit_Roof.html`, `Audit_Openings.html`). Work files of this update, not tracked by Lore: `Saved/QuarterUpdate/` (the before and after readings of every mesh as JSON, the Play scripts, the full-size captures).

### The reimport

- **What:** every mesh and texture whose source file is newer than 12 Dec 2026 17:54: the 34 foliage meshes, `SM_Kit_Wall_WindowOpen`, `SM_Kit_Wall_DoorOpen`, their `_Plaster` versions, and `T_Kit_Ivy`. The other 9 kit meshes and 3 textures have older files and were left alone.
- **How:** an Interchange reimport of the asset itself with the new file as source (HOW_TO_MEASURE.md does not cover it; the call is `InterchangeManager.scripted_import_asset_async` with `reimport_asset` set). The assets remembered `D:/ChetGTP/outputs/Quarter_UE/...`; they now remember the new folder.
- **Kept, read before and after on all 38 meshes:** material slots and materials, Nanite off, LOD count and screen sizes, collision counts, lightmap index and resolution, build settings, UV channel count. On `T_Kit_Ivy`: every setting; its size went from 2048 to 4096.
- **Changed by the new files:** triangles on 21 meshes: open windows 1,478 to 1,032; open doorways 596 to 1,336; `SM_Fol_Ivy` 502 to 1,573; `MossClump_01` to `_11` 2 to 24 each; `Moss_Cascade` 822 to 1,271; `Moss_Corner` 774 to 1,420; `Moss_Cornice` 750 to 1,314; `Moss_Sill` 390 to 673; `Moss_Swag` 472 to 700. The 16 leaves and `SM_Fol_Moss` kept their counts. 22 meshes changed size.
- **Against Astra's tables:** doorways 1,336 triangles and 3 boxes, windows 1,032 and 4: equal.
- **One setting differs from PLACEMENT.md on the four reimported walls:** "Recompute Tangents" is on, as it was before. Their files do carry tangents. Left as it was, because the task was to keep what was set up in Unreal.
- **The example house before and after**, same spot (soldier at (5240, 40), turn 0): [before](level_design_01/quarter_example_before.jpg), [after](level_design_01/quarter_example_after.jpg), [zoom on the foliage](level_design_01/quarter_zoom_foliage_before_after.jpg). The ivy and the moss strip are fuller; the walls look the same.

### The 40 new meshes

- **Where:** `/Game/Shamble/Level-Kit/Structures/Townhouse/Meshes`, with `T_Kit_QuarterRoof` in `Textures` and `M_Kit_QuarterRoof` in `Materials`.
- **Settings:** scale 1, each file one mesh, the file's normals and tangents (both Recompute switches off), both UV sets, lightmap index 1, Nanite off, one LOD, one convex hull per UCX box. No materials or textures created by the import.
- **Collision off** on `Pilaster_Ground`, `Pilaster_Middle`, `Pilaster_Top`, `Shutter_Window`, `Shutter_Balcony`: 0 hulls each.
- **Materials by slot name:** slots are named `M_Kit_Quarter` and `M_Kit_QuarterRoof`. 19 meshes have both (11 roofs, the railing, the closed and open balcony walls); `Roof_Flat` and `Roof_Chimney` use only the roof material; the other 19 only `M_Kit_Quarter`.
- **`M_Kit_QuarterRoof`** is a duplicate of `M_Kit_Quarter` with the texture parameter `Atlas` pointing to `T_Kit_QuarterRoof`. Same graph, same colour variation per piece, same roughness and specular.
- **`T_Kit_QuarterRoof`:** 4096 x 4096, sRGB on. One setting differs from `T_Kit_Quarter`: "Compress Without Alpha" is off (on for the wall atlas). Not changed.
- **Checked against `Audit_Roof.html` and, for the two column doorways, `Audit_Openings.html`: all 40 equal in triangles, collision boxes and slot count.** Totals: 47,724 triangles, 229 boxes.
- **Pitfall:** switching Nanite off and writing build settings right after the import, while the meshes were still building, left 39 of them with no geometry (0 triangles, size 0). A reimport brought them back; the settings were then written once the meshes had been built. After any such change, read triangles and size back.

| Mesh (`SM_Kit_`) | Triangles | Boxes | | Mesh (`SM_Kit_`) | Triangles | Boxes |
| --- | --- | --- | --- | --- | --- | --- |
| `Balcony_Railing` | 484 | 4 | | `Shutter_Balcony` | 484 | 0 |
| `CornerCore` | 44 | 1 | | `Shutter_Window` | 452 | 0 |
| `FloorSlab_Cut` | 16 | 3 | | `Wall_BalconyBare` (+`_Plaster`) | 1,512 | 3 |
| `Pilaster_Ground` | 184 | 0 | | `Wall_BalconyClosed` (+`_Plaster`) | 2,784 | 5 |
| `Pilaster_Middle` | 28 | 0 | | `Wall_BalconyOpen` (+`_Plaster`) | 2,762 | 7 |
| `Pilaster_Top` | 196 | 0 | | `Wall_CutCorner` | 92 | 3 |
| `Roof_Chimney` | 444 | 1 | | `Wall_CutCorner_BalconyBare` (+`_Plaster`) | 1,594 | 5 |
| `Roof_CutCorner` | 852 | 19 | | `Wall_CutCorner_BalconyClosed` (+`_Plaster`) | 2,860 | 7 |
| `Roof_Dormer` | 582 | 9 | | `Wall_CutCorner_BalconyOpen` (+`_Plaster`) | 2,838 | 9 |
| `Roof_Flat` | 12 | 1 | | `Wall_CutCorner_DoorOpen` | 1,394 | 5 |
| `Roof_Inner` | 78 | 6 | | `Wall_DoorOpen_Columns` (+`_Plaster`) | 2,672 | 3 |
| `Roof_NarrowEnd` | 1,728 | 33 | | `Wall_WindowBare` (+`_Plaster`) | 432 | 4 |
| `Roof_NarrowMid` | 1,152 | 17 | | `Wall_WindowClosed` (+`_Plaster`) | 1,120 | 1 |
| `Roof_Outer` | 462 | 9 | | `Roof_Straight` | 236 | 3 |
| `Roof_OuterDormer` | 1,156 | 21 | | `Roof_ValleySouth`, `Roof_ValleyWest` | 250 | 3 |

## The two test houses

Built 14 December 2026 from `Recipes\HouseA.json` and `Recipes\HouseB.json`. Raised by 1 cm on 14 December 2026, 14:27 (below, "The ground-floor flicker").

| | House A | House B |
| --- | --- | --- |
| Parent (empty actor, Static root) | `House_A` at (600, 3200, **1**) | `House_B` at (4600, 6200, **1**) |
| Pieces attached | **66** (recipe: 66) | **115** (recipe: 115) |
| Storeys | 2 and the roof | 3 and the roof |
| Space taken, x | 566 to 1914 | 4566 to 5953 |
| Space taken, y | 2646 to 3274 | 5226 to 6266 |
| Highest point | 1099 (PLACEMENT.md: 1098 above the pavement point) | 1449 (PLACEMENT.md: 1448) |
| Nearest shelf piece or label | 25.7 m | 52.4 m |
| Nearest target | 21.4 m | 47.2 m |
| Example house | 32.2 m | 49.5 m |

- **The parent stands at the pavement point:** the front-left outside corner, 1 cm above the floor (at floor height until 14 Dec 2026, 14:27). Fronts face +y, the side the default camera looks from. Rotation 0, scale 1. Move or turn a house by its parent.
- **Each piece** is a duplicate of the shelf's `SM_Kit_Wall_Brick` with the mesh swapped: stencil 4, Render CustomDepth on, BlockAll, shadow on, Static. Read back on all 181.
- **Position and rotation relative to the parent equal the recipe** on all 181 (largest difference 0.0000 cm; pitch and roll 0).
- **Names:** `<recipe id>_<mesh>`, for example `B007_SM_Kit_Wall_CutCorner_DoorOpen`. Each piece also carries three tags: its house, its recipe group (`Storey 1`, `Storey 2`, `Storey 3`, `Roof`) and its id.
- **Folder `Houses`** holds the two parents; the pieces show under their parent in the Outliner.
- **The houses are 32.9 m apart.** House B stands 17 m from the floor's far edge (y = 8000); from behind it the camera sees past the edge (the dark blue in two pictures).

### Play checks, 14 December 2026

All with real input (the move action, right and left mouse), default game camera.

| Check | Result |
| --- | --- |
| Walk in through House B's corner entrance, 7 m straight through the middle of the diagonal | 630 cm/s all the way, 0.0 cm pushed sideways, no step in height |
| Walk out the same way | the same |
| Walk out through House B's front door (second bay), then in again | the same both ways |
| Control: walk straight at the wall of the bay right of that door | stopped 35 cm from the wall face, which is his capsule's radius |
| Stand on the roof decks | he stands on both: feet at 930 on A, 1280 on B |
| Shot through an open window: House B, left wall, ground floor (`B031`), from 6 m outside, a temporary dummy 1.5 m inside | 1 shot, mark on the dummy at height 131, dummy 100 to 50 |
| Shot through an open balcony: the shelf's `SM_Kit_Wall_BalconyOpen`, which stands on the floor, from 6 m, a temporary dummy behind it | 1 shot, mark on the dummy at height 151, dummy 100 to 50. The shot passed 31 cm above the guard rail |
| Lines of sight from the ground into House B's open balcony on storey 2 (`B057`), traced on the rifle's channel, not shot | To chest height inside: the guard rail stops it from every distance tried, 4 to 20 m. To head height: clear from 12 m out, stopped by the rail nearer than that |

- **The balcony shot was not fired at a house.** Both houses have their open balconies on storey 2 or 3. From the ground the rail covers anyone behind it up to the chest, and the opening sits at the top edge of the game picture. The piece on the shelf is the same mesh at ground height.
- The first try of the balcony shot gave no shot because the script's right mouse press did not register; the second try is the one in the table.
- The two dummies were temporary and are not in the saved level.

### Pictures from the default game camera

The whole house never fits: at the soldier's distance the picture is about 10.7 m high, House A is 11 m and House B 14.5 m. So each house has two street pictures and two roof pictures, one per camera turn.

| Turn | House A | House B |
| --- | --- | --- |
| 0 | [street, 2 m before the front door](level_design_01/quarter_houseA_turn000_street.jpg) | [street, before the corner entrance](level_design_01/quarter_houseB_turn000_corner.jpg) |
| 90 | [roof; the soldier stands hidden behind the house](level_design_01/quarter_houseA_turn090_roof.jpg) | [roof; soldier hidden behind the house](level_design_01/quarter_houseB_turn090_roof.jpg) |
| 180 | [soldier on the roof deck](level_design_01/quarter_houseA_turn180_deck.jpg) | [soldier on the roof deck](level_design_01/quarter_houseB_turn180_deck.jpg) |
| 270 | [street, by the right side wall](level_design_01/quarter_houseA_turn270_street.jpg) | [street, at the front-right corner](level_design_01/quarter_houseB_turn270_street.jpg) |

Captured at 3840 x 2160 (in `Saved/QuarterUpdate/`), stored here at 1920 x 1080.

### What the pictures show. Nothing was fixed

| What | Seen | One possible fix |
| --- | --- | --- |
| **Flicker** | The ground-floor slabs flicker against the level's floor: the slab's top and the floor's top are both at z = 0. Seen as stripes through every ground-floor door and open window. [Zoom](level_design_01/quarter_zoom_floor_flicker.jpg) | Raise `House_A` and `House_B` by 1 cm. The example house stands 1 cm up for the same reason. **Done 14 Dec 2026, 14:27**; see "The ground-floor flicker" below |
| **Gaps** | None seen between walls, pilasters, corner cores, the cut corner, storeys or roof pieces in the eight pictures | none needed |
| **Snagging** | None on the two doorways walked. Other doorways and the balconies were not walked. Walked again after the 1 cm raise: none | none needed |
| **Ink on the roofs** | A line runs round the roof's outline, the dormers where they stand out against something far behind, the chimney caps and the pots. No line along the seams (they are painted), and only a thin, broken one where slope meets deck | If more line is wanted: a painted dark edge in `T_Kit_QuarterRoof` along the deck's rim |
| **Ink on the pilasters** | No line where a pilaster meets its wall; only the house's outer corners get one. Pilasters read by colour: clear on brick, weak on the plaster ground floors, cream on cream. A pilaster standing alone on the shelf has a full outline | A painted dark edge down both sides of the shaft in the atlas |
| **Green roof, red coat, brick** | The roof is a pale blue-green, the coat is the most saturated colour in the picture and stands out on the roof and on the grey deck. The brick sits between them, more orange and duller than the coat. The shutters are a darker green than the roof | none suggested; yours to judge from the two deck pictures and the shelf picture |
| **Shadows on House B's roof** | The sawtooth trim and the chimney pots throw broken, streaky shadows on the stone band below the roof and on the deck. [Zoom](level_design_01/quarter_zoom_roof_shadows.jpg). The cause was not looked into | First thing to try: Astra makes the sawtooth trim flat and painted, so its shadow has a straight edge |
| **Dark blue behind House B** | The camera looks past the floor's edge in the turn 90 and turn 180 pictures | Move `House_B` toward the middle of the floor |
| **Painted leaf edge on the reimported foliage** | It shows as a darker green rim on the ivy leaves and under the moss clumps. It is soft, not a black line. [Zoom](level_design_01/quarter_zoom_foliage_before_after.jpg) | none suggested |

### The ground-floor flicker, fixed 14 December 2026, 14:27

- **Changed:** `House_A` and `House_B` moved from z = 0 to z = 1, nothing else. All 181 pieces followed their parent; no relative position changed (read back). The ground-floor slab's top is now at z = 1, the level floor's at 0, as on the example house. Only the two parents' actor files were saved; the pieces' files hold positions relative to the parent and did not change.
- **Pictures:** the two spots of the before picture, same soldier position and camera turn 0 (camera within 0.2 cm of the night's): [before on top, after below](level_design_01/quarter_zoom_floor_flicker_after.jpg). Both doorways show clean floorboards. The after pictures were also taken with `Variation Hue (turns)` 0 (see "Colour variation of the kit pieces").
- **Measured:** the pixels where a ray from the camera meets a ground-floor slab, seen through the doorway (the soldier left out). On those pixels, the share with the level floor's colour (saturation below 0.25; the floorboards are above 0.5):

| Spot | Slab pixels (3840 x 2160) | Floor colour before | After |
| --- | --- | --- | --- |
| House B, corner entrance (soldier at (4543, 6257)) | 149,056 | 46% | 0 |
| House A, front door (soldier at (1100, 3400)) | 87,806 | 62% | 0 |

- **Walked again** with `docs/tools/quarter/play_checks.py` (its walk part only: no temporary dummies, no shots), plus a control walk at a wall:

| Walk | Speed in the middle | Pushed sideways | Height of his feet |
| --- | --- | --- | --- |
| Free ground (control for speed) | 630 cm/s | 0.0 cm | flat |
| In through House B's corner entrance, 7 m | 630 cm/s | 0.0 cm | 1 cm step up onto the ground floor |
| Out the same way | 630 cm/s | 0.0 cm | 1 cm step down |
| Out through House B's front door, then in again | 630 cm/s | 0.0 cm | 1 cm step each way |
| Control: straight at the closed wall right of the front door | stopped | 0.0 cm | stopped at y = 6235.1, 35 cm (his capsule's radius) from the wall face, as on 14 Dec 01:10 |
| In and out through House A's front door (door centre x = 1240), 6.5 m each way (14:38) | 630 cm/s | 0.0 cm | 1 cm step each way |
| Control: straight at House A's closed bay right of the door (x = 1640) | stopped | 0.0 cm | stopped at y = 3235.1, 35 cm from the wall face at 3200 |

- **Nothing else z-fights at the ground floor** (checked 14:37, after Mustafa reported z-fighting inside both houses at the bottom floor from his Play session of 14:15 to 14:20, which ended before the raise). Every triangle of the 27 and 32 ground-floor pieces and of the level floor was compared with every other piece near it: no two faces lie in the same plane, face the same way and overlap. The flat faces at z = 1 of the doorway walls point down (their base on the slab's edge), so they cannot fight with the slab top. Control: with the floor's top moved to z = 1 in the calculation (the state before the raise), every slab shows as overlapping it over its full 4 x 4 m. Only the slabs face up between z = −30 and 60.
- **Not done:** no moving picture, so the flicker was judged on still pictures only, as before. The open windows and the other doorways were not looked at; the slabs seen through them were raised with the rest.
- Scripts and result files: `docs/tools/followup_1214/` (`play_captures2.py`, `analyse.py`, `run_walks.py`, `play_checks_walks.json`).

## Play, checked 13 December 2026

- Game Mode `BP_ThirdPersonGameMode`, pawn `BP_ThirdPersonCharacter` (the conscript), Shamble camera.
- **Soldier** at (0, 0, 92), on the floor. **Camera** at (-1521, 3119, 2452), pitch -30.7, yaw -64.0, turn 0: the default view.
- Play held every mesh actor of the level (70, counted while the sky sphere was still in), both Post Process Volumes and the five light actors.
- **Default view:** [default_view_shelf.jpg](level_design_01/default_view_shelf.jpg). Whole in the picture: three walls of the first row (`Wall_WindowOpen`, `Wall_WindowOpen_Plaster`, `Wall_Door`) and four pieces of the second (`Ruin_HalfHeight`, `Ruin_BrokenTop`, `Ruin_Corner`, `BrickRubble`). Of the foliage row only vine ends show at the top edge.
- **The shelf does not fit one view.** It is 40 m wide and 16 m deep. The default view covers ground 17 to 24 m wide and 22 m deep, and cuts anything 3.5 m tall that stands more than 12 m ahead of the soldier. About 8 whole pieces is the most a 6 m grid allows. Walking along x brings the rest into view.

## The look against the test level

One capture in each level of the same house from the same spot (inside, ground floor of bay B), plus the default view above. [Side by side](level_design_01/house_thirdperson_vs_design01.jpg).

| Surface | Test level | Design level | |
| --- | --- | --- | --- |
| Sunlit floor, most common colour | 234, 226, 204 | 234, 226, 204 | identical |
| Sunlit roof boards, mean brightness | 120.1 | 124.4 | 4% brighter |
| Back wall in shade, bay C upstairs | 84.6 | 98.0 | 16% brighter |
| Back wall in shade, bay B upstairs | 76.1 | 109.7 | 44% brighter, more orange |
| Back wall in shade, bay A upstairs | 73.0 | 101.3 | 39% brighter |

- **Ink:** same line weight and darkness, by eye.
- **Sunlit surfaces:** the same.
- **Shaded brick:** brighter in the design level, and the tint changes from wall piece to wall piece.
- **My reading, not tested:** the shade is brighter because a wide sunlit paper floor surrounds the house, where the test level has grey walls and green blocks. The tint differs because `M_Kit_Quarter` contains an Object Position node and a Per Instance Random node, so a piece's tint follows where it stands. Neither is a setting of the level.
- **Limits of this check:** in the design-level capture the camera had turned 4.8 degrees (the real mouse; see HOW_TO_MEASURE.md, pitfall 13), so the two pictures were compared by surface, not pixel by pixel. Brightness values are 0 to 255 after the comic look.

## Painted foliage

- The 27 Foliage Types read Cull Distance 0-0.
- Test: one instance of each type added to this level by script. One foliage actor with 27 components appeared, each reading Start / End Cull Distance 0 / 0. The instances and the actor were removed again.
- Not done: painting with the brush by hand. The Foliage palette of a new level is empty; drag the 27 types from `/Game/Level-Kit/Quarter/Foliage` into it once.

## Colour variation of the kit pieces

Read and measured 13 December 2026 (late); nothing was changed then. **On 14 December 2026, 14:27, Mustafa chose one red for all brick: `Variation Hue (turns)` is 0 in `M_Kit_Quarter` and `M_Kit_QuarterRoof`** (next section). The rest of this section describes how the variation works and what it did before.

### One red for all brick, 14 December 2026, 14:27

- **Changed:** `Variation Hue (turns)` from 0.015 to 0 in both kit materials (the default value of the parameter node, then recompiled and saved). `Variation Brightness` stays 0.07 and `Instance Variation` 1.0. Both materials had the same three values before.
- **No material instance overrides them:** none of the project's 30 material instances has either material as its parent.
- **Where it shows:** every kit piece in every level, also the townhouse in `Lvl_ThirdPerson` (none of its files changed). Pieces still differ in brightness by up to 7%, by position.
- **Measured** in one capture of House B from the spot and turn of [the night's picture](level_design_01/quarter_houseB_turn000_corner.jpg) (soldier at (4543, 6257), turn 0, camera within 0.2 cm): [after](level_design_01/quarter_houseB_turn000_corner_hue0.jpg). The houses were also 1 cm higher in the after picture; with the hue amount at 0 a piece's position no longer turns its hue.
- **How:** a ray from the camera through every 8th pixel says which piece each part of the picture shows, the surface's direction, and whether the way to the sun is free. Kept: sunlit pixels of House B's brick walls (not the `_Plaster` ones), soldier left out, with the brick rule of HOW_TO_MEASURE.md except that the hue band ends at 28 degrees instead of 45. Both pictures have a gap at 27 to 29 degrees between brick and the stone trim, pilasters and floorboards (30 to 38), which the wider band let in.

| Piece (`SM_Kit_` left out) | Sunlit brick pixels | Median hue before | After |
| --- | --- | --- | --- |
| `B007_Wall_CutCorner_DoorOpen` | 207,773 | 11.7 | 14.2 |
| `B039_Wall_CutCorner_BalconyClosed` | 234,914 | 16.6 | 14.1 |
| `B063_Wall_WindowClosed` | 33,173 | 18.3 | 14.2 |
| `B071_Wall_CutCorner_BalconyBare` | 29,098 | 20.4 | 12.8 |
| `B045_Wall_WindowOpen` | 4,531 | 21.3 | 13.9 |
| `B043_Wall_BalconyClosed` | 3,165 | 15.7 | 14.3 |
| `B011_Wall_DoorOpen` | 2,442 | 19.0 | 14.2 |
| **Range over the 7 walls** | | **11.7 to 21.3** | **12.8 to 14.3** |
| All their sunlit brick pixels: 5th, 50th, 95th percentile | 515,096 | 8.7, 15.1, 21.4 | 10.7, 14.1, 18.8 |

- The spread that is left lies within each wall (the per-wall medians are within 1.5 degrees). My reading, not checked against the texture: the bricks of the atlas differ among themselves.
- **House A from the default camera** (turn 0, soldier 2 m before the front door at (1100, 3400)): [before](level_design_01/quarter_houseA_turn000_street.jpg), [after](level_design_01/quarter_houseA_turn000_street_hue0.jpg). The same two captures as in "The ground-floor flicker"; no extra capture. Its ground floor is plaster, so three brick walls are in the sunlit part of the picture:

| Piece (`SM_Kit_` left out) | Sunlit brick pixels | Median hue before | After |
| --- | --- | --- | --- |
| `A034_Wall_WindowBare` | 33,863 | 18.5 | 14.8 |
| `A054_Wall_WindowOpen` | 9,938 | 21.6 | 14.0 |
| `A009_Wall_DoorOpen` | 2,833 | 13.1 | 13.8 |
| **Range over the 3 walls** | | **13.1 to 21.6** | **13.8 to 14.8** |
| All their sunlit brick pixels: 5th, 50th, 95th percentile | 46,634 | 14.0, 18.9, 24.0 | 10.8, 14.7, 19.8 |
- Brightness and saturation of the sunlit brick barely moved: median brightness 0.667 before, 0.663 after; saturation 0.58 both times.
- Scripts and result files: `docs/tools/followup_1214/` (`fu_tools.py` makes the ray map, `analyse.py` reads the pictures, `analysis.json` holds every number above).

### What drives it

- All 13 kit meshes use `M_Kit_Quarter` itself, not a Material Instance. Its Base Color is the atlas texture passed through one Custom node.
- That node makes two random numbers per piece from the **piece's world position** (the centre of its bounds, snapped to 10 cm) plus Per Instance Random. One turns the hue, the other scales the brightness.
- **The colour belongs to the place, not to the piece.** The same spot gives the same colour in every Play session: the Player Start view read the same hues, to 0.1 degrees, as a capture from an earlier session.
- **Moving a piece changes its colour.** `SM_Kit_Wall_Brick` moved 4 m (in Play only) went from hue 6.8 to 16.1: [before and after](level_design_01/kit_colour_move_test.jpg). A copy taken from the shelf gets a new colour where it is put down.
- Per Instance Random is there to separate instances inside instanced and foliage components (the node's own comment). Its share for hand-placed pieces was not tested on its own.

### The parameters, with their values

They exist in `M_Kit_Quarter` and in `M_Kit_QuarterRoof`, in the group `Instance Variation`, with the same values in both.

| Parameter | Since 14 Dec 2026, 14:27 | Before | Slider | What it does |
| --- | --- | --- | --- | --- |
| `Variation Hue (turns)` | **0** | 0.015 | 0 to 0.1 | turns the hue by up to this much either way; 0.015 of a turn is 5.4 degrees |
| `Variation Brightness` | **0.07** | 0.07 | 0 to 0.3 | makes a piece up to 7% brighter or darker |
| `Instance Variation` | **1.0** | 1.0 | 0 to 2 | multiplies both; 0 switches both off |

- Saturation has no parameter. In the picture it moves with the hue: 0.54 at hue 6.8, 0.63 at hue 21, 0.58 to 0.59 with the hue shift off.
- **To change the look:** open `M_Kit_Quarter`, select the parameter node, change its Default Value, apply and save. Do the same in `M_Kit_QuarterRoof` (the roofs, chimneys, railings and the closed and open balcony walls use it). That changes every kit piece in both levels.

### Measured in the game picture, 13 December 2026

With the values of that day ("As now" is hue 0.015). Default game camera, soldier at (-1170, 400) so that the two extremes stand in one frame. Median hue of the sunlit brick, in degrees. [Sheet with the four versions](level_design_01/kit_colour_four_versions.jpg).

| Piece | As now | Hue at half (0.0075) | Hue off, brightness kept | Both off |
| --- | --- | --- | --- | --- |
| `SM_Kit_Wall_Brick` | 6.8 | 10.7 | 14.3 | 14.4 |
| `SM_Kit_Wall_Window` | 11.6 | 13.0 | 14.1 | 14.1 |
| `SM_Kit_Wall_WindowOpen` | 21.2 | 17.8 | 14.1 | 14.1 |
| `SM_Kit_Ruin_HalfHeight` | 21.3 | 17.8 | 14.0 | 13.9 |
| `SM_Kit_Ruin_BrokenTop` | 19.4 | 17.0 | 14.5 | 14.5 |
| `SM_Kit_Wall_Door` | 17.1 (from the Player Start) | not captured | not captured | not captured |
| `SM_Kit_Wall_DoorOpen` | not captured | not captured | not captured | not captured |

- The two plaster walls show no brick.
- **Hue:** as now it runs from 6.8 to 21.3, up to 7.5 degrees either side of the texture's 14. That is more than the 5.4 set in the material; the reading is taken after lighting and the comic look.
- **Brightness:** switching `Variation Brightness` from 0.07 to 0 changed the median brightness of these five pieces by 2 of 255 at most. On these pieces it is close to invisible. The moved wall changed by 5 of 255.
- **Not captured:** the wall row is 40 m long and one frame shows about 20 m. Six captures were the limit, so `Wall_Door` has only its value as now and `Wall_DoorOpen` has none.
- **How the versions were made:** temporary material instances on the pieces in the Play world, set to the test values. No asset and no level was touched. Method: HOW_TO_MEASURE.md, "Trying material values without changing an asset".

## Mansard rollout

Mustafa selected Proof A. On 14 December 2026 at 16:04 the shared Townhouse texture `T_Kit_QuarterRoof` was reimported in Unreal 5.9.0. Its source is `D:\ChetGTP\outputs\Environment\Quarter_UE\Textures\T_Kit_QuarterRoof.png`. The source and Proof A are identical. The saved source MD5 is `f0b8c3ee96bb1ba2b727245c75d1991a`. The green remains `#75988A`. Keep using the normal kit material and texture.

A fresh load of a copy of the saved project content found all 12 roof meshes using `M_Kit_QuarterRoof` and its production Atlas parameter. All 25 roof placements used that material in Play, with 12 on the shelf, five on House A and eight on House B. The other 15 slots using the material are for railing iron. The ten sloped types and chimney pick up the weathering. Flat deck and iron texels stayed unchanged. The level, actors, material graphs, meshes and comparison assets were untouched.

The captures are in `D:\ChetGTP\outputs\Environment\Quarter_UE\Roof_Proof` under `Unreal_Shelf.png` and `Unreal_HouseB.png`. The comparison below predates the rollout. Its A column is now the chosen finish.

## Roof paint proof

14 December 2026, 14:47. Astra's two paint proofs for the roof atlas, seen under the comic look next to the current roof. Variation Hue is 0 in all three versions (see "One red for all brick"). Nothing in a level changed; the comparison was made in Play only.

![The three versions at two spots](level_design_01/roof_proof_sheet.jpg)

[roof_proof_sheet.jpg](level_design_01/roof_proof_sheet.jpg): columns current, A, B; top row House B's roof, bottom row the shelf's roof rows.

### What Astra sent

- **The proofs:** `D:\ChetGTP\outputs\Environment\Quarter_UE\Textures\T_Kit_QuarterRoof_ProofA.png` (19,364,523 bytes) and `T_Kit_QuarterRoof_ProofB.png` (19,826,073 bytes), both 14 Dec 2026 14:04, 4096 x 4096, the layout of `T_Kit_QuarterRoof`.
- **The notes:** `Roof_Proof\Mansard_Paint.png` (14:04): "A adds sharper seams, rust streaks and darker edges. B keeps the same weathering and shifts the green towards sage." A keeps the green #75988A, B is sage #8DA68F. Astra's own pictures are lit in Blender, without the ink. The other files in `Roof_Proof` are the kit audit of 00:16.
- **The original was not touched:** `T_Kit_QuarterRoof.png` is 16,556,160 bytes, dated 14 Dec 2026 00:16:18, MD5 `b8a6adebe507f81e48cc909c9b236cec`. The asset's import record of the night holds the same time and the same MD5.

### The new assets, in `/Game/Shamble/Proofs/Roof`

| Asset | What it is |
| --- | --- |
| `T_Kit_QuarterRoof_ProofA`, `T_Kit_QuarterRoof_ProofB` | A copy of `T_Kit_QuarterRoof`, reimported from the proof file, so every setting is the original's: 45 settings compared equal (among them sRGB on, compression Default, group World, Compress Without Alpha off, streaming on). Their import records name the proof file and its MD5 |
| `MI_Kit_QuarterRoof_ProofA`, `MI_Kit_QuarterRoof_ProofB` | Material instances of `M_Kit_QuarterRoof` with only `Atlas` overridden, to the proof. Everything else comes from the parent: Variation Hue 0, Brightness 0.07, Instance Variation 1.0 |

To try a proof on a piece in the editor: set its roof material slot to one of the two instances. Nothing in the level uses them now.

### How they were compared

- **In Play only:** all 40 material slots that hold `M_Kit_QuarterRoof` (both houses and the shelf's roof rows) were set to the version under test, then one capture per version; six captures.
- **Spots,** from the night's pictures, camera within 0.4 cm of then: House B's roof at turn 90, the soldier hidden behind the house at (6408, 6330) ([night's picture](level_design_01/quarter_houseB_turn090_roof.jpg)); the shelf's roof rows at turn 0, the soldier at (−300, −5150) ([night's picture](level_design_01/quarter_shelf_roofs_turn000.jpg)).
- **Measured at the game's own size:** the 3840 x 2160 captures halved to 1920 x 1080. Which pixels show roof paint: a ray from the camera through every 8th pixel, with the material of the triangle it meets. The deck uses the roof material too; the slopes are told apart by their angle (18 to 78 degrees from flat). Lit: the surface faces the sun and the way to the sun is free. Shaded: the rest of the slope.
- Brightness below is 0 to 255 (luma).

### Colour of the slopes, median sRGB

| | Current | A | B |
| --- | --- | --- | --- |
| Lit, House B's roof | 113, 147, 133 (#719385) | 110, 141, 125 (#6E8D7D) | 131, 155, 130 (#839B82) |
| Lit, shelf | 115, 149, 135 (#739587) | 112, 145, 130 (#709182) | 134, 158, 134 (#869E86) |
| Shaded, House B's roof | 69, 91, 81 (#455B51) | 41, 62, 53 (#293E35) | 47, 65, 54 (#2F4136) |
| Shaded, shelf | 69, 92, 83 (#455C53) | 65, 83, 71 (#415347) | 75, 88, 73 (#4B5849) |
| Brightness of the open slope, House B / shelf | 139 / 143 | 132 / 137 | 145 / 152 |

- The deck reads the same in all three (lit 170, 165, 145 on House B; 172, 167, 146 on the shelf; brightness about 165): the proofs change only the metal.
- The shaded slope is small in both pictures (about 3% of the slope pixels, 10,193 and 9,012 pixels). Its values are the least sure in the table.

### Seams, rust and edges

| | Current | A | B |
| --- | --- | --- | --- |
| Lit slope covered by thin dark lines (under 7 px wide, over 10 levels darker than around them), House B / shelf | 2.3% / 1.7% | 10.1% / 11.1% | 10.9% / 11.9% |
| How much darker those lines are, on average | 25 / 17 | 34 / 27 | 35 / 29 |
| Fine detail on the slopes (sharpness) | 48 / 36 | 206 / 178 | 221 / 197 |
| Rust: share of the slope; marks; of these 8 px or longer, 3 px or shorter (House B) | 0 | 1.2%; 137; 26, 99 | 1.2%; 135; 25, 95 |
| The same on the shelf | 0 | 1.2%; 109; 37, 61 | 1.2%; 109; 36, 67 |
| Hips and the rim round the deck, darker than the open slope by, House B / shelf | 17.6 / 15.6 | 27.7 / 31.5 | 31.8 / 35.8 |
| Step from the roof's outer edge to what lies 6 to 10 px beyond it, House B / shelf | 36.4 / 52.5 | 48.7 / 63.3 | 40.8 / 57.0 |

- **Seams:** in A and B they read as lines at the game camera, a thin light line with a dark one beside it on every seam. Now they are faint and soft. The dark-line share is four to seven times today's, and the lines are 9 to 12 levels darker.
- **Rust:** the longer marks (25 to 37 per picture, 8 px and longer) read as rust running down the slope from the seams. 56 to 72% of the marks are specks of 1 to 3 px, and those read as noise. At the game camera 1 px is roughly 1 cm (the soldier is about 170 px tall). A and B carry the same rust, as Astra says.
- **Darker gutters and hips:** they make the roof's shape stronger in both. The hips and the rim stand out by 28 to 36 levels against 16 to 18 now. The step at the outer edge grows by 11 to 12 levels in A, and by only 4 to 5 in B, whose sage is lighter.
- **The proofs were fully loaded:** A and B show 4 to 5.5 times the fine detail of the current roof, so no capture caught a blurred, half-streamed texture.

### Problems seen, one possible fix each

| Problem | One possible fix |
| --- | --- |
| 56 to 72% of the rust marks are 1 to 3 px specks at the game camera; they read as noise | Astra keeps the streaks and drops the rust specks smaller than about 4 cm (about 15 px in the 4096 atlas) |
| B's lighter sage sits closer to the deck: open slope and deck 19 / 15 levels apart (current 25 / 23, A 32 / 29) | If B is chosen, its sage one step darker, near A's brightness |

- **Not looked at:** House A's roof, the roofs from turns other than these two, and the shaded slopes beyond these two small areas. The seventh capture of the budget was not used.
- Scripts and result files: `docs/tools/roof_proof_1214/`.

## Not looked at

- From the Quarter kit update: the back and left doorways of both houses and House A's doorways were not walked; no picture was taken while the camera moves, so flicker was judged from still pictures only; the houses were not looked at in `Lvl_ThirdPerson`; lightmaps were not built; the 40 new shelf pieces were seen in Play only in the roof-row picture.
- The folder holds 104 actor files for 103 listed actors (the test level: 119 for 118). Which actor the extra file is: not looked at.
- The Level Blueprint and the World Settings came with the template; apart from the Game Mode they were not opened. World Settings compared equal to the test level's.
- Navigation mesh: none added.
- The far edges of the floor in Play (shadows, fog at 80 m from the centre): not looked at.
- Whether the shaded-wall difference comes from bounce light, the piece tint, or both: not separated.
