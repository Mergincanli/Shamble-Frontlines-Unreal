# The soldier's pose today

Updated on 23 December 2026 for the Imperial soldier's own walk. Read on 22 December 2026 from the text of the graph (`docs/weapons/tools/breakrifle_1222/after/` in the Unreal project) and the project's docs, and compared with the live graphs the same evening. Read the live graph again before you build on it.

## 1. The order of one frame

Movement, then `BPC_ConscriptRun`, then the Animation Blueprint. Keep that order: the run component reads the movement and writes about 250 values into the graph.

`ABP_Soldier_Rifle` is shared by all soldiers. From first to last:

| Step | What it does | What that means for you |
|---|---|---|
| 1. State machines | `Main States` is saved as the cached pose `Body`, `Locomotion` as `Locomotion` | The plain path starts here: walk, run, jump |
| 2. Plain path | Aiming: `AO_Rifle` over `MF_Rifle_Idle_ADS`, from `spine_01` up, blended in mesh space. Carrying: two-bone IK on both arms. `bAiming` raises in 0.25 s and lowers in 0.2 s | The legs keep the body's own motion |
| 3. Conscript path | `BS_Conscript_Carry` read at the run clock (`RunTime`, `RunTimeB`), then feet, crouch, chest and shoulders. Cached as `Move18`. Then the raised rifle and the hands | Every step is driven by the component. A value you set elsewhere is overwritten in the same frame |
| 4. `UseConscriptRun` | Picks path 2 or 3 | The component sets it each frame. To hold it off, use `OriginalOnly` |
| 5. `Slot_0` | The only montage slot (`DefaultSlot`), whole body | A montage lands after aim and hands, before the feet |
| 6. `CR_Mannequin_FootIK` | A Control Rig that traces the ground for each soldier who is not falling | Your legs are corrected after you |
| 7. Boot and knee trims, `SupportTurn` | Small fixed corrections, then the cached pose `After feet` | |
| 8. SP-70 branch | Solves neck, both arms and every finger again, weighted by `SPWeight` | With the shotgun, arm motion from a montage is gone |

**Who runs which path.** The run component drives:

- the Conscript with any of the four guns, while he is on the ground;
- the Peacekeeper and the Imperial soldier only while they hold the SP-70.

Everyone else takes the plain path, and so does each of them in the air: 8 directions of walk and jog, and the body on the cursor at once. The Imperial soldier's legs come from `BS_ImperialWalk` with the rifle clips, through `ABP_ImperialSoldier`, a child of the shared graph that swaps only that asset. The Peacekeeper's come from `BS_Idle_Walk_Run` with the *unarmed* clips. An Imperial soldier with a rifle is the place to try new legs. `OriginalOnly` on `BPC_ConscriptRun` puts a Conscript on the plain path too, for a comparison.

**Turning.** The actor faces the cursor every frame. The run component turns only the mesh (`VisualYaw` in **ApplyPivot**): 1440°/s aiming, 900 standing, 720 moving, in the category Tuning|Turn. Running without aiming, his body faces the run on purpose. What the fast turn gave up is that a boot can slide; `bUseLegacyTurnClamp` brings the planted feet back (Q104).

**The coat.** The Conscript's coat and glove shapes follow the run clock. Another clip on his legs leaves the coat in its old rhythm. New legs for him are a job together with Astra.

## 2. Numbers

| What | Value |
|---|---|
| Skeleton | `SK_Mannequin` for all three soldiers, so a clip on it needs no retargeting between them |
| Facing | The mesh looks along +Y. In a clip, forward is 90°, right 180°, back −90°, left 0° |
| Arm, shoulder to wrist | 27.77 + 27.25 = 55.0 cm. Beyond about 52 cm* the elbow locks straight |
| Speed | `WalkSpeed` 630 cm/s, `AimWalkSpeed` 347 while he aims. Crouch: half-height 90 to 70 cm, speed 0 until the crouched walk is in, then 315 |
| Stopping | The run component counts on 2,000 cm/s². From 630 that is 0.32 s and about 1 m, from 347 it is 0.17 s and 30 cm (worked out, not measured) |
| His size on screen | 169 px standing, 1.1 px per cm on the ground |
| The graph | 124 Transform Bone (46 are SP-70 fingers and gloves), 12 Copy Bone, 7 Two Bone IK, 1 Control Rig. 16 nodes stop at a detail level |
| Measured with 48 on one PC | Finishing the poses on the game thread 2.4 to 2.5 ms, event graphs 0.3 ms, the run component's family 0.6 ms (medians) |
| The dearest part | `CR_Mannequin_FootIK`: 8.1 of 12.5 ms worker time standing, 13.8 of 18.8 ms moving, summed over the threads for 48. In the other runs its share was between 44 and 87% |

## 3. Clips that are here

In `/Game/Shamble/Characters/Shared/Mannequins/Anims`:

| Set | Clips |
|---|---|
| `Rifle/Jog`, `Rifle/Walk` | 8 directions each, [measured, with their faults](locomotion.md#2-speeds-and-the-blend-space). The Imperial soldier plays repaired copies from `Empire/ImperialSoldier/Walk` |
| `Rifle/AIM` | `AO_Rifle`: centre, up and down only. It tilts, it cannot turn him sideways |
| `Rifle/HitReact` | Front: 4 light, 2 medium, 1 heavy. Back: 1 medium. All additive already |
| `Rifle` | Aiming idle (there is no carrying idle; the plain path uses `MM_Idle`), fire (additive), dry fire, equip, reload, jump set with an additive landing |
| `Unarmed` | The same walks, jogs and jumps without a weapon, and `BS_Idle_Walk_Run`: the legs of the plain path |
| `Pistol`, `Death` | The pistol's walks, jogs and jumps; 6 deaths |

**Missing:** strafing legs for the Conscript, crouched walk, starts, stops and pivots for the plain path (the run component builds the Conscript's own), turns in place, a prone get-up, Mustafa's own flinch, a one-handed pistol hold, the rifle walk on the Peacekeeper.

`A_ConscriptRifleRaise_Test` in `Content/Sandbox` is Mustafa's own clip. It shows the arm he likes; don't copy its numbers or use the asset.

## 4. After Astra installs

Her install replaces the whole file. `docs/Characters/README.md` lists what goes back in and the script for each row. A change of yours in `ABP_Soldier_Rifle` or `BPC_ConscriptRun` is finished only when it has its own row there, with its check.

## 5. Found while reading, to propose and not to do unasked

- **46 finger and glove nodes** pose his hands for the SP-70. If their values hold still, also in a reload, a one-frame clip per glove, blended in by bone, holds the same pose in one node.
- **`SelectLocomotion`** converts a yes/no into a number inside the graph, which takes that node off the Fast Path. A Blend Poses by Bool node, or a ready number, avoids it.
- **`bAiming`** is read from the soldier's own camera component, and only the player's own input fills it there. On everyone else's screen he would never aim, so aiming needs a replicated value before the game goes online.
