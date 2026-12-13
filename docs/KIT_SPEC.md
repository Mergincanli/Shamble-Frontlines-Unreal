# Modular kit spec

## Grid and pivots
- Bay width 400 cm, storey height 350 cm, wall thickness 40 cm.
- Pivot at the bottom-left corner. Everything snaps to the grid.
- Vine and ivy overlays: pivot at the front-left of the ledge they hang from.
- Many 1880–1910 townhouse styles had ceilings well above 3.5 m. Where a style needs it, add a taller storey variant rather than squashing it.

## Rules for building pieces
- Walls are built one storey at a time and are solid, with painted inside faces. The game cuts open the storey the player stands on: per the Shamble brief, 15% of that storey stays and the rest goes see-through, with a thin line as the sign of the cut.
- Doors and windows are real openings you can walk, see and shoot through. Closed doors and shutters are optional separate pieces.
- Damage stages (intact, damaged, ruin) are swap-in variants of the same pieces on the same grid.
- Frames, sills and ledges are modelled as geometry where the ink outlines need to pick them up.

## Triangle budgets (starting points)
| Piece | Budget |
| --- | --- |
| Plain wall, pillar, floor slab | under 500 |
| Window wall, door wall, ruined wall | under 3,000 |
| Rubble pile | under 1,500 |
| Vine overlay (solid moss lumps; cards only for single leaves and stems) | under 2,000 |
| Moss clump, single leaf (card) | under 300 |

## Collision, materials, textures
- Kit pieces: simple boxes named `UCX_<MeshName>_00` and up, with at most two material slots, shared across the kit.
- Leaves and foliage sprites may carry a painted edge in a deep green-brown, never near-black: #383D24, about 1.3 cm wide (about 1.5 px at the game camera). The engine draws no ink on foliage. Settled 13 December, see `LOOK.md`.
- Foliage: no collision. Single leaves and stems are alpha-cut cards. Ground moss is built from upright leafy cards. The moss lumps on the vine overlays are solid: there, flat cards wider than about 25 cm read as crumpled paper from the game camera (found 13 December).
- Atlases: about 5 px per cm, at least 16 px of padding between elements, real transparent alpha with colour dilated into the clear areas.

## Ruins and breaks

Decided 13 December 2026.

- Ruins match their building type: the same brick and material. Every building type gets its own ruin pieces.
- Loose rubble may share shapes across kits and swap materials per kit.
- A break the player can climb reads as a rubble slope or as steps at vault height. Every other break is jagged and irregular.
- Heights for climbable breaks, as a suggested starting point: steps up to 45 cm, which Unreal walks up by default, and ledges up to about 1 m (Q18 in `QUESTIONS.md`). The numbers can change when vaulting is built.

## Naming
- `SM_Kit_<Name>` for kit pieces, `SM_Fol_<Name>` for foliage, `SM_Kit_HT_<Name>` for the half-timbered kit.
- Textures `T_Kit_<Name>`, materials `M_Kit_<Name>` and `M_Fol_<Name>`.

## Variety
- Per-instance colour variation in the kit material (small random shifts in brightness and hue for each placed piece).
- Mirror pieces, add vines, moss and decals, and mix building types.
- Building types from the drafts: brick townhouse (done), half-timbered house (next), corner town shop with a mansard roof and arched ground floor, brick factory with a saw-tooth roof and chimneys. Later, a street props kit: concrete barriers, sandbags, lamp posts, steel gantry, billboard.

## Townhouse Quarter kit (done)
- Location: `D:\ChetGTP\outputs\Quarter_UE` (`Audit.html`, the `.blend`, an FBX folder, a Textures folder).
- 43 assets passed the audit. The original 16 meshes went from 66,260 to 9,578 triangles. That pass turned the vines into leaf cards on stem strips. On 13 December the five vine overlays were rebuilt with solid lumps (673 to 1,420 triangles each), see `Foliage_Audit.html` in the same folder. The foliage look was settled that evening (`LOOK.md`), and Astra applies it to the kit.
- Textures: `T_Kit_Quarter` (8192 × 8192, one opaque slot, baked unique panels), `T_Kit_Ivy` and `T_Kit_VinedMoss` (2048 × 2048, real alpha).
- Open variants (brick and plaster): `SM_Kit_Wall_DoorOpen`, 596 triangles with a 140 × 250 cm opening, and `SM_Kit_Wall_WindowOpen`, 1,478 triangles with a 128 × 160 cm opening. Astra reports they passed Unreal 5.9 collision tests.
- Known limits: every brick wall is the same painting (hence per-instance variation and mirroring), and baked details can look flat at grazing angles.
- Memory: the 8K atlas is about 45 MB compressed without alpha, versus about 90 MB with it.
