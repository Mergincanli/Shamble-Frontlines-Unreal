You have two skills in D:\ChetGTP\outputs\\.agents\skills
I am curious if you're smart enough to see which one you'll need to load and use for this next task
Maybe one or the other, or both.
Get the best possible result and make sure that something impressive and amazing comes out which will fit the current art and look of the game that I am building.
Build a complete, game-ready modular 3D Street Infrastructure & Pavement Props kit in Blender for Unreal Engine 5.9, matching the exact designs in Image 1 ("STREET INFRASTRUCTURE — LAMPLIGHTS & PAVEMENT PROPS") and the exact "Living Comic" material, color, and ink-outline finish of my existing UE5 townhouse kit shown in Image 2.

### 1. Critical Exclusions (Do NOT Model Demo Stands!)
- Do NOT model the square/rectangular sample cobblestone/pavement display bases shown beneath props 1, 2, 4, 5, 6, 7, 8, or 10. Every prop must stand cleanly on Z = 0 so I can place it on my own modular UE5 sidewalks.
- Do NOT model the sample broken brick wall behind Prop 2 (Wall-Mounted Bracket Lamp), do NOT model the two scale-reference soldiers, and do NOT model the bare tree trunk inside Prop 9 (Sidewalk Tree Grate).
- DO keep structural stone bases that belong to the prop itself: Prop 3's stepped octagonal stone pedestal, Prop 5's low limestone wall plinth + stone end pillar, and Prop 9's square flush limestone kerb frame around the iron grate.

### 2. Coordinate System, Pivots & Snapping Rules
- Units: metric (1 Blender metre = 100 Unreal cm). Axes: +X forward, +Z up. Apply all transforms (Scale 1,1,1; Rotation 0,0,0).
- Modular linear pieces (Railings & Chains): pivot at the bottom-left ground corner (X=0, Y=0, Z=0) aligned to the 400 cm / 100 cm Unreal snapping grid.
- Standalone point props (Lamps, Bench, Kiosk, Grate, Utility Box, Hydrant, Bollards): pivot centered at ground contact (X=0, Y=0, Z=0).
- Wall-mounted prop (Bracket Lamp): pivot centered on the rear wall-mounting backplate (X=0, Y=0, Z=0, facing +X outward from the wall).

### 3. Exact Asset Roster, Metric Dimensions & Estimated Triangle Budgets
Split multi-part groups into reusable modular meshes (14 total Static Meshes; triangle ceilings below are starting estimates—keep silhouettes chunky and clean for a 34° elevated game camera):

1. `SM_Street_Lamp_Gooseneck` — Height 4.50 m, base Ø 0.42 m. Fluted cast-iron post, scrolled gooseneck bracket, hexagonal lantern with separate glass faces. Target: < 2,200 tris (est.).
2. `SM_Street_Lamp_WallBracket` — Reach ~0.75 m from wall, height ~0.95 m. Ornate wrought-iron wall backplate, scroll arm, hanging hexagonal lantern. Target: < 1,200 tris (est.).
3. `SM_Street_Lamp_PlazaDouble` — Height 5.00 m total, stepped octagonal limestone pedestal width 1.60 m × height 0.35 m. Verdigris-patinated fluted cast-iron column with twin scrolled arms and two lanterns. Target: < 2,800 tris (est.).
4. `SM_Street_TramPole` — Height 6.00 m, base 0.55 m × 0.55 m. Heavy riveted dark-slate steel mast, cast-iron decorative collar, angled scrolled catenary arm (~1.90 m reach), ceramic insulators (do NOT bake long dangling world wires—keep short insulator tie-offs only so cables can be splines in UE5). Target: < 2,400 tris (est.).
5. `SM_Street_ParkRailing_4m` — Length 4.00 m × thickness 0.32 m × total height 1.85 m (limestone plinth height 0.72 m + spiked dark wrought-iron bars to 1.85 m). Clean end faces so segments tile seamlessly. Target: < 2,000 tris (est.).
6. `SM_Street_ParkRailing_Pillar` — Width 0.52 m × depth 0.52 m × height 2.15 m. Chunky stepped cream-limestone cap pillar with subtle chipped bevels. Target: < 600 tris (est.).
7. `SM_Street_Bollard_Intact` — Height 0.95 m, base Ø 0.24 m. Stout fluted cast-iron street bollard with ring collar for chains. Target: < 450 tris (est.).
8. `SM_Street_Bollard_Bent` — Same bollard tilted/dented ~12° from battle impact for street variation. Target: < 450 tris (est.).
9. `SM_Street_Bollard_Chain_150cm` — 1.50 m sagging heavy iron chain arc connecting two bollards (pivot at left end link). Target: < 700 tris (est.).
10. `SM_Street_ParkBench` — Length 1.95 m × depth 0.68 m × height 0.88 m. Scrolled cast-iron side/center frames + slightly worn dark-green timber slats with crisp bevels. Target: < 1,600 tris (est.).
11. `SM_Street_PosterKiosk` (Colonne Morris) — Height 3.40 m, canopy Ø 1.45 m, drum Ø 1.05 m. Dark-green cast-iron poster drum with scalloped verdigris-copper canopy, ribbed dome, and spire finial. Keep poster rectangles strictly abstract/blank colored paper patches (NO readable text, NO political symbols). Target: < 2,400 tris (est.).
12. `SM_Street_TreeGrate_2m` — 2.00 m × 2.00 m × thickness 0.12 m. Square pale-limestone pavement kerb frame surrounding a recessed dark cast-iron ornamental radial grate with an open 0.65 m center trunk cutout (empty center so any tree mesh drops cleanly inside). Target: < 1,200 tris (est.).
13. `SM_Street_UtilityBox` — Width 0.90 m × depth 0.55 m × height 1.25 m (waist-high hard cover!). Riveted dark-slate iron electrical cabinet on low stone pad with recessed door seams, vents, and a small abstract yellow hazard triangle. Target: < 800 tris (est.).
14. `SM_Street_FireHydrant` — Height 0.82 m, Ø 0.34 m. Chunky European vintage cast-iron hydrant with side valve nozzles and domed cap. Target: < 900 tris (est.).

### 4. Materials, Living Comic Style & Shared Atlas
- Pack the entire 14-piece kit onto ONE shared square texture atlas (`4096 × 4096` px, targeting ~5 px/cm texel density, with generous UV padding and zero UV0 overlaps) so the whole street-prop kit uses one shared opaque material slot (`M_StreetProps_Atlas`), PLUS one lightweight second slot (`M_StreetProps_LanternGlass`) ONLY on the glowing amber lantern panes of Props 1, 2, and 3 so Unreal can drive emissive warm streetlamp light independently.
- Palette matched directly to Image 2 (my existing UE5 townhouse):
  - Cast iron / riveted steel: `#3E4850` with `#5A6670` bevel wear & dark comic edge strokes (`#1B1618`).
  - Oxidized verdigris copper (Plaza Lamp, Colonne Morris dome): `#4A8E7A` with `#2F5E52` recessed seam patina and subtle warm bronze wear streaks.
  - Cream limestone (plinths, pillars, tree kerb): `#E6D8BE` with warm cracks, chipped bevels, and subtle lower grime.
  - Bench wood slats & kiosk drum: weathered muted park green `#3B5B4A` with worn grain strokes.
  - Lantern glass: warm comic amber-gold (`#FFD478`) emissive mask.
- Paint flat hand-painted comic cel tones with dark comic ink crease lines, edge highlights, and grounded bottom dirt/rust runoff—do NOT add noisy photoreal bump/grunge. Preserve consistent outward normals and hard/creased edges so Unreal's Living Comic outline shader inks silhouettes cleanly.

### 5. Collision (Unreal UCX Boxes)
Add clean convex `UCX_<AssetName>_01` (etc.) collision meshes inside the Blender scene and FBXs:
- Hard-cover / solid blockers (`ParkRailing_4m`, `ParkRailing_Pillar`, `PosterKiosk`, `UtilityBox`, `FireHydrant`, `ParkBench`, `Lamp_PlazaDouble` pedestal): tight simple box/prism UCX hulls matching bullet-stopping & player-blocking shapes.
- Tall poles (`Lamp_Gooseneck`, `TramPole`, `Bollard_Intact`, `Bollard_Bent`): simple vertical prism around the lower trunk/post only (leave upper lamp arms/catenary arms non-colliding so cameras and overhead units don't snag).
- `TreeGrate_2m`: flat walkable top box (flush walk-over curb, no trip lip).
- `Lamp_WallBracket` and `Bollard_Chain_150cm`: no collision needed.

### 6. Validation Checks & Deliverables
Before exporting, run a clean mesh & UV audit: verify manifold/clean geometry (no flipped normals, no stray vertices, no coplanar z-fighting), zero UV0 overlaps, applied transforms, and check all 14 pieces lined up side by side in a 34° elevated isometric render to confirm scale consistency against a 1.80 m reference dummy.

Deliver:
1. `StreetProps_Kit_SOURCE.blend` (organized collections, editable modifiers, preview render) and `StreetProps_Kit_GAME.blend` (clean triangulated meshes + UCX collision).
2. Individual FBX files (`SM_Street_*.fbx`) exported cleanly for Unreal Engine 5.9 (cm scale, smoothing groups preserved, UCX included).
3. Shared texture atlas PNGs (`T_StreetProps_BC.png`, `T_StreetProps_ORM.png`, `T_StreetProps_N.png`, plus `T_StreetProps_Emissive.png` for lantern glass).
4. A concise audit table listing every `SM_` asset name, final triangle count, physical dimensions (cm), UV coverage %, and UCX collision count.