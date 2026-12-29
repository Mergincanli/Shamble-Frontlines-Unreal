# Modular kit spec

## What there is (Astra's kits, last checked 28 December 2026)

Paths sit under `/Game/Shamble/`; "lib" is `D:\ChetGTP\outputs\` on Mustafa's PC.

| Kit | Unreal path; lib | Installed? | Approved? | Status |
|---|---|---|---|---|
| Townhouse Quarter | `Level-Kit/Structures/Townhouse`; lib `Environment\Townhouse Quarter` | Yes, 12–14 Dec | Yes, for now; roof A applied (Q30) | Measures below; colour per building (Q25); brick proofs in `Proofs` |
| Urban Flora V2, V3 | `Level-Kit/Foliage/UrbanFlora`; lib `Flower_Rollout`, `UrbanFlora_V3` | Yes, 15 and 26 Dec | Yes; V3's tree and hedges on Mustafa's ask | V3: new blossom tree, six 2 m hedge shapes, three colours |
| Street Props | `Level-Kit/Props/StreetProps` | Yes, 15 Dec | Yes, for now | 14 meshes |
| GroundEdge | `Level-Kit/Props/GroundEdge`; lib `Environment\GroundEdge` | Yes, 19 Dec | Yes, revision 02 | 114 assets; kerb 15 cm (Q80) |
| Gründerzeit kit (Phase 1, V1.1) | `Level-Kit/Structures/Gruenderzeit`; lib `Environment\Gruenderzeit\Building` | Yes, 19–20 Dec | Yes | 26 meshes; Quarter (default) and darker Klinker brick |
| GründerStreet (Phase 2) | `Level-Kit/Props/GruenderStreet`; lib `…\Street` | Yes | Yes, original lantern spike | 13 meshes |
| Viaduct & Works (Phase 3) | `Level-Kit/Structures/Viaduct`; lib `…\Viaduct` | Yes | Yes, with the curved viaduct | 29 meshes |
| Gründerzeit District | The two gyms; lib `…\District` | Yes, 20–21 Dec | Yes, both finishes | Own materials (Q96) |
| Large viaduct arches | 6 curved meshes | Yes, 20 Dec | Pending | `ArchReview\index.html` |
| Library only | lib `Half_Timbered` (48 meshes) with `Half_Timbered_Corner` (40); `Brick_Proof\Fidelity\Joint\FBX`; `Quarter_Damage` | No | — | Half-timbered kit (Q93); five corrected corner walls; damage set, 4 of 16 painted |
| Allies flag and insignia V01 | lib `Insignia\Allies\V01` | No | Pending | — |
| Allied base "Atlantic Command" (Astra) | `Environment/AlliedBase/AtlanticCommand`; lib `Environment\Allied_Base` | Yes, 28 Dec | Yes | 38.2×18.7 m, three rooms, own buy terminals; shares `BP_Headquarters` with the Soviet one; for Astra: ragged paint at two inner doorways, collision up to 45 cm off at round corners, the yellow and black ramp edge up to the corner |
| Grand casino | `Level-Kit/Structures/GrandCasino`; lib `Landmarks\Grand_Casino` | Gold parts, 29 Dec | Gold yes | Eight gold parts on one 2048 sheet and one material, on a show wall in the Gym (`Casino/Gold`). The walls are one 4 m bay in the library, clean and worn; next: the rest of the outside |
| Neustadt, the grand houses (Claude) | `Level-Kit/Structures/Neustadt` with `PoppyHouse`, `CarriageHouse`, `Shared` | Yes, 28 Dec | Yes | PoppyHouse, CarriageHouse, eight more sizes from 4.8 to 20.8 m wide and seven floors, all in the Gym; stairs to the third storey, three kinds; balcony doors 140×250 cm |
| Neustadt, the calm houses (Astra) | `Level-Kit/Structures/NeustadtCalm`; lib `Neustadt_Houses` | Yes, 28 Dec | Yes | Working names CamberHouse and ScrollHouse; stairs like the grand ones |
| New trees | `Level-Kit/Foliage/Trees`: cherry, weeping willow, chestnut-leaved oak, horse chestnut; lib `BoulevardStudies_2` | Yes, 29 Dec | Yes | About 4,500/2,200/1,000/450 triangles; Nanite off, because they are cut-out cards; the see-through circle opens in the leaves. Plane tree and TreeGen studies in the library only |
| Street Life (Astra) | `Level-Kit/Props/StreetLife`, the clock in `Props/GruenderStreet`; lib `Environment\StreetLife` | Yes, 29 Dec | Yes | 80 meshes on three 4K sheets: boats, canal wall and rail, café tables, luggage, clock. The canal's water moves by one 2048×1024 picture (`T_CanalFlow`); water 134 cm below the street; 0.42 ms GPU with everything in view |
| Vegetation catalogue | lib `Environment\Vegetation` | Shortcuts only | Q95 | 81 pieces, 57 in production |
| Wooden chairs | `Level-Kit/Props/WoodenChairs` | Yes, 22 Dec | Yes | 7 meshes |
| Linden trees | `Level-Kit/Foliage/Linden` | Yes, 22 Dec | Yes | Two trees, five finishes; shots pass crowns |
| Conventional Fire (Comic Blast kit) | `VFX`; lib `VFX\ComicBlast_Kit` | Yes, 23 Dec | Yes | `NS_ComicBlast`: in the Gym, J one, K five; no weapon uses it |
| Headquarters (Astra's Signal Station, infantry barracks) | `Environment/SovietBase/Headquarters` (`BP_Headquarters_Soviet`) and `/Signal_Station`; lib `Environment\Soviet_Base\Signal_Station` | Yes, 25 Dec | Yes | 22.3×13.0×9.9 m, hall 17.4×8.1 m, furnished; LODs 30,761/14,267/5,794/2,568; three gates. In it four working buy terminals (`Environment/SovietBase/Terminal`) |

## Grid and pivots
- Bay width 400 cm, storey height 350 cm, wall thickness 40 cm.
- Pivot at the bottom-left corner. Everything snaps to the grid.
- Vine and ivy overlays: pivot at the front-left of the ledge they hang from.
- Many 1880–1910 townhouse styles had ceilings well above 3.5 m. Where a style needs it, add a taller storey variant rather than squashing it.

## Rules for building pieces
- Walls are built one storey at a time and are solid, with painted inside faces. Inside a house the game cuts the near walls down (decided and built 14 December): his floor's outer walls that face the camera drop to 30 cm above the ground-floor sill, the floors above and the roof hide, and a 250 cm circle opens the rest. No transparency. For this, every piece of a house is attached to the house with its Storey tag, as the Quarter kit's layout already does. See [`unreal-project/SEE_THROUGH.md`](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/blob/4fe7d38d98636903774a963ce9617b3b01c5d804/docs/unreal-project/SEE_THROUGH.md).
- A building that isn't made of kit pieces needs the same freedom (learned on the Headquarters, 23–24 December): four loose upper walls over a low base (86 cm there), a loose roof, and gate leaves that drop with their wall. The floor is an actor of its own: when floor and walls are one actor, `BPC_Vision` sees straight through the walls, because what a soldier stands on never hides him. Give Astra a drawing of every side: the first back wall was guessed from the front and read as "random squares".
- Doors and windows are real openings you can walk, see and shoot through. Closed doors and shutters are optional separate pieces.
- Damage stages (intact, damaged, ruin) are swap-in variants of the same pieces on the same grid.
- Frames, sills and ledges are modelled as geometry where the ink outlines need to pick them up.
- Plinth: a base band of real geometry along the foot of the wall (decided 14 December, Q24). The wall bricks stay painted, with no ledge between floors and no normal map. Since that evening two options per wall: the mortar look (today's flat one, half or full) and raised bricks, separate pieces placed by `BP_RaisedBricks` with no ink line (proofs in `/Game/Shamble/Proofs/Brick`).

## Triangle budgets (starting points)
| Piece | Budget |
| --- | --- |
| Plain wall, pillar, floor slab | under 500 |
| Window wall, door wall, ruined wall | under 3,000 |
| Rubble pile | under 1,500 |
| Vine overlay (leaf knots and leaf cards on stem strips) | under 2,000 |
| Moss clump, single leaf (card) | under 300 |

## Collision, materials, textures
- Kit pieces: simple boxes named `UCX_<MeshName>_00` and up, with at most two material slots, shared across the kit.
- Leaves and foliage sprites may carry a painted edge in a deep green-brown, never near-black: #383D24, about 1.3 cm wide (about 1.5 px at the game camera). The engine draws no ink on foliage. Settled 13 December, see `LOOK.md`. Since 14 December the edge is a material setting per foliage family (`M_Fol_Edge`), with these values as defaults.
- Foliage: no collision. Single leaves and stems are alpha-cut cards. Ground moss is built from upright leafy cards. The vines start from knots of overlapping leaves (14 December), which replaced the solid moss lumps of 13 December. Flat cards wider than about 25 cm read as crumpled paper from the game camera (found 13 December).
- Atlases: about 5 px per cm, at least 16 px of padding between elements, real transparent alpha with colour dilated into the clear areas.

## Ruins and breaks

Decided 13 December 2026.

- Ruins match their building type: the same brick and material. Every building type gets its own ruin pieces.
- Loose rubble may share shapes across kits and swap materials per kit.
- A break the player can climb reads as a rubble slope or as steps at vault height. Every other break is jagged and irregular.
- Heights, decided 14 December (Q18): steps up to 45 cm, which Unreal walks up by default, and ledges up to about 1 m, matched to the ground-floor window sill (usually 90 cm to 1 m), so every ground-floor window is a way in. Starting points; they can change when vaulting is built. The first own vaults need 100 cm of free height above the sill, the low window 75 cm, and an opening at least 95 cm wide.

## Naming
- `SM_Kit_<Name>` for kit pieces, `SM_Fol_<Name>` for foliage, `SM_Kit_HT_<Name>` for the half-timbered kit.
- Textures `T_Kit_<Name>`, materials `M_Kit_<Name>` and `M_Fol_<Name>`.

## Variety
- Colour varies per building, not per piece: one kit material with a material instance per colour, the same colour on every piece of a house, no recoloured meshes (decided 14 December, Q25). The hue shift per piece is off since 14 December; a small brightness shift per piece stays.
- Mirror pieces, add vines, moss and decals, and mix building types.
- Building types from the drafts: brick townhouse (done), half-timbered house (next), corner town shop with a mansard roof and arched ground floor, brick factory with a saw-tooth roof and chimneys. Later, a street props kit: concrete barriers, sandbags, lamp posts, steel gantry, billboard.

## Town houses "Neustadt": two sets for one street (28 December 2026)

Mustafa keeps both: Astra's calm houses with a plain back, and Claude's grand ones with "so much more soul", as long as they don't "look odd in the game world". The rule that holds them together is the advisor's: **same paint, same sizes, different shapes.** The grand ones stand in the Gym beside the Quarter house.

- Both read one paint sheet, `T_Kit_Neustadt`. The Quarter house keeps its own.
- 12.8 × 8.8 m outside (4 m bays plus 40 cm walls), storeys of 3.5 m. Main roof ridge at most 4 m above the eaves, gables at most 5.5 m.
- Calm houses fill the street; about one in four is a grand one, on corners and squares.
- Any size: a small script lists the parts for any house or floor on a 2 m grid. A ground floor stands 4 to 10 cm above the street, or the two planes flicker. Every doorway needs 70 cm for the soldier, with its leaves open.
- A house is loose parts under one parent, tagged `Storey 1` to `Storey 3` or `Roof`. What hangs on a wall (vines, flower boxes, lamps) is attached to its wall part and tagged `HangsOnWall`, so it leaves with it.
- Names: `SM_Kit_Neustadt_…` (calm), `SM_Kit_NeustadtGrand_…` (grand), `SM_Kit_NeustadtLoose_…` (lantern, rain pipe, aerial, for both).
- Colours: sandstone `#8E6656`, plaster `#E6DDC8`, stone `#D0C2A2`, quiet roof tile `#A98470` (Astra and the advisor lean to it). Shutters green `#638574` on the Quarter house, dark chestnut `#603B29` on PoppyHouse, pale sage `#A9B48C` on CarriageHouse.

## Townhouse Quarter kit (done)
- Location: `D:\ChetGTP\outputs\Quarter_UE` (`Audit.html`, the `.blend`, an FBX folder, a Textures folder).
- 43 assets passed the audit. The original 16 meshes went from 66,260 to 9,578 triangles. That pass turned the vines into leaf cards on stem strips. On 13 December the five vine overlays were rebuilt with solid lumps (673 to 1,420 triangles each), see `Foliage_Audit.html` in the same folder. The foliage look was settled that evening (`LOOK.md`), and Astra applies it to the kit. On 14 December their solid starts became leaf knots.
- Textures: `T_Kit_Quarter` (8192 × 8192, one opaque slot, baked unique panels), `T_Kit_Ivy` and `T_Kit_VinedMoss` (2048 × 2048, real alpha).
- Open variants (brick and plaster), reworked on 13 December: `SM_Kit_Wall_WindowOpen`, 1,032 triangles with a 128 × 160 cm opening, shutters and sill sticking out 22 cm like the first window. `SM_Kit_Wall_DoorOpen`, 1,336 triangles with a 140 × 250 cm opening, square pillars and a curved top with a wedge stone. `SM_Kit_Wall_DoorOpen_Columns` is the same doorway with round columns (2,672 triangles), kept as an extra. Collision boxes are unchanged since the first version.
- Known limits: every brick wall is the same painting (hence per-instance variation and mirroring), and baked details can look flat at grazing angles. Variety proofs of 14 December: half and full mortar, a clean atlas, mark decals and raised bricks (`STATE.md`).
- Memory: the 8K atlas is about 45 MB compressed without alpha, versus about 90 MB with it.

## Townhouse Quarter: roofs, cut corner, balconies, pillars, shutters (14 December 2026)

Made by Astra in three stages (grey blockout and fit test, final shapes with a paint proof, paint and export). 40 pieces, all inside the triangle limits. In Unreal since 14 December, 01:20.

- **Where:** FBX files in `Quarter_UE\FBX`, the new texture `T_Kit_QuarterRoof` (4096) in `Quarter_UE\Textures`, the audit in `Audit_Roof.html`.
- **How to place them:** `Quarter_UE\PLACEMENT.md` has the pivots, offsets and import settings. `Quarter_UE\Recipes\HouseA.json` and `HouseB.json` list every piece of two test houses with position and rotation in Unreal coordinates.
- **Materials:** at most two slots. `M_Kit_Quarter` for walls, stone, shutters and wood (the old atlas, unchanged). `M_Kit_QuarterRoof` for roof covering, roof deck, iron railing and chimney.

| Family | Pieces |
| --- | --- |
| Pillars | `SM_Kit_Pilaster_Ground`, `_Middle`, `_Top` (one storey each, placed on a bay joint), `SM_Kit_CornerCore` (40 × 40 cm, for sharp corners with two pilasters) |
| Windows | `SM_Kit_Wall_WindowOpen` (existing), `_WindowClosed`, `_WindowBare`, each in brick and plaster |
| Balcony doors | `SM_Kit_Wall_BalconyOpen`, `_BalconyClosed`, `_BalconyBare`, each in brick and plaster |
| Cut corner | `SM_Kit_Wall_CutCorner` (plain), `_CutCorner_DoorOpen` (corner entrance), `_CutCorner_BalconyOpen`, `_BalconyClosed`, `_BalconyBare` (brick and plaster), `SM_Kit_FloorSlab_Cut` |
| Mansard roof, 250 cm | `SM_Kit_Roof_Straight`, `_Dormer`, `_Outer`, `_OuterDormer`, `_CutCorner`, `_Inner`, `_ValleyWest`, `_ValleySouth`, `_NarrowEnd`, `_NarrowMid`, `_Flat`, `_Chimney` |
| Loose parts | `SM_Kit_Shutter_Window`, `SM_Kit_Shutter_Balcony` (pivot on the hinge, no collision), `SM_Kit_Balcony_Railing` (with collision) |
| Sliding balconies (14 December, 17:39) | `BP_Kit_BalconySliding` and `_Plaster` (Blueprints in `Townhouse/Sliding`: both leaves slide from 0 to 100%, travel 72 cm), with `SM_Kit_Balcony_SlideTrack` and `SM_Kit_Balcony_SlideRailing` |

Rules that came out of this work:

- The cut corner replaces the corner post and the first bay on both sides. Its diagonal face is 339 cm wide.
- Pilasters sit 26 cm left of a bay joint, seen from the street, and stack as ground, middle, top.
- Closed pieces are solid. Open and bare pieces are real openings. Bare balconies have no railing, so loose shutters can swing; the loose railing only fits with shutters fully open or fully closed.
- One roof piece per grid cell, so a storey can be hidden. The roof deck is 230 cm above the roof base, and dormers are real openings.
- The older `SM_Kit_CornerPillar` (base and capital on every storey) stays as a separate option.
- Unreal's FBX import needs "Auto Generate Collision" and "One Convex Hull per UCX" switched on for these files, or the collision boxes are dropped. Nanite off.

