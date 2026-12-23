> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Environment\ViaductInd.md`, last changed on the PC on 20 December 2026 at 19:49 (Amsterdam time) and copied here on 23 December 2026 at 01:30. Word for word below this note. The PC's file is the master. Which links work from GitHub: see the note on top of [README.md](../README.md).

# Viaduct and industrial works · Phase 3

## 20 December 2026 · 19:43 CET · Astra · Industrial brickwork installed

[Compare the factory and chimney](../../Environment/Gruenderzeit/Viaduct/WorksReview/index.html) · [Installed checks](../../Environment/Gruenderzeit/Viaduct/Checks/Industrial.json) · [Placement list](../../Environment/Gruenderzeit/Viaduct/Placements.json)

Use the **400 cm** BrickTrim window on the two long walls. Use **SM_Kit_Gruend_Upper_WindowPediment_BrickTrim_360** at unit scale on the short upper walls E147, E150, E153 and E156. Each pair spans the 720 cm between the corner returns. Leave their separate window inserts E148, E151, E154 and E157 and the corresponding limestone lower walls at X scale 0.9. Keep the existing rotations and signed corner scales. The shorter window insert starts 118.8 cm along each local bay at Z 80.

The intact and broken roof modules V044–V047 start at Z 700. Place the 8 m tapered chimney V048 directly on the yard. Keep the upper walls, roof bays and chimney at unit scale. Apply the matching Quarter or Klinker masonry material on slot 0 from each kit. The skylight glass retains its separate slot and dusk override. Existing levels load the revised pieces automatically. For a manually assembled hall, swap a compressed upper bay for the 360 cm one and reset only that wall’s X scale to 1.

The standalone ViaductProof maps retain their older trim choices. Two plain short bays there use a [preview-only FBX](../../Environment/Gruenderzeit/Viaduct/Proof/SourceArt/SM_Kit_Gruend_Upper_WindowPediment_360.fbx). Use the BrickTrim version in the game.

## 20 December 2026 · 18:53 CET · Brick scale on the large arches

[Compare left, right and straight spans](../../Environment/Gruenderzeit/Viaduct/ArchReview/index.html) · [Measurements and Play results](../../Environment/Gruenderzeit/Viaduct/Checks/LargeArch.json)

The six revised 15° modules are installed at their existing paths in Unreal and in the standalone preview. Existing levels pick up the corrected brickwork on reload. Keep scale at (1, 1, 1). Choose an ArchEntry followed by an ArchExit of the same hand for a 30° opening. Use the same signed track transforms as before. The deck stays at 700 cm and the opening reaches 563 cm.

For the supplied route, use Abutment_CurveRight_15 at B001 with its start face exposed and Abutment_CurveLeft_15 at B064 with its finish face exposed. The opposite faces are mating surfaces. The centre connector at B032 remains straight. Follow [Bends.json](../../Environment/Gruenderzeit/Viaduct/Bends.json) for exact placements.

Slot 0 uses M_Kit_Viaduct for Quarter. Override it with MI_Kit_Viaduct_Klinker on all masonry in a dark run. Neither finish needs a texture scale adjustment. The approved straight, broken and pedestrian pieces remain as delivered. For reviewing the change, select Wall, move the divider and then inspect the Spring line and Crown on both turns.

## 20 December 2026 · 18:04 CET · Approved brick revision

Use the same three passage modules and keep their original scale. The built-in mapping handles either approved brick finish. [Compare the two arches](../../Environment/Gruenderzeit/District/Polish/Review.html#stills).

## Installed 20 December 2026 · Street signs and factory joints

[Open the comparison and video](../../Environment/Gruenderzeit/District/Polish/Review.html) · [Settings, actor IDs and directions](../../Environment/Gruenderzeit/District/Polish/AUDIT.md). Copy **District** recursively plus **Street names** for 652 entries. Search **N001** or **N002** and edit StreetName in Details. Choose PlateMaterial for stone or enamel. Keep P127 clear. Use E121–E161 and V044–V048 together for the factory. Never alternate stone and BrickTrim bays within one facade. Separate different families with a full-width party-wall pilaster. Preserve the signed corner scales and Z 700 eaves. Older rollout totals are historical.

**19 December 2026 · Phase 3 approved, including the curved viaduct, curved tracks and Klinker**  
**All 29 Phase 3 meshes installed in ShambleFrontlinesUnreal · 20 December 2026 at 00:17 CET**

[Gründerzeit library](../../Environment/Gruenderzeit/index.html) · [Art handover](../README.md) · [Visual review](../../Environment/Gruenderzeit/Viaduct/Review.html) · [Scorecard](../../Environment/Gruenderzeit/Viaduct/AUDIT.md) · [Unreal checks](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Proof.md) · [Approved building and street](Gruenderzeit_and_GruenderStreet.md)

**All three phases together · 20 December 2026 at 00:39 CET.** [Klinker dusk](../../Environment/Gruenderzeit/District/KlinkerDusk_Arch.png) joined the first three at 01:05 CET. Open `L_Gruender_District`, `L_Gruender_District_Klinker`, `L_Gruender_District_Dusk` or `L_Gruender_District_Klinker_Dusk` in **Content → Shamble → Maps**. Pilot **District Overview** for the [original composition](../../Environment/Gruenderzeit/District/index.html). The same 48 V actors and 37 supports sit beside the shop and courtyard. Bring the top-level **Dressing** folder for planting and contact wires. [Copy the assembly](Gruenderzeit_and_GruenderStreet.md#use-the-installed-district) · [Tests](../../Environment/Gruenderzeit/District/Report.md)

## Use the installed railway and works

[Compare the installed finishes and calculate track positions](../../Environment/Gruenderzeit/Viaduct/Installation/Works/index.html) · [34 added packages, settings and live tests](../../Environment/Gruenderzeit/Viaduct/Installation/Works/Report.md) · [Track planner](../../Environment/Gruenderzeit/Viaduct/Review.html#planner)

In **Content → Shamble → Maps**, open one level and press Play. For modular assembly, stop Play, select the actors inside the indicated Outliner folder and press **F**. Copy the full selection into your level to retain the offsets, collision and stencil. Leave the paving, player start and lighting behind.

| Level | Outliner | Use |
|---|---|---|
| `L_Viaduct_Works` | Works | [Three arches](#build-the-three-arches), [elevated line](#lay-the-elevated-line), [turnout](#join-the-ground-siding) and [factory](#cap-the-factory) in Quarter brick |
| `L_Viaduct_Works_Klinker` | Works | Same layout with [Klinker](#switch-the-masonry-to-klinker) on the 14 Phase 3 masonry placements and 41 wall, corner or insert actors |
| `L_Viaduct_Curves` | Curves | [Single and dual track bends](#snap-the-modular-curves), 43 pieces on five separate runs |
| `L_Viaduct_Bends` and `L_Viaduct_Bends_Klinker` | Bends | [Elevated curved bridge](#build-a-curved-viaduct) installed 19 December, unchanged |

**Find the kit** in `/Game/Shamble/Level-Kit/Structures/Viaduct`. Use the 29 meshes in **Meshes**, both brick finishes in **Materials** and the two sets of atlas maps in **Textures**. For the hall, take the four roof actors and chimney V044–V048 together with **Works → Factory walls** E121–E161. The eight supporting mesh types and their finishes live in the adjacent `Gruenderzeit` folder. Use the 360 cm upper ends at unit scale and keep the window inserts and roof glass in their existing slots.

The two Works levels use V001–V048 and E121–E161 from [the approved district](../../Environment/Gruenderzeit/Viaduct/Placements.json). V005 is the passable pier, V007 the broken end, V040 the turnout and V046 the damaged roof. Search C002 or C020 in Curves for the single bends. C012 and C030 start the dual bends. The four district levels also include the entire street approach, courtyard and corner shop.

[Quarter in Play](../../Environment/Gruenderzeit/Viaduct/Installation/Works/Quarter_Arch.png) · [Darker factory](../../Environment/Gruenderzeit/Viaduct/Installation/Works/Klinker_Works.png) · [Turnout](../../Environment/Gruenderzeit/Viaduct/Installation/Works/Quarter_Switch.png) · [Ground curves](../../Environment/Gruenderzeit/Viaduct/Installation/Works/Curves_Rail.png)

## Use the installed bridge

[Interactive placement guide and live Play views](../../Environment/Gruenderzeit/Viaduct/Installation/index.html) · [Installed files and tests](../../Environment/Gruenderzeit/Viaduct/Installation/Report.md) · [One arch by hand](#one-arch-in-unreal) · [Plan a longer run](../../Environment/Gruenderzeit/Viaduct/Review.html#bridgeplan)

1. In ShambleFrontlinesUnreal, go to **Content → Shamble → Maps**. Open `L_Viaduct_Bends` for standard Quarter or `L_Viaduct_Bends_Klinker` for dark brick. Press Play to start at the foot of the first arch. Stop Play and use **Play From Here** on the railway to try the upper route.
2. In the Outliner select all 67 actors under **Bends**, including the numbered subfolders. Press **F** to frame the bridge. Copy those actors together into a working level. Leave **Lighting** and **Setting** in the example. For a smaller piece, take matching Entry and Exit groups and check the portal spacing below.
3. For custom bridges, use `/Game/Shamble/Level-Kit/Structures/Viaduct/Meshes`. The two finishes are under **Materials**, with their maps under **Textures**. For freshly placed pieces set **Mobility** to Static, **Collision Presets** to BlockAll, **Render CustomDepth Pass** on and **CustomDepth Stencil Value** to 4. Keep shadows and ray tracing visibility on. Keep the 15 masonry overrides separate from the tracks and ironwork.
4. The first rollout installed 16 mesh types for the elevated S-curve. The remaining 13 arrived with the straight railway and works on 20 December. All five levels are examples. Existing gameplay levels remain unchanged.

[Quarter in Play](../../Environment/Gruenderzeit/Viaduct/Installation/Quarter_Road.png) · [Klinker in Play](../../Environment/Gruenderzeit/Viaduct/Installation/Klinker_Road.png) · [At rail height](../../Environment/Gruenderzeit/Viaduct/Installation/Klinker_Deck.png)

## Approved source and standalone proof

Blender 5.2.3 LTS and Unreal Engine 5.9.0

Mustafa approved the [original Phase 3 kit](../../Environment/Gruenderzeit/Viaduct/Review.html) with the **563 cm arch crown and existing portal steelwork**. Keep both. He also approved the [four modular tracks](../../Environment/Gruenderzeit/Viaduct/Review.html#planner) and [optional darker Klinker masonry](../../Environment/Gruenderzeit/Viaduct/Review.html#klinker). The [combined railway masters](../../Environment/Gruenderzeit/Viaduct/) include all of those additions. Townhouse Quarter brick stays the default.

Mustafa approved all ten [curved viaduct modules](../../Environment/Gruenderzeit/Viaduct/Review.html#bends). [Build one arch](#one-arch-in-unreal) to learn the pivots, [assemble a custom run](#build-a-curved-viaduct) or open the [bridge planner](../../Environment/Gruenderzeit/Viaduct/Review.html#bridgeplan) for the full S-curve. The [isolated Unreal checks](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Bends.md) cover both finishes, six openings and all seven portals.

**Open [ViaductProof.uproject](../../Environment/Gruenderzeit/Viaduct/Proof/ViaductProof.uproject) and press Play.** The default map is `/Game/Viaduct/Proof/L_Viaduct_Day`. In the same folder, open `L_Viaduct_Dusk` to check the lit works or `L_Viaduct_Uninked` to inspect the masonry and steel joints without the comic pass. This package leaves the live game and the two approved source kits unchanged.

![Three brick arches, steel portals, the torn eastern end and sawtooth roofs in Unreal daylight](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bridge.png)

[Plan view](../../Environment/Gruenderzeit/Viaduct/Views/UE_Plan.png) · [Utility passage](../../Environment/Gruenderzeit/Viaduct/Views/UE_Door.png) · [Fracture](../../Environment/Gruenderzeit/Viaduct/Views/UE_Breach.png) · [Switch](../../Environment/Gruenderzeit/Viaduct/Views/UE_Switch.png) · [Roof damage](../../Environment/Gruenderzeit/Viaduct/Views/UE_Skylight.png)

## Find the right piece

- In the World Outliner, search for `V003` for the first arch, `V005` for the utility pier, `V007` for the collapse, `V040` for the turnout or `V046` for the shattered roof. Each actor label starts with its ID in [Placements.json](../../Environment/Gruenderzeit/Viaduct/Placements.json).
- Pilot `Camera_Grand` for the complete district. Use `Camera_Door`, `Camera_Breach`, `Camera_Switch` and `Camera_Skylight` for details. Judge readability at **1920 × 1080** with `Camera_Game`. The standing reference is at (5440, −60, 0), with a 13° vertical field, 30.73° down and −64° Unreal yaw.
- Find the 29 meshes in `/Game/Viaduct/Meshes`. The 15 original meshes, four track curves and ten curved bridge pieces share one default atlas. The original materials, variant parent and Klinker instance live in `/Game/Viaduct/Materials`. Both sets of three textures are in `/Game/Viaduct/Textures`. The cameras, figures, backdrop, lights and borrowed comic effects belong to the demonstration. The compact viewer omits the gameplay pawn used for movement tests.

## Build the three arches

All positions below are **Unreal XYZ in centimetres**. The 48 new actors V001–V048 use yaw 0° and scale 1. Add `SM_Kit_Viaduct_` to each mesh name. The railway runs along +X. The near edge is at Y 0 and the far edge at Y −640. The arch roads cross the railway along Y. Place the support origins at **road Z 0**. The buried 20 cm skirt is already modelled.

| ID | Mesh | X at the near left corner | Purpose |
|---|---|---:|---|
| V001 | `Abutment_4m` | 3600 | Closed approach, 400 cm long |
| V002 | `Pier_Solid` | 4000 | 240 cm support with medallion and steel brackets |
| V003, V004 | `ArchSpan_8m` | 4240, 5040 | Two consecutive arches. Each includes its own half-piers |
| V005 | `Pier_UtilityDoor` | 5840 | 240 cm support with a recessed through-passage along X |
| V006 | `ArchSpan_8m` | 6080 | Third arch |
| V007 | `End_Broken` | 6880 | 400 cm collapse toward +X, including torn rails and guards |

For more arches, repeat the span every **800 cm**. Each extra full pier moves everything beyond it by **240 cm**. Keep the recessed utility opening centred on Y −320 so it lines up with the mouths in the two adjoining half-piers. Leave the passage clear from X 5440 to 6480. The portal trims narrow the opening to 164 cm with an arched crown around 254 cm high.

The 17.5 cm brick courses follow the Townhouse Quarter finish. At a 240 cm pier exit, the horizontal paint pattern restarts six bricks along while the mortar beds stay level. Inspect the [pier contacts](../../Environment/Gruenderzeit/Viaduct/Checks/Surfaces_05_Pier.json) if a line looks broken. Place ivy separately.

## Lay the elevated line

The structural deck is **Z 700**. The rail crowns and flat track collision are **Z 722**. Starting the tracks at the crown height adds an unwanted second rise.

| Mesh | Placement on the deck |
|---|---|
| `RailDual_4m` | Start at (3680, −320, 700). Place eight pieces at 400 cm intervals, last origin X 6480. The track centres are Y −190 and −450. |
| `GuardRailing_4m` | Use the same eight X origins at Y −11 and −629. Each railing is 115 cm high and its pivot is on its centreline at the start of the run. |
| `ParapetPillar` | Centre the square bases at (3640, −30, 700) and (3640, −610, 700). |
| `CatenaryPortal` | Centre the frames at X 4080, 5280 and 6480, Y −320, Z 700. The 620 cm crossarm sits above two masts whose centres are 280 cm either side. Only the lower masts block movement. |

Stop the separate rails and guards at X 6880. The broken end continues both into the fracture. Avoid placing a complete track over the exposed girders. Add long overhead wires with separate Unreal splines between the short droppers.

### Join the ground siding

1. Place `RailSingle_4m` at X 6080, 6480 and 6880, Y −1320, Z 0. Put the single end of `RailSwitch_8m` at (7280, −1320, 0).
2. Start `RailDual_4m` at (8080, −1320, 0). The gauge is **143.5 cm between inner rail faces**. The 460 cm switch bed meets a 520 cm dual bed, leaving 30 cm shoulders on each side. The centre of the ballast drops from 7 to 5.4 cm. Keep the steel aligned and dress the shoulders separately if needed.
3. Put `BufferStop` at (8240, −1190, 22) and (8240, −1450, 22). Its origin sits on the rail crown at the approach end. The stays extend along +X.

For a custom spline, use the straight track's local X as the spline forward axis. The eight intermediate cuts allow bending. Keep the turnout and stops rigid. Recheck gauge, rail end tangents, sleeper spacing and walk collision after deformation. The [measured joints](../../Environment/Gruenderzeit/Viaduct/Checks/RailContacts_05.json) cover the original placed layout.

## Snap the modular curves

In the live game open `/Game/Shamble/Maps/L_Viaduct_Curves`. For the earlier isolated proof open `/Game/Viaduct/Proof/L_Viaduct_Curves` or select **Yard | Modular curves** in the Blender SOURCE scene selector. The [track planner](../../Environment/Gruenderzeit/Viaduct/Review.html#planner) and [Curves.json](../../Environment/Gruenderzeit/Viaduct/Curves.json) cover five ground-level runs with 43 actors, C001–C043. Keep these coordinates separate from the district's 652 placements.

1. Match the width to `RailSingle_4m` or `RailDual_4m`. Begin at the **centre of the entering ballast edge**, on the bed at local Z 0. For a dual piece the pivot is between the track centres. Forward is local +X. Keep scale 1, pitch and roll 0. Each rigid piece turns 15° on a 1600 cm centreline radius.
2. Choose the hand while facing along +X. The table gives the next pivot relative to the current entry frame, in **Unreal cm**. The next actor starts at the same Z.

| Hand | Single | Dual | Local exit X, Y | Add to yaw |
|---|---|---|---:|---:|
| Left | `RailSingle_CurveLeft_15` | `RailDual_CurveLeft_15` | 414.110472, −54.518678 | −15° |
| Right | `RailSingle_CurveRight_15` | `RailDual_CurveRight_15` | 414.110472, +54.518678 | +15° |

3. Rotate that offset by the **current** yaw θ before adding the yaw change. With the table values `dx, dy`, set `X′ = X + dx cos θ − dy sin θ` and `Y′ = Y + dx sin θ + dy cos θ`. Convert θ to radians for functions expecting radians. In Unreal, Transform Location with the current actor transform and local point (dx, dy, 0) gives the same result. Continue with the new yaw. Leave the offsets unrounded until the end. In Blender reverse the Y and yaw signs.

**Quarter turn.** Six consecutive left curves finish at (1600, −1600, 0) with yaw −90° relative to the first curved entry. Six right curves finish at (1600, +1600, 0) with yaw +90°. Add a straight there to continue along the exit tangent. The same offsets work for both widths.

**S return.** Follow C039–C042 in the single-track example. Left, right, right, left gives exit headings −15°, 0°, +15°, 0°. After those four curves the line is back on its original axis, 1656.441889 cm ahead. C043 continues straight. For a parallel offset instead, stop after the first left and right pair, 828.220944 cm ahead and 109.037356 cm to the left.

The [curve fit check](../../Environment/Gruenderzeit/Viaduct/Checks/CurveFit.json) covers all 38 joins. The inner rail faces are 143.5 cm apart at each subdivision. The nine straight chords per piece narrow the gauge by about 0.15 mm at their midpoints. Each curve has nine flat collision boxes at Z 22. They overlap to keep the surface continuous and can extend about 3.84 cm on singles or 7.62 cm on doubles beyond the inside end corners. Check exposed ends when placing a buffer.

## Build a curved viaduct

In the **isolated proof project**, open `/Game/Viaduct/Proof/L_Viaduct_Bends` for Quarter brick or `/Game/Viaduct/Proof/L_Viaduct_Bends_Klinker` for the darker version. In Blender SOURCE, use **Viaduct | Sweeping bends** and **Viaduct | Klinker bends**. Both scenes use the same 67 placements in [Bends.json](../../Environment/Gruenderzeit/Viaduct/Bends.json). The original district and ground-level track studies have separate coordinates.

[Full bridge](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bends_Wide.png) · [Plan](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bends_Plan.png) · [Underpass](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bends_Underpass.png) · [Portal feet](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bends_Mast_Uninked.png) · [Klinker](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bends_Wide_Klinker.png)

### Use the planner

1. In the [bridge planner](../../Environment/Gruenderzeit/Viaduct/Review.html#bridgeplan), choose **Viaduct**. The **Full bridge** preset reproduces the proof. Enter **road Z** for the masonry base. The planner raises the dual track, guards and portals by 700 cm.
2. Read the sequence in the direction of travel. Each pair of consecutive 15° turns of the same hand makes one arch. A remaining unpaired turn takes a solid curved abutment. Each straight takes a solid `Abutment_4m`. Start a fresh pair after a straight or a change of hand.
3. Use **Save placements** for a JSON list of the actors, including the masonry, track, both guards and portals. The preset has 15 track lengths, six arches, three solid abutments, 30 railings and seven portals.

### Snap the pieces by hand

Prefix each name with `SM_Kit_Viaduct_`. Pick one column per turn. The ten new pieces sit under and beside the approved dual track.

| Role | Left turn | Right turn |
|---|---|---|
| First half, pier to crown | `ArchEntry_CurveLeft_15` | `ArchEntry_CurveRight_15` |
| Second half, crown to pier | `ArchExit_CurveLeft_15` | `ArchExit_CurveRight_15` |
| Solid 15° support | `Abutment_CurveLeft_15` | `Abutment_CurveRight_15` |
| Inside railing | `GuardInner_CurveLeft_15` | `GuardInner_CurveRight_15` |
| Outside railing | `GuardOuter_CurveLeft_15` | `GuardOuter_CurveRight_15` |
| Matching track | `RailDual_CurveLeft_15` | `RailDual_CurveRight_15` |

1. **Start on the track centreline at road height.** Place the curved masonry at (X, Y, Z) with the entering yaw θ. At the same X, Y and yaw, place the dual track and both corresponding curved guards at Z + 700. The guard meshes already include the sideways offsets. Keep scale 1, pitch and roll 0.
2. **Advance once for each 15° piece.** Use the [track rotation formula](#snap-the-modular-curves) with `dx = 1600 sin 15°` and `dy = ±1600 (1 − cos 15°)`. Take negative Y and −15° yaw for left, positive Y and +15° for right. Rotate the offset by the entering yaw before adding the yaw change. Put the **same-hand Exit** at the resulting pose after an Entry. The shared plane is the centre of the road opening, with the barrel crown at road Z + 563.
3. **Use a solid support for a spare turn.** Three left tiles take Left Entry, Left Exit and Left Abutment. Six left tiles make three spans and finish at local (1600, −1600) with yaw −90°. Six right tiles finish at (1600, +1600) with yaw +90°.
4. **Allow for the straight pieces’ different pivots.** From the track centreline, rotate each local offset by θ. Place `Abutment_4m` at (0, +320) on the road, `RailDual_4m` at (0, 0) on the deck and two `GuardRailing_4m` pieces at (0, ±309) on the deck. Advance 400 cm along local +X without changing yaw.
5. **Place the original `CatenaryPortal` on every other internal joint.** Start after tile 1 and continue after tiles 3, 5, 7, 9, 11 and 13 in the proof. Use the next tile’s track pivot and yaw at Z + 700. The mast feet sit at local Y ±280 and the two droppers centre on the tracks at ±130. Keep counting across hand changes and straight pieces.

### One arch in Unreal

Start a new two-piece run along +X at road height 0. In **Details → Transform**, enter the values below in centimetres and degrees. Keep grid snapping off when positioning the pieces. Use the left column of the mesh table above. At each row, put one masonry piece at Z 0 and its matching dual track, inside guard and outside guard at Z 700. All four actors share that row’s X, Y and yaw.

| Placement | X | Y | Yaw |
|---|---:|---:|---:|
| ArchEntry and first deck pieces | 0 | 0 | 0° |
| ArchExit and second deck pieces | 414.110472 | −54.518678 | −15° |
| Next centreline if extending the bridge | 800 | −214.359354 | −30° |

For this standalone pair, place **one** `CatenaryPortal` at (414.110472, −54.518678, 700), yaw −15°. That gives nine actors and one clear opening. To turn right, use the right-hand meshes and reverse the Y and yaw signs. Keep scale positive. If adding to an existing line, continue its portal spacing across the joint. The full S starts with an abutment, so its first portal sits over the first Entry instead.

To use [darker Klinker](#switch-the-masonry-to-klinker), select both masonry halves and set **Materials → Element 0** to `MI_Kit_Viaduct_Klinker`. Leave the other seven actors on their defaults.

### Check the full S-curve

Start B001 at (−414.110472, 54.518678, 0) with yaw −15°. Use **one right abutment, six left turns, one straight, six right turns and one left abutment**. The first arch starts at B005 (0, 0, 0), yaw 0°. Its Exit B010 starts at (414.110472, −54.518678, 0), yaw −15°. At the straight, B033 starts at (1600, −1600, 700), yaw −90°, while its support B032 starts at (1920, −1600, 0). The first right-hand Entry B037 starts at (1600, −2000, 0), yaw −90°.

- If an opening closes halfway, check the hand and order of its two halves. Centre the road on the Exit pivot, crossing along its local Y axis. The [passage measurements](../../Environment/Gruenderzeit/Viaduct/Checks/BendPassages.json) leave 4.97 cm above the upper corners of a 450 cm cube with its base 0.5 cm above the road. The [Unreal checks](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Bends.md) include [24 sweeps](../../Environment/Gruenderzeit/Viaduct/Checks/UE_BendsSweeps.json) across six openings in both directions against simple and triangle collision.
- If a mast clips a guard, check the centre pivot, yaw and height first. The [imported alignment check](../../Environment/Gruenderzeit/Viaduct/Checks/UE_BendsAlignment.json) found support under all 56 portal foot corners. The tightest gaps were 0.71 cm to the guard feet and 2.65 cm to the ballast. Avoid rounding positions to a coarse grid.
- If a line shows at the straight transition, compare the [uninked joint](../../Environment/Gruenderzeit/Viaduct/Views/UE_Bends_Joint_Uninked.png) with the [14 measured joins](../../Environment/Gruenderzeit/Viaduct/Checks/BendJoints.json). The lower cornice changes relief by 6 cm there. The deck stays level. The [shoulder finish](../../Environment/Gruenderzeit/Viaduct/Checks/BendShoulders.json) can change shade across joints. The separate [surface check](../../Environment/Gruenderzeit/Viaduct/Checks/BendSurfaces.json) samples the registered brick, arch band, vault and ballast.
- The [Blender fit report](../../Environment/Gruenderzeit/Viaduct/Checks/BendFit.json) covers both finishes. The [cost comparison](../../Environment/Gruenderzeit/Viaduct/Checks/BendCost.json) counts 88,496 triangles, 67 sections and 865 collision boxes across the 67 actors before culling or batching. This adds 1,864 triangles and 500 boxes over equivalent straight modules. Frame cost remains unmeasured.

## Cap the factory

Use the approved Phase 1 walls for a 1600 × 800 cm hall, starting at (4440, −1240, 0). Stack the second storey at Z 350. The short closing walls fit between the 40 cm returns using two 360 cm bays each. Use unit scale for the 360 cm upper bays and keep their lower walls and window inserts at 0.9 X scale. The older corner building elsewhere in the scene already has its 12 cm pavement lift. The works stand directly on the yard.

Place four `SawtoothRoof_4x8m` bays at X 4440, 4840, 5240 and 5640, Y −1240, Z 700. The pivot is the near left corner of the wall head. Each bay extends 800 cm toward −Y and rises 320 cm. Keep the steep glazing toward −X and the ribbed metal back toward +X. **Replace the third tooth** at X 5240 with `SawtoothRoof_Damaged` for the chipped gable and bent mullions. Centre `BrickChimney_8m` on (4070, −1550, 0). Its base is 145 cm across and its crown reaches Z 800.

## Switch the masonry to Klinker

In ShambleFrontlinesUnreal compare `L_Viaduct_Works` with `L_Viaduct_Works_Klinker`. In the isolated proof compare `L_Viaduct_Day` with `/Game/Viaduct/Proof/L_Viaduct_Klinker` or switch from the original SOURCE scene to **Works | Klinker**. The [finish comparison](../../Environment/Gruenderzeit/Viaduct/Review.html#klinker) shows darker, finer brick. The main registered surfaces have 28 courses per 350 cm at 12.5 cm each. The approved Quarter finish has 20 at 17.5 cm.

In Unreal, select the placed actor and override **Materials → Element 0** with `MI_Kit_Viaduct_Klinker`. The original district has nine eligible mesh types.

| Part | Eligible meshes |
|---|---|
| Bridge | `SM_Kit_Viaduct_ArchSpan_8m`, `SM_Kit_Viaduct_Pier_Solid`, `SM_Kit_Viaduct_Pier_UtilityDoor`, `SM_Kit_Viaduct_End_Broken`, `SM_Kit_Viaduct_Abutment_4m` |
| Parapet | `SM_Kit_Viaduct_ParapetPillar` |
| Factory | `SM_Kit_Viaduct_SawtoothRoof_4x8m`, `SM_Kit_Viaduct_SawtoothRoof_Damaged`, `SM_Kit_Viaduct_BrickChimney_8m` |

For the [curved bridge](#snap-the-pieces-by-hand), the six additional eligible meshes are the left and right versions of **ArchEntry, ArchExit and Abutment**. Switch both halves together. In the full S-curve, all 15 masonry actors use the override, including the straight abutment. The other 52 actors retain the default.

Keep the roof glass on slot 1, including its dusk setting. Keep every straight or curved track, turnout, buffer, guardrail and portal on `M_Kit_Viaduct`. The Phase 1 factory walls and corner building use their own `MI_Kit_Gruend_Klinker`. To restore Quarter, reset the actor override to its default. In Blender, set the material link to **Object** before changing a single instance.

The variant parent `M_Kit_Viaduct_Variant` defaults to Quarter. The Klinker instance overrides Paint, Response and Relief with `T_Kit_Viaduct_Klinker_BC`, `_ORM` and `_N` using the existing UVs. The [atlas check](../../Environment/Gruenderzeit/Viaduct/Checks/Klinker.json) found changes only in the front, back and vault regions. The vault also supplies the chimney crown, five reverse or edge slate faces per roof and hidden ballast returns. Those shared regions explain why a blanket material replacement can alter unrelated surfaces. The main slate face, stone, iron and accent brick retain their original paint.

The [Unreal checks for both additions](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Additions.md) cover the material assignments and nine bidirectional capsule paths. Open [the five track runs](../../Environment/Gruenderzeit/Viaduct/Review.html#curves) to see the pieces together. In **Plan a turn**, choose Single or Dual, enter your starting transform and select a preset or build a sequence. Choose a row to copy its location and rotation. **Exit** gives the next entry point. **Save placements** exports JSON for the pieces only.

## Edit or reimport a module

1. Open a copy of the [Blender assembly](../../Environment/Gruenderzeit/Viaduct/Kit_Viaduct_SOURCE.blend). Its assembled scene has 650 static placements including 441 retained building and street actors, 161 additional uses of their meshes and 48 Phase 3 actors. The instances share mesh data. Make a single-user copy before changing one placement's geometry. [GAME](../../Environment/Gruenderzeit/Viaduct/Kit_Viaduct_GAME.blend) contains 29 triangulated masters. Enable collections 01 and 02 for the original masters and collision, **04 and 05** for the four track curves and their collision, **06 and 07** for the ten curved bridge pieces and their collision. Convert Blender positions to Unreal by negating Y and yaw once. All three placement files already use Unreal coordinates.
2. In an isolated UE 5.9 project, import one [FBX](../../Environment/Gruenderzeit/Viaduct/FBX/) per static mesh at scale 1. Enable scene conversion, leave Force Front XAxis off, import normals and tangents, and disable mesh combining, material import and texture import. Use full-precision UVs. Keep UV0 for paint and UV1 for lightmaps with automatic lightmap generation off.
3. For the proof's FBX importer enable Auto Generate Collision and One Convex Hull per UCX. Verify the 388 authored hulls across the 29 masters. The [original 136 hulls](../../Environment/Gruenderzeit/Viaduct/Hulls.json) include 50 for one arch master. The [track curves](../../Environment/Gruenderzeit/Viaduct/CurveHulls.json) add 36. The [bridge bends](../../Environment/Gruenderzeit/Viaduct/BendHulls.json) add 216, with 36 per arch half, 18 per curved abutment and nine per curved guard. A single solid hull across an arch will block the road.
4. Bind the [shared 4096² maps](../../Environment/Gruenderzeit/Viaduct/Textures/) to `M_Kit_Viaduct` on slot 0. Base colour uses sRGB BC7. ORM uses linear masks with occlusion in red, roughness in green and metallic in blue. Use normal-map compression with Flip Green off for the DirectX normal.
5. On both roof meshes assign `M_Kit_Viaduct_SkylightGlass` to slot 1. This opaque material uses 15% atlas paint over tinted glass. The proof uses Amber 0 by day and 0.52 on `MI_Proof_WarmGlass` at dusk. Separate point lights cast the pools on the ground.

## Recheck after changes

The stone plinths leave 560 cm clear at road level. With the semicircle starting at Z 273 and a radius of 290 cm, the barrel reaches **Z 563**. A 450 cm square reaches 225 cm either side of centre. Lowering the crown to the initial 540 cm estimate would bring the soffit into those top corners.

Use X **4640, 5440 and 6480** for the three vehicle lanes. Sweep a 450 cm cube both ways from Y +400 to −930, centred at Z 225.5, against simple and triangle collision. Include a blocking control at the solid pier. Check the [movement record](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Traversal.json) and [Unreal proof notes](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Proof.md) for the utility passage, underpass, elevated line and siding. A straight clearance sweep cannot establish vehicle turning room or suspension behaviour.

The [Blender checks](../../Environment/Gruenderzeit/Viaduct/Checks/Probes_05.json) cover physical joints and UV registration. Repeated arch and skylight orientations are intentional. The 48 new placements total 65,604 LOD0 triangles and 52 material sections before culling and batching. Navigation, spline deformation, streaming transitions, multiplayer and frame cost remain open.

Play [the approach](../../Environment/Gruenderzeit/Viaduct/Views/UE_Daylight_Turn.mp4) and [the elevated line](../../Environment/Gruenderzeit/Viaduct/Views/UE_Rails_Turn.mp4) at native size. Three rail samples crossed the motion review threshold where the portal intervened. [Unobstructed controls](../../Environment/Gruenderzeit/Viaduct/Checks/UE_Occlusion.json) stayed below it. Keep the approved portal steelwork unchanged.
