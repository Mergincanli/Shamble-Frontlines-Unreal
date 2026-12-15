# Townhouse Quarter · Placement in Unreal

[House A · 3 × 1 bays](Recipes/HouseA.json) · [House B · 3 × 2 bays](Recipes/HouseB.json) · [Full-size plan](Recipes/HouseB_Plan.png)

Pick one pavement point for the whole building. Use it as the **front-left outside corner**, even when that corner is cut away. Add that point to each recipe location. All distances below are in centimetres. The plan looks down with **+X right, −Y towards the back**.

![House B floor plan and roof cells with mesh names, actor pivots, headings and chimney positions](Recipes/HouseB_Plan.png)

## Import the original roof kit from FBX if needed

The assets are already installed in Shamble. For another project, use the 38 roof kit FBXs alongside the existing open windows, doorway and floor slab. Keep the existing brick and plaster `SM_Kit_Wall_WindowOpen` files. The two alternate windows in the Blender library use the same names. Both recipes use the original kit versions.

1. Import `T_Kit_QuarterRoof.png` as sRGB base colour. Use `M_Kit_QuarterRoof` for that texture and `M_Kit_Quarter` for the existing atlas. Assign by slot name. The flat deck and chimney use only the roof material. Keep the project’s ink in the post-process.
2. Keep the authored normals, tangents and both UV sets. Use UV0 for colour and UV1 for lightmaps. Leave Nanite off and import each piece separately.
3. In the Unreal 5.9 FBX importer used for the test, enable **Auto Generate Collision** and **One Convex Hull per UCX** on meshes that have UCX. Disabling the first switch discarded those boxes in the test. On the three pilasters and both loose shutters turn collision generation off. Verify the hull count in the source kit’s Audit_Roof.html piece table. The loose guard uses four, including a 112 cm front box.

## Start on the grid

Use scale 1, pitch 0° and roll 0°. Import with scene conversion on and Force Front XAxis off. Keep the authored pivots and UCX collision. Both recipes already use Unreal coordinates. A Blender point (X, Y, Z) becomes (X, −Y, Z) and Blender Z rotation changes sign.

The relative locations and angles are in `position_cm` and `rotation_deg`. Enter them directly under one parent at the pavement point. Rotate the parent to turn the whole house. Keep each storey together with its own floor, shutters and rails. Keep chimneys with the roof. Enter fractional positions in Details with position snapping off.

| House | Outside edges | Wall bases | Slab bases | Roof base H | Deck surface | Top of pots |
|---|---|---|---|---|---|---|
| A · 66 pieces | 1280 × 480 | 0, 350 | −20, 330 | 700 | 930 | 1098 |
| B · 115 pieces | 1280 × 880 before the cut | 0, 350, 700 | −20, 330, 680 | 1050 | 1280 | 1448 |

**Walls.** Start each run 40 cm past the outside corner. The wall pivot is the bottom-left point of its outer face as seen from outside. Local X runs 400 along the bay, local −Y goes 40 into the building, local +Y faces the street. Add 350 to Z for each storey. Projecting sills, trim and balcony decks do not move the pivot.

| Run | Yaw | First full bay on B, ground floor | Next bay |
|---|---|---|---|
| Front | 0° | (440, 0, 0) | X +400 |
| Right | −90° | (1280, −40, 0) | Y −400 |
| Back | 180° | (1240, −880, 0) | X −400 |
| Left | +90° | (0, −840, 0) | The cut module takes the next bay |

**Floors.** Each `SM_Kit_FloorSlab` covers 400 × 400. Put the bottom pivot 20 below walking height. With yaw 0°, use X 40, 440, 840 and Y −40. Add Y −440 for B’s back row. Use the cut slab in B’s front-left cell.

## Join the façades

**Bay joints.** Face each pilaster the same way as its wall. Set its pivot on the exterior plane, 26 cm to the left of the joint as seen from the street. The two front joints at X 440 and 840 take pivots at 414 and 814. The shaft is 38 wide. Keep the same pivot through the entire stack, including the narrower middle piece.

- `SM_Kit_Pilaster_Ground` starts the run with a 52 wide base. The foot ends at Z 59.
- `SM_Kit_Pilaster_Middle` extends the shaft through intermediate storeys. Skip it on A.
- `SM_Kit_Pilaster_Top` carries the capital from local Z 310 to 350, tight under the eaves.

**Sharp corners.** Place one 40 × 40 `SM_Kit_CornerCore` and two pilasters per storey. At A’s front-left corner the core and front pilaster share (0, 0) at yaw 0°. The side pilaster starts at (0, −52) at +90°. Rotate that set about the corner by −90° for front-right, 180° for back-right or +90° for back-left. The older `SM_Kit_CornerPillar` is a separate option. Leave it out of this assembly.

**Cut corner.** Remove the core, its two pilasters and the nearest full bay on each adjoining wall. At the old corner pivot, yaw 0°, set one `SM_Kit_Wall_CutCorner` variant per storey. It includes both 200 cm returns. The diagonal runs from (0, −240) to (240, 0), so the remaining walls meet it at X 440 and Y −440.

1. For B, stack `SM_Kit_Wall_CutCorner_DoorOpen` at Z 0, `SM_Kit_Wall_CutCorner_BalconyClosed` at 350 and `SM_Kit_Wall_CutCorner_BalconyBare` at 700.
2. Place the two diagonal pilasters at (−7.071068, −247.071068) and (210.301515, −29.698485), both at +45°. Stack the same three pilaster types as on the straight walls. Keep normal joint pilasters where the returns meet the next full bays.
3. Replace the first slab at (40, −40) with `SM_Kit_FloorSlab_Cut` at each slab height. Use yaw 0°. If you use a different corner, rotate this whole set around the original outside corner.

## Hang shutters and fit a railing

Choose **Bare** for a clear opening where you can add either shutter, both or neither. **Open** has fixed leaves. **Closed** has a solid backing that blocks passage. Loose shutters are visual, even when they look shut. Use `SM_Kit_Wall_DoorOpen` for a clear doorway.

### Straight balcony · slide

In `/Game/Shamble/Level-Kit/Structures/Townhouse/Sliding`, drag **BP_Kit_BalconySliding** (brick) or **BP_Kit_BalconySliding_Plaster** onto a clear 400 cm bay. Place its pivot where the wall would go. It includes the whole wall, track, deck, railing and two leaves. Place it once.

In **Details → Shutters**, set **Left Open Percent** and **Right Open Percent** independently. Both start at 50. At 0 the leaf is shut, at 50 it slides 36 cm, and at 100 it clears the opening after 72 cm. Turn **Show Left Shutter** or **Show Right Shutter** off to remove either one. The track stays in place. The railing and frame block movement. The shutters and track have no collision. Use **Closed** where a solid barrier is needed.

For a **manual assembly**, begin with `SM_Kit_Wall_BalconyBare` or its plaster version. Use the rows below instead of the Blueprint. Skip the guard if you want no deck. L and R are opening percentages from 0 to 100.

| Part | Local XYZ in cm | Local yaw |
|---|---|---|
| `SM_Kit_Balcony_SlideTrack` | (0, 0, 0) | 0° |
| `SM_Kit_Balcony_SlideRailing` | (80, 0, 0) | 0° |
| Left `SM_Kit_Shutter_Balcony` | (128 − 0.72 × L, 28, 2) | 0° |
| Right `SM_Kit_Shutter_Balcony` | (272 + 0.72 × R, 28, 2) | 180° |

Keep both angles fixed. The slide railing looks like the original railing but its two short side collision boxes stop clear of the moving leaves. The nearest side return is 3.7 cm away. For any rotated host, rotate the offsets by the host yaw, then add its location. Add the host yaw to each heading.

**Recipe examples.** The JSON files preserve the original fixed poses. For a sliding version of House A, use one brick Blueprint at A036 (440, 0, 350), yaw 0°, with both leaves at 100. Omit A062–A064. For House B’s rear balcony use the brick Blueprint at B089 (840, −880, 700), yaw −180°, and omit B112 and B113. This adds a railing at that bay. Leave the cut corner alone.

### Windows and cut corners · swing

Use the bottom hinge pivot on each loose shutter. On a cut corner, measure from the original outside corner. The same host rotation rule applies.

| Mesh and host | Left XYZ | Right XYZ | Face yaw |
|---|---|---|---|
| `SM_Kit_Shutter_Window` · straight | (134, 12, 93) | (266, 12, 93) | 0° |
| `SM_Kit_Shutter_Balcony` · cut | (49.289322, −151.112698, 2) | (151.112698, −49.289322, 2) | +45° |

For a swing of θ, use **face yaw + θ** on the left and **face yaw + 180° − θ** on the right. A swing of 0° is shut, 90° is half open and 180° folds flat outside. For a 30° swing on a zero-yaw window, use 30° left and 150° right.

On a bare cut corner, place `SM_Kit_Balcony_Railing` at (35.147186, −204.852814, 0), yaw +45° relative to the module. This is B107 at Z 700 in House B. The guard projects 57 cm, spans 240 cm and reaches 112 cm above the deck. A swinging leaf crosses the guard from 13° through 173°. Use 0° or 180° with this guard, or omit it for an angled leaf.

## Cap the roof

Use the top of the last wall as **H**. Put the perimeter pivots directly on the wall line at H. The 34 cm eaves projection is built in. The crown reaches H + 250. The deck sits 20 below the crown.

| Cell | Mesh | Placement |
|---|---|---|
| Straight outside edge | `SM_Kit_Roof_Straight` or `SM_Kit_Roof_Dormer` | Same XY and yaw as the wall beneath it. Each covers 400 along the edge and 440 inward. |
| Sharp outside corner | `SM_Kit_Roof_Outer` or `SM_Kit_Roof_OuterDormer` | Same corner pivot and yaw as the core. Covers the first 440 × 440 including both slopes. The dormer version has two openings. |
| Cut outside corner | `SM_Kit_Roof_CutCorner` | Same pivot and yaw as the cut wall. Its diagonal dormer faces the entrance. |
| Interior cell | `SM_Kit_Roof_Flat` | Set the 400 × 400 tile at the cell’s front-left corner at **H + 222**. Its 8 cm thickness brings the top to H + 230. |
| Chimney | `SM_Kit_Roof_Chimney` | Set the base’s front-left pivot on the deck at **H + 230**. Keep the 125 × 69 foot on flat deck. The cap extends 4 past the foot and the pots reach H + 398. |

**A is one bay deep.** Use `SM_Kit_Roof_NarrowEnd` at (0, 0, 700), yaw 0°, and (1280, −480, 700), yaw 180°. Put `SM_Kit_Roof_NarrowMid` at (440, 0, 700), yaw 0°. These three pieces span both slopes and the deck.

**B is two bays deep.** Follow the six cells on the plan. The rear row runs Outer, Dormer, OuterDormer from left to right. The front row runs CutCorner, Dormer, Outer. Both houses already have a continuous deck. Reserve extra flat tiles for uncovered interior cells on deeper buildings.

### Inside corner of an L

Use the slab-grid intersection at the inside elbow as (0, 0). In this example the missing quadrant lies to the front-left, towards −X and +Y. The two outside wall lines are at X −40 and Y +40. Rotate the whole group about the elbow to face another way.

| Mesh | XY relative to the elbow | Z | Yaw |
|---|---|---|---|
| `SM_Kit_Roof_Inner` | (0, 0) | H | 0° |
| `SM_Kit_Roof_ValleyWest` | (−400, 40) | H | 0° |
| `SM_Kit_Roof_ValleySouth` | (−40, 400) | H | 0° |
| `SM_Kit_Roof_Dormer` on the next bay to the left | (−800, 40) | H | 0° |
| `SM_Kit_Roof_Straight` on the next bay towards the front | (−40, 400) | H | +90° |

The last straight and ValleySouth share a pivot. Their different rotations send them into adjacent cells. The three corner pieces meet along the valley. Keep the Inner pivot at H even though its visible geometry starts 22 higher. To reproduce the fit test, add flat tiles at (0, −400), (400, 0), (400, −400), (−400, −400) and (400, 400), all at H + 222 with yaw 0°.
