# Lvl_Design_01: the design level

Made 13 December 2026 by the Unreal Assistant (Claude). Asset: `/Game/Shamble/Maps/Lvl_Design_01`.
Units are centimetres unless a line says metres. "Test level" means `Lvl_ThirdPerson`; its contents are in [LEVEL_NOTES.md](LEVEL_NOTES.md).

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The level file | `Content/Shamble/Maps/Lvl_Design_01.umap` | **13 Dec 2026 21:23** |
| The level's actors | `Content/__ExternalActors__/Shamble/Maps/Lvl_Design_01/` (107 files) | 101 at **13 Dec 2026 21:23**, 3 at **13 Dec 2026 22:42**, 3 at **13 Dec 2026 23:48** (the target dummies) |
| The Outliner folders | `Content/__ExternalObjects__/Shamble/Maps/Lvl_Design_01/` (21 files) | 19 at **13 Dec 2026 21:23**, 1 at **13 Dec 2026 22:42**, 1 at **13 Dec 2026 23:48** (`Targets`) |

**Rule: compare these dates with the files first. Look again only at what changed, then update the date here.**

## How the level was made

- **From the test level as a template** (New Level From Template), then everything not wanted was deleted. The level setup is therefore the test level's own: World Partition with streaming off, One File Per Actor, Outliner folders saved with the level, no HLOD layers, Game Mode override `BP_ThirdPersonGameMode`.
- **Why not an empty level:** the level tool's World Partition level comes with streaming on and two HLOD layer assets, and streaming cannot be switched off from script. That first attempt was deleted again.
- **The test level was not changed.** Its files carry the same dates as before.
- **Reload after making a level this way.** Right after creation, Play held only the actors made since (20 of 70 meshes, no floor) and the soldier fell. After loading the level again from disk, Play was complete.

## What is in the level

106 actors.

| Outliner folder | Actors |
| --- | --- |
| `Targets` | Three `BP_TargetDummy`: `Target_Near_8m` at (760, 250, 0), `Target_Far_15m` at (1450, 380, 0), `Target_Window` at (5640, -80, 1) behind the open ground-floor window of bay A. See [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) |
| (no folder) | `Floor`, `PlayerStart`, `WorldDataLayers`, `WorldPartitionMiniMap` |
| `Lighting` | `DirectionalLight`, `SkyLight`, `SkyAtmosphere`, `VolumetricCloud`, `ExponentialHeightFog` |
| `Look` | `PPV_ComicLook`, `PostProcessVolume` |
| `Shelf` | 21 pieces, one per mesh |
| `Shelf/Labels` | 21 text labels |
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

### Stencil and other settings on the pieces

| Piece | Render CustomDepth Pass | CustomDepth Stencil Value | Collision | Cast Shadow | Mobility |
| --- | --- | --- | --- | --- | --- |
| Kit (`SM_Kit_`, 13) | on | **4** | BlockAll | on | Static |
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

- The folder holds 104 actor files for 103 listed actors (the test level: 119 for 118). Which actor the extra file is: not looked at.
- The Level Blueprint and the World Settings came with the template; apart from the Game Mode they were not opened. World Settings compared equal to the test level's.
- Navigation mesh: none added.
- The far edges of the floor in Play (shadows, fog at 80 m from the centre): not looked at.
- Whether the shaded-wall difference comes from bounce light, the piece tint, or both: not separated.
