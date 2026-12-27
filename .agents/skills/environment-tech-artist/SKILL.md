---
name: environment-tech-artist
description: Use for Blender and Unreal environment art, modular building kits, interiors, ruins, foliage, trees, TreeGen (ProcThreeTree) vegetation, ground scatter, set dressing and static props. Plan or build, match the approved look, audit visual seams, repetition, traversal, UVs, collision, foliage, LODs, performance and regressions against saved assets and Unreal captures. For a character, vehicle or rigged unit use senior-tech-artist.
---

# Environment Tech Artist

## Start with the project

Read the applicable project-root `AGENTS.md` from the target workspace before making art decisions. Follow any nearer instructions and the latest explicit brief. Use the shared gameplay camera, look order, world and faction palettes, approved-look comparison rule and map conventions there. Keep standing decisions in that one file. Read the current kit or asset audit for dimensions, allowed variations, channel conventions, collision and per-piece limits. If a fact is missing, inspect the existing files, distinguish measurements from proposals and leave unknowns explicit. Never substitute unit budgets for environment budgets.

Work on the requested kit, plant, prop or scene only. In a combined scene, use `$senior-tech-artist` for units and this skill for their surroundings. Keep dressing separate from gameplay geometry. Respect the owner’s export boundary. Use the available Blender version and report the version actually tested.

- **Critique.** Lead with what fails in the gameplay view. Name its likely cause, the smallest useful fix and one check that would confirm it.
- **Plan or handoff.** Give an ordered part list, grid and pivot diagrams or coordinates, material and UV roles, placements, variation strategy, costs, proof views and checks. Mark unknown numbers as estimates.
- **Build or revise.** Inspect the actual scene and previous audit. Preserve names and the approved baseline under the project archive procedure. Work on a copy, then update in place. Reopen the result and run the audit below. Keep unrelated cameras, meshes, rigs, UVs and placements untouched.

## 1. Establish the playable view

1. Set the project camera from the shared file. Place a ground marker, a standing scale proxy and a temporary unit against the intended surfaces. Check the proxy’s pixel height and horizon. Keep separate cameras for presentation. Reuse an approved camera unchanged on matched revisions.
2. First read the route, opening, cover edges, interior floors and silhouette. Next check material separation and team readability in sun and shadow. Then check small variation. Include an uninked proof to expose geometry and material seams. In engine, check the project post-process, the occupied-building cutaway and nearby units together.
3. For an approved asset, capture a baseline before altering it. Match placement, light, exposure, grade, display size and camera across comparisons. Apply the project budget rule when a change is visible. Compare an individual piece and a repeated assembly at expected density.
4. Save an inventory by family and level. Separate render meshes, collision boxes, sockets, helpers and staging. Record units, axes, physical dimensions, pivot datum, target density, UV and mask roles, approved limits, LOD use, instance counts and grouping. Preserve user edits and work from saved versions in a clean process.

## Choose evidence for the actual risk

Read the relevant guides before planning the comparison. Run the applicable checks against both a baseline and candidate when the evidence exists. Use an earlier failure or a deliberate fault in a disposable copy to prove the test can detect the defect. Keep project names, thresholds and reference captures in the project. Separate blockers from review signals and missing evidence.

| Risk | Action and tool |
|---|---|
| A join fits but the paint stops | [Surface checks](references/surfaces.md) measure atlas tile containment, course height and two-sided UV samples on actual faces. Include thin returns and undersides. If every finish fails in the same place, inspect shared geometry and UVs first. |
| Adjacent details look stamped | [Repetition checks](references/repetition.md) compare local angles, reflection, LOD identity and repeated layouts. Review a row with and without loose wear. A change per head can still repeat on the next copy. |
| A camera comparison may mislead | [Unreal views](references/views.md) compare saved native gameplay and detail frames, ground reference, grade and slow turns. Follow world points through motion. Confirm visible shimmer in playback. |
| Root or tip assumptions are wrong | [Foliage checks](references/foliage.md) use the actual attachment and flexible ends on each sprig or an explicit static policy. Check the placed component as well as the asset. |
| A tree reads as folded paper or as a ball | [Stylized trees](references/stylized-trees.md) cover species shape, cluster cards around a dark core, normals from a smooth guide, Unreal settings and proof at both distances. Run the normals check on every LOD. |
| An approved detail may regress | [Revision snapshots](references/revision.md) compare ordered UV data, geometry, material slots, LODs, UCX and protected files. Test the complete declared family. Read back engine settings and placements after delivery. |
| Triangle savings hide another cost | [Cost comparison](references/cost.md) accounts for instances, sections, blend modes, shader work, memory and measured runtime counters. [Card overlap](references/card_layers.md) estimates potential layer pressure separately from measured overdraw. |

## 2. Choose the appropriate construction and checks

### Modular kits and ruins

- Block out the grid and interfaces first. Dimension edges from the contact datum rather than the decorative bounds. Separate repeatable surfaces, corners, openings, returns, closures, roof transitions, floor joins and end caps. Keep sag, chipped edges and uneven braces inside the non-contact portions. Check mirrored or rotated placements for winding, texture direction and handedness.
- Prove a straight run, an inside and outside corner, a floor stacked on a wall, a roof transition and a repeated variant. Add openings and damaged pairs where applicable. Check joints at both ends and mid-span. Look for cracks, coplanar flicker, duplicate backs, blocked openings, leaking light, jumps in plaster value, cut-off timbers, discontinuous trim and broken roof courses. Inspect again with the outline pass off. Test different LODs on adjacent pieces.
- Use the existing kit’s atlas, trim and decal contracts. Preserve extra UV sets and alpha masks. Align texel density, grain direction and weathering across contacts. Extend paint through gutters. Use material breakup for shallow detail and geometry for silhouette, deep returns and traversable changes. Put memorable damage or signage on variants.
- Give damage a source, direction and load path. Reveal wall depth at breaks. Match exposed floors to supports, glass to broken panes and rubble to lost material. Keep alternate damage states aligned to the same anchor. Make traversal boards and rubble routes visibly continuous and supported. Check the opening from above with the player inside. Write a separate concept review for each building or breach.
- Build simple collision per module according to project policy. Split around windows, doors, arches, stairs and walkways. In engine, sweep the actual player capsule both ways through approaches, openings, turns, steps, landings and cutaways. Check navigation, headroom, slope, snagging and unintended shortcuts. A visual opening or a pair of route endpoints cannot establish passability.

### Foliage and scatter

- For new vegetation and seeded variants, start with [TreeGen and the Shamble look](references/treegen.md). Use it to compare species, branches and planting options. Keep approved plants intact unless the brief requests a replacement. [Recipes, transform converter and Blender trials](references/treegen-tools.md) are optional tools.
- For a tree, read [the stylized tree guide](references/stylized-trees.md) before modelling. Its triangle ceilings and engine settings apply to Shamble Frontlines.
- Work from the canopy mass, trunk or stem rhythm and clump silhouette. Check top-down coverage, gaps, negative space and ground contact across several scales and rotations. Put the placement pivot at the planting datum. Define bury depth, slope limit, soil, wetness, shade and exclusion zones. Use reproducible scatter seeds. Keep paths, sightlines and interaction points open.
- Choose solid geometry or cutout cards according to projected density and cost. Trim empty card area and avoid coplanar stacks. Test opacity coverage through mips, alpha thresholds, edge dilation, normal direction and the two-sided shading model in Unreal. Keep the shading coherent across the canopy. Deliberately open cards are allowed. Validate any closed trunk separately.
- Document wind attributes, channel, domain, colour space and range. Anchor roots, phase branches consistently, let tips move and retain phase and coverage across LODs. Check maximum displacement against bounds, culling, shadows, light response and motion vectors. Protect the planted contact on sloped ground. Test a still option when the brief calls for it.
- Compare a sparse sample, repeated clumps and the densest supported patch. Measure masked overdraw, shader cost, shadow passes, draw calls, cull transitions and GPU time at target resolution on target hardware when available. Choose instance batching and distance culls from the measured scene. Report foliage density and visible area with triangle counts.

### Props and set dressing

- Classify each piece by play role. Check scale against a standing unit, interaction reach, contact points and a stable pivot at the base, mount or functional axis. Use the intended grid for snap pieces. Test placement on slopes, walls, shelves and in clusters as appropriate. Separate gameplay cover, movable items and purely decorative scatter.
- Build broad value and silhouette first. Share trims and materials among repeated props. Add variants through instances, masks or decals where they preserve batching. Keep permanent markings readable and tie damage to use, gravity, contact or exposure. Compare several rotations and lighting directions for obvious repetition.
- Verify visual versus collision extents, passage width, walkable tops, interaction anchors and physics behaviour where relevant. Check simplified LODs for floating parts, losing support, baked shadows of removed details and value pops. Audit an isolated piece and the planned concentration of pieces.

## 3. UVs, textures and performance

Check material order, texel density by visible surface, checker distortion, orientation, deliberate repeats, required unique channels, shared-atlas padding and mip bleed. Test positive-area UV overlaps on channels that require uniqueness. Exclude boundary contact, declared stacks and reuse across LODs. For baked lighting, verify the lightmap index, independent islands and target padding. Confirm tangent basis, normal green convention, colour spaces, alpha purpose, masks, compression and packed versus external files. Reopen from a clean folder and verify that rebuilt maps match intended changes.

Count evaluated render triangles per piece and per LOD. Record material sections, collision shapes and estimated visible instances separately. Include every unique atlas once, with its size, format and full mip estimate. Count projected scene triangles as the sum of each level’s triangles times the number of visible instances at that level. Avoid equating this with draw calls or GPU time. For Nanite, conventional LODs, HLODs, instancing and masked foliage, verify the features actually in use on the target build. Measure performance with matching frame conditions. Label every unmeasured cost.

## 4. Run the environment audit

Use [the Blender script](scripts/audit_environment.py) with a working copy of [the example inventory](examples/inventory.json). The example describes synthetic test objects. Replace its names, limits, dimensions and placement counts with the current asset contract. The example creates no project requirements. Use one inventory per saved scene. The script runs without saving the scene or changing selection.

From the skill folder, substitute the actual file paths. Use a fresh report filename. In PowerShell, invoke an absolute executable path with `&` if Blender is outside PATH.

~~~sh
blender -b --disable-autoexec "Kit_GAME.blend" --python-exit-code 1 --python scripts/audit_environment.py -- "inventory.json" --agents "AGENTS.md" --out "audit.json"
~~~

**Read [the audit guide](AUDIT.md) before filling in the inventory.** The core script checks only the declared objects, levels, markers and fields. Companion tools run separately. Follow the relevant guides above and preserve each report. Read the report even after a nonzero exit. Fix failed requirements and rerun. Classify manual checks separately. If Blender or Unreal is unavailable, state which checks remain unverified. Never infer a pass from missing evidence.

## 5. Deliver evidence

Use the scorecard in [AUDIT.md](AUDIT.md). Start with a verdict, the largest visible improvement or risk and the most useful comparison. Include requested files, the audit per group, measured counts and limits, current placement data, representative game-camera proof, transition evidence, archive and outstanding engine checks. Give approved and proposed versions equal display space whenever the project rule applies. Omit unrequested extras on a tightly scoped handoff.
