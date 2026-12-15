# Level notes: Lvl_ThirdPerson and what the game camera shows

Written 13 December 2026 by the Unreal Assistant (Claude), from the foliage popping work of that day. Nothing here was measured again for this file.
Units are centimetres unless a line says metres. "Turn" is the middle-mouse turn in degrees; turn 0 is the default view.

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The level's actors | `Content/__ExternalActors__/Shamble/Maps/Lvl_ThirdPerson/` (119 files) | all **14 Dec 2026 00:33** |
| The level file | `Content/Shamble/Maps/Lvl_ThirdPerson.umap` | **14 Dec 2026 00:43** |
| Quarter kit meshes | `Content/Shamble/Level-Kit/`: `Structures/Townhouse/Meshes` (52 `SM_Kit_`), `Rubble/Meshes` (1), `Foliage/Meshes` (34 `SM_Fol_`) | Townhouse: 8 at **14 Dec 2026 00:42** (unchanged), 44 at **14 Dec 2026 01:00** (4 reimported, 40 new). Rubble: **14 Dec 2026 00:42**. Foliage: all 34 at **14 Dec 2026 01:00** (reimported) |
| Kit textures | `Structures/Townhouse/Textures` (2), `Foliage/Textures` (2) | `T_Kit_Quarter` and `T_Kit_VinedMoss` **14 Dec 2026 00:42**; `T_Kit_Ivy` (4096 wide) **14 Dec 2026 01:00**, `T_Kit_QuarterRoof` ([Proof A applied](LEVEL_DESIGN_01.md#mansard-rollout)) **14 Dec 2026 16:04** |
| Foliage Types | `Content/Shamble/Level-Kit/Foliage/Types/` (27 files) | all **14 Dec 2026 00:32** |
| `DA_ShambleCamera` | `Content/Shamble/Core/Camera/DA_ShambleCamera.uasset` | **14 Dec 2026 00:42** |
| `MI_PP_ComicLook` | `Content/Shamble/Core/PostProcess/MI_PP_ComicLook.uasset` | **14 Dec 2026 00:31** |

**The six rows that existed then changed place and date on 14 December 2026 through the folder move (see [FOLDERS.md](FOLDERS.md)); their content was not changed.** The level was copied to its new place and compared: 118 actors of the same classes, 183 painted instances in 51 components, Cull Distance 0 / 0. The paths further down in this file are the old ones.

One thing in the game did change after these notes were written: the soldier now carries a rifle (see [WEAPON_AMK9.md](WEAPON_AMK9.md)).

**The kit meshes row changed content on 14 December 2026, 01:00** (Quarter kit update, see [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md), "The reimport"). All 34 foliage meshes, `SM_Kit_Wall_WindowOpen`, `SM_Kit_Wall_DoorOpen` and their plaster versions were reimported from Astra's newer files; 21 of the 38 have a new triangle count and 22 a new size. This level was not opened or saved for it, but its townhouse and its 183 painted instances now draw the new meshes. The foliage readings further down (what is drawn at which turn) were taken with the old meshes and have not been taken again.

**Rule: compare these dates with the files first. Look again only at what changed, then update the date here.**

Also read once, for reference: `M_PP_ComicLook` 12 Dec 2026 18:22; kit materials and textures 12 Dec 2026 17:54; the level's external objects (18 files) newest 12 Dec 2026 18:17. The editor listed 118 actors against 119 actor files; the extra file was not looked at.

## What is in the level

118 actors: 103 Static Mesh Actors, 4 Instanced Foliage Actors, 2 Post Process Volumes, and one each of Directional Light, Sky Light, Sky Atmosphere, Volumetric Cloud, Exponential Height Fog, Player Start, Skeletal Mesh Actor, WorldDataLayers, WorldPartitionMiniMap.

### The townhouse

- **Front wall:** outer face along y = 1000, facing the street (toward lower y), from x = -160 to 1040. Three bays of 4 m: A (x 640 to 1040), B (x 240 to 640, the door), C (x -160 to 240).
- **Two storeys of 3.5 m.** Ground-floor slab top at z = 1. First-floor slab at z 330 to 350. Roof slab at z 680 to 700 over bays A and B only.
- **Bay C upstairs is a ruin:** `Front_1F_C_BrokenTop`, no roof over it. From above, the grey first-floor slab of bay C shows.
- **Back wall** y 1440 to 1480, plain brick. **East side wall** x 1040 to 1080, one first-floor window. **Party wall** x -200 to -160, between bay C and the ruin yard.
- **Ruin yard** to the west: x -560 to -160, y 1000 to 1440 (`Ruin_Corner`, `Ruin_Back_HalfHeight`).
- Kit pieces: 9 `Wall_Brick`, 8 `CornerPillar`, 8 `FloorSlab`, 3 `Wall_Window`, 2 `Wall_WindowOpen`, 1 `Wall_DoorOpen`, 1 each of `Ruin_HalfHeight`, `Ruin_BrokenTop`, `Ruin_Corner`. All have collision and write custom stencil 4.

### Placed foliage: 10 Static Mesh Actors

No max draw distance, stencil 3, static, one LOD each.

| Actor | Mesh | Actor position | Where it sits (bounds) |
| --- | --- | --- | --- |
| `Moss_Base_A` | `SM_Fol_Moss` | 1030, 1000, 0 | foot of the front wall, bay A (x 793 to 1030, y 929 to 1025, z 0 to 87) |
| `Moss_Base_C` | `SM_Fol_Moss` | 100, 1000, 0 | foot of the front wall, bay C (x -137 to 100) |
| `Moss_Base_Ruin` | `SM_Fol_Moss` | -300, 1000, 0 | foot of the ruin's front (x -537 to -300) |
| `Moss_Base_EastSide` | `SM_Fol_Moss` | 1080, 1300, 0 | foot of the east side wall (y 1063 to 1300) |
| `Vine_Cornice_Roof_B` | `SM_Fol_Moss_Cornice` | 654, 1000, 700 | hangs from the roof edge over the front (x 239 to 672, z 395 to 737) |
| `Vine_Corner_East` | `SM_Fol_Moss_Corner` | 1080, 1000, 700 | wraps the front-east corner at roof height (z 369 to 736) |
| `Vine_Ivy_EastSide` | `SM_Fol_Ivy` | 1080, 1420, 700 | east side wall, upper storey (y 1173 to 1420, z 350 to 714) |
| `Vine_Sill_1F_A` | `SM_Fol_Moss_Sill` | 923, 1000, 438 | under the first-floor window of bay A (x 746 to 934, z 305 to 462) |
| `Vine_Swag_C` | `SM_Fol_Moss_Swag` | 152, 1000, 440 | front of bay C at first-floor height (x -91 to 172, z 260 to 471) |
| `Vine_Cascade_PartyWall` | `SM_Fol_Moss_Cascade` | -200, 1120, 700 | hangs down the party wall on the ruin side (y 1098 to 1282, z 230 to 733) |

`SM_Fol_Moss` and `SM_Fol_Ivy` use `M_Fol_Ivy`; the other five use `M_Fol_VinedMoss`.

### Painted foliage: 183 instances

94 moss clumps and 89 leaves in 4 Instanced Foliage Actors (51 components). All on the ground; none inside the house.

| Foliage actor | What | Count | Area |
| --- | --- | --- | --- |
| `InstancedFoliageActor_0_0_0` | leaves | 40 | x 1 to 1057, y 790 to 993 |
| `InstancedFoliageActor_-1_0_0` | leaves | 49 | x -600 to -28, y 803 to 1364 |
| `InstancedFoliageActor_0_0_-1` | clumps | 47 | x 28 to 1098, y 966 to 1437 |
| `InstancedFoliageActor_-1_0_-1` | clumps | 47 | x -506 to -5, y 971 to 1367 |

- **Where:** 92 on the street side of the front wall (from right at its foot out to 2.1 m into the street), 9 along the east side, 51 in the ruin yard, 31 on the street side of the ruin.
- **Leaves** are flat cards of about 7 to 23 cm lying on the ground at z about 1. **Clumps** are upright cards about 20 to 100 cm wide with their base at z about -1.
- **57 of the 183** sit inside, or within 10 cm of, the bounds of a placed piece (mostly the four `Moss_Base` bushes).
- Cull Distance is 0-0 on all 27 types since 13 December (see [CHANGELOG.md](CHANGELOG.md)). Clumps cast shadows, leaves do not.

### Rubble

| Actor | Bounds |
| --- | --- |
| `Rubble_Street` | x -290 to -54, y 820 to 986, z 0 to 50, in front of the ruin |
| `Rubble_Inside` | x -490 to -250, y 1082 to 1256, in the ruin yard |
| `Rubble_Side` | x -708 to -570, y 842 to 1060, west of the ruin |

### Ramps and test platforms

Template test geometry: 20 `SM_Cube`, 20 `SM_QuarterCylinder`, 12 `SM_Ramp`, 1 `SM_Cylinder`, the floor (`SM_Template_Map_Floor`, label `Floor`, top at z = 0) and a sky sphere.

- **Positions: not looked at**, with two exceptions below.
- The ramp labelled `SM_Ramp12` covers the ground at (2, 874): a painted leaf lies under it.
- The Player Start is at (0, 0, 302): the soldier spawns on a raised round platform, about 2.1 m above the street.
- Seen in the captures: a round grey platform with a green top and a ramp on each side stands in the street in front of the house; grey grid walls ring the area; large flat-green blocks, a green cylinder and a green ramp block stand around the house.

### Other things I had to work around

- **`Conscript_ColourCheck`**, a Skeletal Mesh Actor at (650, 640, 0): a second red-coated soldier standing in the street. It shows in many captures and writes the same stencil 2 as the player, so "character pixels" count both.
- **`SupplyCrateStack_Merged`** at (700, 400, 0), stencil 1, next to it.
- **Two unbound Post Process Volumes:** `PPV_ComicLook` (priority 1, one blendable) and `PostProcessVolume` (priority 0, none). Since 13 Dec 2026 19:44 `PPV_ComicLook` overrides Motion Blur Amount to 0; the other overrides nothing. The project default for Motion Blur is off as well (`Config/DefaultEngine.ini`, same time).
- **Custom stencil values in this level:** 1 crates, 2 characters, 3 foliage, 4 kit. The floor and the test geometry write none.

## What the camera shows

`DA_ShambleCamera` defaults: the camera is 34.7 m behind the soldier and 24.5 m above his feet, looking 30.7 degrees down with a 13 degree lens. Its yaw is -64 + turn, so:

`camera = feet - 3470 x (cos yaw, sin yaw) + 2450 up`

The picture covers the ground from about 2.4 m behind his feet to 19.8 m ahead (my calculation from the lens), and the nearest ground in it is 40.5 m from the camera.

Which side of the house faces the camera, from that formula (my calculation, it matches the contact sheets):

| Side | Turns |
| --- | --- |
| Front (street side) | 64 to 244 |
| East side | 154 to 334 |
| Back | 244 to 360 and 0 to 64 |
| West end (ruin, party wall) | 334 to 360 and 0 to 154 |

Contact sheets of the after-fix captures, 36 thumbnails each: [street](foliage_popping/after_street_contact.jpg), [doorway](foliage_popping/after_doorway_contact.jpg), [inside](foliage_popping/after_inside_contact.jpg).

### Street spot: soldier at (440, -500), 15 m in front of the door

- Camera at turn 0: (-1081, 2619, 2452). It stands on the house side and looks away from the house.
- **The house is in the picture only at turns 90 to 220**, along the top edge: the foot of the front wall, the lower part of the ground-floor windows and the door.
- At turns 0 to 80 and 230 to 350 the picture holds only floor and test geometry.
- **Placed pieces drawn:** `Moss_Base_A` 100 to 170, `Moss_Base_C` 130 to 210, `Moss_Base_Ruin` 150 to 220, `Moss_Base_EastSide` 160 to 170 (hidden behind the house at 100 to 140). The six vines are above the top edge and never in the picture.
- **Painted pieces read as drawn** (after the fix): 2 at turn 90, rising to 37 at turns 160 and 170, 7 at turn 220.
- **What hides what:** the round test platform sits between the soldier and the house at turns 120 to 230, and hides most of the soldier himself at turns 0 to 50 and 330 to 350. The crates and the colour-check soldier stand between the platform and the house.

### Doorway spot: soldier at (440, 1020), in the door of bay B

**Every doorway capture has the soldier 3 m too high** (feet at z = 302, camera at z = 2752). He is wedged in the wall above the door and shows in the first-floor window of bay B at turns 120 to 210. The turns and sides below are from those captures; a soldier standing in the doorway puts the camera 3 m lower.

- The house is in the picture at every turn, seen from above with its roof.
- **Seen by turn:** 0 to 20 back wall and the ruin end; 30 to 70 the west end (ruin, party wall with the cascade vine, the open first floor of bay C); 80 to 110 the front, obliquely from the west; 120 to 200 the front in full; 210 to 240 the front from the east with the east side; 250 to 270 the east side; 280 to 350 the back wall.
- **Placed pieces drawn:** `Vine_Cascade_PartyWall` 350 to 150, `Vine_Cornice_Roof_B` 60 to 240, `Vine_Corner_East` 70 to 320, `Vine_Swag_C` 90 to 240, `Vine_Sill_1F_A` 110 to 210, `Vine_Ivy_EastSide` 160 to 320, `Moss_Base_A` 70 to 130, `Moss_Base_C` 180 to 240, `Moss_Base_Ruin` 170 to 240. `Moss_Base_EastSide` never (hidden 0 to 150, outside the picture after).
- **Painted pieces read as drawn:** 10 to 12 at turns 70 to 120, 10 to 23 at turns 150 to 240, almost none elsewhere.
- **What hides what:** the building hides the painted pieces on its far side, up to 126 of them at once (turn 270).

### Inside spot: soldier at (440, 1240), ground floor of bay B

- Camera at turn 0: (-1081, 4359, 2453).
- The house is in the picture at every turn; the sides by turn are as at the doorway.
- **The soldier is under the first floor and hidden at almost every turn.** He shows only through the front door opening, at turns 140 to 170.
- **Placed pieces drawn:** `Vine_Cascade_PartyWall` 350 to 150 (hidden 210 to 290), `Vine_Swag_C` 70 to 230, `Vine_Cornice_Roof_B` 80 to 230, `Vine_Corner_East` 100 to 310, `Vine_Sill_1F_A` 110 to 210, `Vine_Ivy_EastSide` 160 to 320, `Moss_Base_A` 70 to 150, `Moss_Base_C` 160 to 230, `Moss_Base_Ruin` 180 to 230, `Moss_Base_EastSide` 160 to 170 and 310 to 320.
- **Painted pieces read as drawn:** 16 to 28 at turns 70 to 160, 27 to 36 at turns 170 to 230, 20 at turn 240, 1 to 7 elsewhere. At the default view: 6.
- **What hides what:** the building hides up to 173 of the 183 painted instances at once (turn 290). Seen edge-on from the east or west, the front wall's sill vine is covered by the corner vines.

## What I noticed by eye, and what I made of it

| | Note |
| --- | --- |
| seen | The look is flat colour with dark ink lines. No hatching shows in any capture. |
| seen | Before the fix, the foot of the front wall shows only the four moss bushes. After it, clumps line the wall foot and leaves lie on the street ([zoomed pair](foliage_popping/street_step15_zoom_before_after.jpg)). |
| seen | The roof is wooden boards over bays A and B; bay C shows a grey slab with broken brick walls around it. |
| seen | The back wall is plain brick on both storeys. The front has a door and two ground-floor openings that show wooden boards, and two glazed first-floor windows with teal shutters. |
| seen | A second red soldier and a crate stack stand in the street. |
| seen | In the doorway captures a red figure stands in the middle first-floor window. |
| my reading | That figure is the player soldier, placed 3 m too high by my floor trace. The positions in the result files say the same (z 392 instead of 92). |
| seen | Frames taken while the camera turns are soft; the same views standing still are sharp. |
| seen | With Motion Blur off (13 Dec, evening) a turning frame is still softer than a still one: thinner, fainter ink lines and softer textures, no streaks. Sharpness 359 against 542; with Motion Blur on it was 298 against 640. |
| my reading | What is left is the temporal anti-aliasing (TSR, history at 200%) having less to build on while the picture moves. Not tested by switching it. |
| seen | A few leaves read "partly visible" for one step and fully drawn in the steps on either side. |
| my reading | They are 8 to 15 cm, about 10 pixels wide at this camera, so their coverage flickers at pixel level. Not culling. |
| seen | Some clump cards read as partly inside walls or pillars, and four painted pieces never show from any angle. |
| my reading | The foliage was painted before the rubble, the ramp and some walls were in their final place. |
| my reading | The clump cut sat 0.4 to 0.6 m past 40 m because the engine cuts on the clump's bounds. Not measured further. |

## Open questions

- **The doorway circle should be run again** with the soldier on the floor (z = 92). Cause, proof and fix do not depend on it, but the doorway numbers in [FOLIAGE_POPPING.md](FOLIAGE_POPPING.md) describe a camera 3 m too high.
- Is 0-0 the final Cull Distance, or should there be a far cut? Any cut must clear the farthest ground in view for every camera preset; only the default camera was measured (farthest painted piece in view 59.8 m).
- Positions of the ramps and test platforms: not looked at.
- Level setup, read 13 Dec 2026 (night) from the level's asset tags: World Partition with streaming off, Outliner folders saved with the level, no HLOD layer assets. The camera Blueprint was not opened.
- `Lvl_Design_01` was made from this level as a template that night; this level was not changed by it. See [LEVEL_DESIGN_01.md](LEVEL_DESIGN_01.md).
- `MI_PP_ComicLook` and `M_PP_ComicLook`: not looked at, apart from their file dates.
- A packaged build: not looked at. Everything was seen in Play in the editor.

## Looked wrong, outside the task

- **Four painted instances are buried and can never be seen:** `MossClump_07 [-1_0_-1] #1` and `Leaf_12 [-1_0_0] #2` under `Rubble_Inside`, `Leaf_16 [-1_0_0] #3` under `Rubble_Street`, `Leaf_16 [0_0_0] #1` under `SM_Ramp12`.
- **Painted clumps overlap** each other, the placed moss bushes and the wall foot so closely that 23 of the 183 can never be told apart from a neighbour.
- **`Conscript_ColourCheck` is still in the level**, in the street, and is in the picture at many turns.
- **The street spot is at the rim of the round test platform**, which hides the soldier from the default view.
- The Foliage Types have "Enable Cull Distance Scaling" off, yet `r.ViewDistanceScale` scaled their cull distance. Harmless now that the distance is 0-0.
- The Play window comes out 2 pixels taller than its setting, and the editor writes the window size back into the setting when Play ends. See [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md).
