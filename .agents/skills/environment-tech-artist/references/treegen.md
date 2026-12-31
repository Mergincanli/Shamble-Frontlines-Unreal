# TreeGen for Shamble Frontlines

Use [TreeGen Studio / ProcThreeTree](https://samg-coder.github.io/ProcThreeTree/) for species, branching and quick variations. Make the final silhouette, surfaces and LODs in Blender. For work on an approved tree or hedge, start from its source and preserve the parts the brief keeps. Follow the project rules, the current asset contract and any approval stops. A shape-only brief stops before painting. A study gives no permission to edit Unreal.

**Shortest route.** Read the relevant section of [tools and recipes](treegen-tools.md). Choose Studio for visual exploration, the Python converter for a supplied export, or the pinned batch tool for repeatable candidates. A cloud chat with only text access can still produce a small control recipe and the checks to run. Say which steps actually ran. The four Blender examples are optional. No private art library is required for them.

## 1. Decide what needs to read

- Name the use, species, scale, planting datum, permitted spread, clearances, collision and expected number visible. Put the nearest approved plant and a 1.8 m soldier beside the study. Read [stylized trees](stylized-trees.md) for a tree and [foliage](foliage.md) for attachment checks.
- Choose one identifiable gesture and one quiet area. A poplar can be a narrow notched column, a birch a pale fork with drooping tips, an oak a spreading roof, a Scots pine uneven shelves above copper bark. Compare a side silhouette and the actual gameplay projection. Keep the highest contrast and hottest red and blue for units.
- Change one family of controls at a time. Lock species and habit. Set height, radius, first branch fraction (`start`), spread, lift, droop, bend and main branches before forks and density. Compare several seeds with identical controls, light and camera. Screen small silhouettes first. Paint only the chosen shapes. Measure the final bounds, since the trunk setting omits the reach of the foliage.
- Save the release, recipe, seed, chosen yaw and a reference frame. Keep the large attachment file on disk. A request like “Pine 100, test 90°, show street and close branch” should suffice for the next trial. Reuse an approved atlas when only the shape changes.

## 2. Translate the growth into the game's drawing

1. **Keep the gesture.** Trace the trunk and useful branch paths. Taper and flare the foot, bury the roots and end the branches inside foliage. Cull invisible twigs and redundant rings first. Read three to five major sweeps on a spreading tree. Several smaller branch tiers may belong to each sweep. Give tall narrow trees a broken edge. Keep broad crowns irregular with distinct gaps.
2. **Build light and shade.** Give each tier a small closed, opaque dark green core. Leave air between tiers. Shape a separate smooth, remeshed guide over them. Keep it in the source only. Judge the big light shape in two or three flat bands, then inspect the edge against sun and shade. Avoid a single spherical guide, visible cores or a hard sun shadow painted into the colour.
3. **Draw sprays once.** Paint several uneven clusters of 15–30 related leaves and a connecting twig. Vary edge, scale, negative space, vein and warm tip. Use broad cool shadow, middle green and a restrained yellow-green catch. Preserve the plant's local ink and veins at the close lens. Use needle tufts for conifers. In the example, `Sprays.cjs` holds the drawing, `paint.cjs` the species colours, blade and bark treatment. The shared 2K atlas in that example is a colour and opacity study. Match the production material contract separately.
4. **Give the edge volume.** Fit curved, tightly trimmed sprays around the cores with mixed tilts and some droop. Start around 4–12 triangles a spray and check the underside. Space points once on the guide, preserve a stable order, rotation and wind phase, instance several drawings and realize them. Transfer the nearest smooth guide normals to face corners after the last deformation. Keep the source guide and procedural controls editable. See [the node and normals procedure](stylized-trees.md).
5. **Lock important features.** Freeze chosen sites in the final tree's local space. Thin a ranked subset for each lower level, enlarge surviving sprays modestly and keep core divisions, windows, colour and major accents. Check ID, position, size, phase and silhouette. A common TreeGen ID can move when the support branch is simplified. In the edited pine, all 525 surviving Game L2 sites moved relative to full detail, up to 1.219 m.
6. **Keep flowers dimensional where requested.** Place bent cups, darker hearts and varied buds just above the leaves in unequal groups. Reuse the approved petal treatment where possible. Retain the same focal groups at distance. Count their geometry and section cost. Keep plain green variants separate.

## 3. Adapt by plant type

- **Hedges and shrubs.** Use a shrub preset to study branching. Reshape the core and sprays to the module in Blender. Lock end cross-sections, base, direction and pivot before varying the middle. For the 2 m park kit, preserve 200 × 82 × 115 cm, no collision and 2400 / 1200 / 600 triangle ceilings. Place ground-corner pivots along +X at (2i, 0, 0) in Blender metres. For a 180° turn about Z use (2i + 2, 0.82, 0), starting at i = 0. Existing kit CSVs include this shift. Keep trimmed runs level with slightly softened edges. Keep Square and Bevel together for formal runs and place any step to a loose cut at a gate. Make distinct top and side masses for grown pieces. Test mixed and repeated six-piece lines at exact 2 m spacing from both sides. Change cluster placement and quiet patches between modules, independent of finish.
- **Small plants and ground cover.** Use Studio's appropriate asset type. Keep a few legible arches or clumps, root them at the actual attachment and consolidate tiny geometry into trimmed sprays. Avoid filling a grass patch with opaque tree cores. Check a single clump and the densest intended patch for gaps, sliding roots, repetition, overdraw and cull pops. The supplied Node probe is limited to trees and shrubs.

## 4. Spend triangles where the camera can see them

Use [cost](cost.md) and [card layers](card_layers.md). Count evaluated triangles in **wood + core + cutouts + accents** per level. Keep collision and guide counts separate. Inspect visible instances, material sections, texture memory with mips, masked area and peak overlap. Remove hidden layers, trim alpha margins, preserve mip coverage and test side views before reducing silhouette. Keep solid bark and core together and use one masked section for leaves where possible.

In a reduced birch trial, 810 wood triangles plus 83 flat two-triangle shoots used 976 at L2. A reshaped birch used 222 wood + 120 core + 155 curved four-triangle sprays = 962. The two trials used different branch settings. Compare against the same source recipe too when judging the art change.

| Offline example | Seed | L0 | L1 | L2 | L3 |
|---|---:|---:|---:|---:|---:|
| Lombardy poplar | 382 | 3526 | 1758 | 804 | 390 |
| Silver birch | 6132 | 4178 | 2020 | 962 | 442 |
| English oak | 334 | 4496 | 2200 | 998 | 448 |
| Scots pine | 98 | 4496 | 2200 | 1000 | 450 |

These are measured Blender studies against the tall-tree ceiling of 4500 / 2200 / 1000 / 450. Use the brief for courtyard, hedge and ground plants. If quality needs extra geometry, show a capped and a costed alternative before adopting an increase.

## 5. Prove the planting

- Use the project's current camera. Study baseline at 1920 × 1080 was 34.7 m back along the ground, 24.5 m up, aiming 4.5 m ahead at 1.2 m, 13° vertical field, heading 64° to grid. Inspect a close orbit, side, game lens and a slow pan. Check all levels and the closest transitions at 100%. For each silhouette measure clear pixels inside the crown's projected convex hull, counting intervening branches as solid. Start near 20–30% open for spreading crowns. The poplar kept its column at 13.37% from the game lens. Explain exceptions.
- For tall street planting check the whole flare through the grate slab, 65 cm opening and ≥2.8 m leaf clearance where applicable. Test a soldier behind, on both flanks and under the crown. Compare visible silhouette pixels against an unobstructed baseline at identical poses. Sample yaw in 30° steps and refine the best few angles. Example screens were ≥90% rear, ≥80% rear head zone above 1.5 m, ≥95% each flank. In 24 seeds across 12 bearings and four levels, 18 passed somewhere and none everywhere. Record safe rotations or restrict placement. Recheck shade, weapons, movement and faction colours separately.
- Reopen the saved file. Run [the environment audit](../AUDIT.md), card overlap and canopy normals on every level. Repeat normals on a fresh FBX reimport with the guide when export is authorized. Check no inward corners, p95 ≤10° and raw share ≤1%. Explicitly list unresolved reviews.
- When Unreal work is authorized, import authored LODs, retain normals and tangents, use the actual project material and verify streaming, alpha mips, collision, stencil and quality settings on saved assets and placed components. Default study intent is static, Nanite off, Never Stream off, Custom Depth on, stencil 3 and trunk-only tree collision. Test automatic Play selection at each target quality. TreeGen Game, Mobile and forced Blender levels cannot establish that result. Measure GPU, shadows, custom depth and masked cost in a matched dense scene before claiming a performance gain.
- Report recipe, changes, measured sizes and counts, close and gameplay evidence, worst placement, unresolved issues and what remains untested. Stop at the requested approval gate.

