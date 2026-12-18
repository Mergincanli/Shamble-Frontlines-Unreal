# Matched Unreal views

Use [check_views.py](../scripts/check_views.py) on saved captures. It reads local images and metadata offline. It never starts Unreal. Use the project's capture method when available and honour editor holds. Reusing an earlier capture tests that recorded build only.

## Capture what changed

1. Record level, build, actor transforms, camera, resolution, screen percentage, anti-aliasing, lighting, exposure, grade and visibility overrides on each side. Verify the pawn's origin height above a **known floor**. A trace starting inside the lintel can put the pawn upstairs in both shots. Matching poses alone miss this.
2. Start with a native gameplay pair in Play. Examine at 100%, then magnify the same pixels equally. Pair any closer camera separately. Show the joined assembly, near neighbours, return faces and the underside if relevant. Keep sun and shade as separate pairs.
3. For motion capture an actual moving frame sequence at a matched cadence and speed. Use the camera pose at the displayed frame. Match frame IDs to the tick logs and confirm viewport dimensions. Use ordinary Screenshot when the project's HighResShot path pauses motion. Preserve full frames. If depth, custom depth and stencil are needed, tie each buffer to the same colour frame and inspect component overrides. Restore temporary capture changes.
4. Choose several visible static surface points that remain unobstructed. Sample the problem edge, its shadow, and an adjacent stable control. Avoid moving foliage, specular glints, disocclusion and camera cuts. Track moving subjects separately with per-frame landmarks. Record missing coverage.

## Run

From the skill folder use a Python 3.9+ interpreter with Pillow and a fresh output filename.

~~~sh
python scripts/check_views.py views.json --out comparison.json
~~~

This minimal example requests a gameplay pair only. Replace every example value with the actual recorded value. Context strings identify comparable settings on each capture. Leave missing evidence absent.

~~~json
{
  "resolution": [1920, 1080],
  "require": ["game"],
  "tolerance": {"cm": 0.1, "deg": 0.01},
  "origin_height_cm": 90,
  "game": {"vertical_fov": 13, "rot": [-30, 0, 0], "height_above_feet_cm": 2400, "ground_distance_cm": 3400},
  "before_context": {"lighting": "sun-01", "grade": "day-v2", "exposure": 0, "capture": "HighResShot"},
  "after_context":  {"lighting": "sun-01", "grade": "day-v2", "exposure": 0, "capture": "HighResShot"},
  "pairs": [{
    "name": "street", "kind": "game", "floor_cm": 0,
    "before": [{"file":"a/street.png", "cam":[-3400,0,2400], "rot":[-30,0,0], "fov":22.90094, "pawn":[0,0,90]}],
    "after":  [{"file":"b/street.png", "cam":[-3400,0,2400], "rot":[-30,0,0], "fov":22.90094, "pawn":[0,0,90]}]
  }]
}
~~~

- Paths resolve from the manifest. Each named pair contains one frame per side for `game` and `detail` or equal ordered lists of three or more for `turn`. Without `require` all three kinds are expected. Choose only the views in scope.
- Each frame uses Unreal world XYZ in cm, rotation [pitch, yaw, roll] in degrees and **horizontal** perspective FOV. Use full images with square pixels, no letterboxing, fisheye or lens shifts. Each frame can override context fields, including `capture` set to `Screenshot` or `moving` for turns. Use measured values on both sides. A matching label cannot validate its source.
- For gameplay and turns, supply the origin offset, pair-specific known `floor_cm` and each `pawn` position. The optional camera distances constrain follow offsets relative to the pawn. Use the project gameplay vertical FOV and, for settled shots, the target Unreal rotation. Pair-level `game` can override individual targets for another heading. Use justified tolerances for pose rounding and spring-arm lag. Detail shots check pair matching without imposing the gameplay rig.
- On a turn add e.g. `"min_yaw_deg": 15, "probes_cm": [[10,20,180],[30,20,180]], "review_step_255": 8` to the pair. The checker measures net yaw and projects each fixed point into each frame. It bilinearly samples display RGB, applies Rec. 709 luma coefficients on the 0–255 scale, then reports nearest-rank p95 and peak absolute steps between consecutive frames, including the zero-based peak frame. Set a local review threshold from the approved control and expected camera speed. Inspect outliers in playback at normal speed and frame by frame. A change in projected coverage or contrast can raise these values even without shimmer.

## Interpret the result

Exit 0 means the supplied checks pass, 1 means mismatched or invalid evidence, and 2 means manual review or invocation error. Check for a fresh report. Missing context, unverified floor, missing probes or a threshold exceedance require review. Read errors first. Discard comparisons with mismatched views. Review playback even if the sampled points are stable. Separately report visual judgement, missing passes and any untested gameplay behaviour.
