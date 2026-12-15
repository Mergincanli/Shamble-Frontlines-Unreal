# Townhouse Quarter · Torn plaster

[Illustrated guide](Review.html) · [30 labelled patches](DecalSheet.png) · [Mixed joints](Joints.png)

## In Unreal 5.9

1. Open `/Game/Shamble/Level-Kit/Structures/Townhouse/Decals/Instances`. Pick `MI_Kit_Quarter_` plus a sheet ID and assign it to a Decal Actor. Use scale 1. Point local +X into the wall with +Z up. On a zero-yaw kit wall, use yaw −90°, pitch and roll 0°. Add the bay’s yaw on rotated walls.
2. In **Decal Size**, enter X = 2, Y = half the printed width and Z = half the printed height, all in cm. Centre it on the wall skin, about 0.8 cm behind the outside datum. This shallow box keeps paint off the raised trim. For small marks use Fade Screen Size 0 if they fade out at the game camera.
3. Place a low remnant at the plinth (bottom Z 35), a strip beneath the cornice (top Z 332.5) or one island beside a shutter. Try a brick reveal beneath a sill or near a pilaster. Leave the next bay clean. On decals showing brick, snap the **left edge** to multiples of 40 from the bay start and the **bottom** to multiples of 35 from the storey floor. Each brick measures 40 × 17.5.
4. For a bare joint use J1–J3, brick on the left. Centre it on the seam, 80 cm each way. Start the bottom at Z 105. J2 centres at (400, −0.8, 175) relative to a zero-yaw left bay, with Decal Size (2, 80, 70). Set `Mirror` to 1 on a separate instance for the reverse order. A pilaster hides the joint, so use a single corner mark beside it instead.

## Full widths × heights in cm

| Where | 1 | 2 | 3 |
|---|---|---|---|
| Bottom left | BL1  80 × 52.5 | BL2  120 × 52.5 | BL3  80 × 70 |
| Bottom right | BR1  80 × 52.5 | BR2  120 × 52.5 | BR3  80 × 70 |
| Top corner · L / R / L | T1  80 × 70 | T2  120 × 52.5 | T3  80 × 52.5 |
| Plinth | S1  160 × 35 | S2  200 × 52.5 | S3  120 × 35 |
| Cornice | H1  160 × 35 | H2  200 × 52.5 | H3  120 × 35 |
| Free island | I1  80 × 70 | I2  120 × 70 | I3  80 × 105 |
| Brick to plaster | J1  160 × 105 | J2  160 × 140 | J3  160 × 175 |
| Exposed brick · low L / low R / high L | C1  80 × 70 | C2  120 × 105 | C3  80 × 87.5 |
| Exposed brick · low / L / R | E1  160 × 70 | E2  80 × 140 | E3  80 × 105 |
| Exposed brick · small to large | M1  80 × 70 | M2  120 × 105 | M3  160 × 140 |

## Colour and tint

`T_Kit_QuarterDecals` is a single 4096 × 4096 sRGB BC7 atlas at 4.8 texels/cm. Left half RGB holds the paint and alpha holds coverage. The matching sample at U + 0.5 has the independent linear brick mask in alpha. `BrickTint` is a linear multiplier, initially white. Make a child instance per building to tune it. Automatic building tint is not connected. `AtlasRect` stores width, height, left and top in UV units. Leave it at the preset values.

This decal atlas alone uses Never Stream to keep the fine painted edges sharp. Its full mip chain takes about 21.3 MiB in BC7. All instances share it.
