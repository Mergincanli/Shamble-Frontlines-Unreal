# TreeGen recipes and reproducible trials

Start with [the art decisions and checks](treegen.md). Pick the smallest route that answers the brief. All files here are text. Fetch only the references and scripts needed. Keep generated files in a fresh scratch directory, outside the skill, game and Git checkout. Never execute an unreviewed download or put private game content into a public link.

## A. Studio, no installation

1. Open [Studio](https://samg-coder.github.io/ProcThreeTree/) in the built-in browser when available. Check the displayed version. Search for the species, select the exact variant, enter the seed and make a short list of shape edits. Use [the four recipes](../examples/treegen.json) as starting points. For a project file use the single-species **Save project** data, not the four-key example collection.
2. With a browser exposing the site's [WebMCP controls](https://github.com/SamG-Coder/ProcThreeTree/blob/v2.30.0/docs/reference/webmcp.md), use `treegen_search`, `treegen_select` by returned ID, `treegen_controls` for ranges, `treegen_edit` for related changes, `treegen_state` for readback, `treegen_lod` and `treegen_project`. Otherwise use the visible controls. `treegen_export` focuses an export for confirmation. Verify that the requested file actually exists. No bridge or Unreal plug-in is needed.
3. Compare [Single and Crossed](https://github.com/SamG-Coder/ProcThreeTree/blob/v2.30.0/docs/guides/foliage.md) at the same seed. Single uses one folded cutout per terminal shoot. Crossed adds a second plane. `cardLeaves` changes the drawing on a shoot. Measure the actual triangles. Use [mesh levels](https://github.com/SamG-Coder/ProcThreeTree/blob/v2.30.0/docs/guides/levels.md) and disable final impostors for mesh comparisons.
4. Save the project JSON with species, seed, controls and version. Reopen and check the seed, shape and cost. A project URL encodes the recipe and may expose its contents. It does not contain the Blender design. For an authorized reference mesh export a GLB at the selected level and check orientation, scale and instances on import.
5. [Custom leaves](https://github.com/SamG-Coder/ProcThreeTree/blob/v2.30.0/docs/guides/custom-leaves.md) accept an OBJ or self-contained GLB with the blade base at the bottom, tip +Y and width X. The first mesh supplies shape. Rebuild materials in the destination. Check instance support and total cost before multiplying a custom shape across the crown.

## B. A Studio attachment export, Python 3.8+ only

Choose **Export → Misc → Leaf transforms**. Run from the skill directory or use absolute script paths. Use a new output directory.

```sh
python scripts/treegen_transforms.py english-oak-334-leaves.json --out oak-anchors --level 0
```

[Converter](../scripts/treegen_transforms.py) validates Studio v1 metadata, duplicate IDs per level, dimensions, finite coordinates and unit rotations. Read `summary.json` first. Compare matched, moved and resized records to the chosen level at 0.00001 m tolerance. Empty levels provide no usable sites. On the full-profile oak 334 export, 38,277 + 18,016 + 6,523 records were present. Every surviving lower-level ID changed size and none moved. Other profiles can move sites. L0 of a Game export can already be reduced.

`candidate_anchors_lod0.json` contains Blender-local metres. Each `id` identifies a site within this recipe, `kind` distinguishes leaf, shoot or organ. A shoot can represent many leaves. Positions convert from (x,y,z) to (x,−z,y). TreeGen XYZW rotations become normalized Blender WXYZ (w,x,−z,y). Use a unit blade rooted at zero, width +X, tip +Z, face −Y. Scale locally by (width,length,length), rotate, then translate. Apply the planting transform once. Inspect a few tips and normals before using the set. Filter by kind, tier, projected spacing and role. Freeze selected anchors. The converter does no scattering.

## C. Repeatable Node probe and optional Blender build

Tested with Node 22.23.5, TreeGen 2.30.0, Three 0.187.0 and Blender 5.2.3. Set `SKILL` to the absolute skill directory. These examples use a POSIX shell in a new scratch directory. In PowerShell, use `$SKILL = (Resolve-Path 'path/to/environment-tech-artist').Path` before changing directories, `curl.exe`, `Get-FileHash` and `blender.exe` or its full path. The Python and Node commands accept spaces in quoted paths.

**Setup once.** Use existing matching dependencies if available. Otherwise, when network and installation are permitted, get the [pinned release](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.30.0). Compare the tarball SHA-256 to `eba7d3bb45ecb17b4f6f57b8cdf2efc1fa489778ee44c23f5761a3dc057b0ff4` before installing. Stop on mismatch. Use a local scratch install only.

```sh
SKILL=/absolute/path/to/environment-tech-artist
curl -fL https://github.com/SamG-Coder/ProcThreeTree/releases/download/v2.30.0/threejs-tree-gen-2.30.0.tgz -o threejs-tree-gen-2.30.0.tgz
sha256sum threejs-tree-gen-2.30.0.tgz
```

```sh
npm install --ignore-scripts --no-audit --no-fund --save-exact ./threejs-tree-gen-2.30.0.tgz three@0.187.0
node "$SKILL/scripts/treegen/grow.mjs" --tree Pine --seed 100 --out pine100
python "$SKILL/scripts/treegen_transforms.py" pine100/Pine.leaves.json --out pine100-anchors
```

[Probe](../scripts/treegen/grow.mjs) uses the [JavaScript API](https://github.com/SamG-Coder/ProcThreeTree/blob/v2.30.0/docs/reference/threejs.md). Read `summary.json` for full and four Game mesh counts, wood, foliage and records. It uses 128 px test maps. `Pine.project.json` is editable in Studio and `Pine.leaves.json` is a local Game transform export. Pine 100 should return 8292 / 5772 / 2028 / 1408 before the art pass. Adjust only the seed on a named profile. Omit `--tree` and `--seed` for all four defaults.

**Other trees and shrubs.** Use `--list` to check exact names. Create `hazel.json` containing `{"species":"Common Hazel","seed":42}`. Use simple scalar controls confirmed by Studio for that species within its ranges. Omit project wrapper fields, LOD options and custom meshes. Use seeds 0–999999. Compare `input`, `effectiveControls` and `adjustedKeys` in `summary.json` for clamps and the deliberate probe resolution. The Node export includes leaves and shoots and omits organs by default.

```sh
node "$SKILL/scripts/treegen/grow.mjs" --recipe hazel.json --out hazel42
python "$SKILL/scripts/treegen_transforms.py" hazel42/Source.leaves.json --out hazel42-anchors
```

This route measures and exports candidates. Build a new plant's guide and sprays from its own habit. The Blender example below is fitted to four specific branching patterns. Never silently substitute a known species for an unknown one. Common Hazel seed 42 returned 13,166 / 9,126 / 4,136 / 2,928 Game triangles and 4,176 Game L0 sites. Those sites alone spanned 4.11 × 4.41 m and reached 4.46 m high. Prune and reshape a 2 m hedge to the kit contract before judging cost.

**Four study trees.** For a full art trial, install the two optional drawing packages in the same scratch folder. Each run needs a fresh output name. Keep the builder folder together. The normal and layer checks use the parent skill scripts.

```sh
npm install --ignore-scripts --no-audit --no-fund --save-exact @napi-rs/canvas@0.1.100 pngjs@7.0.0
node "$SKILL/scripts/treegen/grow.mjs" --paint --out grove
blender -b --factory-startup --offline-mode --disable-autoexec --python-exit-code 1 --python "$SKILL/scripts/treegen/grove.py" -- --run grove
blender -b --factory-startup --offline-mode --disable-autoexec --python-exit-code 1 --python "$SKILL/scripts/treegen/verify.py" -- --run grove
```

- `--paint --tree Pine --seed 100` changes one shape and rebuilds all four with the same atlas. Check `Art/Canopy.png`, `Views/Paint.png`, `Checks/Paint.json` and `Checks/TierMap.json`. The example uses pinned internal branch tables. Revalidate schema, counts and axes before upgrading dependencies.
- Open `Tree_Studies.blend` for the lineup. Each species has a guide, a Geometry Nodes canopy, a thinning order and four evaluated outputs. The presentation camera is active. For play comparisons hide the `Walk •` lineup, unhide one `Study_` level for both viewport and render, and activate **Street lens**. Position the tree and soldiers on measured marks. Changing seed or guide manually invalidates the stored order. Disable Curated until it is regenerated, then verify every level.
- `Checks/Geometry.json` checks the reopened atlas, triangle ceilings, closed wood and cores, root band, crown height, exact nested sites and phase, node regeneration, guide normals and projected layers. A disposable broken control must fail the normals test. Run [the environment audit](../AUDIT.md) separately using `grove/Checks/Inventory.json` with the saved blend and applicable local art rules. Expect manual review of the presentation camera, contact datum and missing production collision policy. Do not waive these for shipping.
- For a new species in a separate working copy, adapt [pruning and volume rules](../scripts/treegen/forms.py), [card drawing](../scripts/treegen/Sprays.cjs), [colour](../scripts/treegen/paint.cjs), [node group](../scripts/treegen/sprigs.py) and [assembly](../scripts/treegen/grove.py) together. The [verifier](../scripts/treegen/verify.py) expects all four study names. Update its fixtures for new assets. No builder exports to the game.
- On the art workstation only, if the original study is available, `Environment/ProcThreeTree/NewTrial.ps1 -Tree Pine -Seed 100 -Preview -Yaw 90` under the outputs library also produces comparison renders. The portable scripts stop at the packed study and measurements.

Keep the [TreeGen MIT notice](../scripts/treegen/TreeGen-LICENSE.txt) with redistributed work and review the [release terms](https://github.com/SamG-Coder/ProcThreeTree/blob/v2.30.0/README.md#licence) and any imported art rights. Keep dependencies, generated meshes, textures, private paths and large exports out of the public text repository.

