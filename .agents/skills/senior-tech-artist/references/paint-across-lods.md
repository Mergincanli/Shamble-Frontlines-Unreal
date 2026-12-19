# Extending approved paint across moving LODs

Use this when some surfaces are already approved or several detail levels share a texture. Keep project asset names, budgets, camera settings and palette values in the project notes.

## Before painting

1. Reopen the last accepted source and export scene. Save the original images and the renderer settings. Find the *actual* UV map, channel packing, colour spaces, active Solid image, material inputs and final export selection. Include excluded levels.
2. Write down which visible details identify the unit at game size. Pick one near view for workmanship and one native-size view for identity. A filtered render establishes line and value treatment. Judge structure against the drawing and unfiltered turns.
3. Identify what each part becomes at distance. Record **separate plate → combined shell → painted join**, the corresponding surface on each level and the material owner. Include the small patches people tend to miss, such as a back strap, the underside of a cuff and the return around a split toe.
4. Save an approval mask before editing. Rasterise UV triangles at texel centres and mark the approved *visible regions* on each level. Include faces that cross regions. An object name or a whole island may cover both the accepted chest front and the new back.

## Paint for movement

- Match the physical scale and direction of the marks. Carry a single strap across several pieces in a common shoe or arm coordinate system. Anchor ties to plate joins. Broaden important accents and retire the smallest stitches as charts shrink. Compare each level against its neighbour in the same pose. The visible spacing of the joins matters more than retaining every line.
- Keep fixed symbols, metal and skin outside the faction mask. Probe at least two high-contrast team colours. Check both the interior and filtered boundary of the symbol. A tint swap in the live shader will leave a separately resolved Solid image unchanged until it is regenerated.
- Bake short-range ambient contact by **which surfaces move together**. A rigid helmet fitting can shade the helmet. A pauldron swinging across a sleeve should not leave its standing shadow on the sleeve. Separate adjacent moving shells, check the most open and compressed poses, and leave variable shadows to the renderer. Rebuild the groups after a skin change.
- Keep large colour fields legible. Use shape and hard edges for silhouette and overlap. Save ink and surface relief for local seams, wear and fasteners. Let the project's post-process own view-dependent ink.

## Prove the change stayed in bounds

1. Rebuild the maps into a clean folder from editable inputs. Compare colour, team ID, roughness, metal, ambient, ink, normal and resolved channels under the approval mask. A neutral normal at a new neighbour can alter the last approved texel through a finite difference. Preserve the previous boundary samples where the old derivative is part of the approval. Inspect the new seam at grazing light too.
2. Distinguish occupied texels, padding and rendered footprints. Extend into unclaimed padding by nearest owner. Record the tightest chart gap separately from the requested dilation distance. Measure mip mixing at intended runtime sizes. A clean overlap check at full resolution says nothing about a small filtered footprint.
3. Change one variable per test. Compare codecs against uncompressed maps at the **same resolution**, then compare resolution caps separately. Measure before the post-process and inspect the moving result after it. Colour statistics alone cannot establish that the normal direction, shimmer or streaming budget is acceptable.
4. At each proposed LOD transition, sample the same pose and camera across headings and phases. Record overlap, typical edge drift, the worst local frame and whether an internal gap disappeared. A long distance to the next surviving edge can represent a very narrow gap. Compare the changed filled area and a matched crop before moving vertices.
5. On a paint-only revision, compare rest positions, indices, normals, UVs, weights, bind, assigned action, keys and handles, cameras, material links and slot order. Reopen the packaged scenes without external textures, then compare packed bytes with the separate maps. Inspect contact sheets for clipped crests or soles and test the offline viewer with network access disabled.

## Read-only comparison helper

[compare_paint.py](../scripts/compare_paint.py) compares decoded RGB or RGBA PNG pixels wherever a grayscale mask is white. Supply a frozen binary mask and list only the map names that should match there. Run with Python 3, NumPy and Pillow. Use the same dimensions, channel order and UV layout. An empty mask or inconsistent file format stops the test.

```text
python compare_paint.py Approved.png Before After Character_BC.png Character_ID.png Character_N.png
```

Exit 0 means no changed protected pixels. Exit 1 means at least one changed map. Other errors invalidate the comparison. The script prints counts, maximum channel differences and the first changed coordinate from the top left. It cannot verify the mask selection, colour space metadata, padding outside the mask or what the engine renders.
