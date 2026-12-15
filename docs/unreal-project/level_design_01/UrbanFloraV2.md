# Urban flora V2 in the Gym

15 December 2026 · Astra · Unreal Engine 5.9.0

Find **Museum/UrbanFlora** at Y −5900 in **Lvl_Design_01**. The first twelve pieces use the rebuilt art. Blossom grass and fallen petals sit between the tree and the fern. The six original ground scatters are still in place. Copy a museum actor to keep its collision and stencil. The E7 dressed street uses eight updated plant placements at its original positions.

[Street](flora_v2_E7.png) · [Window and climbing plants](flora_v2_Museum.png) · [Pots and planter](flora_v2_Planter.png) · [Blossom tree and new scatters](flora_v2_Blossoms.png)

![E7 in Play](flora_v2_E7.png)

The 135 cm window box fits at wall offset (200, 0, 72) cm and +90° yaw. Its 50 cm trail leaves 1 cm above flat paving. Check the lowest leaf on uneven steps. The blossom tree uses the same XY centre as the grate and has 10 cm of clearance around the roots.

## Flower head proof

15 December 2026 · Astra · **Staged in an isolated Unreal copy**

The samples below are in a separate copy of Lvl_Design_01. The open project has no new proof assets or actors yet. Live placement is on hold at Mustafa’s request. [Compare current and proof](file:///D:/ChetGTP/outputs/Environment/Flower_Proof/Review.html) · [One-page sheet](file:///D:/ChetGTP/outputs/Environment/Flower_Proof/Views/Comparison.png) · [Slider examples](file:///D:/ChetGTP/outputs/Environment/Flower_Proof/Review.html#controls)

Find **Petal proof** beside each original on the Museum/UrbanFlora row. The three copies share **MI_Flora_PetalProof** in **/Game/Shamble/Proofs/Foliage**. Open the instance, expand **Flower head**, then tick the setting to adjust it. All three sliders run from 0 to 1.5. Clear a tick to restore its default.

| Setting | Default | Effect |
|---|---:|---|
| Petal Lines | 1.00 | Strength of the rose spiral and wrapping strokes, or the short crescents around the pollen centre. |
| Outline | 0.88 | Strength of the outer lip and the rim as the flower turns. Each flower keeps its own ink colour. |
| Heart Shading | 0.87 | Deepens the heart and folds, softens the facets and lifts the petal rims. |

Setting all three to zero returns the original colour. To try a different combination on one copy, duplicate the instance and assign it to **slot 0** of a proof mesh. Leave **slot 1** on M_Flora_Cards_Masked. The effect requires UV2–4 on these copies. Production meshes only have the original channels.

| Copy in the proof folder | Museum XYZ in cm | Yaw | Profile |
|---|---|---:|---|
| SM_Flora_ClimbingRose_350cm_PetalProof | −2900.23, −5935, 0 | 90° | NoCollision |
| SM_Flora_Pot_RoseSmall_PetalProof | −701.17, −5926.13, 0 | 0° | BlockAll |
| SM_Flora_HangingBasket_PetalProof | −1889.74, −5962, 81.92 | 90° | NoCollision |

Each display mesh uses its asset name as the actor label, custom depth on, stencil 3, shadow casting on and the original scale. Each new floor label uses Label_ followed by that name, text size 15, in Museum/Labels. The three copies keep 6,014 triangles in total at LOD0. The leaves, original UVs, collision, original materials and six V2 textures stay unchanged.

M_Flora_PetalProof is opaque, default lit and one-sided with instanced static mesh support. Its new T_Flora_PetalProof_Masks is 2048 × 2048 BC7, sRGB off with alpha retained. RGBA controls strokes, folds, lifted petal rims and the outer lip in that order. The three added UV channels and the mask sample are the extra cost. No global setting changed.

[Camera turn and measurements](file:///D:/ChetGTP/outputs/Environment/Flower_Proof/Review.html#motion) · [Shelf verification](file:///D:/ChetGTP/outputs/Environment/Flower_Proof/Checks/Shelf_readback.json) · [Technical notes](file:///D:/ChetGTP/outputs/Environment/Flower_Proof/README.md)

## Assets and settings

All meshes live in **/Game/Shamble/Level-Kit/Foliage/UrbanFlora/Meshes**. The twelve replacements use their existing paths. For this installed version, use those paths even if the standalone V2 package guide says UrbanFloraV2/Meshes.

| Mesh | Action | Triangles, near to far | LOD 1 / 2 screen size | Collision · convex hulls |
|---|---|---|---|---|
| `SM_Flora_WindowBox` | Replacement | 1917 / 1088 / 694 | 0.09255 / 0.05126 | NoCollision · 0 |
| `SM_Flora_ClimbingRose_350cm` | Replacement | 2980 / 1490 / 794 | 0.24684 / 0.13671 | NoCollision · 0 |
| `SM_Flora_CorniceGarland_4m` | Replacement | 2504 / 1254 / 690 | 0.25052 / 0.13875 | NoCollision · 0 |
| `SM_Flora_HangingBasket` | Replacement | 2004 / 1200 / 668 | 0.07142 / 0.03956 | NoCollision · 0 |
| `SM_Flora_GardenTrellis` | Replacement | 2708 / 1354 / 756 | 0.18074 / 0.1001 | NoCollision · 0 |
| `SM_Flora_Pot_RoseTall` | Replacement | 1113 / 556 / 278 | 0.06389 / 0.03539 | BlockAll · 1 |
| `SM_Flora_Pot_RoseSmall` | Replacement | 1030 / 514 / 266 | 0.04435 / 0.02456 | BlockAll · 1 |
| `SM_Flora_Pot_HerbStone` | Replacement | 733 / 368 / 202 | 0.05409 / 0.02996 | BlockAll · 1 |
| `SM_Flora_Pot_ClusterTrio` | Replacement | 2876 / 1438 / 730 | 0.08856 / 0.04905 | BlockAll · 3 |
| `SM_Flora_ParkHedge_2m` | Replacement | 2376 / 1190 / 594 | 0.12868 / 0.07127 | NoCollision · 0 |
| `SM_Flora_StonePlanter` | Replacement | 2437 / 1218 / 610 | 0.15196 / 0.08416 | BlockAll · 1 |
| `SM_Flora_Tree_Blossom` | Replacement | 4536 / 1936 / 928 | 0.3017 / 0.1671 | BlockAll · 1 |
| `SM_Flora_Scatter_BlossomGrass` | Added | 320 | — | NoCollision · 0 |
| `SM_Flora_Scatter_FallenPetals` | Added | 128 | — | NoCollision · 0 |

The hero meshes use the V2 FBX files, scale 1, scene conversion on, imported LODs, normals and tangents, vertex colour Replace and one hull per UCX. Mesh combining and automatic material, texture and lightmap creation are off. All fourteen use full precision UVs, high precision tangents, UV1 lightmap coordinates, no tangent or normal recompute, Nanite off and Simple As Complex collision. Heroes have the manual thresholds above. Both scatters have a single level and no collision.

**New assets under /Game/Shamble/Level-Kit/Foliage/UrbanFloraV2**

- Materials/M_Flora_Opaque supplies slot 0 on all 14 pieces. Default Lit, opaque and single sided. Materials/M_Flora_Cards_Masked supplies slot 1 on all except the fallen petals. Default Lit, masked, two sided, alpha clip 0.5 and tangent normals multiplied by TwoSidedSign. Both support instancing. Vertex R carries sway weight and G carries phase. WPO is off.
- Textures/T_FloraV2_Opaque_BC and Textures/T_FloraV2_Cards_BC use BC7 and sRGB on. Cards preserve alpha coverage at 0.5.
- Textures/T_FloraV2_Opaque_ORM and Textures/T_FloraV2_Cards_ORM use Masks and sRGB off. R is ambient occlusion, G roughness and B metallic.
- Textures/T_FloraV2_Opaque_N and Textures/T_FloraV2_Cards_N use Normalmap and sRGB off, Flip Green Channel off. All six maps are 2048 × 2048. No changes to streaming policy, lighting, post-process or project settings.

## Placement record

All twenty existing hero placements retain their actor identities, scales, rotations, folders and component settings. The existing museum window box and basket moved up to clear the floor. The two new samples have yaw zero, unit scale, shadow casting on, NoCollision, custom depth enabled and stencil 3. Their new editor-only labels match the row at size 18. All 29 plant actors have custom depth on and stencil 3. The level uses One File Per Actor. Only the listed actor packages were saved under /Game/__ExternalActors__/Shamble/Maps/Lvl_Design_01. The map file itself is unchanged.

<details><summary>36 actor packages and saved positions</summary>

| Actor | Change | XYZ cm | Package suffix |
|---|---|---|---|
| `E7_ClimbingRose` | Refreshed mesh bounds | -5156.0, 7023.5, 0.0 | `F/1Z/7S982FGQJ1AEKWA1OJ85MH` |
| `E7_CorniceGarland` | Refreshed mesh bounds | -4800.0, 7000.0, 330.0 | `C/0B/HVKG0NEW5VV7H4SMCAPZ3F` |
| `E7_HangingBasket` | Refreshed mesh bounds | -4800.0, 7016.9, 260.0 | `7/HN/RE2UP50IDWO067O820YH7N` |
| `E7_Pots` | Refreshed mesh bounds | -4500.0, 7110.0, 0.0 | `8/O5/1B9NB7RCCJASJCQPJ4QRP1` |
| `E7_StonePlanter` | Refreshed mesh bounds | -3100.0, 7200.0, 0.0 | `9/WM/OXLJJWJBFL9Z39GYUD6CG6` |
| `E7_Tree_Blossom` | Refreshed mesh bounds | -3700.0, 7300.0, 0.0 | `3/PC/0SPDXTVAYUS3GS66ZX1F0I` |
| `E7_WindowBox_1` | Refreshed mesh bounds | -5400.0, 7000.0, 72.0 | `A/4D/9AHF7ST3HUEB4FZV7A9URL` |
| `E7_WindowBox_3` | Refreshed mesh bounds | -4600.0, 7000.0, 72.0 | `A/U4/7GBDNHNSKSCD145KIDZT56` |
| `Label_SM_Flora_ClimbingRose_350cm` | Updated size | -3072.227, -5760.0, 3.0 | `9/BQ/POW4PG2W0TIN8WSFB9ZDAP` |
| `Label_SM_Flora_CorniceGarland_4m` | Updated size | -2502.227, -5760.0, 3.0 | `4/EO/VFH5Q2XJIL6CSJJLPNUOOQ` |
| `Label_SM_Flora_GardenTrellis` | Updated size | -1582.227, -5760.0, 3.0 | `6/1O/HJ390596OENIIU1HAVCHM7` |
| `Label_SM_Flora_HangingBasket` | Updated size | -2030.9835, -5760.0, 3.0 | `A/NO/615AZ57HZ8XR4YRN075UNO` |
| `Label_SM_Flora_ParkHedge_2m` | Updated size | 817.7731, -5760.0, 3.0 | `0/54/JRD3G6Y5T3LFSI162HBWO8` |
| `Label_SM_Flora_Pot_ClusterTrio` | Updated size and description | -44.7269, -5760.0, 3.0 | `C/XX/B6VPXKJ4XTUWRA83513I16` |
| `Label_SM_Flora_Pot_HerbStone` | Updated size | -456.1358, -5760.0, 3.0 | `2/BL/G0D050OT5TYIWEQU306B8Y` |
| `Label_SM_Flora_Pot_RoseSmall` | Updated size | -838.5949, -5760.0, 3.0 | `D/0N/2H2DJY9HVWOCQSXI5GMSXS` |
| `Label_SM_Flora_Pot_RoseTall` | Updated size | -1215.4108, -5760.0, 3.0 | `1/0E/93AGKWFBTF9ZBN04344VN5` |
| `Label_SM_Flora_Scatter_BlossomGrass` | New label | 1685.0, -5760.0, 3.0 | `B/JU/B2ALDSQNBANJB3F3RYNHR2` |
| `Label_SM_Flora_Scatter_FallenPetals` | New label | 2012.0, -5760.0, 3.0 | `0/B1/BDPDOS08FYKQ3Y4AYROBCQ` |
| `Label_SM_Flora_StonePlanter` | Updated size | 372.7731, -5760.0, 3.0 | `0/OO/LLP4G19JA9QNXC069ZE9S4` |
| `Label_SM_Flora_Tree_Blossom` | Updated size and description | 1357.7731, -5760.0, 3.0 | `C/EV/NWJT5U4VG9IMVGMURH08MU` |
| `Label_SM_Flora_WindowBox` | Updated size | -3509.727, -5760.0, 3.0 | `8/QN/E21WPMY7XZ6K21PDZ3JJKA` |
| `SM_Flora_ClimbingRose_350cm` | Refreshed mesh bounds | -3152.227, -5935.0, 0.0 | `A/R2/LO98PLRF3TKG04Z7IDQPY6` |
| `SM_Flora_CorniceGarland_4m` | Refreshed mesh bounds | -2702.227, -5935.0, 115.0001 | `A/3A/A9H67VQJC64LDKAF7LJTID` |
| `SM_Flora_GardenTrellis` | Refreshed mesh bounds | -1582.227, -5925.0, 0.0 | `8/VW/Y487R6ZFG1FK1DUJI0MO2C` |
| `SM_Flora_HangingBasket` | Raised sample from Z 78.2457 | -2030.74, -5962.0, 81.9158 | `4/S5/JDZNPZBS0WLXRD3GHFEY7E` |
| `SM_Flora_ParkHedge_2m` | Refreshed mesh bounds | 717.7731, -5900.0, 0.0 | `8/ZE/RY4PKC0L20MRIQP3CUUF3I` |
| `SM_Flora_Pot_ClusterTrio` | Refreshed mesh bounds | -44.7269, -5942.5, 0.0 | `2/3F/429SJ3KCUBI2M6VIWKD4E2` |
| `SM_Flora_Pot_HerbStone` | Refreshed mesh bounds | -454.4509, -5916.3615, 0.0 | `0/YC/CCOXEY432P3SL2EJTQYKI9` |
| `SM_Flora_Pot_RoseSmall` | Refreshed mesh bounds | -840.1676, -5926.1332, 0.0 | `2/SM/E59F8Q0YCXM7TENR22SANX` |
| `SM_Flora_Pot_RoseTall` | Refreshed mesh bounds | -1216.4872, -5927.711, 0.0 | `C/MO/M2SSD606FN5URY73LC81CK` |
| `SM_Flora_Scatter_BlossomGrass` | New plant | 1685.0, -5937.5, 0.0 | `E/XB/HTBUCR6EUK7CZD5N5CWJSP` |
| `SM_Flora_Scatter_FallenPetals` | New plant | 2012.0, -5955.0, 0.0 | `9/TV/LM6L0O133TY27QICSY2LE1` |
| `SM_Flora_StonePlanter` | Refreshed mesh bounds | 372.7731, -5947.4917, 0.0 | `6/FG/LVRJ8HSKH9VEMKJDU0NL10` |
| `SM_Flora_Tree_Blossom` | Refreshed mesh bounds | 1357.7731, -6089.9999, 0.0 | `1/QT/72U6YSHB40UVDHVOUB6Y9P` |
| `SM_Flora_WindowBox` | Raised sample from Z 60.0 | -3509.727, -5934.0, 71.0 | `2/E5/GIVOJ567867HAIJDKGO8LL` |

</details>

## Checks

The editor’s unsaved package list was empty before and after the install. A fresh copy of the saved level matched all 38 mesh levels, eight hulls, both UV sets, normals, slot IDs and wind colours within the import tolerances across 145,434 triangle corners per pass. The four images above come from Play in this copy at 1920 × 1080. The copies of the live files matched the saved package hashes. These still frames do not measure performance, wind or PCG distribution.

The Play log also showed pre-existing BP_SeeThrough array index warnings. That Blueprint was left alone. Backup in D:/ChetGTP/outputs/_archive/UrbanFlora_PreInstallV2_20261215.zip.
