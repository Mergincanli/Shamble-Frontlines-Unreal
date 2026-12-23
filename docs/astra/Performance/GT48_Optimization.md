> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Performance\GT48_Optimization.md`, last changed on the PC on 20 December 2026 at 16:48 (Amsterdam time) and copied here on 23 December 2026 at 01:30. Word for word below this note. The PC's file is the master. Which links work from GitHub: see the note on top of [README.md](../README.md).

# 48-player game-thread optimization

**20 December 2026 · Workshop cleanup.** [Restore the historical test inputs](../Cleanup/CleanupGT48.md) in a private folder before repeating the earlier measurements. Build A remains complete. Build B and the two cook projects share verified sources through a reconstruction manifest. The installed changes and timing evidence are unchanged.

**Installed in ShambleFrontlinesUnreal on 19 December 2026 at 21:32 CET · Astra · Unreal Engine 5.9.0, build 61469031**

[Art handover](../README.md) · [Compare both weapons](../../Performance/GT48/Installation/Review.html) · [Installation report](../../Performance/GT48/Installation/Report.md) · [Project budgets](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/PERFORMANCE_AND_UE59_STANDARDS.md)

The game now updates one local player's view for each local human controller. The previous version also ran camera, vision, cursor and listener work on soldiers the user could not control. In the 48-character test, enabled tick functions fell from **650 to 225**. Movement, weapon carry and skeletal animation stayed active on all 48 soldiers.

**Stable 60 FPS with three teams of 16 is still unverified.** Both editor timing comparisons improved. Both exceeded the limits for slow frames. Leave the approved rendering and character settings in place.

## What happened and when

All times are local to Amsterdam on 19 December 2026. Times refer to saved milestones, rounded down to the minute.

| Time | Recorded milestone |
|---|---|
| 20:06 | [The isolated trial](../../Performance/GT48/Protection.json) confirmed the original 2,071 files were unchanged. Its multiplayer diagnostic used one client and 47 proxies. |
| 21:32 | After Mustafa authorized installation, Astra merged the ownership changes with the latest TYPE-69 weapon selection. [Five existing Blueprints](../../Performance/GT48/Installation/install.json) were replaced at their original paths after editor shutdown. |
| 21:34 | The [first timed pair](../../Performance/GT48/Installation/Performance/Saved01/summary.json) finished with the original running first. |
| 21:35–21:36 | The [installed Play run](../../Performance/GT48/Installation/after01.json) passed 166 checks. A [comparison with the original](../../Performance/GT48/Installation/comparison.json) verified the same saved map, weapon behavior, poses and cameras. |
| 21:38 | The [reverse pair](../../Performance/GT48/Installation/Performance/Saved02/summary.json) finished with the installation running first. |
| 21:39 | After verification, the [superseded candidate and temporary test copies](../../Performance/GT48/Installation/retired.json) were removed. The [rollback archive](../../Performance/GT48/Installation/_archive/Before_install.zip) stays outside the game. |

## How to use and inspect the change

The optimization runs automatically. Open the existing project and use Play. There is no console switch, additional plugin or candidate package to install.

1. In a disposable test copy of `Lvl_Design_01`, play the default AMK-9 soldier. Aim, fire, reload and verify that the ammo display drops from 1 to 0 and returns to 1. Check that the aim line begins at the muzzle.
2. To try the TYPE-69, select the placed **TYPE69_Test soldier**. Give that soldier Player 0 in the test copy, ensuring no second pawn also claims Player 0. The separate loose gun is a prop. The held gun attaches at `HandGrip_R`. Verify 36 rounds, sustained fire, automatic reload, one tap to 35 and manual reload to 36.
3. For the controller transfer test, possess the rifle soldier, the TYPE-69 soldier, then the rifle soldier again in one Play session. Return to the TYPE-69 after five seconds. Check for one ammo readout, one reload widget and a single aim line for the current player. An unpossessed pawn should release its HUD and held input. The [recorded sequence](../../Performance/GT48/Installation/after01.json) uses scripted possession and weapon calls.
4. To inspect ownership, use the Blueprint debugger on the controlled soldier. Start with `RefreshLocalServices` and `ReleaseLocalServices`. Compare the local instance with an AI instance. In Play, `dumpticks` records the enabled functions in the Output Log. Population and map affect the total. Count local camera, listener, vision and aim-line instances separately.

### Where the behavior lives

All paths below start at `/Game/Shamble/`.

| Blueprint | What to look for |
|---|---|
| `Core/BP_ThirdPersonCharacter` | BeginPlay, controller change and restart acquire the view for a locally controlled human outside a dedicated server. EndPlay and control loss release it. `PresentationOwner` tracks the controller. `ServiceWeapon` remembers either gun. `ServiceRifle` keeps the optional AMK-9 reference across seat changes. |
| `Core/Vision/BPC_Vision` | The local pawn refreshes target lists on acquisition and once on the next step. The placed TYPE-69 soldier may have no enemy class. Compare its list with its own configured class. |
| `Core/SeeThrough/BP_SeeThrough` | The pawn looks up the cutaway manager when taking control. A manager arriving later registers itself. Dedicated servers disable its display tick after setup. |
| `Weapons/AMK9/BP_Weapon_AMK9` | `BindLocalHUD` and `ReleaseLocalHUD` manage the two widgets and reload event binding. Idle remote rifles stop ticking. `AfterShot` and `StartReload` wake the existing vehicle cancellation checks. |
| `Weapons/BPC_HandlingClock` | Tick follows `bRunning`. It stops before the last event so a callback can restart the clock safely. |

The character still uses `WeaponClass`. The AMK-9 remains the default. The TYPE-69 owns its input, aim and local setup, and its AMK-9-only `Weapon` reference is intentionally empty. Keep the `BPI_ShotLine` fallback in `BP_AimLine`. The TYPE-69 asset, weapon data, art, animations, level files and project settings retained their saved hashes. Of 2,085 installed files, only the five above changed.

## What the measurements mean

Both pairs used the same saved GroundIntegration test level with one local player and 47 moving AI characters, 1920 × 1080 Epic at 100%, DX12 SM6. Each side retained 430 frames after warm-up and boundary trimming. The measurements include the editor and Python input overhead. Each arrow runs from original to installed.

| Metric | Original first | Installed first | Client budget |
|---|---:|---:|---:|
| Game thread median, ms | 21.91 → 15.62 | 24.09 → 15.87 | Descriptive |
| Game thread p95, ms | 31.33 → 26.36 | 32.94 → 21.37 | ≤9 |
| Frame p99, ms | 35.59 → 31.12 | 40.00 → 23.54 | ≤16.67 |
| Frames above 20 ms | 282 → 65 | 385 → 40 | 0 |
| GPU p95, ms | 9.35 → 9.71 | 9.74 → 10.21 | ≤11 |

The p95 and p99 values show the slower end of the run. In the [earlier one-client trial](../../Performance/GT48/Report.md), frame p99 worsened from 16.21 to 20.20 ms. That trial predates the TYPE-69 merge. It ran the server and client on one machine. Validate the installed version on a separate server with 48 real connections, combat, transitions and per-connection visibility before signing off.

The separate fixed-step comparison matched 217 poses, 1,736 socket positions and 29 camera samples at recorded precision. The tests read the HUD directly because viewport captures omit widgets. Audio output and physical inputs were outside the scripted checks.

## Recovery

Compare [pre-installation hashes](../../Performance/GT48/Installation/original_files.json) and [installed hashes](../../Performance/GT48/Installation/installed_files.json) with current files before any recovery. The backup includes reference dependencies. Only the five listed packages belong to this change. Preserve later weapon edits and follow the [installation rules](../../AGENTS.md#unreal-installations) before restoring anything. The earlier trial predates TYPE-69 support.
