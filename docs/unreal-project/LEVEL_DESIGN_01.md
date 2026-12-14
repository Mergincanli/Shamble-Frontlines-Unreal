# Lvl_Design_01: the design level

Made 13 December 2026 by the Unreal Assistant (Claude). Asset: `/Game/Shamble/Maps/Lvl_Design_01`.
Units are centimetres unless a line says metres. "Test level" means `Lvl_ThirdPerson`; its contents are in [LEVEL_NOTES.md](LEVEL_NOTES.md).

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The level file | `Content/Shamble/Maps/Lvl_Design_01.umap` | **14 Dec 2026 00:42** |
| The level's actors | `Content/__ExternalActors__/Shamble/Maps/Lvl_Design_01/` (370 files) | 287 at **14 Dec 2026 01:03** (the 263 new shelf and house actors, plus 24 older actors whose mesh was reimported), 82 at **14 Dec 2026 00:33** (the folder move), 1 at 13 Dec 2026 21:23 |
| The Outliner folders | `Content/__ExternalObjects__/Shamble/Maps/Lvl_Design_01/` (22 files) | 19 at **13 Dec 2026 21:23**, 1 at **13 Dec 2026 22:42**, 1 at **13 Dec 2026 23:48** (`Targets`), 1 at **14 Dec 2026 01:03** (`Houses`) |
| The kit assets | `Content/Shamble/Level-Kit/` | see the table in [LEVEL_NOTES.md](LEVEL_NOTES.md): 44 Townhouse meshes, all 34 foliage meshes, `T_Kit_QuarterRoof`, `T_Kit_Ivy` and `M_Kit_QuarterRoof` at **14 Dec 2026 01:00** |

**Rule: compare these dates with the files first. Look again only at what changed, then update the date here.**

## How the level was made

- **From the test level as a template** (New Level From Template), then everything not wanted was deleted. The level setup is therefore the test level's own: World Partition with streaming off, One File Per Actor, Outliner folders saved with the level, no HLOD layers, Game Mode override `BP_ThirdPersonGameMode`.
- **Why not an empty level:** the level tool's World Partition level comes with streaming on and two HLOD layer assets, and streaming cannot be switched off from script. That first attempt was deleted again.
- **The test level was not changed.** Its files carry the same dates as before.
- **Reload after making a level this way.** Right after creation, Play held only the actors made since (20 of 70 meshes, no floor) and the soldier fell. After loading the level again from disk, Play was complete.

## What is in the level

369 actors (106 before the Quarter kit update of 14 December 2026).

| Outliner folder | Actors |
| --- | --- |
| `Houses` | `House_A` and `House_B`, two empty actors, with 66 and 115 kit pieces attached. See "The two test houses" |
| `Targets` | Three `BP_TargetDummy`: `Target_Near_8m` at (760, 250, 0), `Target_Far_15m` at (1450, 380, 0), `Target_Window` at (5640, -80, 1) behind the open ground-floor window of bay A. See [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) |
| (no folder) | `Floor`, `PlayerStart`, `WorldDataLayers`, `WorldPartitionMiniMap` |
| `Lighting` | `DirectionalLight`, `SkyLight`, `SkyAtmosphere`, `VolumetricCloud`, `ExponentialHeightFog` |
| `Look` | `PPV_ComicLook`, `PostProcessVolume` |
| `Shelf` | 61 pieces, one per mesh: 21 in the first three rows, 40 in the six new rows |
| `Shelf/Labels` | 61 text labels |
| `Example` | the townhouse: `Walls` 16, `Pillars` 8, `Slabs` 8, `Ruin` 5, `Foliage` 10 |
| `Proof_Brick` | [Three brick walls](BRICK_PROOF.md) spaced 6 m apart at y = 3307.25, from x = −3200 to −2000 |
| `Build` | empty, for Mustafa's work |

- **Light and look:** the seven actors are the test level's own, carried over by the template. Compared property by property with the test level: no setting differs. `PPV_ComicLook` is unbound, priority 1, one blendable, Motion Blur Amount overridden to 0.
- **Floor:** the test level's `Floor` actor (`/Engine/MapTemplates/SM_Template_Map_Floor`), scaled from 4 x 4 to 16 x 16. It spans x and y from -8000 to 8000 (160 x 160 m), top at z = 0, 50 thick. Material `MI_Floor_Paper`, a flat colour with no texture, so the scale stretches nothing. Collision `BlockAllDynamic`, Movable and no stencil, all as in the test level.
- **Player Start:** (0, 0, 92). The soldier spawns standing on the floor.
- **Not in the level:** the 53 template shapes, the 4 Instanced Foliage Actors (183 painted instances), `Conscript_ColourCheck`, and `SM_SkySphere`.
- **`SM_SkySphere`** is the sky dome from the test level's `Lighting` folder. It was not on the list of things to copy. Hiding it in Play changed the picture by 0.3 of 255 on average, so it was left out.
- **Outliner folder `Build`:** saved with the level as a folder object. Checked in the saved files, not in the Outliner panel.

## The shelf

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

Built 14 December 2026 from `Recipes\HouseA.json` and `Recipes\HouseB.json`.

| | House A | House B |
| --- | --- | --- |
| Parent (empty actor, Static root) | `House_A` at (600, 3200, 0) | `House_B` at (4600, 6200, 0) |
| Pieces attached | **66** (recipe: 66) | **115** (recipe: 115) |
| Storeys | 2 and the roof | 3 and the roof |
| Space taken, x | 566 to 1914 | 4566 to 5953 |
| Space taken, y | 2646 to 3274 | 5226 to 6266 |
| Highest point | 1098 (PLACEMENT.md: 1098) | 1448 (PLACEMENT.md: 1448) |
| Nearest shelf piece or label | 25.7 m | 52.4 m |
| Nearest target | 21.4 m | 47.2 m |
| Example house | 32.2 m | 49.5 m |

- **The parent stands at the pavement point:** the front-left outside corner at floor height. Fronts face +y, the side the default camera looks from. Rotation 0, scale 1. Move or turn a house by its parent.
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
| **Flicker** | The ground-floor slabs flicker against the level's floor: the slab's top and the floor's top are both at z = 0. Seen as stripes through every ground-floor door and open window. [Zoom](level_design_01/quarter_zoom_floor_flicker.jpg) | Raise `House_A` and `House_B` by 1 cm. The example house stands 1 cm up for the same reason |
| **Gaps** | None seen between walls, pilasters, corner cores, the cut corner, storeys or roof pieces in the eight pictures | none needed |
| **Snagging** | None on the two doorways walked. Other doorways and the balconies were not walked | none needed |
| **Ink on the roofs** | A line runs round the roof's outline, the dormers where they stand out against something far behind, the chimney caps and the pots. No line along the seams (they are painted), and only a thin, broken one where slope meets deck | If more line is wanted: a painted dark edge in `T_Kit_QuarterRoof` along the deck's rim |
| **Ink on the pilasters** | No line where a pilaster meets its wall; only the house's outer corners get one. Pilasters read by colour: clear on brick, weak on the plaster ground floors, cream on cream. A pilaster standing alone on the shelf has a full outline | A painted dark edge down both sides of the shaft in the atlas |
| **Green roof, red coat, brick** | The roof is a pale blue-green, the coat is the most saturated colour in the picture and stands out on the roof and on the grey deck. The brick sits between them, more orange and duller than the coat. The shutters are a darker green than the roof | none suggested; yours to judge from the two deck pictures and the shelf picture |
| **Shadows on House B's roof** | The sawtooth trim and the chimney pots throw broken, streaky shadows on the stone band below the roof and on the deck. [Zoom](level_design_01/quarter_zoom_roof_shadows.jpg). The cause was not looked into | First thing to try: Astra makes the sawtooth trim flat and painted, so its shadow has a straight edge |
| **Dark blue behind House B** | The camera looks past the floor's edge in the turn 90 and turn 180 pictures | Move `House_B` toward the middle of the floor |
| **Painted leaf edge on the reimported foliage** | It shows as a darker green rim on the ivy leaves and under the moss clumps. It is soft, not a black line. [Zoom](level_design_01/quarter_zoom_foliage_before_after.jpg) | none suggested |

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

Read and measured 13 December 2026 (late). Nothing was changed: `M_Kit_Quarter` keeps its file date of 12 Dec 2026 17:54.

### What drives it

- All 13 kit meshes use `M_Kit_Quarter` itself, not a Material Instance. Its Base Color is the atlas texture passed through one Custom node.
- That node makes two random numbers per piece from the **piece's world position** (the centre of its bounds, snapped to 10 cm) plus Per Instance Random. One turns the hue, the other scales the brightness.
- **The colour belongs to the place, not to the piece.** The same spot gives the same colour in every Play session: the Player Start view read the same hues, to 0.1 degrees, as a capture from an earlier session.
- **Moving a piece changes its colour.** `SM_Kit_Wall_Brick` moved 4 m (in Play only) went from hue 6.8 to 16.1: [before and after](level_design_01/kit_colour_move_test.jpg). A copy taken from the shelf gets a new colour where it is put down.
- Per Instance Random is there to separate instances inside instanced and foliage components (the node's own comment). Its share for hand-placed pieces was not tested on its own.

### The parameters, with today's values

They already exist in `M_Kit_Quarter`, in the group `Instance Variation`.

| Parameter | Today | Slider | What it does |
| --- | --- | --- | --- |
| `Variation Hue (turns)` | **0.015** | 0 to 0.1 | turns the hue by up to this much either way; 0.015 of a turn is 5.4 degrees |
| `Variation Brightness` | **0.07** | 0 to 0.3 | makes a piece up to 7% brighter or darker |
| `Instance Variation` | **1.0** | 0 to 2 | multiplies both; 0 switches both off |

- Saturation has no parameter. In the picture it moves with the hue: 0.54 at hue 6.8, 0.63 at hue 21, 0.58 to 0.59 with the hue shift off.
- **To change the look:** open `M_Kit_Quarter`, select the parameter node, change its Default Value, apply and save. That changes every kit piece in both levels.

### Measured in the game picture

Default game camera, soldier at (-1170, 400) so that the two extremes stand in one frame. Median hue of the sunlit brick, in degrees. [Sheet with the four versions](level_design_01/kit_colour_four_versions.jpg).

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

## Not looked at

- From the Quarter kit update: the back and left doorways of both houses and House A's doorways were not walked; no picture was taken while the camera moves, so flicker was judged from still pictures only; the houses were not looked at in `Lvl_ThirdPerson`; lightmaps were not built; the 40 new shelf pieces were seen in Play only in the roof-row picture.
- The folder holds 104 actor files for 103 listed actors (the test level: 119 for 118). Which actor the extra file is: not looked at.
- The Level Blueprint and the World Settings came with the template; apart from the Game Mode they were not opened. World Settings compared equal to the test level's.
- Navigation mesh: none added.
- The far edges of the floor in Play (shadows, fog at 80 m from the centre): not looked at.
- Whether the shaded-wall difference comes from bounce light, the piece tint, or both: not separated.
