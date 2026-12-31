# Check wind data at the attachment

For procedural plants, use [TreeGen](treegen.md) to choose the shape and freeze the attachment points before checking their wind data.

Use the [Blender audit](../scripts/audit_environment.py) with the normal [inventory](../AUDIT.md). Choose `assets[].wind` from the way the plant is built. Check the original rig, masks or authoring layout before choosing endpoints. Deriving attachments from the smallest wind weights would hide reversed weights.

| Construction | Mode | What the audit tests |
|---|---|---|
| Grounded upright plant | `ground` (default) | Every weight in the lowest local Z band stays at or below `root_max` and some vertex can move. `root_band_cm` defaults to 1 cm. This is a whole-mesh check. |
| Hanging, wall-mounted or mixed directions | `sprigs` | Each disconnected sprig in the named material has pinned anchors and flexible tips. The lowest vertex can be a free tip. |
| Deliberately still, with a weight channel | `static` | All weights at every LOD are zero, or at most an explicit `root_max`. A moving tip would be a failure. |

Use the same contract across the listed levels. Supply the actual `attribute` name. A scalar `FLOAT` uses channel 0. For `FLOAT_COLOR` or `BYTE_COLOR` select a zero-based linear RGBA channel. Optional `domain` (`POINT` or `CORNER`) and `data_type` enforce storage. Each requested channel must be finite and within 0–1, including on the rigid geometry. A missing declared attribute fails. If a static object has no weights by design, omit `wind` and resolve the review against its material and deformation settings.

## Sprig example

This example assumes each leaf card uses a separate set of vertices and the atlas V axis runs from attachment to tip. Replace the values with the actual asset contract.

```json
{
  "wind": {
    "mode": "sprigs",
    "attribute": "Wind",
    "domain": "CORNER",
    "data_type": "FLOAT_COLOR",
    "channel": 0,
    "phase_channel": 1,
    "material": "M_Leaves",
    "uv": "UV0",
    "anchor_at": "min_v",
    "root_max": 0.01,
    "tip_min": 0.95
  }
}
```

- The audit groups faces sharing a vertex within `material`. For each island `anchor_at` selects `min_v`, `max_v`, `min_u` or `max_u`. The opposite extreme supplies the tips. Every tested corner at those ends must meet the specified limits. Failures cite a vertex of the affected island. `tip_min` is required and must exceed `root_max` (default 0.01).
- For rotated charts or individually directed stems replace `uv` and `anchor_at` with `"anchor_group": "Pins", "tip_group": "Tips"`. Assign positive membership to the actual anchor and tip vertices on each level. The groups must be disjoint, with both represented on every island. Use this method when the UV extremes do not mark the two ends.
- Compare `wind_sprigs` with an independent count per LOD. Add `"wind_sprigs": 24` to a level entry to enforce a known count. Joined leaves or an export splitting every triangle can invalidate the island assumption. For welded crowns, inspect separate source sprigs or check attachment IDs in a dedicated test.
- Optional `phase_channel` expects one constant phase per island within 0.000001. Each reduced LOD must use a subset of the first level’s phases, including duplicate counts. This catches new or overused phases. It cannot detect two sprigs exchanging phases. For exact correspondence compare stable sprig IDs and attachment positions separately.

These are saved-data checks. Verify deformation, tip travel, culling bounds, shadows and LOD transitions under motion in the target engine before claiming runtime behaviour.
