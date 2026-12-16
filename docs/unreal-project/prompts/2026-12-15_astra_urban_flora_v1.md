Read the instructions in the text field
Once again: You have two skills in D:\ChetGTP\outputs\\.agents\skills\
I am curious if you're smart enough to see which one you'll need to load and use for this next task\
Maybe one or the other, or both.\
Get the best possible result and make sure that something impressive and amazing comes out which will fit the current art and look of the game that I am building.
Build a complete, highly optimized, game-ready modular 3D Urban Flora, Floral Dressing & PCG Ground-Scatter kit in Blender for Unreal Engine 5.9, matching the exact designs in Image 1 ("URBAN FLORA & LUSH VEGETATION — LIVING COMIC KIT") and the exact "Living Comic" foliage & material finish of my existing UE5 townhouse ivy shown in Image 2.

### 1. Camera-Driven Optimization Strategy (34° Elevated Telephoto Camera)
My game camera sits at 24.5 m height / 34.7 m distance (13° FOV, ~1.14 px/cm at 1080p, ~2.27 px/cm at 4K). Optimize aggressively for smart perceived fidelity without wasting VRAM, triangles, or GPU alpha overdraw:
- **Exactly TWO shared materials across the entire 18-asset kit:**
  1. `M_Flora_Props_Opaque` — single shared `2048 × 2048` opaque atlas (~2.2–2.5 px/cm target) for all solid parts: weathered timber flower boxes/trellis, wrought-iron brackets/baskets, aged terracotta & stone pots, carved cream-limestone planter, tree trunk/branches, mossy cobble stones, and opaque dark-green inner cores for dense hedges/shrubs.
  2. `M_Flora_Cards_Masked` — single shared `2048 × 2048` two-sided alpha-cutout (`MASKED`) botanical sprig sheet painted in crisp flat 2-band Living Comic style WITH clean dark-ink outlines (`#1B1618`) baked around every leaf and rose cluster. Pack ~10 reusable comic cards on this single sheet: (a) dense trailing ivy strand, (b) sparse vine tendril, (c) rose-leaf + coral-crimson bloom cluster, (d) rose-leaf + blush-pink/cream bloom cluster, (e) overflowing geranium/marigold window-box spray, (f) hanging lavender-white wisteria tassel, (g) fern frond, (h) wildflower + grass tuft, (i) small boxwood/herb sprig, (j) sculpted multi-leaf blossom tree crown cluster.
- **Tight-cut alpha geometry:** Trim every foliage card tightly around its painted silhouette (6–10 verts per card, no big empty transparent corners) to minimize Unreal masked pixel overdraw.
- **Shell + Skirt trick for dense greenery:** For the Park Hedge, Stone Planter bushes, and Window Box soil/base mass, build a cheap opaque dark-green shadow core (`#24473B`, ~60–120 tris) using `M_Flora_Props_Opaque`, then wrap ONLY the exterior surface in angled `M_Flora_Cards_Masked` leaf/flower cards.
- **Smoothed spherical foliage normals (Critical for 2-band cel shading!):** On the Blossom Tree crown, Park Hedge, Shrubs, and Potted Bushes, transfer smooth outward-pointing vertex normals from proxy spheres/ellipsoids (biased slightly +Z upward) onto the foliage cards so Unreal's Living Comic cel shader renders unified sunlit foliage clouds instead of noisy flat-card flicker.
- **Zero-cost UE5 Wind Vertex Colors:** Paint Vertex Color Channel `R` (`0.0` at wall anchors/ground roots → `1.0` at hanging vine tips, outer tree leaves, and wildflower tips) and Channel `G` (random per-cluster phase `0.0–1.0`) so Unreal can drive lightweight World Position Offset wind sway with zero bones.

### 2. Critical Exclusions & Exact Cross-Kit Fit
- Do NOT model any sample brick walls, window frames, stone archways, stone cornices, ground plates, sidewalk kerb slabs, or the two grey 1.8 m scale figures shown in Image 1.
- **Exact Townhouse Window Fit (#1):** Size `SM_Flora_WindowBox` to fit cleanly beneath my existing UE5 townhouse window sills (`1.35 m` wide), with pivot centered on the rear-top mounting edge (`X=0` back face flush to wall, `Z=0` at sill underside) so it snaps straight under any window.
- **Exact Street Tree-Grate Fit (#8):** Do NOT model the square stone tree grate under the Courtyard Blossom Tree—it must drop cleanly into the open `0.65 m` center hole of my existing `SM_Street_TreeGrate_2m`! Keep the tree trunk root flare between `0.40 m` and `0.50 m` diameter at `Z = 0`.
- **PCG / Foliage-Tool Ready Split (#10):** Do NOT merge #10 into one rigid square slab! Export #10 as **5 independent, lightweight `Z = 0` scatter meshes** ready for Unreal PCG and the Foliage Paint tool (zero solid rectangular base plate!).

### 3. Exact Asset Roster, Metric Dimensions, Pivots & Estimated Triangle Budgets
Units: metric (1 m = 100 Unreal cm), +X forward, +Z up, applied transforms. All triangle ceilings below are starting estimates for `LOD0`:

**Group A — Wall, Window & Balcony Flora (Snaps to 400 × 350 cm Building Kit):**
1. `SM_Flora_WindowBox` — Width `1.35 m` × depth `0.34 m` × hanging height `0.85 m` (box `0.24 m` tall + cascading ivy/roses). Weathered wood planter + scrolled wrought-iron sill brackets + opaque foliage core + trailing rose/geranium/ivy cards. Pivot: rear-top center (`X=0` wall plane, `Z=0` sill line). Target: < 900 tris (est.).
2. `SM_Flora_ClimbingRose_350cm` — Height `3.50 m` × spread `2.40 m` × depth `0.35 m`. Arching doorway/corner climbing rose vine (curved low-poly woody stems + dense dark-outlined leaf & coral/pink rose cards). Pivot: ground root at wall plane (`X=0, Y=0, Z=0`). Target: < 1,600 tris (est.).
3. `SM_Flora_CorniceGarland_4m` — Length `4.00 m` × depth `0.35 m` × hanging drop `1.15 m`. Horizontal vine-and-blossom garland tiling cleanly across 400 cm cornices/awnings/balconies. Pivot: rear-top left corner (`X=0, Y=0, Z=0`). Target: < 1,200 tris (est.).
4. `SM_Flora_HangingBasket` — Wall reach `0.62 m` × total height `0.95 m`, basket Ø `0.42 m`. Scrolled dark wrought-iron bracket + thin triple hanger chains + mossy round basket + overflowing marigold/pink/peach blooms. Pivot: rear center of iron wall backplate. Target: < 950 tris (est.).
5. `SM_Flora_GardenTrellis` — Width `1.80 m` × height `2.35 m` × depth `0.25 m`. Weathered wooden diamond lattice frame + climbing roses and hanging lavender-white wisteria clusters. Pivot: bottom-center at rear wall plane (`Z=0`). Target: < 1,400 tris (est.).

**Group B — Street, Pavement & Courtyard Assets:**
6. `SM_Flora_Pot_RoseTall` — Height `0.95 m`, pot Ø `0.42 m`. Aged terracotta pot with tall blooming rose bush. Pivot: ground center. Target: < 550 tris (est.).
7. `SM_Flora_Pot_RoseSmall` — Height `0.62 m`, pot Ø `0.36 m`. Low wide terracotta pot with compact roses & trailing ivy. Pivot: ground center. Target: < 450 tris (est.).
8. `SM_Flora_Pot_HerbStone` — Height `0.78 m`, pot Ø `0.34 m`. Pale cream-limestone pot with upright green rosemary/herb tuft. Pivot: ground center. Target: < 400 tris (est.).
9. `SM_Flora_Pot_ClusterTrio` — Pre-arranged 3-pot doorstep grouping (~`1.15 m × 0.85 m`) combining the silhouettes of #6 in Image 1 for one-click level dressing. Pivot: ground center. Target: < 1,350 tris (est.).
10. `SM_Flora_ParkHedge_2m` — Length `2.00 m` × depth `0.75 m` × height `1.15 m` (waist-high soft cover, NO stone base slab so it works on both grass and sidewalks). Shell+skirt opaque core wrapped in lush leaf & cream/peach/rose blossom cards, broken organic top silhouette. Pivot: bottom-left ground corner (`200 cm` snap). Target: < 1,100 tris (est.).
11. `SM_Flora_Tree_Blossom` — Total height `4.60 m` × crown Ø `3.80 m`, trunk base Ø `0.45 m` (fits cleanly inside `SM_Street_TreeGrate_2m`'s `0.65 m` hole!). Sculpted stylized bark trunk + 4–5 main limbs + layered spherical-normal comic leaf & white/blush blossom cluster cards. Pivot: ground center (`Z=0`). Target: < 2,600 tris (est.).
12. `SM_Flora_StonePlanter` — Length `1.90 m` × depth `0.78 m` × stone box height `0.72 m` (total height with roses `1.45 m`). Carved cream-limestone civic planter box matching Image 2's stonework, filled with lush shrubs, upright rose stalks, and spilling edge ivy. Pivot: ground center (`Z=0`). Target: < 1,500 tris (est.).

**Group C — PCG & Unreal Foliage-Brush Scatter Sub-Kit (From #10 — Zero Square Base Plates!):**
13. `SM_Flora_Scatter_Fern` — Ø `0.85 m` × height `0.48 m`. 7–9 arching tight-cut fern frond cards radiating from `Z=0`. Pivot: ground center. Target: < 120 tris (est.).
14. `SM_Flora_Scatter_Wildflowers` — Ø `0.65 m` × height `0.42 m`. Crossed/radial tight-cut wildflower & grass blade cluster (golden-yellow, cream, blush-pink blooms). Pivot: ground center. Target: < 110 tris (est.).
15. `SM_Flora_Scatter_MossGrassTuft` — Ø `0.55 m` × height `0.24 m`. Compact lush green weed/moss/grass clump built to tuck seamlessly against kerbs, wall bases, and prop feet. Pivot: ground center. Target: < 80 tris (est.).
16. `SM_Flora_Scatter_GroundIvyMat` — Ø `0.90 m` × height `0.10 m`. Slightly raised, low creeping ivy sprigs hugging `Z=0` for growing across cobbles and rubble. Pivot: ground center. Target: < 100 tris (est.).
17. `SM_Flora_Scatter_MossyCobbleCluster` — Footprint `0.95 m × 0.80 m` × max height `0.09 m` (beveled flush skirts slightly dipping to `-0.02 m` so edges never float on uneven slopes!). 5–6 chunky broken terracotta bricks and mossy cobblestones with tucked grass/moss sprigs ready for PCG placement over flat roads/courtyards. Pivot: ground center. Target: < 320 tris (est.).
18. `SM_Flora_Scatter_OvergrownPatchHero` — Pre-composed `1.40 m × 1.20 m` organic clump combining mossy cobbles, fern, wildflowers, and moss tufts (no square border!) for quick manual hero placement near ruins. Pivot: ground center. Target: < 650 tris (est.).

### 4. LODs & Collision (Unreal UCX + Gameplay Cover Rules)
- **LODs:** Generate clean `LOD0` → `LOD1` (~55% tris: fewer interior cards & simplified trunk rings) → `LOD2` (~25% tris: outer silhouette cards only) for the heaviest meshes (`Tree_Blossom`, `ClimbingRose_350cm`, `CorniceGarland_4m`, `ParkHedge_2m`, `StonePlanter`, `GardenTrellis`) so distant 48-player views stay rock-solid at 60+ FPS.
- **Collision (`UCX_`):**
  - **Hard cover / solid blockers:** `SM_Flora_StonePlanter` (tight box `UCX` on the `0.72 m` carved stone base ONLY—leave upper roses non-colliding!) and `SM_Flora_Tree_Blossom` (simple vertical trunk prism `UCX` on the lower `2.2 m` trunk ONLY—leave crown non-colliding!).
  - **Small bumpable props:** Simple cylinder `UCX` on `Pot_RoseTall`, `Pot_RoseSmall`, `Pot_HerbStone`, `Pot_ClusterTrio`, and flat wall slab `UCX` on `GardenTrellis` (optional/thin).
  - **Soft cover & zero-collision greenery:** `SM_Flora_ParkHedge_2m` gets **NO solid bullet-blocking collision** (it is soft concealment cover per game rules—players & bullets pass through). `WindowBox`, `ClimbingRose`, `CorniceGarland`, `HangingBasket`, and all 6 `Scatter_*` PCG meshes get **NO collision**.

### 5. Color Harmony (Matched to Image 2 & Safe Around 3 Factions)
- Foliage cards: sunlit chartreuse highlights (`#92C44B`), lush comic emerald midtones (`#438E48`), cool deep-green shadows (`#24473B`), dark comic ink leaf edges (`#1B1618`).
- Flowers: warm coral-rose (`#D64B4B`), soft blush pink (`#E89098`), warm cream (`#F5E8C7`), sunny marigold (`#E6A93B`), pale wisteria lavender (`#C4B2DC`)—kept as crisp small accents inside green foliage so no piece reads like a faction unit.
- Stone planter & pots: cream limestone (`#E6D8BE`) matching Image 2's building quoins + weathered terracotta (`#B85A3A`) + dark slate iron (`#4A5660`, lifted slightly so iron brackets don't crush to flat black in dusk shadows!).

### 6. Validation Checks & Deliverables
Verify in Blender & an isolated Unreal Engine 5.9 import test:
- All 18 Static Meshes + LODs clean, zero UV0 overlaps on both `2048²` atlases, verified outward/spherical foliage normals (no ugly flat-card cel seams under directional light!), verified Vertex Color wind channels (`R`, `G`), verified `SM_Flora_Tree_Blossom` trunk clearance inside a `0.65 m` tree-grate ring, and zero stray demo walls/bases.
- Render two preview shots: (1) full 18-asset lineup beside a 1.80 m soldier at 34° camera angle, and (2) an in-context beauty test mounting the Window Box, Climbing Rose, Cornice Garland, Hanging Basket, Doorstep Pots, and PCG Scatter tufts onto the existing townhouse wall!

Deliver:
1. `Flora_Kit_SOURCE.blend` and `Flora_Kit_GAME.blend` (with LODs, vertex colors, custom normals, and UCX hulls).
2. Individual UE5.9-ready FBXs (`SM_Flora_*.fbx`) with LOD groups & custom normals preserved.
3. Shared `2048²` PNGs: `T_Flora_Props_BC.png`, `T_Flora_Props_ORM.png`, `T_Flora_Props_N.png` (Opaque) and `T_Flora_Cards_BC.png` (with crisp Alpha), `T_Flora_Cards_ORM.png`, `T_Flora_Cards_N.png` (Masked).
4. Concise audit table listing every `SM_` asset, `LOD0/LOD1/LOD2` triangle counts, dimensions (cm), texel density (px/cm), UCX count, and Unreal 5.9 import/PCG readiness check.