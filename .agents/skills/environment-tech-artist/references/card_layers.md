# Estimate card overlap in Blender

Use [card_layers.py](../scripts/card_layers.py) to compare potential masked or translucent card layers from a saved gameplay camera. The measurement is a **geometry proxy before opacity and depth**. It helps find stacked cards, broad transparent margins and dense areas worth testing in Unreal. It cannot measure GPU time, actual transparent pixels, hidden-surface rejection or shadow cost.

Run from the skill folder. Substitute the scene, camera and material names and choose a fresh report filename.

~~~sh
blender -b --factory-startup --disable-autoexec "Planting.blend" --python-exit-code 1 --python scripts/card_layers.py -- --camera Camera_Gameplay --material M_Leaves --out overlap.json
~~~

- Omit `--camera` for the active camera. Use perspective or orthographic projection and the full uncropped render resolution at 100%. For comparisons keep the camera, frame, placements and LODs fixed. Measure a sparse example, a typical group and the heaviest intended planting.
- Repeat `--material` for each relevant slot name. By default the script counts matching faces on mesh objects visible in the active view layer with render visibility enabled. To isolate pieces repeat `--object` with exact object names. Ensure only the desired LODs are visible. Realize any procedural or collection instances in a disposable copy first. Evaluated meshes with mismatched viewport and render modifier settings require review before measurement.
- The script clips triangles to all six view planes, counts both windings, and tests pixel centres with one owner on shared edges. A triangle counts wherever its geometry covers a sample. Leaves behind walls and holes inside alpha cards still contribute. Subpixel slivers can cover no pixel centres.
- `covered_pixels` is the union of covered samples. `frame_fraction` divides it by frame area. `layer_pixels` sums all hits. `mean_layers` divides hits by covered pixels. `max_layers` is the peak at any one sample. Compare coverage and absolute work as well as mean layers. A smaller offscreen footprint can conceal a dense patch.
- Inspect each object's counts. `outside_near` includes triangles behind the camera. `outside_far` and `outside_frame` identify other full rejections. `near_clipped` counts triangles crossing the near plane, including those later rejected at a side. `clipped` counts surviving clipped triangles and `no_pixel` counts surviving triangles without a sample. Zero total coverage returns null layer values and fails the measurement.
- Optional `--max-mean` and `--max-layers` enforce inclusive limits only when the brief supplies them. The script writes the requested report before failing exceeded limits. A geometric comparison still needs an Unreal overdraw view and hardware timing at matching conditions.
