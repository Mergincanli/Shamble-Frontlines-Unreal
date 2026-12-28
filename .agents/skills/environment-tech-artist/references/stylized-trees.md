# Build a stylized tree for Shamble Frontlines

For species trials, seeded variations or a branch scaffold, start with [TreeGen](treegen.md). Apply the following construction and proof checks to the shaped tree.

Use this for new street, square and courtyard trees, and for a replacement Mustafa asks for. The installed urban flora keeps its approved look, except the old blossom tree and hedges, which Mustafa had replaced on 26 December 2026 (V3). The numbers are starting points for this game, and those marked * are estimates to replace with measurements. The project `AGENTS.md` and the latest brief win.

The tree has to hold up in a close-up and at the game camera. That camera stands 34.7 m behind the soldier along the ground, about 42 m away in a straight line, where 1 px covers about 1 cm.

## 1. Trunk and boughs

Pick the species first and keep a photo reference beside the scene. A tree without a species turns into a stick with a ball on it.

| Species | What makes it recognisable |
|---|---|
| Linden | Tall oval crown, boughs that rise and arch down, fine vertical fissures |
| Plane | Broad open crown on heavy limbs, patchy cream and olive bark |
| Oak | Wide crown, crooked near-horizontal boughs, deep fissures |
| Pollarded courtyard tree | Short thick trunk, a few knuckled arms, an uneven tuft on each |
| Birch | Slim trunk, drooping outer sprays, white bark with dark marks, leaves painted slightly oversized |
| Cypress | Narrow column, its outline broken by notches instead of open tiers |

- Flare the trunk into buttress roots that run below the planting datum. Taper it with two or three shallow flutes in the geometry and leave finer bark to the texture. Check the flare against the tree grate where one is planned.
- Keep 2.8 m clear from the pavement to the lowest leaf under a tall street tree. That clears a person. The Hornet stands about 3.06 m, so go higher over a vehicle route.
- Use three to five primary boughs that differ in length, angle and height, with secondary boughs sweeping the same way. End every bough inside leaves. A bare twig above the crown reads as an antenna.
- Build tiers of different sizes and leave 20–30% of the area inside the crown outline open. Check it on a black silhouette from the side and from the game camera. Matching balls, stacked balls and mirrored crowns close those gaps and read as broccoli.

## 2. Cluster cards around a dark core

- Paint 15–30 small leaves of the species on each card, with soft scalloped edges and the twigs that join them. One large leaf per card reads as folded paper. Solid geometry per leaf spends the triangle limit on shapes the game camera cannot show.
- Curve every card and trim it to the painted outline, with about 4–12 triangles* and 40–70 cm* across. Flat cards wider than about 25 cm read as crumpled paper at the game camera, so this width needs both the curve and the full cluster.
- Put a dark green opaque core of 200–400 triangles inside the cards, with a separate part per tier so the gaps stay open. It hides the far side of the crown and fills in behind cards seen edge-on. Keep it on every LOD.
- Wrap the cards loosely around the core at mixed tilts. Crossed flat planes show an X from above. Compare trims and densities with [the overlap estimate](card_layers.md).
- Give lower LODs their own larger clusters in the atlas. Scaling up a card also scales its leaves and painted edge, which shows at the switch.

## 3. Canopy in Geometry Nodes

Build one reusable node group that exposes guide, cards, spacing, tilt, seed and level. Export every LOD from it and import those LODs, as on the installed flora. Reducing separate cards in Unreal can thin the crown.

1. **Guide.** Shape each tier from overlapping rounded volumes. Join them with a voxel remesh, smooth them and shade them smooth. Keep this mesh in the source file and out of the export.
2. **Scatter.** *Distribute Points on Faces* (Poisson Disk) on the guide. Store a random phase and a rotation on each point: aligned to the surface, with a random tilt and turn. *Instance on Points* with three to five different cards, then *Realize Instances*. For a lower LOD delete some of these points and swap in the larger clusters. A new scatter would move every card and change its phase.
3. **Colour data.** Red is sway, 0 at the stem and 1 at the tip. Green is the phase per card. Both follow the installed flora. Blue is the canopy gradient, 0 inside and 1 outside, for darker depth and sunlit outer leaves. Paint no sun direction, because the day and dusk levels share the tree.
4. **Normals.** *Sample Nearest Surface* on the guide, with the *Normal* node as its value, into *Set Mesh Normal* (Free, Face Corner). Place it after every node that moves a card. Before Blender 4.5, which lacks that node, use a *Data Transfer* modifier: Face Corner Data, Custom Normals, Nearest Face Interpolated.
5. **Export.** Set the FBX vertex colours to Linear. Blender defaults to sRGB, which turned a stored 0.50 into 0.74 in our test.

**Why the normals matter.** The game flattens light into two or three bands. A card with its own normals takes its band alone, so it can be light beside a dark neighbour and the crown breaks into paper planes. With the guide's normals, neighbouring cards share the light of the rounded tier behind them. Use the tiered guide for this. One sphere around the whole crown lights all tiers as a single ball.

### Check the normals

Run [check_canopy_normals.py](../scripts/check_canopy_normals.py) from the skill folder on every LOD, with the guide visible in the same scene. Then import the delivered FBX into a disposable copy and run it again. The import can rename the material, for example to `M_Leaves.001`.

~~~sh
blender -b --factory-startup --disable-autoexec "Tree.blend" --python-exit-code 1 --python scripts/check_canopy_normals.py -- --guide Guide --object Tree_LOD0 --object Tree_LOD1 --material M_Leaves --out normals.json
~~~

- `p95_deg` is the angle to the nearest guide normal that 95% of card corners stay within. The default limit of 10 leaves room to blend in a little of the card's own shape. `raw_share` counts corners that kept the card's own normal, at most 1% by default. Any corner pointing into the crown fails.
- The check refuses a flat-shaded or inside-out guide, because cards copied from it would match it and still look wrong. It reads saved normals only and cannot judge the import, the material or the picture.
- Check red and green as `sprigs` in [the wind check](foliage.md), with `channel` 0 and `phase_channel` 1.

## 4. Unreal Engine 5.9

- **Normals.** Switch off Recompute Normals under Common Meshes, Build. The FBX import had it on by default in 5.5 to 5.7, and it throws the transfer away. Leave Recompute Tangents off when the FBX carries them. A reimport can bring back older settings, so read both on every LOD of the saved mesh.
- **Leaf material.** Masked, two sided, Two Sided Foliage shading. Multiply the tangent normal by TwoSidedSign, because Unreal flips the normal on the back of a card and those leaves turn dark. The installed plants use Default Lit (`M_Flora_Cards_Masked`), so put the first tree beside them in sun and shade. Light through the leaves should leave the approved greens alone.
- **Ink.** No engine ink. On the placed actor switch Render CustomDepth Pass on with stencil 3, which the post process reads as vegetation. Draw the leaf edge in the material: 1.3 cm, `#383D24`, strength 1.
- **Asset settings.** Never Stream off, 2K maps, alpha coverage preserved in the mips, Nanite off. Read them back after import. Use two slots, one opaque for bark and core and one masked for cards. Sway stays off until Mustafa approves its cost.
- **Collision.** One or two `UCX_` hulls on the trunk up to the first fork and none on the crown. Set Collision Complexity to Use Simple Collision As Complex, so shots and the camera pass the leaves. The importer can add a hull when it finds none, so count them.

| Triangle ceiling, bark and core included | LOD0 | LOD1 | LOD2 | LOD3 |
|---|---:|---:|---:|---:|
| Tall boulevard tree | 4,500 | 2,200* | 1,000 | 450* |
| Small courtyard tree | 2,800 | 1,400* | 650 | 300* |

- Aim for LOD2 at the game camera on the boulevard study. Follow the actual asset and quality brief for other plantings. The narrow lens keeps a tree large. Bounds radius ÷ tan 6.5° ÷ distance gives about 1.25 for a 6 m radius at 42 m before engine factors. Calibrate screen sizes against the real player camera and verify automatic selection in Play for each target quality.
- The graphics rule holds Medium at LOD2 and Low at LOD3 as their best level. LOD3 is therefore a gameplay level too and has to keep the tiers and gaps.
- Masked cards are drawn again for custom depth and shadows. Record that with the overdraw of the densest planned street in [the cost record](cost.md). The 48-player budgets are still proposals, so report against them without claiming a pass.

## 5. Proof at both distances

Capture these in Unreal 5.9 as [matched native views](views.md). A tree that passes only one distance is not finished.

| View | It passes when |
|---|---|
| Game camera with LOD1, LOD2 and LOD3 each forced, sun and shade | Species and tiers read at 100%, no single card stands out and leaves hold still in a slow pan |
| Close-up three-quarter orbit, LOD0 | Clusters look painted from every side, with no flat plane, X, bare twig or empty shell |
| Both, without ink | The crown holds together on shape and light alone |
| Both, World Normal buffer | Each tier shades as one smooth volume without card outlines |
| Game camera, soldier behind, beside and under the crown | What the crown hides is recorded. Each metre of height covers about 1.7 m of street behind it |

The normal buffer cannot show shadows that cards cast on each other. If hard card shapes stay in the lit view while the normals are smooth, look at those shadows next. Show the first tree beside the installed blossom tree and let Mustafa pick by eye.
