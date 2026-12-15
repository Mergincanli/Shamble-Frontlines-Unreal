# Brick relief in Lvl_Design_01

13 December 2026 · Unreal 5.9.0 · Gameplay camera · Comic look

[Open the full sheet at 100%](brick_proof/Brick_Proof.png) to judge the two small groups at game size. The larger panels repeat each pixel three times.

![Current wall, projecting geometry and normal map in sunlight and shade with the conscript for scale](brick_proof/Brick_Proof.png)

## What changes at game size

| Wall | In sun | In shade |
| --- | --- | --- |
| A · Current | Soft painted joints. The wall reads as one surface. | The painted courses stay clear. |
| B · Geometry | The ledge and plinth change the outline. Several of the eight raised bricks catch light or cast short shadows. | The two projections still read at the ends. The individual bricks are harder to spot. |
| C · Normal map | The strongest separation between bricks. Light catches the upper and left edges, consistent with the sun and cast shadows. The bricks look raised. | The highlights fade. Fine dark marks follow the joints and give a little texture. The outline stays the same as A. |

**Ink on B.** Follow the right end of the ledge. The outline steps out around the stone and the thin line under the ledge fades. The plinth gains a narrow visible top face. The ink follows the projecting foot without adding a heavy stripe across the wall.

**Slow turns in Play.** B's brick lines looked steady. C's thin highlights varied slightly. I saw no obvious flicker or crawling pattern in either sample. These were three moving frames per wall from the 1516 × 1270 Play viewport during a slow turn of about 16°. Brief shimmer between samples could still be missed.

## Reproduce the comparison

I swapped the mesh or material on one stencil 4 wall. I turned the wall, soldier and camera together by 180° for shade, keeping the sun fixed. The bounds centres matched the same 10 cm tint cell across all six 1920 × 1080 stills. The soldier is the player in Play.

The saved **Proof_Brick** folder in `Lvl_Design_01` has `Brick_A_Current`, `Brick_B_Geometry` and `Brick_C_Normal` at X = −3200, −2600 and −2000 cm, Y = 3307.25, Z = 0. (15 Dec 2026, Unreal Assistant: moved together into the Gym's wall gallery, folder `Gallery/E6_BrickVariety`. They are now at X = −6000, −5400 and −4800, Y = 4800. A kit wall's tint can depend on its position (LEVEL_DESIGN_01.md, "Colour variation of the kit pieces"), so pictures from before and after the move may differ. LEVEL_DESIGN_01.md, "The wall gallery".) Their separate positions can give them different tints. All three reloaded with stencil 4.

The proof assets are in `/Game/Shamble/Proofs/Brick`. B uses `SM_Kit_Wall_Brick_ProofB` with 428 triangles, one UCX hull, Nanite off and `M_Kit_Quarter`. A and C share the 28-triangle `SM_Kit_Wall_Brick`. C alone uses `M_Kit_Quarter_ProofN` with `T_Kit_Quarter_ProofN` on Normal, 4096², Normalmap compression, sRGB off and Flip Green Channel off. The kit, shelf, lighting, post-process and project settings are unchanged.
