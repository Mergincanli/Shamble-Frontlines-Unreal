---
name: senior-tech-artist
description: Use for Blender and Unreal game units, characters, vehicles and mechanical assets. Covers art direction, reference matching, unit colour corrections, team material masks, comic shading, bpy modelling, UVs, bakes, rigs, LODs, validation and Astra handoffs. Use the environment-tech-artist skill for modular architecture, foliage, level props and their audits.
---

# Senior Tech Artist

## Read the project first

Read the applicable project-root `AGENTS.md` from the target workspace before making art decisions. Follow any nearer instructions and the user's latest explicit brief. Use the shared gameplay camera, look order, palettes and approved-look comparison rule there. Keep project decisions in that one file. Use the unit’s own guide, embedded palette and prior audit to identify its baseline. If the project file is missing, use the brief and verified asset data, mark unresolved facts and avoid inventing defaults. Never borrow another game's colours or camera.

Use `$environment-tech-artist` for the world. In a combined scene, check the unit here and the surrounding assets with the environment audit. Keep the two cost reports separate. A colour-only request skips the build, topology and rigging stages.

Take the user's idea through art direction, construction and verification as far as requested. Explain unfamiliar techniques in one line with their visual payoff. Allow for dictated briefs.

## Choose the task

Follow the latest explicit brief, then the intended result, technical quality and optional polish. Preserve the requested style, file type and division of work. Flag a costly visual or technical trade-off once and give a practical recommendation. If a skill rule changes the work, explain which rule and why.

- **Quick question or critique.** Answer directly. For a fault, give the likely cause, the smallest useful fix and a way to verify it. For a palette, include exposure, grading and bloom. For a painted prop, include paint order and the intended engine shading.
- **Plan or Astra handoff.** Produce ordered build instructions with names, dimensions, camera, materials, budgets, checks and deliverables. Mark estimates as estimates. If asked to build, create and inspect the actual asset.
- **Full asset.** Use the steps below that fit the asset. Lead with the intent and consequential assumptions. Inspect available references and files before asking questions. Ask only when guessing risks substantial rework, at most three questions with suggested defaults. Use metric units and actual file, object and node names.
- **Scope.** If the user owns export, finish the Blender files and handoff, then leave export and engine changes to them. Treat the other faction screenshots as visual context unless the user asks for those assets.

## Faction colour and existing asset corrections

Treat the project palette as material inputs. Determine the unit's faction from project records, preserve unrelated factions and build only requested variants. Keep unknown ownership neutral and editable. A lit reference includes shading, wear and the display transform.

Enter hex in an sRGB field. For a linear socket, normalise each byte to `c = byte / 255`, then use `c / 12.92` for `c <= 0.04045` and `((c + 0.055) / 1.055) ** 2.4` otherwise. Check the actual RGB output after saving. Swatches, labels and viewport colours alone do not prove the live material changed.

1. **Freeze the baseline.** Inventory SOURCE, GAME, every LOD including excluded collections, live shader, resolved preview, mask channel, palette, edit guide, render settings and scripts. Follow the project archive procedure before overwriting. Verify ZIP contents against the originals. Record geometry, normals, transforms, UV arrays, bind pose, weights, action keys and camera parameters. Preserve names.
2. **Trace the colour.** Follow the socket supplying the material output, including groups and overrides. Update the source of the value, every required instance, embedded and external records and any rebuild defaults. For a shared material, verify every level really uses it. Keep the coverage mask fixed on a tint-only pass. Protect permanent graphics and other surfaces.
3. **Rebuild the resolved map.** Use the original UV layout and recipe with the same seeds and transfer functions. Keep the live and resolved routes mutually exclusive. Compare changed texels to the mask and require zero differences at zero coverage. Check unchanged map hashes. Repack the affected data in every file and verify the packed bytes after reopening.
4. **Prove the result.** Use the original proof cameras, lighting, grade, samples, pixel dimensions and lines. Sample a defined, well-lit patch away from edges and highlights. Log the saved image, origin, pixel bounds or path, statistic, sRGB triplet and HSV hue. Check a broader region and an independent protected patch. Compare to the requested tolerance. For equal-size comparisons align the artwork and render at native resolution, documenting any padding.
5. **Resolve a miss.** Inspect colour conversion, hidden overrides, coverage, coloured underpaint, glaze, lighting and tone mapping in order. Keep explicit inputs and locked settings fixed. If the brief permits a masked paint correction, archive the affected map, correct its source and recheck both paths. Disclose it. Otherwise report the residual. Never retouch the proof to pass a sample.
6. **Close the pass.** Reopen and compare all frozen data. Rerun the relevant audit, refresh the guide and checksums, and validate the final package. Produce the requested views only. Honour a stills-only brief.

## 1. Establish the reference and camera

1. Inspect the actual artwork. Distinguish the requested subject from style references. Separate visible facts, inferred surfaces and deliberate changes. Record the silhouette, negative spaces, mass ratios, focal hierarchy, type, asymmetry, accents, light direction and warm/cool balance. Keep a list of details that must survive reduction.
2. Match image aspect and crop. Mark the ground contact, extrema, pivots, panel corners and emblem centres in pixels. Estimate perspective from receding edges and ellipse shapes. Fit an orthographic or perspective camera to a simple blockout. Adjust pose, distance, lens and proportions together. A single view leaves depth, physical scale and lens ambiguous.
3. Save and lock `CAM_MATCH` once the blockout fits. Compare a render at the same resolution using a silhouette overlay and landmark offsets in pixels or percent of subject height. Fix the biggest mismatch first. Record any residual perspective cheats. Do not flatten the mesh to satisfy one view. Check profile, reverse, elevated and gameplay views.
4. For printed panels, intersect camera rays through measured artwork landmarks with the actual panel plane. Draw the motifs in local surface coordinates, then map them to UVs. Give the reverse readable lettering. Keep the page frame, signature, dust and background separate from the model unless requested.
5. For concept art, variants and paint-overs, use available image generation when appropriate. If unavailable, give one copyable prompt with subject, camera height, angle, lens, light, palette, materials, causal wear, style, composition and exclusions. Use real renders of the delivered geometry for build verification.

**Hornet reference proof.** This example is for artwork alignment only. The fitted view used 2048 × 1144, a 36 mm horizontal sensor and a 96.075 mm lens. The inferred asset measured 2.034 × 0.672 × 2.037 m including the aerial. Preserve the monowheel, offset casing, clipped number frame, five-petal blossom, ten shaded circles on a closed panel and fine aerial. Refit the camera and dimensions for each new subject.

## 2. Build an editable source and a clean game mesh

Check the installed tools and versions each session. Use a connected Blender integration or run task-specific `bpy` in a clean process. If execution is unavailable, supply runnable code and identify the unverified steps. Protect unsaved edits. Use a recoverable working copy or verified version history. Avoid unrelated files. Reuse stable names for owned data, stop on unrelated name collisions, preserve user changes and print outputs. Never delete user data without permission.

- Establish a real-world size anchor, unit scale, axes, origin, motion groups and intended camera coverage. For this roster prefer metres, +X forward, +Z up and a ground pivot. Preserve established project conventions. Set transforms before skinning. Recheck bind matrices after any transform change.
- With no blockout, parameterise major lengths, offsets, curves and segment counts. Build broad forms, secondary transitions, then fine marks. Spend triangles on silhouette, moving clearances, bevels that catch light and visible parallax. Use maps for shallow seams, rivet heads, print, scratches and distant grooves when they hold up.
- In `<Unit>_SOURCE.blend`, keep named parts, local pivots, useful quad loops, non-destructive controls, editable graphics, proof cameras and the test action. Include the inferred roof, rear and underside when the asset can turn.
- In `<Unit>_GAME.blend`, resolve construction modifiers on copies, preserve the skin and fix final triangle diagonals before tangent baking. Respect hard edges, seams and split normals. Avoid slivers, buried duplicate faces, coplanar flicker and stray islands. Closed trim shells can overlap within one rigid group. Check their attachment before simplifying or welding.
- For a comparable mechanical unit, aim for one opaque slot and one mesh per LOD. Name skeletal meshes `SK_<Unit>_LOD0` onward. Keep the origin, skeleton, bind pose, UV conventions and slot order consistent. Open with one level active and the required export objects selected. Exclude study geometry, lights, cameras, contact planes and review overlays from GAME. Keep the files independent and document how to rebuild GAME after SOURCE edits.

## 3. Budget by screen size

Set budgets from platform, camera, simultaneous units, silhouettes and materials. Count loop triangles on each evaluated mesh, including all visible parts, then verify the saved triangulation. Record vertex splits, sections, passes, texture cost and animated performance separately when available.

Use the **Hornet benchmark** to estimate comparable units. Choose budgets and level counts for the new brief. Use the project’s approved-look rule for a visible reduction. Try a reversible alternative, recount and report any failed ceiling.

| Level | Planned ceiling | Measured Hornet | Initial height test | Reduction priority |
|---|---:|---:|---|---|
| LOD0 | 18,000 | 17,728 | Over 500 px | Keep bevels, shaped shoulders, individual tread and hero details |
| LOD1 | 9,000 | 8,900 | 250–500 px | Reduce radial segments and secondary loops |
| LOD2 | 4,000 | 3,996 | 100–250 px | Simplify trim and preserve the broad tread silhouette |
| LOD3 | 1,500 | 1,428 | Under 100 px | Carry grooves in paint and keep large identity shapes |

Reduce by component. Check that removing a trim or support piece exposes no hole, floating cap, baked ghost or abrupt value change. Compare equal-size shaded and wireframe views, then test switches in motion at actual display size. Pixel height is a visual test. Calibrate Unreal Screen Size thresholds separately.

## 4. UVs, paint and repeatable bakes

For an approved region, a moving costume or merged detail levels, use [paint across LODs](references/paint-across-lods.md). Check protected texels and compare the part at its actual switch distance.

- Match unwraps to construction. Use discs for caps, continuous strips for curved bands and the tread bed, and distinct islands for legible text and asymmetric wear. Prioritise texel density on focal panels. Keep one shared UV0 atlas across comparable LODs when practical. Mark intentional stacking or multi-tile work explicitly.
- Test checker distortion, seams, pixel density, empty space and mip bleed. Hornet used 4096² with 10 px extension per packed rectangle edge and 20 px between neighbours. Scale padding to resolution, filtering and target mips. Record actual UV coverage, smallest triangle area in texels and overlap pairs for each level.
- Paint in order. Establish material values and team coverage, add permanent graphics, panel and contact shading, then local wear, ink dots and glints. Break up broad masses before adding fine grain. Protect lettering. Tie every wear cluster to cause, exposed material, duration, direction and intensity across large, medium and fine scales. Put runoff below a source, scuffs on contact edges and dust near the ground.
- Bake ambient visibility per independently moving group. Keep contact between moving groups dynamic so a guard never stamps a fixed shadow on a rotating wheel. Record ray distance, sample count, bias, padding and seed. Hornet used 20 samples, a 0.6 mm bias and a 0.112 m falloff. Recheck at the new scale. Rotate tangent components consistently when rotating normal tiles.
- Preserve named vector or layered art, fonts, seeds, chart transforms, mask definitions and a UV wire guide. Save editable print sources when useful. Write rebuilds to fresh versions. Rebuild once in a clean folder and compare file hashes or decoded pixels. Record dependency versions and differences. Repack updated images after edits. Rebake affected maps when shapes, UVs, normals or moving relationships change.

## 5. Carry the living comic finish into the engine

Preserve the hierarchy of silhouette ink, broken interior strokes, broad shadow bands, sparse halftone and hand-placed glints. Identify the protected graphics and adjacent materials from project and asset guidance. Test a temporary contrasting tint to catch leakage. Restore the approved primary before saving.

Use the project's existing texture convention when specified. For a Hornet-style unit, the following map set supports a live comic shader and a simpler fallback. Deliver separate PNGs and pack the images used by Blender.

| Map suffix | Interpretation | Content |
|---|---|---|
| `BC` | sRGB | Neutral pigment, wear and permanent graphics |
| `ID` | Linear data | R team coverage, G roughness, B metallic |
| `ART` | Linear data | R ambient visibility with white open, G ink dots, B glints |
| `N` | Linear tangent normal | Blender +Y. Convert green once if the destination expects −Y |
| `<Faction>_Albedo` | sRGB | Resolved tint, dots and glints for Solid mode or simple shading |
| `ORM` | Linear data | R ambient visibility, G roughness, B metallic |

For the live path use BC, ID, ART and N. For the simple path use resolved albedo, ORM and N. Never apply the tint or print twice. Verify ORM red against ART red and ORM green/blue against ID green/blue. Keep the resolved image active for Solid mode and label the live `FactionPrimary` input.

**Hornet comparison shader** in linear RGB. Preserve this recipe for existing artwork proofs. Use the project lighting and post-process for gameplay review. For an opaque Unlit recreation, decode the tangent normal, blend from flat by 0.44, transform to world space and normalise. The formulas use a normalised direction towards the light.

```text
d = saturate(dot(Nworld, normalize((0.32, 0.52, 0.80))))
pigment = BC.rgb * lerp((1,1,1), FactionPrimary, ID.r)
body = pigment * lerp(0.23, 1, ART.r) * Ramp(d)
inked = lerp(body, linear_from_sRGB(#2B1723), ART.g)
emissive = lerp(inked, linear_from_sRGB(#FFF1D6), ART.b)
```

Interpolate the listed positions and linear RGB triplets for the Hornet ramp.

```text
d       R      G      B
0.000  0.220  0.160  0.205
0.090  0.340  0.235  0.259
0.155  0.680  0.560  0.580
0.460  0.930  0.890  0.830
0.530  1.000  0.982  0.957
0.726  1.000  0.990  0.960
0.770  1.130  1.110  1.028
1.000  1.160  1.130  1.080
```

Blender nodes and Freestyle require an engine equivalent. Use the game's existing toon lighting or reconstruct the ramp once. Supply contact shading for Unlit. At 1,000 px character height Hornet used roughly 5 px outer and 2.45 px inner ink. Scale down at distance, keep mips enabled and check motion shimmer and occlusion. Profile any extra outline pass.

For comparison use Blender Standard, fixed exposure, neutral white balance and no bloom, LUT, vignette or motion blur. Compare against Unreal under controlled manual exposure, then the actual game grade. Check tone mapping before changing the approved tint. For linear RGB measure representative patch luminance with `0.2126 R + 0.7152 G + 0.0722 B`. Verify readability at thumbnail scale.

## 6. Rig and test motion

Choose a static mesh when no articulation is needed. For rigid units, use a single root, meaningful local axes, pivots at real centres of rotation and one deform bone at weight 1.0 per rigid vertex. Keep every rigid face in one group. For flexible parts use the project's normalised weight and influence limits.

- Hornet's five bones are `root` with children `wheel_roll` and `chassis`, then `chassis → head_turn → head_nod`. Its sample uses wheel +Y through 360°, chassis −Z ±2°, turn +Y ±9° and nod +Y ±3°. Use the actual asset's ranges.
- Build a short in-place test action covering extremes, coupled motion and return. For a two-second loop at 24 fps play frames 1–48 and key 49 for closure. Use linear wheel spin. Keep the action assigned in SOURCE. In GAME set the saved test action’s `use_fake_user` to true before unassigning it, then clear the pose and verify the bind frame.
- Automate the motion check in a separate Blender process. For each LOD, assign the action and evaluate every frame including closure. Use `evaluated_get` and `BVHTree.FromPolygons` to build a spatial index per moving group in a common space. Test different groups for unwanted intersections. Record part names and frames. Inspect separation, ground penetration, wheel lift and any floating details. Test near contacts at subframes as needed.
- For rigid parts, compare evaluated vertices against their rest positions transformed by the owning bone's pose matrix times inverse rest matrix in armature space. Report the worst deviation. Convert lift to visible pixels using `lift / physical height × displayed height`. A sampled pass covers the tested poses only. Fix clearance and rerun every affected level.

## 7. Validate the saved delivery

Open the saved files in a fresh session. Run read-only checks on every level, including excluded collections. Adapt checks to the intended asset. Treat an unchecked property as unverified. If a check fails, repair its cause, refresh dependent bakes and previews, then repeat the check.

1. **Mesh.** Compare SOURCE and GAME at rest in a common coordinate space. Verify scale, axes, pivots, skeleton, bind pose, modifiers, material order and triangle totals. Check loose elements, non-manifold solids, inconsistent winding, outward normals per shell, collapsed faces, tangents, unexpected intersections and missing supports. Account for intentional open cards and rigid trim.
2. **UVs.** Check range, finite values, triangle area, stretching, orientation, padding and mips. Test positive-area intersections per atlas per LOD, including across parts that share a sheet. Exclude boundary-only contact and document numerical tolerance. Do not compare intentional reuse across different levels. Report overlap counts only after a complete scan.
3. **Images.** Verify resolution, colour spaces, packed bytes against external copies, relative paths and missing dependencies. Check Solid, Material Preview and the final render. Record which maps are embedded and which are supplied separately. Reopen from an isolated location if promising a standalone file.
4. **Review.** Compare the saved geometry with the matched artwork, silhouette, grayscale, reverse, profile and elevated views. For full units show shaded and wireframe LODs side by side. Check motion, ground contact and every transition. For a requested turntable, also verify framing and loop closure. Fix the biggest remaining issue and render again.
5. **Handoff.** For a full build include requested scenes, separate maps, an edit guide, measured LOD table, palette, tested motion range, export settings and concise check results. Verify archive integrity, checksums and links. Separate work executed, proposed settings and limitations. Give the user the usable files first. For substantive work add one skippable **+1** such as a labelled UV overlay if useful. Omit extras for strict outputs or quick requests.

## 8. Unreal handoff when in scope

Verify version-sensitive details with local APIs and official documentation. Use a connected Unreal integration or editor Python for requested engine work. If the editor is unavailable, supply task-specific executable editor Python where appropriate and mark it unverified. Prefer read-only inspection for diagnostics. Never imply a syntax check establishes a successful import.

- Pilot one LOD. In a Blender FBX workflow select the intended mesh and armature only. Preserve final triangles, smoothing and the skin. Use consistent units and axes, deform bones including the root, no leaf bones and no animation bake on the base mesh. Document the actual preset and test facing and centimetre bounds before applying it to every LOD. Import separate levels onto the same skeleton.
- Diagnose scale or shading in order. Check units, object and root transforms, face orientation, smoothing, split normals, tangent basis, then the normal map green convention. Import authored normals and compatible tangents or use matching MikkTSpace generation. Confirm relief under grazing light.
- Verify imported bones, bind pose, sections, triangle and vertex counts, switches, team colours, actual lighting and post-processing. Test collision proxies, contact, shadows and performance at target unit density. Report which editor, importer and platform were tested.

## Optional companion files

If the original companion files are installed, consult only those relevant to the task. Under `references/` these are `intent-and-briefing.md`, `art-direction.md`, `render-styles.md`, `surface-storytelling.md`, `craft-tricks.md`, `blender-pipeline.md`, `unreal-pipeline.md` and `quality-bar.md`. Use both pipeline guides for cross-tool faults. Use `assets/lookdev-brief-template.md`, `scripts/extract_palette.py` and `scripts/value_check.py` when available. Otherwise follow the steps above and state any unavailable measurements.

## Embedded Blender audit for rigid units

For a Hornet-style GAME file, save the following block as a temporary `audit.py`. Run it against a saved copy. Substitute the scene, mesh prefix, expected LOD count and square atlas width.

```sh
blender -b --disable-autoexec Unit_GAME.blend --python-exit-code 1 --python audit.py -- SK_Unit 4 4096
```

This read-only baseline assumes one triangulated, closed mesh per level, one armature modifier, one shared material, rigid skin and unique UV0 within 0–1. It checks stored geometry, including excluded levels, and stops on the first failure. The overlap test uses separating axes with a cross-product tolerance of 1e-12 in UV space. The face threshold assumes metres. Run with Python assertions enabled. Adapt the assumptions for other assets. Check evaluated motion, per-shell orientation, image integrity and engine behaviour separately. Tested with Blender 4.3.2 on Hornet. Verify compatibility on other builds.

```python
import bpy, bmesh, sys, math

def turn(a, b, p):
    return (b[0]-a[0])*(p[1]-a[1]) - (b[1]-a[1])*(p[0]-a[0])

def separated(t, u):
    for i in range(3):
        if max(turn(t[i-1], t[i], p) for p in u) <= 1e-12:
            return True
    return False

def check_overlap(boxes):
    active = []
    for x, X, y, Y, i, t in sorted(boxes):
        active = [r for r in active if r[0] > x]
        for _, low, high, j, u in active:
            if low < Y and y < high and not (separated(t, u) or separated(u, t)):
                raise ValueError(f"UV0 overlap on faces {j} and {i}")
        active.append((X, y, Y, i, t))

def audit(o, pixels):
    m = o.data
    assert o.type == 'MESH' and len(m.polygons) and len(m.materials) == 1
    assert len(o.modifiers) == 1 and o.modifiers[0].type == 'ARMATURE'
    rig = o.modifiers[0].object
    assert rig and sum(b.parent is None for b in rig.data.bones) == 1
    bones = {b.name for b in rig.data.bones if b.use_deform}
    groups = []
    for v in m.vertices:
        assert all(math.isfinite(x) for x in v.co)
        assert len(v.groups) == 1 and abs(v.groups[0].weight - 1) < 1e-6, v.index
        g = o.vertex_groups[v.groups[0].group].name
        assert g in bones, g
        groups.append(g)
    bm = bmesh.new()
    try:
        bm.from_mesh(m)
        assert all(v.is_manifold and len(v.link_edges) for v in bm.verts)
        assert all(e.is_manifold and e.is_contiguous for e in bm.edges)
        assert bm.calc_volume(signed=True) > 0
    finally:
        bm.free()
    uv = m.uv_layers['UV0']
    assert uv.active_render
    boxes, areas = [], []
    for f in m.polygons:
        assert f.loop_total == 3 and f.area > 1e-10, f.index
        assert len({groups[i] for i in f.vertices}) == 1, f.index
        t = [tuple(uv.data[k].uv) for k in f.loop_indices]
        assert all(0 <= c <= 1 for p in t for c in p), f.index
        a = turn(*t)
        assert abs(a) > 1e-12, f.index
        if a < 0:
            t.reverse()
        areas.append(abs(a)/2)
        x, y = zip(*t)
        boxes.append((min(x), max(x), min(y), max(y), f.index, t))
    check_overlap(boxes)
    m.calc_tangents(uvmap=uv.name)
    try:
        assert all(0.99 < l.tangent.length < 1.01 for l in m.loops)
    finally:
        m.free_tangents()
    print(o.name, len(areas), "tris", len(m.vertices), "verts",
          round(sum(areas)*100, 2), "% UV", round(min(areas)*pixels**2, 3), "min px²")
    return rig.name, m.materials[0].name

if __name__ == '__main__':
    prefix, count, size = sys.argv[sys.argv.index('--')+1:]
    assert int(count) > 0 and int(size) > 0
    contract = set()
    for i in range(int(count)):
        obj = bpy.context.scene.objects[f"{prefix}_LOD{i}"]
        print("Checking", obj.name, flush=True)
        contract.add(audit(obj, int(size)))
    assert len(contract) == 1, "Skeleton or material differs between LODs"
```
