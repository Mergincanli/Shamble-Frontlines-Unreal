# See-through: cutting the near walls down

Written 14 December 2026, 23:40, by the Unreal Assistant (Claude). The work ran from 22:59 to 23:40. Every value below was read from the assets and the level that evening.

**Changed 15 December 2026, 00:45:**
- **The circle:** it cuts only what is nearer the camera than he is; walls level with him or beyond him are never cut. New values `CircleMarginCm` and `CircleSkipsOuterWalls`.
- **The aim:** it looks past what the see-through hides or cuts away (section 6).
- **B031:** the "85 cm gap" reported on 14 December was a measuring error (section 4).

When the soldier is inside a house, the walls between him and the camera drop to a low cut, so you see him and the room. Nothing is transparent: the wall above the cut is not drawn at all, and the wall's thickness shows as a solid dark top.

## 1. The rules

- **Outside a house nothing changes.** Every kit piece keeps its own material, so not even the shader differs.
- **Inside a house:**
  - **Outer walls of his floor** (walls, corner cores, pilasters, shutters, railings) drop to the cut height when one of their outer faces points towards the camera. When he turns the camera, the set changes: a wall that stops facing the camera rises again. Dropping and rising take `DropTimeS` (0.2 s), at an even speed.
  - **Everything above his floor is hidden:** the upper walls, the floor slabs and the roof. Hidden pieces still cast their shadows, so the rooms stay in the shade of the house. Sun comes in only through doors and windows.
  - **The circle:** anything else between the camera and him gets a round hole of `CircleRadiusCm` (250 cm) around him, with a hard edge, if it meets both of these:
    - it is more than `CircleAboveFeetCm` (30 cm) above his feet;
    - it stands nearer the camera than he does by at least `CircleMarginCm` (20 cm), measured along the ground in the direction the camera looks.
    
    Walls level with him or beyond him are never cut, however high. It never touches the floor he stands on or a piece that has already dropped.
  - **`CircleSkipsOuterWalls` (on):** the outer pieces of the house he is in (walls, corners, pilasters, shutters, railings) only drop; the circle never cuts them. Inner walls and other houses can still be cut.
  - **The aim:** the cursor ray looks past what you can't see: hidden pieces, a dropped wall above its cut, and anything the circle cuts. It takes the first visible thing under the cursor. Shots, movement and sight still use the real walls.
  - **Inner walls:** the inner walls of his room drop the same way when they face the camera. Other rooms keep their walls.
- **Cut height:** `CutHeightCm` (125 cm) above the floor he is on. That is 30 cm above the sill of the ground-floor open window (B031). Its sill was measured at 95 cm, with traces down onto it and across the opening. So every window shows as a notch whose width you can read.
- **On the stairs:** the floor above counts once his feet are `FloorUpCm` (210 cm) above the floor below. He goes back to the floor below once his feet drop under `FloorDownCm` (140 cm).
- **No transparency:** no translucent and no dithered walls. The cut is a clean clip (Masked), so the ink post-process sees ordinary solid surfaces.

## 2. Where to change the values

All of them are on one actor: **`SeeThrough`** in `Lvl_Design_01`, in the Outliner folder **Houses**. Select it; the values are in the Details panel under **See-through**.

| Value | Now | What it does |
| --- | --- | --- |
| `bEnabled` | on | Off: every house stays solid |
| `CutHeightCm` | 125 | Cut height above the floor he is on (sill 95 + 30) |
| `DropTimeS` | 0.2 | Seconds a wall takes to drop or rise |
| `CircleRadiusCm` | 250 | Radius of the round hole around him |
| `CircleAboveFeetCm` | 30 | The hole starts this far above his feet |
| `CircleMarginCm` | 20 | The circle cuts only what is nearer the camera than he is by at least this much, along the ground in the direction the camera looks. Keep it under his capsule radius (about 40), or a wall he stands against stops being opened |
| `CircleSkipsOuterWalls` | on | On: the outer pieces of his house are never cut by the circle, they only drop. Off: they can be cut like everything else |
| `FloorUpCm` | 210 | On the stairs: the floor above counts once his feet are this far above the floor below |
| `FloorDownCm` | 140 | On the stairs: back to the floor below once his feet drop under this |
| `FaceMargin` | 0.05 | How squarely a wall must face the camera to drop. A dropped wall rises only when it faces away by the same margin, so nothing flickers at 90° |
| `StoreyHeightCm` | 350 | The kit's storey height (PLACEMENT.md). Don't change |
| `CutCornerCm` | 240 | The kit's cut corner at the front left (PLACEMENT.md). Standing in it counts as outside. Don't change |
| `Houses` | `House_B` | The houses that take part (their pieces are attached to them) |
| `StairOpenings` | `B038_SM_Kit_FloorSlab` | Slab tiles taken away in Play only, to make a stairwell |
| `Rooms` | `TEST_HouseB_Room_West`, `TEST_HouseB_Room_East` | One box volume per room |
| `InnerWalls` | `TEST_HouseB_InnerWall_01`, `_02` | The inner wall pieces |
| `SwapFrom`, `SwapTo` (sub-category Materials) | `M_Kit_Quarter`, `M_Kit_QuarterRoof` → `MI_Kit_Quarter_SeeThrough`, `MI_Kit_QuarterRoof_SeeThrough` | Which kit material wears which see-through copy while he is inside |

**While playing:**

1. Click **`SeeThrough`** in the Outliner. While Play runs, the Outliner shows the game's actors. If the game has the mouse, press **Shift+F1** first.
2. Change a value in Details. It works at once. `CutHeightCm` was checked this way: walls that are already down move to the new height.
3. Values changed during Play are lost when Play stops. To keep one, type it on the actor again after Play, or right-click the actor during Play and choose **Keep Simulation Changes**.

**The colour of the cut top:** `SeeThroughCapColor` (0.045, 0.032, 0.026, nearly the ink's black). It's a parameter of `MI_Kit_Quarter_SeeThrough` and `MI_Kit_QuarterRoof_SeeThrough` in `/Game/Shamble/Core/SeeThrough`. Open either instance and change it, during Play too. That look is yours to decide.

## 3. How it works

### The assets

| Asset | Folder | What it is |
| --- | --- | --- |
| `BP_SeeThrough` | `/Game/Shamble/Core/SeeThrough` | The logic. One placed in the level: `SeeThrough` |
| `MF_SeeThrough` | same | The material function: the cut, the circle, the cap |
| `MPC_SeeThrough` | same | The values the materials read every frame: camera, soldier, circle radius, circle on or off |
| `MI_Kit_Quarter_SeeThrough`, `MI_Kit_QuarterRoof_SeeThrough` | same | The see-through copies of the two kit materials: Masked, two-sided, switch `SeeThrough` on |
| `M_Kit_Quarter`, `M_Kit_QuarterRoof` | `/Game/Shamble/Level-Kit/Structures/Townhouse/Materials` | Changed: a switch `SeeThrough` (off) in front of Base Colour, and `MF_SeeThrough` wired into Opacity Mask. Blend mode (Opaque) and one-sided are as before, and with the switch off the kit compiles exactly the graph it had. The graph found on disk (14:27, one red for all brick) is kept as it was |

### The material swap

- While he is inside a house, every static mesh in the level that wears `M_Kit_Quarter` or `M_Kit_QuarterRoof` wears its `MI_*_SeeThrough` copy instead. In `Lvl_Design_01` that is 275 meshes, House A's included, so the circle can open any of them. The copy stays on until the last wall is back up.
- Outside, the kit materials come back.
- **Why not make the kit itself Masked and two-sided?** Two reasons. Unreal builds a mesh's distance fields differently for two-sided materials, and Lumen's light uses those fields, so the light could have shifted slightly everywhere. And it would cost something in every frame, in every house. The swap avoids both.
- An uncut copy draws exactly like the kit material: same front faces, back faces not drawn.

### The cut, in the material

- **What `ApplyCut` writes:** on each dropping piece, Custom Primitive Data slot 1 = the cut's height + 100000 (0 = no cut) and slot 2 = 1 (the circle leaves it alone).
- **What `MF_SeeThrough` does:** it clips everything above that height (Opacity Mask 0). That gives a hard edge, with no dither.
- **The solid top:** on a cut piece, the back faces are drawn too, in `SeeThroughCapColor`. Through the cut you see the inside of the wall's far faces in that dark colour, so the wall reads as solid, not a paper shell.
- **Shadows:** nothing is clipped in the shadow pass, so a cut wall keeps its full shadow and the light in the room doesn't change when a wall drops. In the shadow pass the copy draws only the faces the kit material draws.
- **The circle:** a cylinder of `CircleRadiusCm` around the line from the camera to his chest (feet + 90 cm). A point inside it is clipped when both of these hold:
  - it is above `CircleAboveFeetCm`;
  - it is nearer the camera than his chest by `CircleMarginCm`, measured along the ground in the direction the camera looks.
  
  Until 15 December the "nearer" test ran along the slanted line from the camera to his chest. Along that line the high part of a wall just beyond him counted as in front, so the far wall opened above his head.
  
  `MPC_SeeThrough` carries the camera, its direction along the ground (`CamFwdX`, `CamFwdY`), his position, the margin and the switch `CircleOn` (1 while he is inside). With `CircleSkipsOuterWalls` on, `ApplyCut` puts Custom Primitive Data 2 = 1 on every outer piece of the house he is in, which the circle leaves alone.

### How the near walls are picked

At Begin Play, **Classify** sorts every actor attached to a house in `Houses`. For House B that is 114 pieces plus the two test inner walls; B038 is left out as the stairwell.

- **Floor:** from the piece's tag: `Storey 1`, `Storey 2` or `Storey 3` gives floor 0, 1 or 2; `Roof` gives the roof.
- **Kind**, from the mesh name:
  - `Roof`: hidden while he is inside.
  - `FloorSlab`: hidden above his floor.
  - `Shutter`: hangs at an angle, so it takes the facing of the nearest outer edge of the house, or the cut corner's diagonal near the corner. Then it is treated as a wall.
  - Anything else (wall, corner core, pilaster, railing): drops when it faces the camera.
- **Facing** (PLACEMENT.md): a piece's outer face is its local +Y, turned by its yaw. Corner cores also face their local −X. The cut corner also faces −X and the diagonal.
- **Inside a house** means three things:
  - his feet are within the house's outline (made from the wall and corner pivots: 0 to 1280 by −880 to 0 for House B);
  - they are not in the cut corner;
  - they are between −60 cm and 3.2 storeys above its ground.

Every frame, `UpdatePieces` does this:

- **Direction to the camera:** the camera's view direction, flattened to the ground and reversed.
- **Drop test:** a piece of his floor drops when one of its faces has a dot product with that direction above `FaceMargin`.
- **Hiding:** a piece above his floor, or a roof piece, is hidden while he is inside. Hidden pieces have Cast Hidden Shadow on.
- **Outside, and with every wall back up,** it stops at once.

At the default camera turn (yaw −64), the front (+Y) and left (−X) sides of House B drop. At the opposite turn (yaw 116), the right and back sides drop.

### Rooms and inner walls

- Mark each room with one box volume, a `TriggerBox` stretched over the room from floor to ceiling, and put it in `Rooms`. Put the inner wall pieces in `InnerWalls`.
- A wall belongs to every room box it touches, so a wall between two rooms belongs to both.
- It drops only for the room his feet are in, and only when its side away from that room's centre faces the camera.
- **The test:** two rooms on House B's ground floor, and two kit wall pieces (`SM_Kit_Wall_DoorOpen`):
  - `TEST_HouseB_InnerWall_01` stands between the rooms;
  - `_02` stands inside the west room, across its front;
  - they are in the Outliner folder `Houses/HouseB_RoomsTest`, next to the room boxes.

### The stairs

House B had upper slabs but no stairwell and no stairs. Two test additions make them:

- **14 grey test steps** (`TEST_HouseB_Step_01` to `_14`, folder `Houses/HouseB_StairsTest`, `MI_Test_Grey`):
  - each step is 25 cm high and 29 cm deep, 400 cm wide;
  - they run along the right wall from the ground floor up to 350 cm.
- **The slab above them (`B038`)** is hidden with no collision in Play only (`StairOpenings`). In the editor, House B is unchanged.

## 4. What was checked in Play

All of it was checked from the default game camera in `Lvl_Design_01`.

| Check | Result |
| --- | --- |
| Pieces | 114 sorted: 89 walls, cores, pilasters, railing and shutters; 17 slabs (the 18th, `B038`, is the stairwell); 8 roof pieces. Plus the 2 inner walls |
| Outside | nothing dropped, nothing hidden, circle off, kit materials on |
| Ground floor, default turn | 13 dropped: the cut corner `B007`, the front walls `B011` and `B013`, the left window `B031`, the corner cores `B014` and `B028`, and 7 pilasters. Everything above his floor hidden: upper walls, slabs and roof |
| Drop timing | `B011` went 0, 0.08, 0.17 … 1.0 at 0.200 s: even, 0.2 s |
| Four camera turns of 90° | each turn dropped the two sides facing the camera; no piece flickered (each changed at most twice in 360°) |
| Stairs, walking up with W | floor 1 counted between 160 and 248 cm (the rule says 210). Teleporting step by step: up at about 210, back down under about 140. The stairwell slab stays hidden on floor 1 |
| Leaving | the walls rise in 0.2 s, then the kit materials come back |
| `CutHeightCm` changed while playing | taken at once (125 → 150) |
| Inner walls | east room: `InnerWall_01` drops, `_02` (west room) stays. West room: `_02` drops, `_01` (faces away) stays |

**Window notches** (the clear width between sill and cut, measured with traces 110 cm above the floor):

- 125 cm wide: `B013`, `B017` and `B027` (ground floor) and `B045` (first floor).
- **`B031` (corrected 15 December):** reported on 14 December as 85 cm wider, with "85 cm of solid wall with no collision". That was my measuring error: the script took the first and last open sample (140 and 350 cm) as one span.
  - **The real finding:** a zero-width seam in the mesh's complex collision (its triangles). It sits at exactly 350.0 cm along the wall from its pivot end, between 95 and 255 cm up. Rays at 349.5 and 350.5 cm hit; only a ray exactly on that triangle edge slips through. Its window is 125 cm, like the others.
  - **The mesh:** `SM_Kit_Wall_WindowOpen_Plaster` (`/Game/Shamble/Level-Kit/Structures/Townhouse/Meshes`). Its simple collision (4 convex hulls) is solid everywhere except the window, on all 7 copies in the level.
  - **Other copies:** the same edge is in every copy, since they share the mesh. Only B031's placement puts a ray exactly on it: the other six block every ray from 340 to 360 cm in 0.5 cm steps.
  - **Sight, shots and the aim are not affected.** `BPC_Vision`, the rifle and the soldier's aim trace simple collision.
- No notch at the closed windows `B023` and `B063`, which are shut.
- No notch at `B019`: the test stairs stand in front of it.

**Frame time** (soldier inside House B, ground floor, default camera; 120-frame averages and three GPU dumps):

| | Before (23:05) | After (23:35) |
| --- | --- | --- |
| GPU frame | 3.13, 3.39, 3.57 ms (mean 3.37) | 3.21, 3.00, 2.99 ms (mean 3.07) |
| Game thread, world tick | 1.33 ms | 2.67 ms, of which `BP_SeeThrough` 1.30 ms |
| Frame | 17.5 ms (the editor's 60 fps cap) | 16.6 ms (the same cap) |

Outside, `BP_SeeThrough` costs 0.07 ms. The GPU is not slower inside: the hidden floors save about as much as the cut costs. The 1.30 ms is Blueprint work: it walks through all 116 pieces every frame (`UpdatePieces` 1.22, `Faces` 0.24, `InnerFaces` 0.15 ms).

**Pictures** in [see_through/](see_through/), 8 captures in all:

1. `see_through_1_outside_behind_house.jpg`: he stands behind House B. The house is whole, the roof is on, and the kit materials are on.
2. `see_through_2_ground_turn0_notches.jpg`: ground floor, default turn. The window notches are marked yellow.
3. `see_through_3_ground_turn180_notches.jpg`: ground floor, turned 180°. Sun comes in through the back door; the rest of the room is in the hidden floors' shade.
4. `see_through_4_stairs_halfway.jpg`: halfway up the stairs, feet at 187 cm. He is still on the ground floor.
5. `see_through_5_first_floor_window_notch.jpg`: first floor, at window `B045`. Its notch is marked; the stairwell shows the test steps.
6. `see_through_6_circle_only.jpg`: the circle alone, with `FaceMargin` set to 2 on the Play actor so no wall drops.
7. `see_through_7_rooms_east.jpg` and 8. `see_through_8_rooms_west.jpg`: the inner walls.
- `see_through_zoom_cut_tops.jpg` and `see_through_zoom_circle_beside_him.jpg`: enlarged details.

**How the ink draws it:**

- **Cut tops:** the cap colour is almost the ink's black. Each cut top reads as one solid black band as wide as the wall, with a crisp edge against the plaster. The ink line doesn't show separately on it.
  - The window notches are gaps in that band, with the light stone sill inside.
  - Where the left wall's cut crosses a pilaster and a shutter, a small patch is grainy.
- **Circle edge:** a clean curve with an ink line along it. No dark top shows there, because the hole runs along the line of sight.
- **Flicker and pops:** nothing flickered. These things change in one frame, by design:
  - the floors above and the roof disappear when he enters or changes floor;
  - the circle opens and closes;
  - the material swap happens on entering, but it doesn't change the look.
- **Not checked:** whether Lumen's light settles visibly in the first frames after the swap (stills only).

## 5. What is still open

- **Things mounted outside the wall pieces:** raised bricks (`BP_RaisedBricks`), vines on walls and wall decals. None of them stand at House B in `Lvl_Design_01`, so nothing was built for them.
  - A piece attached to the house that wears a kit material drops like a wall.
  - A decal, or anything with another material, would have to be hidden while its wall is down.
- **Only the two kit materials take part.** Trees, props, the dummies and the grey test pieces are never cut, and the circle never opens them.
- **Only House B is in `Houses`.** House A was not to be changed in this task. To add a house, add it to `Houses`: its pieces must be attached to it with their Storey tags, as the Quarter kit's layout already does.
- **The stairwell is a whole slab tile hidden in Play.** The kit needs a slab with an opening, and real stairs. The test stairs block window `B019`.
- **The circle is wide.** At 250 cm it still bites a wall beside him where that wall runs towards the camera: the part nearer the camera than he is counts as in front.
  - `CircleSkipsOuterWalls` stops this for his house's outer walls.
  - Inner walls are still bitten: `InnerWall_01` beside him at the back-wall spot (picture `fix_2_after_backwall.jpg`).
  - A smaller `CircleRadiusCm` reduces it.
- **Cut height:** one value for every floor. The upper floors' sills were not measured; window `B045`'s notch shows, so its sill is below 125.
- **Inner walls are listed by hand** in `InnerWalls`. A kit inner-wall piece attached to the house is not found on its own yet; a tag such as `Inner` could do that.
- **Cost:** 1.3 ms of game thread while he is inside. If that matters: walk only his house's pieces, or move the loop into C++.

## 6. The fixes of 15 December 2026

The work ran from 00:06 to 00:45, from Mustafa's Play test in House B.

### Bug 1: inside, the soldier faced the wrong way

- **Cause:** the cursor ray hit pieces you can't see, which keep their collision:
  - the dropped front wall above its cut (`B013`, at 271 cm against a 126 cm cut);
  - the hidden floors and roof.
  
  He turned to that point. The vision cone follows the aim, so it turned too, and the rifle shot into the invisible wall. In the "before" test he faced 41° off, and the dummy stayed at 100.
- **Fix:** **`AimTrace`** in `BP_SeeThrough` (From, Dir, Length, Soldier → Hit, Point, VisibleFrom). It traces as before (Visibility, simple collision), up to 8 times. Each time it looks past one of these:
  - a hidden piece;
  - a dropped piece hit above its cut. If the ray comes down onto that piece's cut top inside its footprint, the cut top is the point;
  - anything the circle cuts (`CircleCuts`, the material's rule in Blueprint).
  
  The soldier's Tick calls it when the level has a `BP_SeeThrough`; otherwise it does the old trace.
- **`RayFrom` moves forward:** when something was looked past, `RayFrom` is moved to 5 cm before the visible point. The rifle repeats the ray to see whether the point is on a floor. With the old start it would meet the hidden ceiling, call that a floor, and aim 120 cm too high.
- **What uses the real walls:** shots, movement and sight. Only the aim point and that start point changed.

### Bug 2: the circle opened walls beyond him

- **The new rule** is the one in section 1: "nearer" is measured along the ground in the direction the camera looks, minus `CircleMarginCm`.
- **`CircleSkipsOuterWalls`** (on) keeps the circle off the outer pieces of his house.
- **At an angle:** where the camera looks at a wall at an angle, the stretch of that wall off to one side can still be nearer by this measure. At the back-wall spot, the depth rule alone (switch off) still cuts 29 of 148 points on the back wall: `B027`, more than about 1.4 m to his left. With the switch on: none.

**Can he end up hidden behind an outer wall with the switch on?**

- **In House B, no.** House B is convex. An outer wall of his floor can only stand between the camera and him if its outer face points towards the camera, and then it drops.
  - A wall that doesn't drop faces away, or lies within 3° of edge-on (`FaceMargin` 0.05).
  - An edge-on wall would have to lie in his line of sight within about 4.4 m of him, below the 350 cm wall top. Within those 4.4 m, the line moves at most 22 cm sideways off the wall's direction. His capsule keeps him at least 40 cm from its inner face.
  - The floors below are under his feet.
- **In every test he was visible:** on both floors at all four turns, and at the three spots, nothing visible stood between the camera and his chest.
- **Where it can happen:**
  - In an L- or U-shaped house, the other wing's outer wall can stand between the camera and him with its outer face turned away. It wouldn't drop, and with the switch on the circle wouldn't cut it.
  - Other houses are not affected by the switch: their walls are still cut.

### What was checked in Play

All of it was checked from the default game camera, plus turns.

| Check | Result |
| --- | --- |
| Aim, ground floor and first floor, four camera turns each (yaw −64, 26, 116, −154), dummy 350 cm to his +x | All 8: he faces the dummy within 4.4°, the vision eye within 4.4°, the aim point on the dummy, nothing visible between the camera and his chest. 8 of 8 shots hit (100 → 50); one click had to be repeated because the click didn't arrive while aim was held |
| Before the fix, same spot, default turn | faced 41° off; first hit `B013` above its cut; shot hit that wall; dummy 100 |
| Back to the back wall (ground floor, house-local 480, −795) | Before: 136 of 176 points on the back wall above his head cut. After, switch on: 0 wall points cut. Switch off: 29 (`B027`, left of him) |
| Beside the left wall upstairs (95, −560, first floor), camera turned 180° | Switch on: 0 wall points cut. Switch off: 81 (`B063`, the stretch nearer the camera) |
| Inner wall between the camera and him (`InnerWall_02`, him at 760, −100, camera turned 90°) | The circle still opens it: 119 of 167 points on its face cut, and he is fully drawn although the wall stands on the line to his chest at about 3 m |

(The "points cut" are counted with `CircleCuts`, the Blueprint copy of the material's rule. The pictures show what the material draws.)

**Pictures** in [see_through/](see_through/), from the default game camera:
- `fix_1_before_facing.jpg` and `fix_1_after_facing.jpg`: the aim, before and after. The yellow arrow is where he faces. The magenta line runs to the aim point; before the fix it ends on the invisible wall, which lies on the cursor's ray.
- `fix_2_before_backwall.jpg` and `fix_2_after_backwall.jpg`: back to the back wall, before and after.
- `fix_4_after_innerwall.jpg`: the inner wall `InnerWall_02` between the camera and him is opened. It is below the frame; he is fully drawn.
- 6 captures in all: `fix_1_after` was taken twice because a test run was cut off.
