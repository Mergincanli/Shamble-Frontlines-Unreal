> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Optimization\Ownership.md`, last changed on the PC on 20 December 2026 at 15:15 (Amsterdam time) and copied here on 23 December 2026 at 01:30. Word for word below this note. The PC's file is the master. The other three guides of this folder and `../Performance/GT48_Optimization.md` are copied too; where a guide links to the project's performance standards, read [`../../PERFORMANCE_AND_UE59_STANDARDS.md`](../../PERFORMANCE_AND_UE59_STANDARDS.md). The evidence it links to (`../../Performance/...`, `../../Character/...`, `file:///D:/...`) is only on the PC. More on links: the note on top of Astra's [README.md](../README.md).

# Soldier ownership and tick lifetime

**20 December 2026 · Carry update.** The version comparisons below identify earlier benchmark fixtures. The [Run 20 installation](../../Character/The%20Soviets/Conscript/Current/README.md) supersedes Run 16. Use the [current hashes](../../Character/The%20Soviets/Conscript/Current/Packages/Manifest.json) and [driver](../../Character/The%20Soviets/Conscript/Current/Logic/README.md) for a new comparison. Earlier run folders were retired after the independent rebuild.

**20 December 2026 · Static review of existing work.** Read this before merging character, vehicle or weapon changes. No Blueprint was edited or launched for this review. Paths below start at `/Game/Shamble/`.

## Which version to use

| Version | What it contains | Evidence |
|---|---|---|
| A and Candidate C, 19 Dec at 20:06 | The original and the isolated AMK-9 trial. The trial did not have TYPE-69 support. Keep the two sides together for historical tests. | [Original hashes](../../Performance/GT48/before.json) · [Trial hashes](../../Performance/GT48/Protection.json) · [Changed functions](../../Performance/GT48/GraphChanges.json) · [Replay instructions](../../Performance/GT48/Scripts/README.md) |
| Ownership installation, 19 Dec at 21:32 | A separate merge into the TYPE-69 revision. All five ownership packages still matched the installation hashes on 20 Dec. None matched A or C. The following recipe describes this merged version. | [Five files and functions](../../Performance/GT48/Installation/install.json) · [Pre-merge hashes](../../Performance/GT48/Installation/original_files.json) · [Installed hashes](../../Performance/GT48/Installation/installed_files.json) |
| Carry installation, 19 Dec at 21:55 | The driver and rifle animation Blueprint subsequently changed. Both matched the Run 16 SideStop manifest on 20 Dec. Keep them paired. | [Current manifest](../../Character/The%20Soviets/Conscript/Current/Packages/Manifest.json) |

**Do not install the archived trial.** On a later authorised integration, hash the current package against the **input** manifest of the proposed change. A different hash calls for a graph comparison and a manual merge. Compare the cold exports under `graphs/before/` and `graphs/verify/` in [Verification.zip](../../Performance/GT48/Installation/Verification.zip). The original merge recipe is `scripts/merge.py` inside that archive. Use the exported graphs as references. Their scripts point at historical private workspaces.

## Manual change list

### 1. Core/BP_ThirdPersonCharacter

1. In **BeginPlay** keep the selected `WeaponClass` spawn, owner self and attach to mesh at `HandGrip_R`. Keep `Weapon` as the AMK-9 cast. Store the spawned actor in `ServiceWeapon` (Actor), the optional cast in `ServiceRifle` (BP_Weapon_AMK9), and track `PresentationOwner` (PlayerController). Move unconditional aim-line creation out of BeginPlay. Call `RefreshLocalServices` after the fields are set and on **Controller Changed** and **Restarted**. Call `ReleaseLocalServices` on **EndPlay**.
2. **RefreshLocalServices** waits for a valid service weapon. Candidate C checked the rifle alone, which fails for a TYPE-69. Cast the controller to PlayerController. Require a locally controlled pawn, a local player controller and a non-dedicated world. Release on failure or before handing over from another controller. AI may be locally controlled. Waiting on PlayerState at join previously lost the view.
3. Store the controller. Enable the character actor Tick, `ShambleCamera`, `Vision`, `AudioListener` and the camera component if present. For the rifle, wake actor Tick and call `BindLocalHUD`. For the TYPE-69, call its existing `SetupLocal` only if `bLocalReady` is false. Spawn `BP_AimLine` only if missing. Call `Vision.RefreshLists` now and schedule `RefreshLocalVision` once for the next tick. That callback checks local control and a valid presentation owner before refreshing again.
4. Look up `BP_SeeThrough` once per acquisition or refresh. Remove the missing-manager search from **Tick** and retain the valid-manager `AimTrace` and fallback line trace. Preserve owner speed selection, cursor deprojection and facing. The remote actor Tick no longer performs these writes. Keeping the components' prerequisites intact alone cannot prove identical scheduling.
5. **ReleaseHeldInput**, added in the merge, handles a ready TYPE-69 before clearing the old owner. Call `TriggerUp`, `StopAutoFire`, disable weapon Tick and disable input for the old controller. Unbind the bar's `HandleReloadEvent`, remove and clear both widgets and clear `bLocalReady`. Keep ammunition and any running reload.
6. **ReleaseLocalServices** calls that helper for a valid service weapon, disables the five presentation ticks above, destroys and clears the line, clears the controller's listener override, then clears the owner and `bListenerSet`. Reset `bHasAimPoint`, `bRayOk`, `SeeThrough`, aim and turn holds. Restore `MaxWalkSpeed` from the existing `WalkSpeed`. Remove and clear the camera panel and call `ReleaseLocalHUD` for the rifle. Preserve the service references across temporary clears of `Weapon` by seating or knock-down.

### 2. Core/Vision/BPC_Vision

Keep the soldier and camera bindings in **BeginPlay**. Remove the unconditional `RefreshLists` call and its next-tick timer there. The pawn owns both calls after attachment. Keep the local viewer's target class, eye, roof and visibility rules intact. A pawn with no configured target class may have an empty list.

### 3. Weapons/AMK9/BP_Weapon_AMK9

- Move widget creation from **Tick** to **BindLocalHUD**. Return if ammo UI exists. Require a valid soldier and local human controller. Create the readout for that controller, add it and call `UpdateAmmo`. Add the reload bar, call `Follow(ReloadClock, HandlingData)`, then bind `HandleReloadEvent` to `OnReloadEvent` once.
- **ReleaseLocalHUD** removes that exact delegate before removing and clearing the bar and readout. Clear `bHasShotTarget`.
- **Tick** calls `FindShotTarget` for a valid local readout. Preserve the shot-time refresh. Without a readout, sleep only when reload, running bolt clock and pending `TH_AutoReload` are all inactive. Leave `IsRiding` and `CancelReload` in the active path. Wake actor Tick at the start of **AfterShot** and **StartReload**.

### 4. Weapons/BPC_HandlingClock

Mirror `bRunning` into component tick enablement at **BeginPlay**. **StartClock** enables Tick after setting the flag and before `FireDue`. **StopClock** clears both. In **FireDue**, clear both after advancing past the final index and **before** dispatching `OnClockEvent`. A listener can start another clock inside that callback. Keep existing absolute game time, rate, jump and event order.

### 5. Core/SeeThrough/BP_SeeThrough

Keep **BeginPlay** classification, `CollectSwap` and stair opening setup. Register self on the locally controlled player character at index 0 outside dedicated mode. Disable this display Tick on dedicated authority after setup. This handles late arrival for the single local view. The pawn tests validity on use. The merge added no explicit manager removal handler.

**The material work remains separate.** [The existing graph](../../Performance/GT48/Graphs/C/BP_SeeThrough.dsl) collects matching kit meshes across the whole level. `UpdatePieces` keeps `bSwapped` true while inside or while any drop is still easing back. `SetSwap` then changes matching slots across that collection. [The 418 writes](../../Performance/UE59_48/2026-12-19/data/swap.json) count slot calls across the collection. A house-only implementation must also verify the circle through foreground geometry, direct house changes while the flag stays true, and restoration after the last drop. Compare the first and later doorway crossings separately from teleports.

## Carry compatibility

| Finding | Run 14 Catch | Installed Run 16 |
|---|---|---|
| Tick order and camera | Movement → driver → mesh. Reads a valid `ShambleCamera` and its aim hold even when presentation Tick is disabled. | Same dependencies. Keep the camera object available. |
| Forward entry and hold | The 0.82 / 0.70 gate includes low-speed and active brake exceptions. | The later fitted travel path already changed the direction test. Preserve the saved version on each side. Never import one gate into the other comparison. |
| Standing still | `DriveRun` can still advance breathing, braking, heading and the shared fractional pose. | Still active, with additional support and turn work. The 0.34 ms observation for 48 came from an earlier driver. |
| Which pawns qualify | The driver tests Conscript meshes, grounding, aim, knock-down and a valid AMK-9 `Weapon`. | Keep `Weapon` distinct from `ServiceWeapon`. The TYPE-69 and Imperial mesh use fallback paths. Verify actual mesh and pose per pawn. |

## Checklist for the next class

- **Weapon** — Bind input and one HUD pair for the equipped local human only. Release fire, input and delegates on loss. Keep shot validation and active clock lifetimes independent of the HUD. A loose gun should stay inactive.
- **Character** — Preserve parent events. Count one camera, listener, aim line and vision viewer after join, restart and each transfer. Keep the motion chain and collision intact. Verify `BP_ImperialSoldier` separately and test knock-down through full recovery.
- **Vehicle** — Preserve the seat's camera and eye override. Enter and leave with E. Switch both directions with F on the Leaper. Check reload cancellation, held fire, aim, listener and a single restored HUD after exit.
- **Evidence** — Keep the [historical synchronized replays](../../Performance/GT48/ownership.json), [Gym checks](../../Performance/GT48/pieGymC.json) and [TYPE-69 comparison](../../Performance/GT48/Installation/comparison.json) distinct. Repeat at 1080p and compare a matched 1440p view. Check widgets directly, muzzle, impact, sockets, action timings, enabled ticks and clean logs. Historical short windows cannot establish a 1 ms gain or a proxy regression against the proposed budget.
