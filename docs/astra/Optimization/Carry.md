> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Optimization\Carry.md`, read from the PC on 20 December 2026 at 14:06 (Amsterdam time) and copied here at 14:23; last changed on the PC on 20 December at 11:57. Word for word below this note. The PC's file is the master. The other three guides of this folder and `../Performance/GT48_Optimization.md` are copied too; where a guide links to the project's performance standards, read [`../../PERFORMANCE_AND_UE59_STANDARDS.md`](../../PERFORMANCE_AND_UE59_STANDARDS.md). The evidence it links to (`../../Performance/...`, `../../Character/...`, `file:///D:/...`) is only on the PC. More on links: the note on top of Astra's [README.md](../README.md).

# Carry evidence by version

**20 December 2026 · Static review of saved files and earlier measurements.** This note identifies the path exercised by the old benchmark. It supplies no new timing or pose result. No driver, animation or setting was changed.

## Identify the code before comparing performance

SHA-256 prefixes below identify the driver and animation Blueprint respectively. Open the linked manifests for full hashes. Read both packages from disk again before any future merge.

| Version | Identity checked | Effect on a carry test |
|---|---|---|
| [Run 12](../../Character/The%20Soviets/Conscript/Run_12/Delivery/Installed.json) | `013ac8759c7d` and `aff80d4481df`. Both match the [GT48 baseline](../../Performance/GT48/before.json) and the frozen perf59 game copy. | The original comparison exercises this driver. [Candidate C](../../Performance/GT48/GraphChanges.json) changed five other Blueprints. |
| [Run 14](../../Character/The%20Soviets/Conscript/Run_14/QA/CatchGame.json) | `9da6b97c7ad3` for the tested driver. The Catch and UEChecks graph exports match. | Isolated B straight-stop proof built on the Run 13 turns. [View the contact study](../../Character/The%20Soviets/Conscript/Run_14/Film/Catch/Review.html). |
| [Run 16](../../Character/The%20Soviets/Conscript/Run_16/SideStop/Packages/SideAfter/Manifest.json) | `a79279dc3799` and `2c41123931fe`. Both matched the saved project when read on 20 December. | [The installation record](../../Character/The%20Soviets/Conscript/Run_16/SideStop/README.md) includes the sideways B stop and the TYPE-69 fallback check. Later review copies must be identified separately. |

## Which findings carry forward

| Finding in [Run 12](../../Character/The%20Soviets/Conscript/Run_12/UEChecks/BPC_Release.dsl) | [Run 14 graph](../../Character/The%20Soviets/Conscript/Run_14/UEChecks/BPC_Turn.dsl) | [Installed Run 16 graph](../../Character/The%20Soviets/Conscript/Run_16/SideStop/Applied_driver.dsl) |
|---|---|---|
| BeginPlay sets the order Character Movement → carry driver → mesh. The driver reads the camera component and aim state. | Same order and dependency. | Same order and dependency. Keep the camera data source available when gating local services. |
| On a qualifying grounded AMK-9 soldier, the forward velocity test requires 0.82 to enter and 0.70 to hold. Stationary entry and an active brake have exceptions. | Both thresholds remain. An active carry can also continue through a turn when the acceleration aligns with the actor's forward axis by at least 0.70. | The saved outer `ReceiveTick` no longer gates `DriveRun` by those velocity thresholds. Direction is handled inside the carry path. The 0.70 acceleration check in `ChooseHeading` concerns a pivot. Do not copy the old outer gate into this version. |
| The idle path still runs `DriveRun`. The fitted mesh alone does not establish that the soldier is running. | Still true. `AdvanceGait` updates breathing at rest, and `ChooseHeading` and `ApplyPivot` also run. | Still true. `Replant` and `CarryDirection` also process pose state. The historical idle timing requires remeasurement on this pair. |
| `FollowStep` indexes neighbouring samples in a selected row during the transition. A whole table scan is absent. | Still true. `ChooseBrakeB` and `FollowBrakeB` additionally interpolate from a fractional release phase for a qualifying B brake. | Still true. The installed correction also has a lateral support path. |
| `RunTime = (SourceTick + 1) / 333` feeds the synchronised pose. | Same fractional mapping. Preserve grip, wrist and cloth timing at release and restart. | Same mapping. Check the [installed support and restart](../../Character/The%20Soviets/Conscript/Run_16/SideStop/QA/README.md) in addition to the straight stop. |

## What the workload must prove

The [old Lab generator](../../Performance/UE59_48/2026-12-19/scripts/make.py) varied facing by 57° per pawn and reversed world-X input with elapsed time. The old [CProxy01 client](../../Performance/GT48/network/CProxy01/summary.json) recorded nine fitted and 39 fallback bodies at both sampled frames. A single client with 47 proxies cannot establish the cost of 48 connections.

- Use the same frozen files, fixed simulation step, cursor, input index and actor placement on both sides. Check the actual owner, control role, view and ground contact. Never force carry by changing the driver, weapon, thresholds or mesh.
- Verify the fitted skeletal mesh, `UseConscriptRun`, speed, movement state and advancing `RunTime` together. A valid standing soldier can have the fitted mesh and a changing pose. Keep transition and probe work outside scored windows.
- For the spread, project feet and head against the actual game camera. Check the owner is among the twelve and that the other 36 are outside the view. Separate frustum counts from occlusion and shadow work. Use a matched twelve-only control for the marginal cost of the 36. A difference between 48 visible and 12 visible plus 36 off screen measures a change in visibility mix.
- Report simulation steps and elapsed wall time separately. The [earlier fixed-step capture](../../Performance/GT48/runs/ProofA1/score.json) recorded real frame-time variation while driving a 60 Hz simulation. It was a picture control. The [earlier proxy launcher](../../Performance/GT48/Scripts/Network.ps1) started the host before connecting the player. Check entry step, speed, pose and host cadence before comparing either client.

No measured CPU saving can be assigned to Run 14 or Run 16 from the Run 12 timings alone. The movement investigation must preserve planted feet, the firing line and muzzle pose, contact after braking, the fractional carry clock and the approved full-rate animation.
