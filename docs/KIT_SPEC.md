# Modular kit spec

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
- Heights, decided 14 December (Q18): steps up to 45 cm, which Unreal walks up by default, and ledges up to about 1 m, matched to the ground-floor window sill (usually 90 cm to 1 m), so every ground-floor window is a way in. Starting points; they can change when vaulting is built.

## Naming
- `SM_Kit_<Name>` for kit pieces, `SM_Fol_<Name>` for foliage, `SM_Kit_HT_<Name>` for the half-timbered kit.
- Textures `T_Kit_<Name>`, materials `M_Kit_<Name>` and `M_Fol_<Name>`.

## Variety
- Colour varies per building, not per piece: one kit material with a material instance per colour, the same colour on every piece of a house, no recoloured meshes (decided 14 December, Q25). The hue shift per piece is off since 14 December; a small brightness shift per piece stays.
- Mirror pieces, add vines, moss and decals, and mix building types.
- Building types from the drafts: brick townhouse (done), half-timbered house (next), corner town shop with a mansard roof and arched ground floor, brick factory with a saw-tooth roof and chimneys. Later, a street props kit: concrete barriers, sandbags, lamp posts, steel gantry, billboard.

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

