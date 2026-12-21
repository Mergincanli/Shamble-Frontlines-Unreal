# Environment audit · Inventory and scorecard

Use the [example inventory](examples/inventory.json) as a syntax example for a test panel, a grass card and a two-level crate. It contains demonstration assets and costs. Source real limits and measurements from the brief and current audit. Read the applicable project `AGENTS.md` for camera and art decisions. Run [audit_environment.py](scripts/audit_environment.py) as described in [SKILL.md](SKILL.md).

## Interpret the result

- **PASS** means that the declared checks on that row passed. Missing optional fields leave their checks untested. Always finish the visual review.
- **FAIL** marks an invalid or missing requirement, an exceeded limit or an unreadable measurement. A failed component may also fail its group. The JSON is written before a failed audit exits with a Python error. Syntax errors or invalid inventories can stop before a report is written.
- **REVIEW** marks a manual decision or incomplete evidence. The process may exit successfully with review rows. Resolve them before claiming approval. Use **UNTESTED** in the handoff for missing engine tests and **N/A** for irrelevant checks, with a reason.

The audit reads the active saved scene. It leaves the Blender file unchanged. It creates a new report only when `--out` is supplied. Choose an unused path in an existing directory. Omit the option for console output. Test with auto-execution disabled. File names with spaces need quotes.

## Compare a change

Take [protected snapshots](references/revision.md) before and after the edit. For repeated dressing check [neighbours and whole layouts](references/repetition.md). Compare [native Unreal views](references/views.md) and [cost records](references/cost.md) under matched conditions. Use [projected layers](references/card_layers.md) to locate dense cards before profiling. On a tree compare the card normals with their guide using [the canopy check](references/stylized-trees.md#check-the-normals), in the source file and again in the delivered FBX. A clean marker or hash report cannot substitute for these observations. Record each companion check's coverage and any remaining manual reviews in the scorecard.

## Fill in the inventory

Use UTF-8 JSON. Objects are addressed by exact Blender name. Lengths use centimetres unless a field explicitly gives another unit. The script converts Blender units using the scene scale. `tolerance_cm` is an absolute measurement tolerance. Set it for the piece being tested. The default is 0.1 cm. Only the `assets` array is mandatory at the top level.

| Field | What to provide |
|---|---|
| `include_prefixes` | List all render name prefixes in scope to catch omitted meshes. Keep staging, sockets, collision and unit meshes out of these prefixes. |
| `assets[]` | One row per asset with `name`, `kind` and `levels`. Use `kit`, `foliage` or `prop`. Each level names one complete render mesh in order from highest to lowest detail. For split assets, audit each part, then aggregate the parts per level before comparing with the whole-piece limit. |
| `levels[]` | Supply `object` and either `under` for a strict upper bound or `max` for an inclusive ceiling. A count equal to an “under” limit fails. Missing limits require review. A lower level must reduce the triangle count. |
| `instances` | Numbers of visible copies at the listed levels for one scenario. The resulting total counts visible triangles. List each copy at one level only. Cross-fade overlap and extra passes need separate measurement. |
| `size_cm`, `pivot_cm`, `origin_cm` | Expected local XYZ bounding size, offset of the origin from the local bounding-box minimum, and world origin in Blender axes. Omit bounds when a deliberate overhang or a changing LOD silhouette makes them unsuitable. Check the actual mating datum with markers. |
| `solid` | True for closed shells. False permits card boundary edges. It still checks winding and degeneracy. Kit and prop defaults are closed. For a tree with cards and bark check the trunk separately as a solid. |
| `uv`, `base_uv`, `in_tile` | List UV layers in expected order. Select the base layer for area and density, defaulting to the first. Name only those channels required inside 0–1 in `in_tile`. Trim repeats are legitimate. Audit overlap and gutters separately. |
| `materials`, `slot_max` | Expected ordered slot names and optional ceiling. Check section counts after import. A different LOD material contract can be reported for review by omitting the fixed list. |
| `atlases[]`, `atlas` | List each unique Blender image once with `image`, expected `size` in pixels, `space` and proposed `format`. Refer to its image name on the asset for area-weighted RMS texels/cm. BC1 and BC4 use 8 bytes per 4 × 4 block. BC3, BC5 and BC7 use 16. The sum through 1 × 1 uses complete blocks at each mip. It excludes streaming, alignment, virtual-texture overhead and platform differences. Verify actual memory in engine. |
| `collision` | Use `boxes` or `none` for the named UCX check. The script strips the final LOD suffix from the first mesh name unless `collision_base` overrides it. It accepts `UCX_<base>` and `UCX_<base>_<digits>`. Set `box_count` when known. A box must have eight vertices, a single closed outward shell and right-angled corner positions. Check box coverage, rotated placement and opening clearances separately. Omit this policy for custom hulls and audit them manually. |
| `wind` | For weighted plants, give a FLOAT, FLOAT_COLOR or BYTE_COLOR point or corner `attribute`. For colour data use a zero-based linear `channel`. Specify `root_band_cm` above the lowest local vertex and `root_max`. That test applies to `mode: ground` only. Use [sprigs or static](references/foliage.md) for hanging, mixed-direction or deliberately stationary assets. Test actual deformation, culling bounds and tip motion in engine. |
| `joins[]` | Each named pair of `markers` is two object origins, usually temporary empties placed at corresponding contact points. Use a pair at each end and mid-span. Optional `tolerance_cm` overrides the global value for that pair. The check measures positional gaps only. Add [face and seam checks](references/surfaces.md) for the visible finish. Rotate the assembled parts to test other joins. |
| `routes[]` | Give a `name`, two `markers` and the applicable `max_deg` from the movement contract. The endpoint incline is a coarse check. Split irregular ramps into segments, then verify the full capsule path in engine. |
| `camera` | Name the camera `object` and the ground `anchor`, set `grid_deg` from Blender +X, and choose `side` as 1 or −1 for the grid direction. `proxy_m` requests projected standing height. Pass `--agents` with the shared project file. The script reads numeric values from its Gameplay camera table by row label. Keep those labels or update the reader. It checks the active render frame, vertical projection, position, aim, shift and roll. |

Unmodified meshes are read directly, including hidden levels. For modified or shaped objects the script inspects the evaluated visible mesh. Enable hidden modified assets in an audit copy and align render and viewport modifiers. Check object scale, parent transforms and animation. Realise procedural instances on a disposable measurement copy or count prototypes and placements explicitly. Use actual exported triangles for the final count. The inventory never traverses every Geometry Nodes instance or profiles engine draws.

## Copy this scorecard into each delivery

**Asset group and verdict** — Record version, source files, exact Blender and engine builds tested, inventory, scene, camera and the review owner. Give the main visual finding in one sentence.

| Piece and LOD | Tris / limit | Verts / slots | Visible copies | UV roles / density | Pivot / bounds | Collision | Result and action |
|---|---:|---:|---:|---|---|---|---|
| Replace with one row per level | | | | | | | |

| Evidence | Record |
|---|---|
| Approved look | Matched gameplay frames at original display size, visible differences, material and palette separation, changed cost and recommendation |
| Kit | Joint IDs, maximum gap, uninked seam proof, variant reading, light leaks, roof and floor continuity, opening and cutaway tests, route and stair results |
| Foliage | Canopy read, planting, density, alpha mips, normals, root and tip values, displacement, bounds, overdraw, culling and shadow evidence |
| Trees | Species and silhouette, open share of the crown, clearance under it, canopy normals report per LOD, trunk-only collision, LOD shown at the game camera, close-up and gameplay views with and without ink, normal buffer |
| Props | Grounding, attachment, variants, reach, collision fit, clustered repetition, cover behaviour and transitions |
| Textures | Unique atlas sizes, compression, full mip estimates, packing, alpha, padding and bleed checks, engine residency if measured |
| Runtime | Platform, resolution, scene density, sections, passes, measured CPU/GPU costs, streaming and navigation results |
| Placement | Actual Unreal XYZ in centimetres, rotation and scale per placement, conversion used and a checked placement. Label Blender-only coordinates explicitly. |
| Delivery | Files and checksums, archive location, failed conditions, proposed repair, decisions needed and untested items |

Tested on synthetic Blender 4.3.2 fixtures with a kit panel, a weighted foliage card, a two-level prop, camera, contact markers and a route. The test included known invalid inputs. The canopy normals check was tested in Blender 4.3.0 and 5.2.3 on synthetic crowns with raw, inverted, partly transferred and single-sphere normals. Recheck compatibility on the installed Blender build. A sample inventory is never evidence about a project asset.
