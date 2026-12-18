# Atlas and course checks on assembled meshes

Use [check_surfaces.py](../scripts/check_surfaces.py) when the repair concerns a seam, return, underside, trim or adjacent finish. The main audit checks marker gaps and UV structure. This companion measures the UVs on the actual visible faces. Keep the approved baseline and the candidate in separate runs with the same selectors. A declaration based on the UVs being tested can hide the broken faces. Select by physical geometry or independently verified polygon IDs.

Run this from the skill folder on a disposable assembly. In PowerShell put `&` before a quoted executable path. Choose an unused report name. The script leaves the scene alone and raises on failure after writing the report. An invalid contract may fail before writing.

~~~sh
blender -b --disable-autoexec "Kit.blend" --python-exit-code 1 --python scripts/check_surfaces.py -- surfaces.json --out surfaces-report.json
~~~

## Example

Two panels meet at X 200 cm. Both sample the same 400 cm-wide painting. This example tests a continuous print and a separate strip of stone at the top. Replace the mesh names, positions, paint extents, face counts and tolerances with the actual design.

~~~json
{
  "atlas_px": [4096, 4096],
  "tiles": {"wall": [16, 16, 2001, 1501], "stone": [16, 1550, 1000, 200]},
  "zones": [
    {"id": "west", "object": "West", "uv": 0, "normal": [0,-1,0],
     "box_cm": [[-0.01,-0.01,-0.01],[200.01,0.01,300.01]],
     "tile": "wall", "course": {"span_cm": 300, "tolerance_cm": 0.1}},
    {"id": "east", "object": "East", "uv": 0, "normal": [0,-1,0],
     "box_cm": [[199.99,-0.01,-0.01],[400.01,0.01,300.01]],
     "tile": "wall", "course": {"span_cm": 300, "tolerance_cm": 0.1}},
    {"id": "underside", "object": "Ledge", "normal": [0,0,-1],
     "box_cm": [[-1,-31,299.99],[401,1,300.01]], "triangles": 2, "tile": "stone"}
  ],
  "seams": [
    {"id": "bay join", "zones": ["west","east"],
     "line_cm": [[200,0,1],[200,0,299]], "samples": 5,
     "tolerance_cm": 0.05, "tolerance_px": 0.25}
  ]
}
~~~

## Reading and adapting the checks

- Give one atlas size per run. `tiles` holds [left, top, width, height] in pixels from the top left. The right and bottom bounds are excluded. List neighbouring suspect tiles too. Every corner of a selected triangle must lie in its declared rectangle. `other_tiles` identifies complete triangles in known alternative tiles. Unclassified or crossing faces require inspection. A correct tile does not prove sufficient mip padding or the right image is bound in engine.
- `zones` use unique IDs, exact visible mesh names in the active view layer and a UV layer name or zero-based index (default 0). World XYZ is in cm after evaluating transforms and modifiers. An optional `material` checks the slot name for the selection. Supply `triangles` when known to catch incomplete selections. Each zone must check a tile or participate in a seam.
- Optional selectors combine. `box_cm` contains all three vertices. `normal` matches world winding within a dot product of 0.9999 from the requested unit direction. `plane_cm` bounds the signed projection of all vertices on that direction between two distances from the world origin. `intersect_z_cm` keeps triangles whose vertical span overlaps the given pair of heights, useful for excluding solid bands above and below a return. `faces` selects evaluated polygon indices and requires all listed polygons to occur. Check transformed and mirrored instances separately. Empty matches fail.
- `course` expects vertical UVs to trace a known physical coordinate. Bottom and top texel centres map to `origin_cm` (default 0) and `origin_cm + span_cm` along a normalized `axis` (default world +Z). A negative span reverses it. The check compares all three vertices of in-tile triangles and catches flipped or stretched courses even within one tile. For a crop use the full tile’s actual implied extent. For intentionally nonlinear mapping omit this check.
- `seams` sample a straight line in world cm at both ends and interior points (default 3 total). Use disjoint faces. Probe each contact separately, especially either side of narrow returns. Each side must reach the marker and the two sampled surfaces must meet within `tolerance_cm`. Interpolated UV distance must stay within `tolerance_px`. If multiple faces tie, the worst mismatch is reported. Split complex joins into unambiguous spans away from triple junctions. `period_px` optionally gives [U,V] repeat periods in atlas pixels, with 0 for no wrap. Only use a period the art actually repeats, including the staggered bond. A repeating course can have a longer colour pattern.
- A missed contact or wrong tile can also cause a UV jump. Check those causes first. The script cannot infer artistic intent, compare unrelated atlas tiles by colour or prove what an Unreal shader displays. Inspect the same mortar bed or trim from both sides in a game-scale frame, then magnify the exact pixels. Compare actor overrides, mips and lighting where numeric checks pass. Test actual LOD combinations and recheck the exported mesh after reimport.
