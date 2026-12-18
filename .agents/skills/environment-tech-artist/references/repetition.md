# Repeated detail

## Detect a known painted mark on repeated parts

With Pillow installed, the same checker accepts a `strokes` array. Use native unobstructed frames and an independent mask of the original wear. Project the same local pattern onto each visible copy using the actual camera. Supply unique integer pixel centres, zero-based from top left. Pick an offset roughly perpendicular to the strokes and beyond their width. Example syntax follows. Use many samples in practice.

~~~json
{"strokes":[{"name":"old scratch","image":"row.png","size":[1920,1080],
 "ink":"dark","min_contrast":2,"offset_px":[3,0],
 "copies":[{"name":"A","pixels":[[20,40],[21,41]]},
           {"name":"B","pixels":[[70,40],[71,41]]}]}]}
~~~

The score is mean 8-bit luma contrast between each selected pixel and the average at equal offsets either side. Use `light` for pale marks. Calibrate on a visible original and a known clean control under the same conditions. Two or more hits request review, or fail with `enforce`. Zero hits require checking registration. Lighting, mortar and unrelated shadows may affect this signal. This tests a specific pattern at expected locations. Inspect the row for shifted or rotated repeats as well.

## Compare motif assignments and layouts

**Choose how to measure neighbours.** Per group the default `"neighbours":"each"` evaluates the arrangement as seen on each level. If simplification shifts bounding-box centres enough to swap two almost-equidistant neighbours, use `"neighbours":"first"` to hold the first level’s points fixed. This checks every level’s real tags against the same adjacency. It requires persistent IDs or verified island order. For an authored layout prefer the original attachment or centre ledger. Check actual spacing changes separately.

Test three distances separately. Look within a clump, between two copies and through the same instance’s camera turn and LOD changes. Keep architectural rhythm and ordinary leaf reuse out of a uniqueness rule. Inspect recognisable marks, curls, breaks or signs. Assign a variation once from stable IDs and retain it across levels. Keep the rim independent from any rotated interior strokes.

From the skill folder use `python scripts/check_repetition.py motifs.json --out result.json`. With baked Blender tags use `blender -b --disable-autoexec "Plant.blend" --python-exit-code 1 --python scripts/check_repetition.py -- motifs.json --out result.json`. Both paths use the same schema. The CLI writes a fresh report. A failure returns a nonzero exit. Read review rows as unresolved.

~~~json
{
  "groups": [{
    "name": "flowers", "enforce": true,
    "levels": [{"items": [
      {"id":"a","point":[0,0],"family":"cup","angle":0,"mirror":false},
      {"id":"b","point":[2,1],"family":"cup","angle":90,"mirror":true}
    ]}]
  }],
  "layouts": [
    {"name":"west","family":"wear","marks":[{"signature":"scratch-4","point":[85,62]}]},
    {"name":"east","family":"wear","marks":[{"signature":"scratch-4","point":[94,72]}]}
  ]
}
~~~

- Each level lists observed motifs with persistent IDs, 2D or 3D points in a common space, visual family, local rotation in degrees and mirror state. Use actual exported data. A random seed alone cannot establish variation. Supply `count` on a level to detect omitted heads. Levels within a group are expected to preserve IDs and assignments. Test deliberately simplified levels separately if this is inappropriate.
- Every nearest pair within a family is tested, ties included. `across_families` compares different colours or species that share the same stroke language. `radius` limits distance in the point units. Identical rotations modulo 360 with the same mirror flag raise a review. Optional `min_degrees` and `opposite_mirror` tighten the test. Use `enforce` for a confirmed hard requirement. A projection can hide the difference, so compare adjacent examples at game size too.
- For a packed UV tag replace `items` with an `object` and provide group `"encoding":{"uv":"Detail","axis":"V","invert":true,"divisions":128,"steps":32}`. This example decodes `abs(1−V) = family + index/128` with 32 rotations and 32 reflected variants. Zero denotes untagged surfaces. Select U or V, set invert false for direct values. Use only with a matching encoding and a disconnected island per motif. IDs follow the lowest vertex index in each island. Set `stable_order` only after confirming the authoring order survives each LOD. Otherwise supply explicit IDs. A connected flower with several petal islands needs one record per complete head.
- For whole layouts record only distinctive placements in local coordinates. Include shape, rotation, scale and paint variant in the signature when relevant. Quantise measurements to the intended tolerance before recording. Identical nonempty layouts within a family request review or fail with `unique_layouts: true`. This detects identical placement data, not similar-looking pictures. Follow up with [matched images](views.md) and a row with decals switched off.
