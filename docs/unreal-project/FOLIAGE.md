# Townhouse foliage

## Tune the leaf edges

Open `/Game/Shamble/Level-Kit/Foliage/Materials` in the Content Browser. Double-click the instance for the family you want. In **Leaf edge**, tick the box beside a setting to override it, change the value and save the instance. Untick it to return to the shared default. The change applies to the whole family. Leave **Atlas inputs** alone when adjusting the look.

| Instance | Affects |
| --- | --- |
| `MI_Fol_Ivy` | Dense curtain |
| `MI_Fol_Moss` | Ground moss bush |
| `MI_Fol_VinedMoss` | Five original vines and both swag proofs |
| `MI_Fol_Leaf` | 16 leaves placed with the foliage brush |
| `MI_Fol_MossClump` | 11 clumps placed with the foliage brush |

| Control | Default | What you will see |
| --- | --- | --- |
| **Edge Width** | **1.30 cm** | The band runs inward from the leaf edge. The silhouette stays fixed when you adjust it. Try 0.65 for a fine edge or 2.60 for a heavy edge. A heavy edge can fill small leaves. |
| **Edge Colour** | **#383D24** | Use Hex sRGB in the colour picker. Keep it deep green-brown and avoid near-black. |
| **Edge Strength** | **1.00** | 0 shows the original leaf pigment and veins. 0.5 blends in half the stroke. 1 uses the full edge colour. |

[Before and after at game size](file:///D:/ChetGTP/outputs/Environment/Foliage_Proof/Material_Edge/Game.png) · [Curtain close up](file:///D:/ChetGTP/outputs/Environment/Foliage_Proof/Material_Edge/Ivy.png) · [Swag and ground moss](file:///D:/ChetGTP/outputs/Environment/Foliage_Proof/Material_Edge/Vines.png)

[Compare widths at game size](file:///D:/ChetGTP/outputs/Environment/Foliage_Proof/Material_Edge/Gameplay_Widths.png) · [Ivy detail](file:///D:/ChetGTP/outputs/Environment/Foliage_Proof/Material_Edge/Edge_Widths.png) · [Vines and moss detail](file:///D:/ChetGTP/outputs/Environment/Foliage_Proof/Material_Edge/Vine_Widths.png)

**To get close to the previous thin vine edges**, set Edge Width on `MI_Fol_VinedMoss` to **0.30 cm**. The earlier painted width varied with leaf size. At placed scale 1, the median was 0.33 cm on Cascade, 0.30 on Corner, 0.30 on Cornice, 0.24 on Sill and 0.31 on Swag. The curtain measured 1.29 cm, ground moss 1.28, loose leaves 0.29 and loose clumps 0.46.

## Place a leaf knot

All five production vines and the top of the ivy curtain now use overlapping leaves. Existing placements pick them up automatically. Duplicate a plant from the Shelf in Lvl_Design_01 with Alt-drag to keep its setup. Snap the pivot to the outside top lip of the stone. Use custom depth with stencil 3 and NoCollision.

The production Swag at X 1800 matches proof A at X 2400. Proof B at X 3000 has stems over the lip. All three are at Y −1400 and Z 179.69 cm. Both proof meshes remain in /Game/Shamble/Proofs/Foliage.

[Compare all six in Unreal Play](file:///D:/ChetGTP/outputs/Environment/Quarter_UE/Foliage_Audit.html) · [Street view](file:///D:/ChetGTP/outputs/Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/Street.png)

## What changed in Unreal

The five instances inherit `M_Fol_Edge`. The shader uses the leaf surface and texture coordinates to measure centimetres, including when you scale a plant. Small details can still soften when Unreal samples lower-resolution textures.

Keep **both original textures**. Their alpha channels preserve the cutouts, including the existing mip behaviour. The colour and edge distances come from `T_Kit_Ivy_Edge` (4096²) and `T_Kit_VinedMoss_Edge` (2048²). They use the existing UVs and sRGB colour. Only **Do Scale Mips for Alpha Coverage** changed to off on these two new textures because their alpha stores distance. Never Stream remains off.

The retired materials `M_Fol_Ivy` and `M_Fol_VinedMoss` remain in Materials. Unreal found no remaining asset references to either after reopening the saved content.

### Edge checks on 14 December 2026, before the knot rollout

The original and new curtain covered the same 26,761 visible pixels at the gameplay camera and 165,639 up close. All four edge settings gave matching depth and coverage. At game size the median brightness stayed at 0.376. The share below 35% brightness changed from 44.25% to 44.63%. Brightness is the largest sRGB channel. The captures use a matched view in a separate Unreal 5.9 Play session with settled texture streaming.

Representative Windows D3D12 SM6 pixel instructions rose from 199 to 244. Vertex instructions stayed at 153. Pixel texture samples rose from one to two. Frame time was not measured. Blender 5.2.3 LTS was used for the two proofs.
