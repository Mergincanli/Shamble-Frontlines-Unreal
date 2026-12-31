> **Copy of the project's performance and UE 5.9 standards:** `docs\PERFORMANCE_AND_UE59_STANDARDS.md` in the Unreal project on Mustafa's PC, as it stood on 29 December 2026 at 23:21 (Amsterdam time). Astra wrote it on 19 December, after her profiling of 48 soldiers; her chats and the Unreal Assistant add rows as they build. The PC's file is the master: a chat that changes a cost updates it there (rule 4 of [`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and this copy is refreshed from it, so go by the date here.
>
> **Before you use it.** The budgets are Astra's proposals: Mustafa has not signed them, as the file says itself. Every number comes from one high-end gaming laptop with one player and copies on the same machine. None of it is a 48-player network test, and stable 60 FPS with 48 players is still unproven (Q86, in [`PARKED.md`](PARKED.md)).
>
> **Word for word below this note, except a few places** that say only "the test laptop", where its exact CPU, GPU and driver are left out. Links that start with `file:///D:/`, and relative links such as `VISION.md`, `weapons/...`, `prompts/...` or `Astra/Placement_Guides/...`, lead to files on the PC and don't open here. Astra's guides for her performance pass are copied in [`astra/Optimization/`](astra/Optimization/README.md).

# Shamble Frontlines · UE 5.9 performance and engineering standards

## 23 December 2026 · Astra · Conventional Fire in Lvl_Design_01

[Proof and method](VFX/COMIC_BLAST.md) · [One and five](VFX/tools/comic_blast/Normal/report.md) · [48 local shooters](VFX/tools/comic_blast/Crowd/report.md) · [Two forms](VFX/tools/comic_blast/TwoForms/report.md)

Five alternating on/off pairs per row in UE 5.9.0-61469031 Play In Editor. The test laptop, its own graphics card, D3D12, Epic 100%. CSV reports 1920 × 1080 and the floating viewport reports 1920 × 1082. The table shows whole-scene p95 baseline → effect. The right column is the median of the five within-pair changes in p95. GT means game thread.

| Case | GPU ms | GT ms | RHI draws | CustomDepth draws | Frame p99 ms on | Paired GPU ms / GT ms / draws |
|---|---:|---:|---:|---:|---:|---:|
| One | 7.27 → 7.37 | 30.35 → 31.81 | 485 → 508 | 13 → 22 | 36.33 | +0.18 / +1.36 / +21 |
| Five | 7.23 → 7.36 | 29.62 → 29.54 | 485 → 601 | 13 → 54 | 32.21 | +0.23 / −1.44 / +115 |
| Five plus 48 firing | 9.78 → 10.41 | 38.91 → 41.38 | 720 → 843 | 101 → 142 | 45.95 | +0.60 / +4.44 / +119 |

**Gym diagnostic only.** Against the proposed budget, GPU and full-combat draws fit 11 ms and 900 p95. GT exceeded 9 ms and frame p99 exceeded 16.67 ms even without the blasts. The crowded paired GT change at the median was +0.516 ms, rising to +4.438 ms at p95, above the 2 ms shared reserve. At the held peak in the ordinary Gym CustomDepth was 0.018 / 0.027 / 0.024 ms for zero / one / five. Five pooled components were reused and idle after 2.03 s. A separate direct two-form test saved 44 p95 draws per paired median with inconsistent GT and GPU changes. No approval or multiplayer performance claim.

## 20 December 2026 · Astra · Peacekeeper and SP-70

| Finding | Measured scope | Decision |
| --- | --- | --- |
| Peacekeeper and SP-70 | Four levels each, one section each. At 1920 × 1080 the body reported LOD2 (3,992 tris). Automatic weapon capture matched forced LOD1 (2,068 tris). | 6,060 source triangles per pair per applicable view pass. 290,880 for 48 at those same levels, before multipass costs. Keep thresholds 1/.51/.30/.13 and 1/.51/.035/.0175. |
| Ownership | 1 player + 47 extras. No unpossessed HUD, aim line, weapon tick, camera, listener or vision tick. Existing pose and movement components still work. | No new service or cadence policy. SP-70 work runs through the existing driver. Profile real proxies separately. |
| Local editor sample | Median game thread ms / GPU ms / summed parallel animation task ms / RHI draws. AMK-9 21.56 / 6.85 / 17.64 / 529.00. SP-70 26.16 / 6.37 / 26.36 / 531.00. [P95 and sample sizes](file:///D:/ChetGTP/outputs/Character/The%20Allies/Peacekeeper/SP70_Integration/Checks/Cost.json) | Same 16 per faction and Gym camera. Fixed step, local Play, one capture per weapon. Includes animation mesh selection on Empire and Allies. Game thread p95 26.21 → 31.92 ms. Over the 9 ms client target in this editor diagnostic. No frame-rate or network sign-off. |

[Peacekeeper and SP-70](Characters/Allies/PEACEKEEPER_SP70.md) · [Unreal Play comparison](file:///D:/ChetGTP/outputs/Character/The%20Allies/Peacekeeper/SP70_Integration/Review.html)

**19 December 2026 · Astra · Installed local player services.** Mustafa [authorized the merge](prompts/2026-12-19_astra_48player_install_resume.md) with the latest TYPE-69 changes. This supersedes the earlier instruction to hold the trial. The approved visual settings remain in force. Stable 60 FPS with 48 clients is still unverified. [Installation report](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Report.md)

**19 December 2026 · Astra · Original profiling scope.** Mustafa requested this reference for all future chats. That earlier task approved profiling and planning only. Record new decisions below. [Read the investigation brief](Astra/prompts/2026-12-19_astra_ue59-48p-performance-plan.md) · [Interactive flame graphs](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/Review.html) · [Capture inventory](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/Evidence.md)

## Current Verified Performance Baseline & Profiler Evidence

**Decision.** Reject a 60 FPS sign-off. The ownership changes are installed. Profile the remaining cutaway cost separately. Movement and animation completion deserve separate experiments. The earlier PIE reading alone overstates what can be inferred about real player traffic. The packaged data also exposes GPU and frame-pacing pressure.

**Sources.** Unreal 5.9.0, CL 61469031, Windows 11, the test laptop, its own graphics card, current driver. Epic scalability groups at 3, 100% render scale, DX12 SM6, offscreen, no sound, no VSync. The original [GroundEdge audit](file:///D:/ChetGTP/outputs/Environment/GroundEdge/Guides/Performance.md) measured **8.64 / 10.40 ms** solo GT and **14.77 / 17.68** stationary GT in PIE. This study uses the newer saved checkout including the Imperial soldier. It used the real player and map camera. Static pitch was −30.7267°, yaw −64°, horizontal FOV 22.90094° at 1920 × 1080 (13° vertical). Moving camera lag shifts the pitch by a fraction of a degree. No scripted fixed viewpoint was substituted.

**Population.** One local human controller and 47 placed copies with AI controllers, all local authority. No behaviour tree, remote simulated proxies, 48 connections, real server, combat, latency or active vehicle fight. The two Lab maps are disposable variants of `L_GroundIntegration_Test`. The moving actor issues input to all 48 each frame and alternates direction. At the two packaged allocation-run samples all 48 were moving at 630 cm/s in opposite directions between samples. Nine fitted carries and 39 fallback bodies were visible to the animation readback at each sample. Still frames had 48 fitted bodies. Turning and strafing change the mesh mix. This is a mixed-direction test. It cannot certify 48 simultaneous forward carries.

Times are **median / p95 milliseconds**, except Frame adds p99. `>20` counts frames over 20 ms. Depth means CustomDepth draws, prim counts all scene passes in millions, local means the engine’s local GPU memory counter in MiB, and RTAS is a separate point sample within the total. The near-zero PIE RT/RHI counters are unusable. See the trace lanes below.

| Capture · 19 Dec 2026 | Frame 50/95/99 | GT | RT | RHI | GPU | Local MiB | RTAS | M prim | Draw / Depth / UI | >20 | Exit | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PIE CSV · solo | 16.67 / 16.70 / 16.79 | 8.24 / 10.32 | — | — | 6.67 / 8.15 | 5480 | — | 1.625 | 521 / 89 / 122 | 0 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieSoloBase.csv) |
| PIE CSV · 48 stationary | 17.98 / 25.78 / 39.73 | 17.94 / 25.63 | — | — | 10.36 / 12.14 | 6223 | — | 7.860 | 750 / 183 / 122 | 45 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieIdleBase.csv) |
| PIE CSV · 48 moving | 25.65 / 50.47 / 58.80 | 25.64 / 48.69 | — | — | 8.05 / 9.66 | 6102 | — | 6.607 | 739 / 175 / 122 | 194 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieMoveBase.csv) |
| PIE detailed · solo | 16.67 / 16.68 / 16.71 | 9.07 / 11.11 | — | — | 6.67 / 7.59 | 5480 | — | 1.626 | 523 / 89 / 123 | 0 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieSolo.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pieSolo.utrace) |
| PIE detailed · 48 stationary | 22.22 / 29.86 / 34.77 | 22.03 / 29.43 | — | — | 10.23 / 12.17 | 6223 | — | 7.861 | 753 / 183 / 123 | 117 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieIdle.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pieIdle.utrace) |
| PIE detailed · 48 moving | 36.39 / 55.53 / 61.74 | 35.69 / 55.90 | — | — | 7.74 / 8.97 | 6169 | — | 6.527 | 743 / 175 / 123 | 145 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieMove.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pieMove.utrace) |
| Standalone · solo | 17.36 / 24.79 / 27.84 | 3.14 / 3.65 | 17.35 / 24.76 | 4.77 / 5.78 | 9.77 / 17.00 | 3105 | 182 | 1.616 | 376 / 89 / 2 | 60 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/standSoloRepeat.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/standSoloRepeat.utrace) |
| Standalone · 48 stationary | 23.84 / 32.86 / 37.80 | 13.75 / 17.03 | 23.81 / 32.82 | 6.99 / 8.26 | 19.69 / 28.16 | 3513 | 298 | 7.953 | 636 / 201 / 2 | 265 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/standIdleRepeat.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/standIdleRepeat.utrace) |
| Standalone · 48 moving | 24.60 / 31.21 / 33.04 | 16.67 / 23.31 | 24.29 / 31.22 | 5.93 / 7.84 | 19.12 / 26.67 | 3456 | 427 | 6.547 | 610 / 179 / 2 | 326 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/standMoveRepeat.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/standMoveRepeat.utrace) |
| Dev CSV · solo | 9.66 / 16.29 / 17.78 | 2.45 / 3.04 | 9.64 / 16.29 | 3.51 / 4.59 | 7.98 / 13.82 | 2970 | 179 | 1.639 | 376 / 89 / 2 | 0 | 777003 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgSoloBase.csv) |
| Dev CSV · 48 stationary | 13.34 / 16.60 / 18.94 | 10.48 / 16.00 | 12.69 / 15.51 | 6.40 / 8.84 | 12.30 / 13.64 | 3482 | 295 | 7.929 | 606 / 183 / 2 | 1 | 777003 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgIdleBase.csv) |
| Dev CSV · 48 moving | 12.32 / 16.50 / 20.69 | 12.21 / 16.57 | 7.04 / 12.35 | 5.54 / 7.26 | 10.16 / 11.87 | 3396 | 268 | 6.547 | 607 / 179 / 2 | 6 | 777003 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgMoveBase.csv) |
| Dev CPU · solo | 8.40 / 12.20 / 13.97 | 2.70 / 3.52 | 8.39 / 12.19 | 4.42 / 6.56 | 6.96 / 8.00 | 2967 | 179 | 1.623 | 376 / 89 / 2 | 0 | 777003 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgSoloRepeat.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgSoloRepeat.utrace) |
| Dev CPU · 48 stationary | 13.37 / 15.37 / 16.14 | 9.99 / 12.99 | 13.32 / 15.26 | 6.08 / 8.16 | 12.30 / 13.73 | 3481 | 295 | 7.979 | 606 / 183 / 2 | 0 | 777003 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgIdleRepeat.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgIdleRepeat.utrace) |
| Dev CPU · 48 moving | 13.04 / 16.37 / 18.38 | 13.01 / 16.47 | 7.28 / 12.10 | 5.59 / 6.62 | 10.29 / 12.18 | 3375 | 268 | 6.450 | 596 / 178 / 2 | 0 | 777003 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgMoveRepeat.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgMoveRepeat.utrace) |
| Dev full · solo | 16.03 / 20.29 / 20.90 | 4.68 / 6.17 | 16.12 / 20.30 | 7.79 / 11.43 | 6.12 / 6.85 | 2949 | 179 | 1.627 | 378 / 89 / 3 | 11 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgSoloFull.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgSoloFull.utrace) |
| Dev full · 48 stationary | 21.07 / 27.59 / 30.39 | 21.02 / 27.61 | 13.34 / 18.57 | 10.42 / 13.53 | 10.06 / 11.60 | 3418 | 295 | 7.984 | 607 / 183 / 3 | 115 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgIdleFull.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgIdleFull.utrace) |
| Dev full · 48 moving | 22.87 / 25.61 / 26.70 | 22.76 / 25.56 | 12.86 / 18.05 | 9.08 / 11.46 | 7.99 / 9.90 | 3415 | 268 | 6.626 | 609 / 179 / 3 | 166 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgMoveFull.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgMoveFull.utrace) |
| Dev alloc · solo | 12.28 / 28.43 / 31.20 | 3.35 / 4.81 | 12.24 / 28.41 | 6.37 / 9.65 | 9.42 / 19.22 | 3050 | 179 | 1.648 | 376 / 89 / 2 | 99 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgSoloTimed.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgSoloTimed.utrace) |
| Dev alloc · 48 stationary | 29.47 / 33.83 / 35.18 | 21.94 / 26.76 | 29.51 / 33.84 | 12.52 / 16.29 | 21.54 / 30.25 | 3467 | 295 | 7.929 | 606 / 183 / 2 | 349 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgIdleTimed.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgIdleTimed.utrace) |
| Dev alloc · 48 moving | 28.91 / 33.33 / 34.37 | 27.59 / 32.45 | 14.79 / 32.86 | 11.09 / 14.39 | 19.47 / 28.84 | 3353 | 268 | 6.639 | 629 / 189 / 2 | 350 | 0 | [CSV](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pkgMoveTimed.csv) · [trace](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/traces/pkgMoveTimed.utrace) |

**Trust boundaries**

- PIE CSV windows retained 230 frames. The detailed windows retained 145 CSV frames and separately trimmed boundary events on the Game Frames track. Standalone used `UnrealEditor-Cmd -game`. Packaged used the staged Win64 Development game binary. PIE and Standalone used the original descriptor. Only the packaging copy restricted Canvas to Editor. This changes runtime plugin parity.
- The Dev CPU and CSV rows **failed shutdown**. Code 777003 is `CrashReporterCrashed` in the installed engine. UE logged its exit request and closed the log. Those data files support diagnosis only. A successful export never changes their process status. Both full and memory-light allocation captures exited 0, with substantial measurement overhead. Full traced memory, stacks and verbose Blueprint names. Alloc used `memory_light` and omitted verbose names. Neither is a low-overhead floor measurement. CSV controls did not record timing events. The [inventory](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/Evidence.md) lists all attempts.
- The CSV profiler, LLM, memory call stacks, named events, offscreen scheduling and the host’s changing load all matter. CPU/GPU clocks and thermals were not controlled. Do not subtract timings from different runs and call the difference an optimisation win. RT includes queue pacing. GPU work can overlap across queues. No measurement here is a packaged network trial.
- The preserved Play logs passed the project’s three Blueprint checks. There were unrelated diagnostics, including PIE automation conditions at startup, a busy local MCP listener in standalone and an invalid PerfToolset registration in packaged runs. The cook logged a hostname warning. Insights reported allocation tag or heap bookkeeping errors. Use the RHI and skin-cache counters for memory. Reject allocation lifetime and leak claims from these traces. This is not a globally warning-free release check.
- [Project preservation record](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/protection.json) · [Measured breakdown and region exports](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/Findings.md). The reference lives under the project’s Lore-managed docs. The multi-gigabyte local evidence stays outside `Saved` and the game Content folder.

## Root-Cause Findings Log

### 29 December 2026 · Unreal Assistant · The performance sweep

48 soldiers, 16 shooting, in the Gym's street of houses (7400, 12900) and at both Midtown bases with three vehicles. Editor numbers compare; they don't promise a frame rate. Five pairs by turns in one session, window 1600 x 900. Whole frame: 5.3 to 5.5 ms graphics card, about 21 ms game thread (6 of it the editor), 700 draw calls in Midtown, 1,440 in the Gym.

| Switched off and on | Gym | Midtown |
| --- | --- | --- |
| Nothing | 0.00 ms card, 0.0 ms game thread | 0.00 card, -0.2 game thread |
| Animation of all 48 | 4.8 ms game thread (2.9 to 7.9) | 2.9 (2.4 to 3.0) |
| The run part (`BPC_ConscriptRun`) of all 48 | 2.4 ms (1.8 to 2.5) | 1.0 (0.8 to 2.7) |
| Soldiers drawn, 21 in view | 0.45 card, 1.4 game thread | 0.38 card, 2.8 game thread |
| The 27 soldiers nobody sees, everything | 2.3 ms game thread (0.9 to 4.3); their animation alone 0.6, their run part 0.06 | not measured |
| Sight check | 2.1 ms (-0.4 to 3.9), not certain | 1.9 (-0.8 to 4.1), not certain |
| See-through tool | 1.4 outside (-0.1 to 2.8), 2.0 in a house (1.1 to 2.1) | 0.6, not certain |
| Shadows / Lumen / ink and grade | 0.43 / 0.40 / 0.31 card | 0.45 / 0.53 / 0.31 card |
| Comic gunfire of 16 | 0.22 card, 40 draw calls | shooting 0.11 |
| All 14 houses | 0.16 card, 350 draw calls | none there |
| Four new trees / all vines | 0.12 / 0.01 card | none there |
| Three vehicles drawn / driving | not measured | 0.16 card / 1.0 game thread |
| Both bases / land and stones | not measured | 0.11 / 0.44 card |

- **Stairs in a house:** 0.06 ms, 24 draw calls. **The canal place:** 0.14 ms more than plain floor of the same size, 163 draw calls. **Stun stars:** no difference found, also not with the words.
- **Textures Midtown needs:** 346 MB, 269 of it in sheets of 4096 and more. Leaper 75, Atlantic Command 64, Quarter house 53 (one of 8192).
- **First time in view:** no long frame for vehicles, bases, headshot, knock-down. One frame of 79 ms at the second Humvee.
- **Checked again without the editor's limit of 60 frames,** six pairs in the Gym: animation 3.6 ms, run part 2.6, soldiers drawn 1.7. The numbers above hold.
- **Nanite: leave it off for rocks, trees and houses.** Copies in the Gym, on and off by turns, six pairs each. It costs about 0.2 ms more on the graphics card with one piece as with forty (rock +0.17 to +0.19, linden +0.20 to +0.22, Quarter house +0.20, PoppyHouse +0.23 to +0.24), while the pieces themselves cost 0.11 to 0.29 ms without it. Only the PoppyHouse saves draw calls (111 with one, 184 with ten). Picture and ink line: no visible difference. Processor: no difference found. Not tested: 40 houses, the see-through circle, memory. Measure again for models with very many more triangles.
- **Materials without "Used with Nanite" fall back to the default material** (log: "missing usage flag Nanite"): `M_Kit_Quarter`, `M_Kit_QuarterRoof`, `M_Linden_Bark`, `M_Flora_Linden_Foliage`.
- **The editor holds Play at 60 frames** on this laptop, also when it is plugged in: its battery check says yes above 66 % charge. `r.DontLimitOnBattery 1` lifts it until the editor restarts. Lifting it changed nothing you can see, because the editor itself needs 17 to 18 ms with one soldier. A packaged game has no such limit.
- Scripts: `LevelDesign/tools/sweep_1229`.

### 28 December 2026 · Unreal Assistant · The Conscript's new look

`Lvl_Design_01`, editor Play, 58 Conscripts of whom about half are on screen, old and new body by turns in one session, 9 pairs of 1 s, poses held still.

| Status | Measurement | Scope |
|---|---|---|
| Measured · no difference found | Whole picture 20.5 ms old, 20.4 ms new. Game thread 20.7 and 20.3 ms. | Single pairs swing by 1 to 3 ms, so less than about 0.5 ms would not show. |
| Measured · no difference found | Graphics card 11.5 ms old, 11.1 ms new. With 10 Conscripts 9.1 and 9.5 ms. | The two results point in opposite directions, so neither is a gain or a loss. |
| Counted | Triangles 25,521 (old 41,688), drawn vertices 41,262 (old 79,456). Still one detail level. | One body. |
| Worked out from size and format, not measured | Pictures about 5 to 7 MB for all Conscripts together; the old one had a single 256 picture. The three helper pictures at 1024 instead of 2048 save about 8 to 12 MB. | No difference seen at the game camera, 1 m wide close-up and headshot panel. |

### 28 December 2026 · Unreal Assistant · The buy menu

`Lvl_Design_01`, editor Play. Details: [BUY_MENU.md](UI/BUY_MENU.md).

| Status | Measurement | Scope |
|---|---|---|
| Measured · no difference found | Menu closed: the same as without its layer. | Pairs in one session. |
| Measured | Menu open: about 2 ms more per picture in the editor. | |
| Measured · as smooth as any other key | Opening: longest frame 23 to 33 ms, before 73 to 123 ms. A key that does nothing gives 22 to 32 ms. | The menu is made when the look is loaded, not at the first E. |
| Measured in a packaged Development build · as smooth as the frames around it | Opening and closing at a 60 fps limit: longest frame 18.7 ms. Only the Soviet look was in memory. | One run, 1920 x 1080, no window. |
| Measured | Pictures in memory: 2.6 MB shared, plus 7.0 (Soviets) or 6.1 MB (Allies). Only one look at a time. | |

### 27 December 2026 · Unreal Assistant · Tyre dust

`Lvl_Design_01`, editor Play, Ultra, on and off by turns in one session, per picture at 60 fps. Details: [GROUND_DUST.md](VFX/GROUND_DUST.md#what-it-costs).

| Status | Measurement | Scope |
|---|---|---|
| Added up from parts · **over the aims of 0.03, 0.06 and 0.25 ms** | Game thread: one driving about 0.08 ms, one braking 0.10, six braking 0.27. Of that 0.05 to 0.07 is Niagara's fixed cost for two awake systems, the same for one or six cars. | Niagara: five pairs. Blueprint: timed from inside, five runs. |
| Added up from passes · within the aims | Graphics card: about 0.03, 0.07 to 0.09 and 0.12 ms. The whole picture swings by 0.5 ms and can't confirm it. | Six pairs, Ultra only. |
| Measured · within the aims | Draw calls: 5 to 6, 8, 7 to 8. | Five pairs. |

### 27 December 2026 · Unreal Assistant · The Allied IFV

`Lvl_Design_01`, editor Play, game thread, by turns in one session. Details: [ALLIED_IFV.md](Vehicles/ALLIED_IFV.md#cost).

| Status | Measurement | Scope |
|---|---|---|
| Measured · **a little over the aim of 0.35 ms** | One driving: 0.35 to 0.39 ms with statistics off, 0.43 to 0.44 with them on. Four wheel lines 0.13 to 0.18, moving it 0.08, the rest Blueprint nodes. | One car, 60 fps. |
| Measured · **over the aim of 2.2 ms** | Six driving and ten asleep: 2.4 to 3.0 ms on the world tick, 1.95 ms in the cars' own ticks. | 16 cars. |
| Measured · within 0.01 ms each | Ten asleep: not to be told from none. | Same session. |
| Solved · moved twice a frame | The new place is asked with one box first; the car is moved once. One car 0.485 to 0.43 ms, statistics on. | Before and after. |
| Cause · mesh tick off | A sleeping skeletal mesh without a tick keeps its old detail level. A tick every 0.5 s is enough. | 40 to 340 m. |

### 27 December 2026 · Unreal Assistant · One seat part for every vehicle

Editor Play, `Lvl_Design_01`. Details: [SEATS.md](Vehicles/SEATS.md).

| Status | Measurement | Scope |
|---|---|---|
| Measured · no difference | One tick of the vehicle, old and new: Hornet parked 10.3 and 10.6 µs, driven 52.8 to 64.3 and 55.2 to 60.9; Leaper parked 20.4 and 21.7, driven 134.7 to 150.9 and 144.4 to 160.1. | Stats off, 300 calls in a row, 16 turns, old and new by turns in one session; the call from Python is part of it. The driven ranges are the middle values of two rounds. |
| Measured | A held driving key: about 12 µs a frame, only for the player at this screen. Before, the vehicle read the keys in its own tick. | The same way. |
| Ticks | No tick added: `BPC_VehicleSeats` has none. Keys only while he rides (`IMC_Vehicle`). | |
| Method | `stat dumpave` adds its own time to each small Blueprint call: it showed the Leaper 0.02 ms dearer where the direct timing shows nothing beyond the spread. | |

### 26 December 2026 · Unreal Assistant · The head that goes with a running soldier

Editor Play, `Lvl_Design_01`. Details: [DAMAGE.md](weapons/DAMAGE.md#6-headshots-26-december-2026).

| Status | Measurement | Scope |
|---|---|---|
| Measured · no difference | One question "was this his head?": 28 µs by the ball, 30 µs by height; lowest 25 and 23. Asked once per bullet or pellet that hits. | Called from Python, 7 rounds of 1,500 each; the call itself is part of it. |
| Measured · only online, on the server | Bones of 47 running soldiers nobody draws: animation on the game thread 2.12 to 3.69 ms (+1.6), whole frame 27.0 to 29.5 ms, worker threads 6.5 to 18.3 ms in all. | Setting switched every 1.5 s in one session. The worst case, a server without a picture. |
| Measured | The same with most of them drawn: +0.3 ms. | A player who hosts. |

### 26 December 2026 · Unreal Assistant · Headshot panels, the full build

48 soldiers, `Lvl_Design_01`, editor Play, 30 headshots per setting, against the frames without a panel. Replaces the numbers of the two entries below. Details: [HEADSHOT_PANELS.md](VFX/HEADSHOT_PANELS.md#cost).

| Status | Measurement | Scope |
|---|---|---|
| Measured · within 0.8 ms | Game and draw thread together, a frame with a picture: 0.47 to 0.61 ms. | Ultra and Medium, 1080p and 1440p; good to about 0.1 ms. |
| Measured | The dearest preparing frames, one each per headshot: 0.48 to 0.86 ms. | Single frames, good to 0.2 to 0.3 ms. |
| Measured · within 0.4 ms | Graphics card 0.18 to 0.21 ms while the pair stands there, all layers in one material per picture. | Same runs. |
| Measured | Memory 15.5 MB (calculated). The same after 200 headshots as after ten. | One run of 200. |
| Solved · one frame of 300 to 600 ms | Garbage collection, once every 61 s: 352 of 384 ms in the traced frame. 206 ms reachability of all loaded objects, 143 ms the editor's Python (`PyUtil::CollectGarbage`). | Trace with cpu and frame, 75 s, no headshot. A packaged game was not traced. |

### 26 December 2026 · Unreal Assistant · Headshot panels, cheaper

48 soldiers, `Lvl_Design_01`, editor Play, 50 headshots per setting, against the frames without a panel. Replaces the numbers of the trial below. Details: [HEADSHOT_PANELS.md](VFX/HEADSHOT_PANELS.md#cost).

| Status | Measurement | Scope |
|---|---|---|
| Measured · **a little over the limit of 0.5 ms** | Game and draw thread together: camera frame 0.47 to 0.62 ms; the dearest dressing frames 0.48 to 0.78 ms, three per headshot. | Ultra and Medium, 1080p and 1440p; good to about 0.1 ms, single frames 0.2. |
| Measured · within 0.3 ms | Graphics card 0.15 to 0.18 ms with both panels up, ink included. | Same runs. |
| Solved · Draw Material to Render Target | The ink is worked out in the widget's own material. The ink frame (0.5 to 0.9 ms) is gone, the picture is the same. | 24 drawings compared. |
| Cause · timer for the next tick | Set in the middle of a frame it still fires in that same frame, because the timers run after the actors. Test such code with a shot from inside a frame. | `BP_HeadshotBooth`, 4 shots. |
| Solved above · one frame of 300 to 600 ms | Once or twice in 11 of 11 runs, also without any headshot. Game, draw and graphics times of that frame are normal. | 11 runs, one of them without headshots. |

### 26 December 2026 · Unreal Assistant · Headshot panels, a trial

48 soldiers, `Lvl_Design_01`, editor Play, 50 headshots per setting, frames with a picture against their neighbours. Only on the shooter's own PC, 12 pictures per deadly headshot. Details: [HEADSHOT_PANELS.md](VFX/HEADSHOT_PANELS.md#cost).

| Status | Measurement | Scope |
|---|---|---|
| Measured · **over the limit of 0.5 ms** | Game and draw thread together: camera frame 0.2 to 0.8 ms, ink frame 0.5 to 0.9 ms. | Ultra and Medium, 1080p and 1440p. |
| Measured · within 1.0 ms | Graphics card 0.33 ms at most. | Same runs. |
| Cause · draw thread | A fixed price per extra camera view (0.35 to 0.4 ms) and per Draw Material to Render Target (about 0.5 ms), whatever the size or content. | Parts switched off one by one; 330 × 400 and three drawings also measured. |
| Measured · first headshot | 35 to 37 ms, neighbours 30 to 39; 74 ms before a silent rehearsal at level start. | One start. |
| Measured · old soldier outline removed | Comic look pass, new against the version before: [CAMERA_BUILD.md](Camera/CAMERA_BUILD.md#the-soldiers-ink-line-26-december-2026). | 1440p, Ultra. |

### 26 December 2026 · Unreal Assistant · The see-through circle outside

One player, editor Play, `Lvl_Design_01`. Local player only: it doesn't grow with the number of soldiers. Details: [SEE_THROUGH.md, section 11](Camera/SEE_THROUGH.md#11-the-circle-outside-26-december-2026).

| Status | Measurement | Scope |
|---|---|---|
| Measured · own time | Not covered 0.03 to 0.07 ms a frame. Open: House B 0.15 to 0.30, House A 0.11 to 0.21, Headquarters 0.06 to 0.14 ms. A frame with a look behind a house 0.5 to 0.9 ms, single ones to about 3 ms. | The Blueprint's Tick called from Python, 4 rounds; includes about 0.012 ms for the call. |
| Measured · a run at 630 cm/s | Median and longest frames with the circle on lie within the spread of the runs without it. | 4 passes off, 4 on, in turn in one session. |
| Measured · material changes | In one frame: up to 4 pieces +0.1 to 0.8 ms, 5 to 8 about +1.5 to 2.6 ms. Capped at 2 a frame, 4 while he is covered. | Same run, frames sorted by pieces changed; few frames in the second group. |
| Measured · picture | Draw calls +29 at House B, +1 at the Headquarters. GPU +0.2 ms at House B, not settled at the Headquarters. | 2 samples off, 2 on. |
| Cause · frame of about 100 ms | Unreal's clean-up of unused objects, about once a minute, also with the circle off (105 ms; started by hand 99 ms). | 66 seconds with the circle off. |

### 25 December 2026 · Unreal Assistant · Comic gunfire

Nine shared Niagara systems per machine (CPU), 3,505 particles made once. 48 shooters on screen without reloads, 217 shots a second; editor Play, `Lvl_Design_01`, off and on in turn in one session, medians of five pairs. "Off" makes the same calls and turns them back at once. Since 26 December the nine guns use it.

| Status | Measurement | Scope |
|---|---|---|
| Measured · one shot | `PlayComicShot`: rifle 0.055 ms, AMK-9 0.063 ms, shotgun with 8 pellets 0.20 ms. | 1,000 calls in one frame inside a Blueprint, 7 rounds. |
| Measured · 48 firing | +58 draws, 19 of them CustomDepth, +0.38 ms GPU, +0.8 ms render thread. `Effects`: 0.11 ms game thread, 0.73 ms workers. | 5 pairs of 160 frames. |
| Measured · the same and 5 tank hits in 1 s | +116 draws, 38 CustomDepth, +0.44 ms GPU, +0.9 ms render thread. `Effects`: 0.14 and 1.13 ms. | 5 pairs of 90 frames. |
| Measured · one rifle | +41 draws, +0.25 ms GPU. | 5 pairs of 160 frames. |
| Worked out · game thread, 48 firing | 0.22 ms a frame at 60 Hz for the shots, plus 0.11 ms `Effects`: 0.33 ms. Aim was 0.3 ms. Whole-frame pairs −3.5 to +3.2 ms: noise. | Pistol and SMG counted as the rifle. |
| Measured · a real gun's whole shot, before → now | AMK-9 0.13 → 0.23 ms, TYPE-69 0.14 → 0.22, SP-70 0.28 → 0.58, Nambu 0.17 → 0.25. | At a wall, without the word; timed from Python, 9 × 40 shots each, old and new gun by turns in one session. |
| Measured · one TYPE-69 firing without a pause | +55 draws against no shot (the old line and mark: +3), +0.14 ms GPU. Game thread within the noise. | 6 rounds of 110 frames, by turns. |
| At rest | Paused and hidden: no tick, no draw. | |
| Textures | Five BC7 sheets, 9.2 MiB. | |
| Lesson | Many small decals: a Niagara mesh renderer with a Deferred Decal material draws all of them at once (400 marks: +0.5 draws). Niagara's own decal renderer needs almost one draw each (96: +99). | |

Not measured: packaged, network. Script: `VFX/tools/comic_gunfire/play_48.py`. More: [COMIC_GUNFIRE.md](VFX/COMIC_GUNFIRE.md#what-it-costs).

### 25 December 2026 · Unreal Assistant · Best versions on Ultra

| Status | Measurement | Scope |
|---|---|---|
| Measured · chairs, changed | Best version of six chairs: 0.00 ms GPU, 0 draws, +14,000 triangles. 48 in the picture: +0.02 ms, +69,000. | Editor Play, uncapped, turns of 80 frames in one session, no Blender and no second Unreal. |
| Measured · trees, not changed | 20 lindens and courtyard trees, best instead of third version: +0.04 ms GPU (pairs -0.02 to +0.06), +86,000 triangles. | Same. |
| Measured · soldiers, not changed | 31 Imperials and Peacekeepers on screen, 48 soldiers in all, best instead of third version: +0.18 ms GPU (0.18 to 0.20), +1.3 million triangles. | Same. |

### 25 December 2026 · Unreal Assistant · Damage, step 1

| Status | Measurement | Scope |
|---|---|---|
| Measured · one shot | TYPE-69: 0.28 → 0.28 ms. SP-70: 0.45 → 0.49 ms; its nine medians after lie between 0.43 and 0.75, so read "about the same, perhaps a little more". Medians of 3 turns before, 9 after; 5 × 200 shots a turn. | PIE, `Lvl_Design_01`, a dummy at 5 m. |
| Ticks | None added: 22 actors and 48 parts tick, as before. Health, numbers and the health readout run on events. | The same. |
| Measured · 48 soldiers | Game thread 28.6, 29.6, 29.3 → 30.0, 30.5, 29.2 ms a frame. The runs differ among themselves by about 1 ms, so a difference this small can't be told from chance. | PIE, 48 standing soldiers, three captures of 240 frames each. |
| Online | `Health` and `bDead` replicate on change. Only the server takes health away. | Listen server and one client in one editor. |

Scripts and results: `docs/tools/damage_1224/play_cost.py`, `before_cost_*.json`, `after_cost_*.json`.

### 23 December 2026 · Unreal Assistant · Casings for every gun

One Niagara system per machine (`NS_Casings`, CPU, 500 places since 24 December, 150 before, five meshes of 60 triangles) for every gun's casings. Editor Play, `Lvl_Design_01`, casings off and on in turn within one session, medians of the CSV profiler.

| Status | Measurement | Scope |
|---|---|---|
| Measured · 150 casings in view | +14 draw calls, GPU between 0 and +0.1 ms, `Effects` on the game thread +0.05 ms, 0.07 ms on worker threads. | 24 and 48 soldiers. |
| Measured · one casing | About 0.03 to 0.05 ms of game thread, its two line traces included (timed from Python, so an upper limit). At 110 shots a second and 40 frames a second: about 0.1 ms a frame. | 48 soldiers. |
| Measured · whole frame, only casings dropping | Median of five pairs +0.05 ms, between −0.7 and +0.9. | 48 soldiers standing, 120 casings a second. |
| Not settled · whole frame, all 48 firing | Three sessions of five pairs: medians +1.2, 0.0 and +1.6 ms, single pairs −1.5 to +5.8. The parts that differed (animation, UI, physics) are not the casings', and the run above shows no such cost. Read it as noise of the fight. | Frames of 25 to 32 ms in the editor. |
| Measured · 24 December, all places full against none | **150, 300 and 500 cost the same:** +14 to +15 draw calls, GPU +0.03 to +0.09 ms, `Effects` on the game thread +0.04 to +0.05 ms, on worker threads 0.07 / 0.07 / 0.08 ms. | One soldier, four pairs per limit, a session each. |
| Measured · 24 December, game and render thread in total | Pairs between −0.5 and +3.8 ms at every limit: noise of the editor, no trend with the number. Nothing smaller than about 0.5 ms can be read from it. | Frames of 17 ms. |
| Measured · 24 December, one throw into the lists | 22, 24 and 19 µs at 150, 300 and 500 places (timed from Python, an upper limit). The engine writes only that entry, not the list. | |
| At rest | Paused and hidden: no tick, no draw. One system in the world, no pool. | |
| Rejected | One pooled system per casing: +450 draw calls for 150, because each system is its own batch three times over. | |

Not measured: packaged, network. Scripts: `weapons/tools/casings_1223/play_crowd.py`, `play_limit.py`.

### 22 December 2026 · Unreal Assistant · Map 01's ground textures

`Lvl_Map01_Blockout` now draws one Landscape (1009 × 1009 points, 40 cm apart, 256 parts of 63 quads, `MI_Landscape_LivingComic`, nine paint layers, at most a few per part) in place of one flat mesh. Old look and new took turns in one Play session: editor, 1920 × 1082, one soldier, three places, four turns of 3 s each, medians of the CSV profiler.

- **GPU:** 5.75 → 6.68 ms (road), 6.00 → 6.92 (plaza), 5.86 → 6.69 (ramp): about **+0.9 ms** of the 11 ms budget.
- **Draw calls:** 378 → 427, 376 → 426, 381 → 439. **Triangles:** about 160,000 → 200,000. Game thread: no difference beyond its spread.
- The two ground runtime virtual textures are placed over the map; nothing on it reads them yet. Their memory was not measured here. Collision ignores every channel, so no gameplay trace pays for the terrain.
- Not measured: packaged, a crowd on this ground. Method and script: [MAP01.md, section 9](LevelDesign/MAP01.md#9-the-ground-textures-22-december-2026).

### 22 December 2026 · Unreal Assistant · The BreakRifle (fourth weapon)

| Status | Measurement | Scope |
|---|---|---|
| Measured · at rest | A carried BreakRifle has 0 ticks, as an AMK-9: a static mesh is drawn, the skeletal one is hidden with its tick off. The left hand's turn is asked only while the weapon reloads (one Boolean read otherwise; the call costs 3.4 µs at rest, about 10 µs while reloading). | PIE, 48 soldiers, `Lvl_Design_01`. |
| Measured · reloading | About 0.05 to 0.07 ms of world tick per rifle while it reloads: 18 at once +0.9 ms (median of six turns, −0.8 to +3.2), 35 at once +2.3 ms (medians). Of it the flying brass about 0.04 ms for some 0.9 s a shot (one line trace a frame, only where the rifle was drawn). 17 AMK-9s reloading +0.2 ms. | Editor timing, the same rest frame between 12 and 21 ms in one session: read the size, not the number. Not packaged, no network. |
| Structure | One reused component per weapon for the brass: no spawn, no physics body, no replication. One extra AnimGraph bone node per soldier, not timed by itself. `BPC_Vision.ApplyFade` writes the fade to every part of a carried gun, only while a fade changes. | [WEAPON_BREAKRIFLE.md, section 9](weapons/WEAPON_BREAKRIFLE.md#9-what-it-costs) |
| Lesson · ticks | A component with Auto Activate on starts its tick at Begin Play although `bStartWithTickEnabled` is off: the hidden skeletal rifle ticked on guns nobody held. Auto Activate off fixed it. | Look at `is_component_tick_enabled` in Play, not at the default. |
| Lesson · hidden skeletal mesh | With `AlwaysTickPose` the bones are not refreshed until the mesh was rendered; the first visible frame showed a pose up to 40° old. `AlwaysTickPoseAndRefreshBones`, on a mesh that ticks only while shown. | |

### 22 December 2026 · Astra · Wooden chair row

| Check | Observation | Decision |
|---|---|---|
| Player projection | Raw sizes predict six LOD0 chairs. Dividing by 22.9009377/90 matched six LOD2 chairs and LOD3 splinters in live Ultra Play. 1,804 triangles, seven sections. | Retain four authored levels and per-asset [calibration](Astra/Placement_Guides/WoodenChairs/README.md). No camera or renderer changes. |
| Gym load | Whole scene before / automatic / forced LOD0, 86 central frames each, median draws 273 / 301 / 301 and GPU 5.412 / 5.134 / 5.429 ms. 192 registered and 83 enabled ticks throughout. | Static, nonreplicated, no new Tick. Single local diagnostic. Cooked, interactive and 48-player costs remain open. |

### 22 December 2026 · Astra · Linden display density

| Status | Measurement | Scope |
|---|---|---|
| Verified | 5 automatic LOD2 trees at 34.7 m, 4,360 tree triangles and 10 sections. Five grates, five soil inserts and five editor-only labels. Enabled ticks 83 before and after. | Matched native 1080p Ultra PIE. Static trees, no replication. [Settings and comparison](Astra/Placement_Guides/Linden/README.md) |
| Observed | Median GPU ms before → live reached 4.63 → 5.25 for Normal and 4.65 → 4.82 for BlossomLush. Both sessions passed Play Guard. | One 86-frame sample per view and phase. Includes the surrounding scene and supports. Concurrent workstation use limits attribution. No network or budget sign-off. |

### 22 December 2026 · Unreal Assistant · Parked vehicles (D2, D3)

| Status | Measurement | Scope |
|---|---|---|
| Measured · D2 | An empty Leaper at rest for 1 s parks: its Blueprint tick 0.161 → 0.032 ms (L and the question still run). Mesh with `ABP_Leaper` 0.116 → 0.125 (unchanged; left on). Editor timing per object, 120 frames, one session each: read the share, not the size. | PIE, `Lvl_Design_01`, one Leaper. |
| Measured · D3 | An empty Hornet at rest for 1 s parks: its Blueprint tick 0.056 → 0.024 ms. Mesh with `ABP_Hornet` 0.094 → 0.094, movement component 0.084 → 0.084 (both left on; the movement component is Mustafa's call). | PIE, `Lvl_Design_01`, one Hornet. |
| Cost while not parked | The question (**CheckParked**) costs about 0.013 ms a frame per vehicle in the same timing (old 0.161 against parking off 0.176; Hornet 0.056 against 0.069). | |
| Ticks | No tick added or removed. Actor, mesh and movement ticks and every mesh setting unchanged. A `bParkWhenIdle` yes/no (default on) switches the parking off. When the game is networked, parked has to follow the server. | [PERFORMANCE_REVIEW.md](tools/review_1221/PERFORMANCE_REVIEW.md#parked-vehicles-d2-and-d3-22-december-2026) |

### 21 December 2026 · Unreal Assistant · Three small fixes from the review (D1, C3, C8); B7 refused

| Status | Measurement | Scope |
|---|---|---|
| Measured · D1 | The Hornet's reach view starts off. While aiming, `BP_Hornet.UpdateGunArc` 0.84 to 1.07 ms with it on, 0.06 to 0.07 ms off; in one session on 0.97 against off 0.06. Print String calls a frame 1 → 0. Editor timing per function, which inflates Blueprint calls: read the share, not the size. | PIE, `Lvl_Design_01`, the local rider only. |
| Measured · C8 | `BPC_HandlingClock.FireDue` leaves early while the next event is ahead. Events, order and times unchanged on 8 reloads; the saving per running clock is too small to measure here. | PIE, one soldier, three weapons. |
| Correctness · C3 | A put-away AMK-9 no longer starts a queued reload when its bolt runs out (it ticked and played its sound while hidden). | |
| Found · B7, fixed on 24 December 2026 | The knock-down's looping 0.016 s timer runs **KnockStep** 2 times a frame at 30 fps; each call drags the ragdoll: the body ended up to 80 m away. Max Once Per Frame: 1 call, 1.6 to 1.8 m. It waited for Mustafa on 21 December; it has Max Once Per Frame since 24 December. | PIE, `t.MaxFPS 30`, put back to 0 after. |
| Ticks | No tick added or removed by these changes. | |

### 21 December 2026 · Unreal Assistant · Review of the Blueprints that run in play

| Status | Measurement | Scope |
|---|---|---|
| Measured · what ticks | 11 soldiers: per soldier mesh, movement and `BPC_ConscriptRun` (3 ticks); camera, vision, listener, aim line once. 6 `BP_SoundPost`, `BP_SoundRange`, `BP_SeeThrough`, the parked Leaper and Hornet tick as actors. Soldier mesh `AlwaysTickPose`, URO off; vehicle meshes `AlwaysTickPoseAndRefreshBones`, URO off; the Hornet's movement runs with no controller. | PIE, `Lvl_Design_01`, [tickcost.json](tools/review_1221/tickcost.json). |
| Measured · structure | `ABP_Soldier_Rifle` AnimGraph: 123 Transform Bone (107 with no LOD threshold), 12 Copy Bone, 7 Two Bone IK, 1 Control Rig. `BPC_ConscriptRun`: 11 pure cast chains read by about 250 writes a frame. `BPC_GunArc.bReachViewOn` on by default. | Read from the assets. |
| Caution · method | `stat dumpave` per object in the editor gave `BPC_ConscriptRun` about 0.2 ms per armed soldier; this file's trace gives 0.016. Per-object editor timing ranks, it does not size. | |
| Open | 63 possible improvements and a list of avoidable casts, each with owner and approval: [PERFORMANCE_REVIEW.md](tools/review_1221/PERFORMANCE_REVIEW.md). Nothing changed. | |

### 21 December 2026 · Unreal Assistant · Shots on their own trace channel (Shot)

| Status | Measurement | Scope |
|---|---|---|
| Project setting · approved | One trace channel, Shot (`ECC_GameTraceChannel1`, default Block), and its answer in 11 engine presets, in `Config/DefaultEngine.ini`. Mustafa approved this one setting on 19 December 2026; no other project setting changed. Lines: [WEAPON_BASE.md, section 16](weapons/WEAPON_BASE.md#16-the-shot-channel-21-december-2026). | The editor reads it at start: one restart. |
| Measured · cost | One shot, ms on the game thread (median of 5 × 300 calls, the call taken off), Visibility and Shot by turns in one Play session: AMK-9 0.175 to 0.202 / 0.173 to 0.207; TYPE-69 0.087 to 0.111 / 0.110 to 0.122; SP-70 (8 pellets) 0.150 to 0.212 / 0.166 to 0.186; Leaper 0.013 to 0.016 / 0.015 to 0.017; Hornet pellets 0.180 to 0.219 / 0.145 to 0.203; slug 0.065 to 0.078 / 0.052 to 0.087. No cost of the channel can be read from it. | PIE, editor, `Lvl_Design_01`, one player. |
| Measured · no new work | No new tick, no new trace: the 8 shot and preview traces changed channel only; 4 nodes added (knock-down 2, the Leaper's gunner 1, and none per frame: they run once at a knock-down, a rise and Begin Play). 7,583 shapes answer Shot as they answer Visibility, except the Leaper's 8 legs and shield. | Read from the saved assets and five levels. |
| Rule kept | Sight and aim (`BPC_Vision`, `BP_SeeThrough`, the cursor ray, the vehicles' aim) stay on Visibility. A new part with its own collision answers ("Custom") must set its Shot answer itself. | |

### 21 December 2026 · Unreal Assistant · The aim elbow knob (BPC_ConscriptRun)

| Status | Measurement | Scope |
|---|---|---|
| Not measured · cost | No new tick and no new AnimGraph node. With `AimElbowDropDeg` at 0 (the default): one function call and one comparison a frame for a soldier who aims a weapon that is not a TYPE-69. Away from 0: two more values written a frame; the trigonometry runs only when the value changes. Not timed, not run with 48. | [AIM_ELBOW.md](Characters/Soviets/AIM_ELBOW.md) |
| Measured · behaviour | At 0 the right arm's bones match the pose from before the change to 0.001 cm. The rifle moves 0.006 cm at most at any value. | PIE, one played conscript, AMK-9, aiming level. |

### 21 December 2026 · Unreal Assistant · The test loadout (three guns on the played soldier)

| Status | Measurement | Scope |
|---|---|---|
| Measured · who pays | Only the soldier a local human player controls gets the extra guns. 48 soldiers in the Gym: 51 weapon actors, one each, two more on the played one, one display gun with no soldier. Exactly one soldier owns more than one gun, also after four take-overs. | PIE, `Lvl_Design_01`, 33 temporary soldiers added. [WEAPON_BASE.md, section 15](weapons/WEAPON_BASE.md#15-the-test-loadout-and-the-weapon-swap) |
| Measured · ticks | 9 ticks on the played conscript with the AMK-9, before, with the loadout off and with it on. A put-away gun: actor tick off, no part ticking, no timer of its four running, no sound playing, hidden, no collision, attached to nothing. | After each of 30 swaps and at rest. |
| Not resolved · time | The frame's tick time with the loadout off and on by turns in one session lay between 4.4 and 5.9 ms and fell by 1 ms during the minute by itself; no difference between on and off can be read from it. | Two separate sessions differed by 30 % in everything, the editor's own interface included: do not compare across sessions. |
| Rule kept | The loadout is a testing tool behind `bTestLoadout`. It is not the game's loadout and nothing of it replicates. | |

### 21 December 2026 · Unreal Assistant · Two showcase gyms (Bends and Curves on a plaza)

| Status | Measurement | Scope |
|---|---|---|
| Counted · not measured | Each gym +2,231 static actors. 1,371 floor tiles: one mesh, one material, CustomDepth off. 110 viaduct and track pieces: CustomDepth on, stencil 4, as in their source levels. 750 Klinker copies (the district and the Bends again, 120 m and 64 m east): the same settings as the pieces they copy. No tick, no lights, no new mesh or material. Day gym 691 → 2,922 actors, dusk 712 → 2,943. No draw-call or frame-time numbers taken. | `L_Gruender_District`, `L_Gruender_District_Dusk` only: showcase levels, not the Map 01 baseline. [SHOWCASE_GYMS.md](LevelDesign/SHOWCASE_GYMS.md) |

### 21 December 2026 · Unreal Assistant · The SP-70 shotgun (stage 3 of the weapon parent)

| Status | Measurement | Scope |
|---|---|---|
| Measured · one shot | SP-70, 8 pellets: 0.176 ms into the open (0.163 to 0.201), 0.240 ms at a target 5 m away (0.203 to 0.264). TYPE-69, 1 pellet, the same code: 0.060 ms (its own code on 19 December: 0.066 ms). One wall check a shot, one trace a pellet, one damage call for each thing hit. | PIE in the editor, one weapon, median of 5 × 300 timed calls with the call's own time taken off. Not a packaged game. [WEAPON_SP70.md](weapons/WEAPON_SP70.md) |
| Measured · idle | Nothing ticks: the weapon's tick off, no part's tick on, no tracer or hit mark shown. The reload clock ticks only from a reload's start to Ready, as before. | One SP-70, one TYPE-69, one AMK-9 in Play. |
| Measured · parts | An SP-70 holds 17 static mesh parts (a rifle 3): one tracer and one hit mark for each pellet, made once at Begin Play, hidden until a shot shows them. A shot makes no object. | 14 more parts for each SP-70 in the match. |
| Estimate · eight shotguns | Each fires once in 0.9 s: 2.1 ms in a second, 0.04 ms a frame at 60. The worst frame, all eight in the same frame: 1.4 to 1.9 ms, against the proposed 2 ms reserve for combat, effects, vehicles and building changes together. | Arithmetic from one weapon's time. Eight were not fired together. |
| Not measured | Drawing eight tracers for 0.08 s on the graphics card; what a hit soldier's own Blueprint costs; 48 soldiers; a networked match. | |

### 21 December 2026 · Unreal Assistant · The body's turn speed (BPC_ConscriptRun)

| Status | Measurement | Scope |
|---|---|---|
| Measured · behaviour | Body within 5° of the actor after a 90° / 180° cursor flick, conscript with the AMK-9: standing 0.85 / 1.49 s → 0.10 / 0.20 s; aiming 0.89 / 1.52 s → 0.09 / 0.13 s; running and aiming never → 0.07 / 0.15 s. The mesh stays on the capsule (0.0 cm). `bUseLegacyTurnClamp` restores the old numbers. | `Lvl_Design_01`, PIE, one played soldier, 23 ms frames. [TURN_SPEED.md](Characters/Soviets/TURN_SPEED.md) |
| Not measured · cost | No new tick, timer or service; the order movement → run component → animation is unchanged. Four more small Blueprint calls per frame for each soldier the component drives (six while a sideways start runs). Not timed, and not run with 48 soldiers. | The component's own cost before: the table further down (0.79 ms for 48). |
| Look · open | With the new turning a soldier does not step when turning on the spot and the planted boot is not held during a turn. Mustafa's to judge; the legacy switch shows the old look. | No captures. |

### 20 December 2026 · Unreal Assistant · The weapon parent (stage 1)

| Status | Measurement | Scope |
|---|---|---|
| Measured · ticks | Unchanged. With 17 weapons on 16 soldiers, all idle and one played: 1 weapon tick enabled (the played AMK-9's, as before), 0 of 25 clocks; `dumpticks` 103 of 259 tick functions enabled, before and after. One ammo readout, one reload bar and one aim line after switching the played soldier five times. | `Lvl_Design_01`, PIE, local authority. [WEAPON_BASE.md, section 6](weapons/WEAPON_BASE.md#6-nothing-changed-before-and-after) |
| Measured · behaviour | No new tick, service or pass. The weapons stopped binding input: the soldier sends the keys, so the TYPE-69 and SP-70 lose their own `EnhancedInputComponent` on the local player's weapon. The parent's **DecideShot**/**ShowShot** split is the boundary for server-side fire later; nothing is replicated. | The shot's cost was not timed again: the same nodes run in the same order (TYPE-69: 0.066 ms a shot, 19 December) |
| Measured · the clean-up, 22:25 | Ticks and services unchanged: 1 weapon tick enabled with all idle, 0 of 25 clocks, one readout, one bar and one aim line after each of five possessions. No new tick, timer or pass. The parent's graphs name 5 other game assets instead of 8 (`ABP_Soldier_Rifle`, `BPC_ConscriptRun` and the camera component are no longer referenced by it); the weapons hold no cast. Seven questions are pure functions; each is read once where it is used, none inside a loop. | `Lvl_Design_01`, PIE, local authority. Load time and memory were not measured. [WEAPON_BASE.md, section 12](weapons/WEAPON_BASE.md#12-the-clean-up-after-stage-1) |
| Measured · stage 2, 23:35 | Ticks and services unchanged: 1 weapon tick enabled with all idle, 0 of 25 clocks, one readout, one bar, one aim line. A weapon reads its row of `DT_Weapons` once, at Begin Play (one table look-up per weapon made); no look-up per shot or per frame. A number is then a member of a struct on the weapon, where it was a field of a data asset. The muzzle flash slot, when a weapon has one, plays from the engine's pool of effect parts (`SpawnSystemAttached`, pooling AutoRelease): no part made per shot once the pool is warm. No weapon has one, so today this costs one validity check per shot. | `Lvl_Design_01`, PIE, local authority. The shot's cost was not timed again; load time and memory were not measured. [WEAPON_BASE.md, section 13](weapons/WEAPON_BASE.md#13-stage-2-one-table-enums-and-slots) |
| Open | The shotgun's cost (stage 3) and the 48-client check. | |

### 20 December 2026 · Astra · Industrial brickwork

[Matched placement counts and Play checks](file:///D:/ChetGTP/outputs/Environment/Gruenderzeit/Viaduct/Checks/Industrial.json). Scaling the upper bay to 0.9 also compressed the bricks. A dedicated 360 cm bay at scale 1 replaces four placements per map. One extra distinct mesh per affected live level, 123,215 bytes on disk for the new package. No change in placed LOD0 triangles, material slots or convex hulls. Works stays at 92,684 / 106 / 393 and District at 210,164 / 733 / 1,443, counting static SM_Kit actors. No new ticks or shader passes. Each of six local Play runs passed 19,984 rail sweeps. The separate ViaductProof preview gained 480 triangles by adopting the four current roof placements. No new frame-time or network measurements.

### 20 December 2026 · Astra · Installed Gründerzeit contact ink and placement delta

| Check | Result | Scope |
|---|---|---|
| [Contact isolation](file:///D:/ChetGTP/outputs/Environment/Gruenderzeit/District/Polish/AUDIT.md) | Dynamic shadows off left the marks. Isolating the hatch dropped dark coverage at the same camera from 38,364 to 356 pixels. Installed value 402. | Use the map-local comic branch at weight 1. Environment hatch ramps from 0 to 1 across 1,200–1,900 cm of view depth. Same scene samples and pass count. Recheck the branch if Core changes. |
| [Readback and ticks](file:///D:/ChetGTP/outputs/Environment/Gruenderzeit/District/Polish/Checks/live_audit.json) | District +7,920 placed LOD0 tris, six mesh slot instances, six stencil writers, two text components. Works +7,016 and four slots. Bends +352. No tick additions. | All nine maps reopened. Four District, two Works, two Bends and one Curves. No new replication, RT, WPO, VSM or project settings. |
| [CSV median and p95](file:///D:/ChetGTP/outputs/Environment/Gruenderzeit/District/Polish/Cost.json) | Spawn GT 7.767 → 7.906 ms, GPU 6.873 → 6.867 ms. Arch GT 7.906 → 8.107 ms, GPU 6.521 → 6.492 ms. Median RHI calls 758 → 767 and 494 → 498. | Klinker dusk PIE, D3D12 1080p 100%, local pawn, matched cameras, one before and one after run, central 200 of 220 samples per view. Frame p95 30.018 → 29.507 and 29.778 → 29.723 ms. Editor workload only. No 48-client certification or budget change. |

### 20 December 2026 · Astra · Run 20 animation installation

| Check | Result | Scope |
| --- | --- | --- |
| [Installed character](Characters/Soviets/CONSCRIPT.md) | 479 morphs, up from 444. Mesh 189,659,198 editor bytes. Peak 14 active weights above 1e−8 over these routes. | Component still follows movement and precedes animation. No new tick service. |
| [Rebuild](file:///D:/ChetGTP/outputs/Character/The%20Soviets/Conscript/Current/Checks/Rebuilt.json) and [live](file:///D:/ChetGTP/outputs/Character/The%20Soviets/Conscript/Current/Checks/Live.json) | 17 routes and 4,681 poses each. Eight enabled ConscriptRun instances in each scripted map census, including placed actors. | Lvl_Design_01, single controlled pawn, 60 Hz, matched comparison camera at 1080p. [Launch, census and startup issues](file:///D:/ChetGTP/outputs/Character/The%20Soviets/Conscript/Current/Checks/Process.json) |

The former hover at the handoff and early foot release required transition-specific timing. This installation preserves the tested pose and supports native cover. The replay is a correctness test. No new trace, CSV, frame-time claim, crowd approval, threading or network claim. Reprofile before reusing prior cost estimates.

### 20 December 2026 · Astra · Stage 1 original against original

**3 dense and 3 spread repeats.** Historical Run 12 AMK-9, packaged Development Win64, fixed input, `-mimalloc`, 60 real seconds warm-up and 180 measured. Local authorities. The TYPE-69 merge and Run 16 were already on disk and were kept separate. The laptop was on mains with Balanced power and varying clocks. The graphics driver reported software thermal slowdown during the single 1440p control. A roughly 1 ms win remains unresolved. [Results with clock and temperature samples](file:///D:/ChetGTP/outputs/Performance/Stage1_2026-12-20/Report.md) · [Inspect the runs](file:///D:/ChetGTP/outputs/Performance/Stage1_2026-12-20/Review.html) · [Version and ownership guide](file:///D:/ChetGTP/outputs/Docs/Optimization/README.md)

Milliseconds, median / p95 / p99. The central value of each percentile across original runs is followed by its full max−min range. These are measurements against the proposed budget.

| Scene | Game thread | GT repeat range | Whole frame | Frame repeat range |
|---|---|---|---|---|
| 48 in fitted carry | 9.632 / 13.942 / 16.500 | 0.941 / 3.053 / 5.795 | 9.724 / 14.979 / 41.583 | 1.227 / 5.833 / 52.780 |
| 12 visible and 36 outside | 7.659 / 11.121 / 13.132 | 2.145 / 3.061 / 4.985 | 7.695 / 11.490 / 18.437 | 2.151 / 3.162 / 5.076 |

| Status | New evidence | Limit |
|---|---|---|
| Verified trigger and workaround · shutdown | UE 5.9.0 CL 61469031 returned 777003 after CSV shutdown. [Game](file:///D:/ChetGTP/outputs/Performance/Stage1_2026-12-20/Fault/G14_stack.txt) and [stock Blank](file:///D:/ChetGTP/outputs/Performance/Stage1_2026-12-20/Fault/S07_stack.txt) hit an access violation in the same CSV worker TLS cleanup. [Binned2](file:///D:/ChetGTP/outputs/Performance/Stage1_2026-12-20/Fault/G25_stack.txt) also reproduced. | [Both clean launch paths](file:///D:/ChetGTP/outputs/Performance/Stage1_2026-12-20/Fault/README.md) are process only. Keep one allocator. No production or engine change. |
| Observed · A/A | The new 1080p rows supersede use of the short historical captures as a noise estimate. A 1440p diagnostic is separate. Prior proxy tails and 34 → 3 slow frames are observations. | No candidate comparison or network sign-off in this stage. |
| Estimate · visibility | Fixed-step GT differences per extra authority soldier were +0.1487 ms on screen and +0.1065 ms outside. Compare twelve with one, then the spread with twelve. | Single auxiliary controls, shared workload. No owner, proxy or server attribution. |
| Open · cutaway | Earlier [Gym transitions](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/swap.json) recorded 418 slot writes, 9.47 / 13.04 ms. The existing SeeThrough registration does not restrict SetSwap by house. | First and later walks and teleports still need matched end-state checks. No change or new gain claimed. |

### 20 December 2026 · Astra · Klinker dusk

The [fourth district example](Astra/Placement_Guides/GruenderDistrict/Report.md#klinker-at-dusk) keeps the 646 kit actors, 322 kit stencil-4 participants, 21 point lights, four directional lights and post process from Quarter dusk. Only 264 Element 0 assignments differ. Live Play found zero enabled actor or mesh ticks on the kit and dressing. No new passes, runtime systems or change to existing maps. No frame-time comparison or 48-client certification. The earlier baseline and budget remain unchanged.

### 20 December 2026 · Astra · Combined district examples

The [three new district levels](Astra/Placement_Guides/GruenderDistrict/index.html) each use 646 static kit actors with 202,444 LOD0 triangles, 729 sections and 1,443 convex hulls before culling and batching. Of those actors, 322 use stencil 4 and 324 road and paving surfaces have CustomDepth off. Planting and grates add 43,213 LOD0 triangles, 25 stencil-3 actors and two stencil-4 actors. Four separate contact wire splines and a ground surround sit outside those counts. The dusk example adds 21 movable shadow-casting point lights. Profile that setup before using it at match density.

The [live Play checks](Astra/Placement_Guides/GruenderDistrict/Report.md#verification-on-20-december-2026) found no enabled actor or mesh ticks on the kit or dressing. No new shader pass, gameplay systems, project defaults or changes to existing levels. The dusk map uses a local instance of the current grade. No change to measured baselines or budgets. GPU, game-thread and 48-client frame times remain unmeasured for these examples.

### 20 December 2026 · Astra · Phase 3 works and ground rail examples

[Two Works levels and one ground curve level](Astra/Placement_Guides/Viaduct/Works/index.html) reuse the default pawn, grade and renderer. Each Works example has 85 static kit actors, 85,668 LOD0 triangles, 102 sections and 393 hulls. Curves has 43 actors, 46,396 triangles, 43 sections and 267 hulls. All kit actors use stencil 4. Live Play found zero enabled actor or mesh ticks on these pieces. No new pass, game service or existing map density change. Counts are before culling and batching. Frame timings and 48-client acceptance remain open. No benchmark or budget revision. [Play views, command lines, log checks, two startup conditions and recovery](Astra/Placement_Guides/Viaduct/Works/Report.md)

### 19 December 2026 · Astra · Curved viaduct example levels

Only the two new [assembly maps](Astra/Placement_Guides/Viaduct/index.html) use the bridge. Each adds 67 static mesh actors, 88,496 LOD0 triangles, 865 convex shapes and 67 stencil-4 participants before culling. In live Play the 67 actors and their mesh components had **zero enabled ticks** on both maps. The 15 Klinker overrides use the same positions and geometry. No added shader pass or player logic. These counts do not measure draws or frame cost. [Existing maps and settings](file:///D:/ChetGTP/outputs/Environment/ViaductInd/Installation/protection.json) retained their hashes. No change to the measured benchmark workload, no fresh frame timings and no 48-player certification. [Arguments, Play views, log checks, two startup conditions and recovery](file:///D:/ChetGTP/outputs/Environment/ViaductInd/Installation/Report.md)

### 19 December 2026 · Astra · Conscript B final support

| Check | Before → installed pair | Scope |
|---|---|---|
| B lateral stop, sole displacement at 205→206 | 1.37534 cm → under 0.001 cm | Median of 40 material points in isolated Play. Historical Run 16 result. |
| Tick census, matched course | 45 → 45 enabled of 58 | Original Run 16 proof and corrected pair. No new ticking service. The existing component follows movement and drives the fitted branch before mesh evaluation. |
| Current Gym, actual player camera | 13 Play routes on a current copy and live | Historical Run 16 test. Retired after Run 20 installation. |

The visual correction ended before weight transfer. Extend the support, hold it through the loaded restart and release in flight. Compare the longer standing stop separately. The shared Blueprint adds fitted pose work. No cadence, budget, significance, LOD, renderer or gameplay setting changed. The 60 Hz replay measures motion. No new variable-rate performance trace, worker-thread analysis, CSV timing, network or 48-player sign-off. Earlier timing tables remain historical. [Current scope and rollback](Characters/Soviets/CONSCRIPT.md).

### 19 December 2026 · Astra · Installed local player services

| Evidence | Before → installed | Interpretation |
|---|---|---|
| Saved-project Play · 48 local characters | 650 → 225 enabled ticks. Seven presentation groups went from 48 to 1 each. Idle handling clocks went from 96 to 0. All 48 movement → carry → mesh chains remained active. | A single valid local human controller owns the view. The AMK-9 checks active actions for seat cancellation. The TYPE-69 retains its own aim input. |
| [First pair](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Performance/Saved01/summary.json) · original first | GT median 21.91 → 15.62 ms, p95 31.33 → 26.36 ms. Frame p99 35.59 → 31.12 ms. Over 20 ms 282 → 65 of 430. GPU p95 9.35 → 9.71 ms. | Variable-step editor Play at 1920 × 1080 Epic, 100%, DX12 SM6. Local player with 47 moving AI. Includes editor and Python input. |
| [Reverse pair](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Performance/Saved02/summary.json) · installed first | GT median 24.09 → 15.87 ms, p95 32.94 → 21.37 ms. Frame p99 40.00 → 23.54 ms. Over 20 ms 385 → 40 of 430. GPU p95 9.74 → 10.21 ms. | Both pairs improved median GT and missed the GT and frame budgets. Movement phase and machine load vary. Separate 48-connection certification remains open. |
| [Gameplay verification](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/comparison.json) | 166 checks passed. The two HUD pairs on switching to the TYPE-69 became one. Both weapons retained shot and reload behavior. All 217 poses, 1,736 socket positions and 29 camera samples matched at recorded precision. | Fixed-step tests on exact saved copies. No audio output or physical input. The short proxy runs below do not establish a regression. [Installation report](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Report.md) |

### 19 December 2026 · Unreal Assistant · The TYPE-69, a new weapon class

| Status | Measurement | Scope |
|---|---|---|
| Measured · one weapon in PIE | One shot (two traces, damage, tracer, hit mark, sound) 0.066 ms GT, timed over 200 shots less the Python call. While one TYPE-69 fired a magazine, the timers' line of `stat dumpave` rose from 0.006 to 0.133 ms a frame (stats on, editor at 35 to 40 fps): the upper bound. | `Lvl_Design_01`, one played soldier. [WEAPON_TYPE69.md](weapons/WEAPON_TYPE69.md) section 11 |
| Measured · ticks | Not firing and not aiming: no tick (the actor's tick is off at start; its `ReloadClock` ticks only from a reload's start to Ready). While its local player aims: its tick works out the aim and the arm pitch (not timed). Input, the ammo readout and the reload bar exist only for the locally controlled, player-controlled holder. | At the original TYPE-69 measurement every rifle ran **FindShotTarget**. After the ownership merge the local view drives that work and its HUD |
| Estimate, not measured | 8 TYPE-69s firing at once: about 0.12 ms a frame at 60 fps from the per-shot cost, about 1 ms from the timers' upper bound. | No crowd test was run |
| Measured · audio | At most 9 of one TYPE-69's shots play at once (`ShotVoiceCount`, audio components used in turn); all gunshots stay under `CON_Gunshot` (12). | 36 started for 36 shots in a held magazine |
| Open | Network: nothing is replicated. A shot decided by the server needs server-side trigger and fire clock, the spread stream's seed from the server, and the shot split into deciding and showing. | WEAPON_TYPE69.md section 12 |

### 19 December 2026 · Astra · Isolated ownership fix

| Status | Measurement | Scope |
|---|---|---|
| Verified in test copy | 554 → 176 enabled ticks on the client. One camera, listener, aim line, vision update and HUD pair. Only movement, carry and mesh tick on each of 47 proxies. | One packaged local client connected to an editor server with 47 moving AI pawns. All three C trials had clean host and client script guards. The original host warned on missing camera access. |
| Measured · presentation | Vision, listener, camera and aim line fell from 1.243 to 0.180 ms combined median GT work, saving 1.063 ms. Movement and animation remain the largest measured work. | [Insights pair](file:///D:/ChetGTP/outputs/Performance/GT48/Insights/comparison.json) on the local authority fixture. Client proxy p99 worsened in the separate [network test](file:///D:/ChetGTP/outputs/Performance/GT48/Network_tails.json). Keep the release blocked. |
| Diagnostic · one connection | Median client GT 11.24 → 9.71 ms. Client GT p95 14.31 → 16.49 ms. Frame p99 16.21 → 20.20 ms. Frames over 20 ms 0 → 17 of 1,800. | Server and client shared one laptop. The original fails ownership checks. The moving fixture injects input and is excluded from delivery to live Content. |
| Diagnostic · local authority | 603 → 225 ticks. GT median 11.30 → 10.60 ms, p95 15.52 → 13.47 ms. Frame p99 22.23 → 17.59 ms. Over 20 ms on 34 → 3 of 1,800 frames. | Three alternating runs per build. TickActors median fell 0.37–1.10 ms in each pair. The 9 ms GT and 16.67 ms frame thresholds still fail. |
| Verified in recorded poses | 106 pawn pairs matched at recorded precision including the measured sockets. Shot target, muzzle, tracer impact and six reload events matched. 57 Gym checks passed with cutaway restoration and Hornet dismount. | Same camera and fixed world step. Mean absolute RGB delta 0.1635/255 versus 0.1633/255 in a control repeat. No rendering, animation or art option changed. Audio disabled. |
| Rejected or open | Early build B lost the local view during network join. Use a valid local PlayerController and local pawn instead of depending on PlayerState at possession. Validate rendered camera, local widget ownership and line as well as actor counts. | Stock packaged shutdown code 777003 reproduced. Both sides used `-mimalloc` for diagnostic processes only. No project allocator switch. 48-client acceptance remains open. See the 20 December shutdown investigation above. |

Values are medians of run percentiles over 600 frames per trial at 1920 × 1080 Epic, 100%, DX12 SM6. Retain the earlier measurements as historical controls. [Trial matrix](file:///D:/ChetGTP/outputs/Performance/GT48/Measured.json) · [Frame comparison](file:///D:/ChetGTP/outputs/Performance/GT48/Review.html) · [Reproduction, rejected runs and next gates](file:///D:/ChetGTP/outputs/Performance/GT48/Report.md) · [Protected packages](file:///D:/ChetGTP/outputs/Performance/GT48/Protection.json). Never use a single connection as proof of the required 3 × 16 test.

### Ranked game-thread work

The rank below uses standalone, the exit-0 comparison without allocation or verbose Blueprint instrumentation. [standSoloRepeat](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standSoloRepeat_gt.json) · [standIdleRepeat](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standIdleRepeat_gt.json) · [standMoveRepeat](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standMoveRepeat_gt.json). The packaged CPU diagnostic independently ranks movement, other animation and task dispatch first when moving. Standalone explicit waits were 14.48 / 10.27 / 7.79 ms at the median for solo / idle / moving. These are elapsed wait scopes, excluded from the work ranking. Separate the engine’s CSV game-thread work from the full frame. Do not count waited render time twice.

| Game-thread family | Solo | 48 idle | 48 moving | Idle Δ50/47 | Move Δ50/47 | Move Δ95/47 |
| --- | --- | --- | --- | --- | --- | --- |
| CharacterMovement | 0.11 / 0.15 | 1.44 / 1.99 | 4.31 / 6.58 | 0.028 | 0.089 | 0.137 |
| Other animation / mesh | 0.16 / 0.21 | 3.21 / 4.18 | 3.10 / 4.30 | 0.065 | 0.063 | 0.087 |
| Task dispatch | 0.20 / 0.27 | 2.11 / 2.79 | 2.38 / 3.55 | 0.041 | 0.046 | 0.070 |
| World update | 0.23 / 0.31 | 1.00 / 1.25 | 1.00 / 1.29 | 0.016 | 0.016 | 0.021 |
| Tick / tasks | 0.54 / 0.70 | 0.85 / 1.08 | 0.85 / 1.10 | 0.006 | 0.006 | 0.008 |
| Scene / render submit | 0.47 / 0.61 | 0.66 / 0.87 | 0.73 / 1.06 | 0.004 | 0.006 | 0.010 |
| BPC_ConscriptRun | 0.04 / 0.06 | 0.85 / 1.17 | 0.62 / 1.10 | 0.017 | 0.012 | 0.022 |
| ABP_Soldier_Rifle | 0.04 / 0.06 | 0.56 / 0.79 | 0.60 / 0.95 | 0.011 | 0.012 | 0.019 |
| BPC_Vision | 0.03 / 0.04 | 0.49 / 0.70 | 0.45 / 0.75 | 0.010 | 0.009 | 0.015 |
| CSV profiler | 0.46 / 0.58 | 0.39 / 0.54 | 0.45 / 0.57 | -0.001 | -0.000 | -0.000 |
| BPC_AudioListener | 0.02 / 0.02 | 0.33 / 0.50 | 0.36 / 0.60 | 0.007 | 0.007 | 0.012 |
| BP_Weapon_AMK9 | 0.05 / 0.06 | 0.39 / 0.57 | 0.28 / 0.46 | 0.007 | 0.005 | 0.009 |

**Interpretation.** Families partition the self time of each measured scope using the labelled class or enclosing work. Explicit waits and unscoped gaps are reported separately in the machine-readable files. Dispatch and World update include residual and unlabelled work. They are investigation areas, not entirely removable overhead. The CSV profiler is instrumentation. Percentiles do not sum. For each family, Δ50/47 is (crowd median − solo median) / 47. Δ95 is the difference of p95 values, not the p95 of paired actors. The [marginal ledger](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standSoloRepeat_groups_marginals.csv) also shows the 48× extrapolation and the steady-to-moving difference per actor. Actual total time is in the three measured columns.

| Inclusive per frame · median / p95 × calls | solo | 48 stationary | 48 moving |
| --- | --- | --- | --- |
| `UCharacterMovementComponent_TickComponent` | 0.1128 / 0.1515 × 1 | 1.4305 / 1.9763 × 48 | 4.2998 / 6.5614 × 48 |
| `USkeletalMeshComponent_CompleteParallelAnimationEvaluation` | 0.1031 / 0.1430 × 1 | 2.4792 / 3.2585 × 48 | 2.3700 / 3.2679 × 48 |
| `USkeletalMeshComponent_TickAnimation` | 0.0496 / 0.0675 × 1 | 0.6154 / 0.8609 × 48 | 0.6591 / 1.0220 × 48 |
| `BlueprintUpdateAnimation` | 0.0139 / 0.0188 × 1 | 0.3002 / 0.4541 × 48 | 0.3048 / 0.5295 × 48 |
| `ExecuteUbergraph_ABP_Soldier_Rifle` | 0.0120 / 0.0160 × 1 | 0.2652 / 0.3975 × 48 | 0.2689 / 0.4710 × 48 |
| `ExecuteUbergraph_BPC_ConscriptRun` | 0.0374 / 0.0515 × 1 | 0.7853 / 1.1004 × 48 | 0.5638 / 1.0072 × 48 |
| `DriveRun` | 0.0158 / 0.0213 × 1 | 0.3390 / 0.4893 × 48 | 0.1638 / 0.2979 × 9 |
| `FollowStep` | — | — | 0.0717 / 0.1211 × 9 |
| `ExecuteUbergraph_BP_ThirdPersonCharacter` | 0.0114 / 0.0151 × 1 | 0.1781 / 0.2572 × 48 | 0.1084 / 0.1694 × 48 |
| `GetActorOfClass` | — | 0.0059 / 0.0081 × 1 | — |
| `AimTrace` | — | — | — |
| `UpdateVision` | 0.0219 / 0.0282 × 1 | 0.3201 / 0.4672 × 48 | 0.3004 / 0.5276 × 48 |
| `ExecuteUbergraph_BPC_ShambleFollowCamera` | 0.0748 / 0.1011 × 1 | 0.1941 / 0.2928 × 48 | 0.1908 / 0.3172 × 48 |
| `ExecuteUbergraph_BPC_AudioListener` | 0.0149 / 0.0199 × 1 | 0.2731 / 0.4098 × 48 | 0.3037 / 0.4992 × 48 |
| `ExecuteUbergraph_BP_Weapon_AMK9` | 0.0255 / 0.0313 × 1 | 0.2804 / 0.3993 × 48 | 0.1935 / 0.3167 × 48 |
| `FindShotTarget` | 0.0103 / 0.0134 × 1 | 0.1129 / 0.1584 × 48 | 0.0419 / 0.0661 × 48 |
| `ExecuteUbergraph_BP_AimLine` | 0.0130 / 0.0177 × 1 | 0.1644 / 0.2630 × 48 | 0.1599 / 0.2893 × 48 |
| `ExecuteUbergraph_BP_SyntheticInput` | — | — | 0.1282 / 0.1999 × 1 |
| `GameThreadWaitForTask` | 14.1663 / 21.9229 × 1 | 10.0892 / 19.2211 × 1 | 7.5405 / 14.4405 × 1 |
| `UpdateCoreCsvStats_BeginFrame` | 0.4602 / 0.5799 × 1 | 0.3902 / 0.5448 × 1 | 0.4487 / 0.5712 × 1 |

These are **nested** timer totals per frame, followed by median call counts. They overlap the family table and each other. A dash means no independently resolved timer. For matching names, the parser uses the outermost same-name scope on a stack. Tiny events can round to zero width. The effective cost of one curve, one character’s skinning, or a single VSM page cannot be reconstructed by dividing scene totals. Direct sample counts, controls and attribution limits follow.

### Findings and disposition

| Status | Observation | Next decision |
|---|---|---|
| Open · transition hitch | [Ten transitions](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/swap.json) between House B (5240, 5760) and outdoors (5000, 4600). `SetSwap` called `SetMaterial` **418 times per transition**. Swap 9.47 / 13.04 ms, maximum 13.49. The ten affected Game frames took 36.98 / 45.09 ms. | Prioritise a per-building dirty list with reversible material state. Measure first crossing separately. The test teleported between points. Other work contributed to these frames. 418 calls are not 418 unique meshes. |
| Open · movement | Standalone moving CMC was **4.30 / 6.56 ms** across 48, idle 1.43 / 1.98. The synthetic input graph added 0.128 / 0.200 ms. | Keep walkability and authoritative movement. Compare true proxies before changing movement code. |
| Open · animation | Parallel completion on GT was **2.48 / 3.26** idle and **2.37 / 3.27** moving. Worker evaluation was active. URO was off on the measured components despite global a.URO.Enable = 1. | Compare completion, bone finalisation, mesh switching and worker work. Cache repeated inputs before considering visible cadence changes. |
| Open · role leakage | Enabled ticks rose from **38 to 602**. Each of the 47 additional pawns contributed 12, including an AI controller and two handling clocks. Cameras, listeners, Vision, carry, weapon and aim-line ticks all reached 48. | Gate the presentation work first. The controller and CMC overhead of placed AI copies differs from actual proxies. |
| Open · visibility | In the separate [32-dummy run](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pieEnemies_gt.json), `CanSee` ran 32 times per frame. `UpdateVision` was 0.397 / 0.762 ms for one viewer, including 0.222 / 0.475 ms in `CanSee`. | Test 48 × 32 = 1,536 viewer/opponent pairs before cone and occlusion. Do not multiply a local visual update into a server estimate. |
| Open · scene | [Gym](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pieGym.json) contained a Hornet, a Leaper, 12 targets and a SeeThrough actor. Idle BP families measured 0.043 / 0.071 and 0.136 / 0.268 ms respectively. The [Map 01 run](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pieMap.json) had no corresponding cutaway or vehicles. | Add a documented temporary fixture on each map for a future active test. Never attribute the Gym swap measurement to Map 01. |
| Open · renderer | The packaged full capture used **3.031 → 145.488 MiB** of skin cache from solo to 48 idle. RTAS was **178.82 → 295.49 MiB** in the lighter CPU runs. | Test body RT separately. The earlier 201 MB estimate is not the measured saving here. |
| Historical · process health | The lighter packaged client repeatedly exited 777003. Named memory runs and standalone completed normally. | The 20 December stock control isolates CSV worker shutdown. A process workaround does not certify default allocator stability. |

### Why ownership comes first

| Window | GT median / p95 | GPU median / p95 | Frames |
| --- | --- | --- | --- |
| [pieRolesBase](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieRolesBase.csv) | 15.84 / 18.01 | 11.16 / 14.71 | 230 |
| [noLocal0Base](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/noLocal0Base.csv) | 15.11 / 17.69 | 11.79 / 15.88 | 230 |
| [restore0Base](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/restore0Base.csv) | 17.41 / 26.36 | 11.49 / 15.02 | 230 |
| [noLocal1Base](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/noLocal1Base.csv) | 15.43 / 17.74 | 11.51 / 13.20 | 230 |
| [restore1Base](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/restore1Base.csv) | 16.83 / 19.52 | 11.71 / 13.72 | 230 |
| [pieRoles](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/pieRoles.csv) | 17.19 / 19.25 | 11.90 / 13.30 | 145 |
| [noLocalComponents](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/noLocalComponents.csv) | 16.05 / 18.53 | 12.07 / 14.20 | 145 |
| [restored](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/csv/restored.csv) | 17.56 / 20.14 | 12.11 / 14.24 | 145 |

For each off interval, compare with the immediately preceding on interval. The median GT differences were **0.73 and 1.98 ms**. Against the mean of the bracketing on medians they were 1.52 and 1.69 ms. The second control had a high p95. This small, noisy stationary PIE test cannot guarantee a packaged gain. The later named A/B/A verified **48 → 1 → 48** `UpdateVision` calls with medians 0.428 → 0.024 → 0.438 ms. Only 47 each of camera, vision and listener ticks changed temporarily. The rifle, actor tick, movement and carry remained intact.

Only **one** ammo readout and **one** reload bar existed. All 48 weapons called `FindShotTarget`, but the trace inside it needs a valid aim point. The PIE player performed just one `GameplayStatics.GetActorOfClass` per frame in the stationary crowd (0.0055 / 0.0085 ms). There was no SeeThrough actor in the main map. In the Gym `AimTrace` was 0.142 / 0.225 ms inside and 0.029 / 0.059 outside. The inside run measured seven `GroundOf` calls at 0.064 / 0.092 ms total. Existing [vision logic](VISION.md) already caches the viewer lazily and tests dummy actors. There is no current per-connection server implementation.

### Render, animation workers and diagnostic controls

| Trace | RT work | RHI work | Submission work | Animation workers | Parallel evaluation | Control Rig |
| --- | --- | --- | --- | --- | --- | --- |
| [standSoloRepeat](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standSoloRepeat_offgt.json) | 6.06 / 7.37 | 4.55 / 5.35 | 3.51 / 4.43 | 0.39 / 0.52 | — | 0.27 / 0.35 |
| [standIdleRepeat](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standIdleRepeat_offgt.json) | 6.67 / 8.12 | 6.69 / 8.27 | 4.18 / 5.11 | 12.46 / 16.17 | — | 8.05 / 10.89 |
| [standMoveRepeat](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/standMoveRepeat_offgt.json) | 6.67 / 9.48 | 5.62 / 8.11 | 3.79 / 5.54 | 18.79 / 26.07 | — | 13.83 / 20.02 |
| [pkgSoloFull](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pkgSoloFull_offgt.json) | 14.28 / 18.83 | 7.41 / 10.44 | 7.24 / 10.43 | 0.77 / 1.18 | 0.77 / 1.18 | 0.50 / 0.83 |
| [pkgIdleFull](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pkgIdleFull_offgt.json) | 11.88 / 16.30 | 10.07 / 13.96 | 6.30 / 9.52 | 49.80 / 159.33 | 49.80 / 159.33 | 43.34 / 148.85 |
| [pkgMoveFull](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pkgMoveFull_offgt.json) | 10.96 / 14.59 | 8.47 / 10.71 | 5.92 / 7.52 | 90.51 / 212.81 | 90.51 / 212.81 | 78.72 / 194.28 |
| [pieSolo](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pieSolo_offgt.json) | 7.14 / 8.60 | 4.35 / 5.24 | 3.35 / 4.31 | 0.44 / 0.69 | 0.44 / 0.69 | 0.21 / 0.32 |
| [pieIdle](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pieIdle_offgt.json) | 8.76 / 14.53 | 7.25 / 12.19 | 4.61 / 6.70 | 15.62 / 23.36 | 15.62 / 23.36 | 7.23 / 11.58 |
| [pieMove](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pieMove_offgt.json) | 10.03 / 15.99 | 7.20 / 10.37 | 5.61 / 7.53 | 27.67 / 38.44 | 27.67 / 38.44 | 12.04 / 18.07 |

The RT, RHI and submission numbers are non-wait traced elapsed time clipped to the same Game frame intervals. Animation worker numbers are summed **thread-ms**, not critical-path delay. Parallel evaluation and Control Rig may nest. A dash marks an unavailable scope. The fuller named traces expose more timers and also cost more. The [detailed report](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/Findings.md) separates GPU, RT, RHI and worker families, including CustomDepth, Lumen, VSM, SkinCache, morphs and Chaos.

The [packaged stationary RHI snapshot](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/pkgIdleFull_resources.csv) shows one shared 38.217 MiB MorphData buffer for SKM_Conscript_Run. Multiplying that buffer by 48 would overstate the cost. The 48 fitted bodies contribute 2,001,024 triangles in one complete pass. The scene counter includes multiple passes. In the full packaged trace the median morph span on the graphics queue rose from 0.022 ms solo to 1.137 ms stationary. None of these measurements isolates one clip.

In Standalone the median render-thread VSM invalidation scope changed from 0.041 ms stationary to 0.040 ms moving. The graphics queue VSM span changed from 1.990 to 2.441 ms. These are elapsed scopes including possible queue stalls. Invalidated page counts require a separate capture.

| Bodies in RT · A on, B off | GT | GPU | Local MiB | Draws |
| --- | --- | --- | --- | --- |
| [rtA](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/rtA.png) | 23.01 / 27.99 | 10.75 / 22.25 | 6249 | 751.0 |
| [rtB](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/rtB.png) | 18.63 / 26.96 | 12.22 / 23.20 | 6119 | 757.0 |
| [rtA2](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/rtA2.png) | 21.98 / 31.41 | 21.65 / 40.03 | 6118 | 750.5 |

The temporary intervention changed **48 body flags only** and restored them. RTAS fell from 453.594 to 334.438 MiB and recovered to 453.594. The 119.156 MiB matches 48 fitted RTAS allocations of 2.4824 MiB each. The skin-cache counter remained 108.164 MiB in that PIE pass. Total VRAM did not return to its initial value on the same schedule. No reliable GPU saving was established. The [pixel comparison](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/data/rt_pixels.json) found 2.07% of pixels changing by over 10 code values in any channel A→B and 2.10% A→A. This controls for ordinary temporal noise without proving the images equivalent. Pose and temporal history still require a locked comparison.

## Hard 48-Player UE 5.9 Budgets

**Proposed acceptance limits.** Use these as stop conditions for a candidate. Mustafa has not signed off the performance targets or accepted any visual loss. Times are milliseconds of frame work. Never add parallel lanes. Evaluate the worst required scenario on the minimum laptop, on mains with a recorded power mode, after thermal steady state. Log the CPU, GPU, driver, RAM, VRAM and build. The test laptop's graphics card is a reference until Mustafa specifies the floor.

| Area | Proposed limit | How to count |
|---|---|---|
| Client wall time | p99 ≤16.67, zero frames >20 | Per complete warmed trial. Also publish cold startup and traversal hitches separately. Include stalls and misses. |
| Client threads | GT ≤9, RT ≤9, RHI ≤8 at p95 | Use engine counters and separate active/wait tracks. Report render pacing even if the scope mostly waits for GPU. |
| GPU | ≤11 p95 at 1920 × 1080 Epic, 100% | Reserve 5.67 ms to the frame boundary for spikes. Validate presentation in a window or fullscreen. |
| Dedicated server | ≤12 p95 active work, p99 within tick deadline | Start at 30 Hz. Record tick intervals, late ticks, visibility batches, movement, weapon validation and replication separately. |
| Character GT | ≤4.0 p95 incremental for 47 extra soldiers | ≤0.085 ms each averaged across the crowd. Within this, target movement ≤1.6 ms, animation and carry ≤1.8 ms, weapons and remaining roles ≤0.6 ms. Check the joint p95 independently. |
| Character ticks | One local camera, listener, aim line and HUD pair per local human. Zero remote presentation ticks. | Target ≤3 steady remote ticks per soldier for movement, mesh and state. No continuous hidden VFX or HUD polls. Log any required extra tick. |
| Geometry | One visible body section, ≤1 body and ≤1 weapon submission per view per applicable pass | Candidate LOD and bone limits below. Active garment targets ≤2 A or ≤3 B as a review trigger, never a hard runtime clamp. Preserve all approved corrections at LOD0. |
| Geometry passes | ≤2.01M body triangles per LOD0 pass, candidate ≤0.89M mixed. ≤650 RHI draws p95 on the crowd street, ≤900 in full combat | Include masked materials, attachments and every pass. Separate multipass scene primitives from source triangles. |
| CustomDepth and shadows | ≤96 extra depth draws over solo, ≤0.5 GPU ms for CustomDepth. VSM ≤1.5 GPU ms, RT invalidation submission ≤0.2 ms p95 | Count stencil users by class. No unrelated idle page churn. Record pages and timing after a cold reveal. |
| RT and skin | Added character RTAS ≤120 MiB. Skin cache ≤150 MiB in the idle reference. RTAS build target ≤1.25 GPU ms p95 | Track resident resource bytes and peak allocation separately. Keep ≥20% local GPU budget free. No cache overflow. |
| Ground | Two RVT pool capacities ≤120 MiB combined, reference residency ≤64 MiB after the same route. ≤5 added PCG base-pass draws, ≤0.25 ms steady GT | Use the same 2,419-instance area. No regeneration or traversal collision during steady play. Pool sharing can change residency. |
| HUD | ≤0.35 GT ms and ≤12 Slate UI draws p95 for the closed menu | Count the player view only. Record a separate open-menu pass. |
| Combat and world | Reserve ≥2 GT ms for combat, effects, vehicles and building transitions, within the 9 ms ceiling | Measure mixed fire, both vehicles, smoke and roof changes concurrently. Require zero Blueprint warnings and zero privacy failures. |

A/B success requires repeatable savings outside run-to-run variation, unchanged gameplay, zero new regressions and full-budget compliance. A faster isolated slice never certifies the whole game.

## Mandatory Engineering Rules for Future Chats

1. **Keep the approved look.** Never trade an approved look for a budget without showing both. Freeze the original, record its hashes, and show both at identical camera, pose, exposure, grade, resolution and displayed scale. Name the visible loss, measured gain and density. A visible change needs Mustafa’s decision even when it meets budget.
2. **Own the work.** Bind local services once per local human. Handle unpossess, controller changes, restart, seat transitions, travel and EndPlay. AI or authority alone cannot qualify a pawn for human UI. Keep validation separate from prediction and presentation.
3. **Account for every tick.** Document owner, frequency, prerequisites and stop condition. Default new services to events. No unguarded per-frame `GetActorOfClass`, retrying widget creation, per-pawn searches, broad polling or repeated global collections. Include a before/after `dumpticks` census. The synthetic input driver belongs only to diagnostics.
4. **Protect the pose.** Snapshot plain data on the correct thread. Preserve movement → carry → animation ordering. Verify worker execution and Fast Path. Preserve sockets, actions, fractional poses, hit bones and authoritative muzzle transforms before any cadence, visibility, compression, LOD or bone change.
5. **Treat visibility as authorisation.** Hidden actors still need gameplay collision and authoritative simulation. Filter state per connection, including dependent actors. Never use dormancy, distance or a render flag as proof of network secrecy. Test packet contents.
6. **Keep diagnostic switches scoped.** Log and restore values. Preserve the renderer, character stencil, foliage stencil 3, grade, virtual shadows and installed plugins until approval. Validate both asset flags and actual GPU passes. Avoid global WPO or RT changes to solve one asset’s cost.
7. **Preserve inspectability.** Keep tunables and gameplay events in named Blueprint categories for Mustafa. Any new C++, module, plugin, build target or project setting needs an explicit record. Keep disposable test assets outside live Content.
8. **Set detail levels for the game camera.** Judge a model by the version the game camera shows, and set its switch distances for that camera: the best one holds to about 60 m plus the model's radius. [How to work it out and check it](LevelDesign/DETAIL_LEVELS.md)


## Approved Architectural Decisions Log

| Date | Authority and scope | State |
|---|---|---|
| 22 Dec 2026 | Mustafa approved [the wooden chair prop install](prompts/2026-12-22_astra_chairs_live.md) | [Eleven assets and the Gym row](Astra/Placement_Guides/WoodenChairs/Installed.json). Simple Shot and Visibility blocked both intact backs. Wrecks ignore queries. Fable owns pickup and one-hit state. No budget or project setting changed. |
| 22 Dec 2026 | Mustafa approved [Stage 3](prompts/2026-12-22_astra_linden_stage3.md) for the five Gym finishes | Installed the [16 approved foliage packages](Astra/Placement_Guides/Linden/Installed.json) and one display row. Option B retained, trunk-only collision verified. No change to budgets, lighting or project defaults. |
| 20 Dec 2026 | Mustafa requested Run 20 installation | Installed six Conscript packages. Verified local transitions on both weapons. No change to evaluation frequency or crowd budgets. [Settings and recovery](Characters/Soviets/CONSCRIPT.md) |
| 20 Dec 2026 | Mustafa approved A · packaged shutdown failure | Private diagnosis and clean capture launches. CSV worker failure reproduced and process-only workarounds verified. |
| 20 Dec 2026 | Mustafa approved B · local-player ownership, tick lifetime and SeeThrough, including material swap | Isolated Blueprint-only, unchanged gameplay and picture. Historical candidate and installed merge remain distinct. Stage 2 pending. |
| 20 Dec 2026 | Mustafa approved C · movement investigation and animation data | Isolated Tier 2A and first Tier 2B proposal only. No visible change. Stage 3 pending. |
| 20 Dec 2026 | Approval by name only | No live game edits. The budgets remain proposed. No permission for excluded work or for preparing it on the side. |
| 20 Dec 2026 | Mustafa approved the first three district examples and requested Klinker at dusk | Added [a fourth standalone map](Astra/Placement_Guides/GruenderDistrict/index.html#klinker-dusk) with existing materials and unchanged lighting. |
| 20 Dec 2026 | Mustafa requested the remaining approved Phase 1 and 2 kits and all three phases together in both brick finishes | Added 46 [district packages](Astra/Placement_Guides/GruenderDistrict/Report.md) in separate examples. Retained all earlier content and settings. |
| 20 Dec 2026 | Mustafa requested the remainder of approved Phase 3 and both finishes | Added 34 [railway and factory packages](Astra/Placement_Guides/Viaduct/Works/Report.md), including the wall pieces needed by the factory. All existing maps and settings preserved. |
| 19 Dec 2026 | Mustafa approved both curved hands and requested installation | Two reusable [example levels and 25 supporting assets](Astra/Placement_Guides/Viaduct/Assets.md). Existing maps, renderer, game mode, performance limits and project defaults unchanged. |
| 19 Dec 2026 | Mustafa approved the Run 16 pair and B stop after Lore check-in | Installed two Blueprints. Preserve both combat services and AMK-9 defaults. Performance and network gates remain open. |
| 19 Dec 2026 | Mustafa explicitly approved installation, preserving the TYPE-69 and approved look, followed by cleanup after testing | Five existing Blueprints updated in place. Retired the separate candidate. No new native code, project settings or plugins. The release budget is unchanged. [Installation report](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Report.md) |
| 19 Dec 2026 | Earlier trial decision, superseded for this installation | [Candidate C](file:///D:/ChetGTP/outputs/Performance/GT48/Review.html) was initially held outside the game pending the full budget. |
| 19 Dec 2026 | Mustafa authorised profiling in a disposable copy, planning and these reference documents | Approved for this pass only. Live performance edits forbidden. |
| 19 Dec 2026 | Existing project is Blueprint-only, UE 5.9.0. Project entries are ModelingToolsEditorMode (Editor), GameplayStateTree, ControlRig, FullBodyIK and UnrealCanvas. | Recorded baseline. Plugin mounts from engine dependencies are separate. No newly enabled plugins. |
| 19 Dec 2026 | Existing DX12 SM6, SkinCache compile, ray tracing and project RT proxies, Substrate, Lumen GI and reflections, VSM, CustomDepth 3 | Retain. Per-mesh RT, shadow, WPO, silhouette, material and stencil changes deferred. |
| 19 Dec 2026 | Dedicated server rate, Iris, Significance policy, Animation Budget Allocator, URO, LODs, animation compression, code and config | Proposed only. No approval inferred from this document or the profiling prompt. |

### Owner decisions requested separately

The numbered list follows the 19 December report. Mustafa grants permission **by name**. The [20 December brief](prompts/2026-12-20_astra_48p_measurement.md) governs this pass. Earlier installs remain part of the recorded history. Nothing in this list grants a new live install.

1. **Ownership, tick lifetime and SeeThrough** — B approved in isolation. Review the existing C graphs, preserve the later TYPE-69 merge, and measure same-frame material changes per house. Require identical outcomes.
2. **Animation data and movement investigation** — C approved in isolation. Measure by role first. Only the first, pose-identical Blueprint data proposal in Tier 2B is in scope. Keep the movement and carry rules of each frozen version.
3. **Packaged shutdown failure** — A approved in isolation. Reproduction, cause and clean measurement launches only. No engine patch or persistent changes.
4. **LOD, compression, pose cadence, URO and hidden-state behaviour** — no approval. Do not prepare candidates.
5. **Per-mesh ray tracing, VSM and WPO** — no approval. Preserve appearance, materials, stencils and rendering.
6. **C++ and server targets** — no approval.
7. **Plugins and new subsystems** — no approval.
8. **Project and engine settings** — no approval. No `DefaultEngine.ini` edits or saved allocator changes.
9. **Budgets and full networked acceptance harness** — remain proposals. B permits the existing one-client proxy diagnostic in isolation. Do not present it as 48 connections.

### Engineering sequence and bounded savings

**Original planning estimates.** The ownership trial and approved merge have since run. The remaining proposals are open. No savings below can be added together. A scope ceiling assumes complete removal and generally exceeds a realistic gain.

| Priority | Candidate and implementation boundary | Evidence and saving to test | Visual gate |
|---|---|---|---|
| 1 | Human ownership and dormant presentation ticks · Blueprint | Reproduce 0.73–1.98 ms median GT improvement in the stationary control. Standalone moving vision, listener and camera families together span about 1.07 ms by summed medians, including the owner. Budget no more than the removed remote work. | Zero visual change required. Confirm aim, sound, reload, visibility and seats. |
| 1 | Cutaway material updates · Blueprint registration, per-house dirty sets | Current nested swap costs 9.47 ms median on affected frames. Halving real work would release about 4.7 ms on transitions only if cost scaled linearly. Measure callback count and stutter before assigning credit. | Zero change required for an identical dirty-set result. Prebinding materials or spreading visible swaps across frames needs side-by-side approval. |
| 2 | Simulated proxies and movement · Blueprint measurement first | 4.30 ms moving versus 1.43 idle in CMC. The 2.87 ms increment is exposure, including necessary collision. A 20% moving-cost sensitivity is 0.86 ms. No proxy saving measured. | Preserve prediction, sweeps and hit checks. Any altered interpolation requires side-by-side approval. |
| 2 | Animation snapshot and Fast Path · Blueprint | 0.269 ms moving rifle EventGraph and 0.617 ms carry family are small next to 2.37 ms GT completion. A 25% completion reduction would be 0.59 ms. Trial threading before resampling. | Require pose identity. LOD, cadence, hidden mesh refresh and compression require matched approval. |
| 3 | Network authority · Blueprint surfaces and separately approved C++/Iris | No network timing exists, credit 0 ms/MB. Measure authorisation, encoded bytes, correction counts and queue latency before selecting a backend. | No information disclosure or gameplay change. Test the fade and re-entry side by side. |
| 4 | Per-body RT participation · component flag on test copies | **119.156 MiB RTAS** recovered in the reversible idle test. No reliable GPU or GT saving. CustomDepth, VSM, Lumen, SkinCache and PCG cuts have no demonstrated isolated win here. | Needs side-by-side approval. No global setting change. |
| 5 | Controlled Development and Test runs · infrastructure | No speedup claimed. A new measured baseline is required after fixing shutdown. | Both performance and approved-look gates must pass. |

Percent sensitivities are arithmetic scenarios for sizing tests. The only interventions measured here were the reversible role and RT probes. Work in a fresh branch or disposable copy, keep one reversible change per trial, and drop the candidate if it adds a hitch or fails its gate.

### Tier 1 · Human ownership and tick lifetime

**Original design for the ownership change.** See the installed behavior and remaining validation above. In [the character graphs](BLUEPRINTS_FOR_MUSTAFA.md), add one idempotent `RefreshLocalServices` event on possession, controller change, restart and seat changes. At EndPlay or possession loss, unbind UI and input, restore the audio listener and destroy local-only presentation objects. Test the human controller, `IsLocalController`, local pawn and non-dedicated world together. Local AI can also pass `IsLocallyControlled`.

| Responsibility | Owning client | Other client proxies | Dedicated authority |
|---|---|---|---|
| Follow camera, audio listener, reticle line, ammo and reload widgets | One per local human. Bind on possession. | Never tick or create | Never tick or create |
| Cursor, AimTrace, SeeThrough and shade | Deproject once. Register a level manager on load and invalidate on removal. Cache absence until registration. | Consume replicated aim and visible pose only | Validate accepted aim, legal muzzle and collision independently |
| Vision | Render only authorised actors. Fade from the latest allowed state. | No separate observer loops | Evaluate per viewer. Cache support within one server step. |
| Rifle, aim and reload | Predict local presentation. Refresh target only on changed input and actual shot. | Show authorised attachment and actions. Disable HUD polling. | Own fire, reload, seat cancellation and shot-time checks. Keep necessary weapon state. |
| Movement and carry | Full player prediction | Simulated proxies and smoothed state | Authoritative movement. Preserve the pose or equivalent socket solution needed for hits. |

Keep `ShambleCamera` available as a data source until carry and aiming read an explicit snapshot. Keep the vehicle override. Inspect `BPC_HandlingClock` twice per rifle before disabling any clock. Replace empty polling with activation on reload or bolt action and a completion notification. Cache the SeeThrough list by building and update changed components on transitions only if the transition measurement justifies it.

**Decision test.** Repeat A/B/A at the same population. Check enabled tick counts separately from registered ones and require enabled counts to fall, one owner HUD, no remote controller-0 audio queries, no pointer traces on AI, unchanged predicted shot and reload results, and the same camera, ink and reveals. Require a moving network replay before signing off on performance. No HUD saving is credited for 47 widgets that did not exist.

### Tier 2A · Movement and task completion

**Blueprint and asset checks first.** Retain full movement collision, sweeps and the current walkable rules. On actual simulated proxies measure smoothing, floor-query frequency, tick prerequisites and duplicate transforms. Compare one fixed path with the same path under latency. Separate `UCharacterMovementComponent_TickComponent` from work already included in it. Log capsule corrections, kerb and crater traces, server moves, landing, jump and seat exits. Delay native batching until a call tree identifies repeated work. Do not solve this by reducing the local movement rate, forcing interpolation through walls or skipping authoritative movement.

### Tier 2B · Keep the rifle, hand and coat in sync

**Evidence from earlier single-soldier tests.** The earlier Run 12 sample used 444 available morph targets. Across 1,884 recorded Play poses, counting absolute weights above 1e−8 gave at most two active targets on A and three on B including LowGrip. Curve decompression can still process more tracks. The 186,870,551-byte editor asset is shared. Measure cooked size, resident buffers and per-instance skin cache separately.

The [driver](file:///D:/ChetGTP/outputs/Character/The%20Soviets/Conscript/Current/Logic/README.md) stores four 286 × 36 tables. During starts and stops it indexes adjacent samples in one row for up to 35 source ticks. It never scans the grid. Preserve fractional time, movement → driver → mesh order, and retest current carry switches. The earlier 0.82 entry / 0.70 hold gates were specific to that version.

**First proposal · Blueprint only · zero visual change required.** Keep mesh swaps, weapon transforms and world queries on the game thread. Replace direct camera dependence with a stable snapshot of aim, pitch, velocity, acceleration, grounding and carry state. Let `ABP_Soldier_Rifle` pull data via [Property Access](https://dev.epicgames.com/documentation/en-us/unreal-engine/property-access-in-unreal-engine). Move pure calculations into `BlueprintThreadSafeUpdateAnimation`. Bind graph pins directly, enable Warn About Blueprint Usage and verify Fast Path indicators. Check `a.ParallelAnimUpdate` and `a.ParallelAnimEvaluation` against actual worker events and completion waits. The fitted selector feeds the slot, then `CR_Mannequin_FootIK`. Count nested sphere traces and PBIK once.

For [seated gunners](Vehicles/LEAPER.md), cache five socket targets in soldier mesh space on mount. Invalidate on socket, mesh or attachment changes. Let `ABP_Soldier_Seated` pull the targets and verify all four limb solves while turning and unseating.

**Candidate asset budgets · side-by-side approval required.** Calibrate screen-size thresholds in Play at the 169 px reference. Keep local hands and critical action full rate. Target one body section and one draw per participating base or CustomDepth pass. Count weapons and extra passes separately.

| Candidate | Body triangles | Mesh bone target | Morph policy |
|---|---:|---:|---|
| LOD0 · local reference | 41,688 | 89 | Preserve all corrections |
| LOD1 · visible remote | 18,000 | 89 | Remap and validate all |
| LOD2 · smaller remote | 9,000 | ≤73 | Preserve grip and drape, test distal finger reduction |
| LOD3 · distant | 4,000 | ≤51 | Test simplified hands and silhouette corrections |

One LOD0 plus 47 LOD1 bodies would submit 887,688 triangles per body pass, down 55.6%. Validate required bones after socket, IK and physics dependencies. The [Imperial comparison](Characters/Empire/IMPERIAL_SOLDIER.md) found over 8 cm of hand penetration at LOD2. Test the fallback mesh too.

Both clips already reference [ACL](https://dev.epicgames.com/documentation/unreal-engine/animation-compression-library-in-unreal-engine). Compare duplicate bone and curve settings using the fitted Morph Target Source. Retain A’s 240 Hz wrist keys and B’s 60 Hz baseline. Require matched fractional stops, interruptions, grip, muzzle and coat clearance before accepting resampling.

**Cadence requires approval.** Compare remote-only URO at 30 evaluations/s against full rate. A separate [Animation Budget Allocator](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-budget-allocator-in-unreal-engine) plugin trial uses SkeletalMeshComponentBudgeted, auto-registration, automatic significance and Enable Animation Budget. Registration disables URO. Reserve native Significance Manager callbacks for a separately approved C++ trial. After a confirmed vision hide, suppress client body, weapon, shadow, stencil and RT participation together. Test `OnlyTickPoseWhenRendered` and refresh before reveal. Preserve authoritative muzzle, movement, montage and hit validation on dedicated servers.


### Tier 3 · Network roles and visibility

Check the [dedicated server prerequisites](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine) and [Iris filtering model](https://dev.epicgames.com/documentation/en-us/unreal-engine/iris-filtering-in-unreal-engine) against the installed 5.9 source before building the network trial.

**Proposed, awaiting approval.** Local copies exercise no client connections. Network savings in ms, MB and bandwidth are unmeasured. Keep the existing CharacterMovementComponent and the generic driver for the first network baseline. Preserve prediction, correction and collision. Test the simulated-proxy skip-prediction flag with `p.NetEnableSkipProxyPredictionOnNetUpdate`, smoothing times and correction counts under latency. Mover is experimental here and would require revalidating movement, seats and animation.

1. **Blueprint first.** Keep Mustafa’s inspectable team, seat, weapon and HUD events. The server validates movement, aim, fire cadence, ammunition, hits, reloads and seat ownership. Replicate outcomes and aim pitch. The owner predicts presentation. Gate local services again after controller changes and restarts. On the generic driver compare 30 Hz active updates and a 10 Hz minimum with `net.UseAdaptiveNetUpdateFrequency=1`. Reserve dormancy for unchanged props. Flush before changing them. Never use dormancy to hide moving opponents.
2. **Authorisation.** [Vision §§1 and 11](VISION.md) currently selects dummies. Three teams of 16 imply 1,536 directed opponent decisions per pass. Use the authoritative eye, vehicle override and ±95° horizontal cone without a distance limit. Test head then chest with the current standing-floor exceptions and intervening roof rule. Reset viewer ground once per viewer. Cache target support per simulation step, invalidating on movement, jumps, support changes and seats. Keep traces on the game thread initially. Unknown means hidden. Preserve collision, public tracer, impact and sound events. Deny new private transforms immediately. Fade a local last-authorised pose for 0.1 s. Audit rifles, attachments, shadows, stencil, RPCs and re-entry independently.
3. **Native gate.** Approve a small server target and module for batched visibility and per-connection filtering. Expose counters and tuning to Blueprints. Generic relevancy alone can keep recently relevant channels for five seconds here. Hold public deployment until packet tests prove denial. Separately approve the beta Iris plugin, build support and config including `net.SubObjects.DefaultUseSubObjectReplicationList=1`. Compare `-UseIrisReplication=0` and `=1` on both ends. Combine broad-phase candidates and the per-connection allow mask in one `UNetObjectFilter`. A second `SetFilter` replaces the first. Disable the six-frame scope grace for protected objects. Use spatial grids and priority for ordinary props. Preserve distant valid sightlines. Require side-by-side approval for changes to reveal timing or smoothing.



### Tier 4 · Rendering and image checks

**Read the current stack as a dependency chain.** DX12 SM6 runs with `r.RayTracing=1`, project proxies, `r.Lumen.HardwareRayTracing=1`, `r.SkinCache.CompileShaders=1`, VSM, Substrate and CustomDepth 3. GI and reflection methods are both 1. RTAS and Lumen passes were present. Cel bands can still respond to indirect light, reflections, occlusion and silhouette edges. A flag, a resident buffer or a timer is insufficient proof that a feature can be removed.

1. Trial only the per-mesh `Visible in Ray Tracing` flag on the body first. Compare the body, carried rifle, mirrors, reflective windows, emissive light in the street, vehicles and interiors. Check both player and shadow passes, plus RHI acceleration structure bytes. Keep the required skin cache while testing RT. No approval to disable either project-wide.
2. Use the [Virtual Shadow Map](https://dev.epicgames.com/documentation/en-us/unreal-engine/virtual-shadow-maps-in-unreal-engine) cache visualisation and invalidating bounds. Count newly rendered pages while still, strafing and turning. Fix unbounded deformation or excessive bounds only after verifying all poses. A WPO disable distance for moving tufts requires distance-sweep and popping comparisons. Avoid forcing static shadows on moving objects.
3. Preserve stencil semantics. Inspect duplicated or hidden submissions before changing draw grouping. A merge that breaks the deliberate character outline or foliage stencil 3 fails. The paired RVTs and five scatter components remain in place. Compare their existing hidden controls before assigning them budget.
4. Changing Substrate, Lumen, RT proxies, GI, reflection mode or SkinCache requires an isolated shader-rebuild trial and separate configuration approval. This study does not provide an isolated millisecond estimate for those project switches.

**Required look sheet.** Match 1920 × 1080 at 100%, 24.5 m elevation, 34.7 m setback, 4.5 m forward aim at 1.2 m, 13° vertical FOV, pitch −30.73°, heading 64°. Lock animation samples, camera, density, FX seed, exposure, grade, LOD, weather and temporal warmup. Deliver uncropped A/B and restored A plus a difference image at identical resolution. Reject any unexplained change beyond repeat noise until Mustafa compares both.

| Sheet | Required check |
|---|---|
| Day / Dusk | Same street, meadow, interiors, wet stone and headlights. Dusk uses the [recorded lighting recipe](Astra/Placement_Guides/GroundEdge/Pass2/Register.md). Include shadows and ink when moving. |
| Three factions | Same red `#D41414`, blue `#1F6FF0` and plum `#993486` inputs. Convert sampled lit sRGB to CIELAB and compare ΔE76 against the [same coat and ground regions](file:///D:/ChetGTP/outputs/Environment/GroundEdge/Checks/Readability.json). Prior dusk red/plum separation was 21.92. Recheck actual unit shapes. |
| SeeThrough / Vision | Entry, exit, upper floors, 190° boundary, roofs and seated eye. Verify hidden weapon, stencil, shadow, sound, collision, fade and authorised packet contents. |
| ConscriptRun | Carry A and B at full speed, stops on either foot, restart, aim interruption, turn, landing and seat changes. Check boot slide, fingers, muzzle, coat and sleeves at gameplay size and close range. |
| World | Walk and sprint over +15 cm kerb, +12 cm sidewalk and −23.5 cm pit. Compare 40 m lawn and meadow, 1.8 cm breeze, clover petals, contact seams and decal placement. |

### Tier 5 · Acceptance procedure



**Prerequisites.** This installed engine has Game and Editor receipts, no Win64 Server target. Use an approved server-capable 5.9 build and disposable checkout with Game and Server targets. Implement the proposed Development-only `-SFRun` and `-SFSeat` switches first. They must assign authenticated test seats, provide 48 collision-free spawn positions and drive reproducible input through real client movement and weapon paths. Verify standing-player hit rules first. The ordinary session limit is 16. Verify the override in the server log.

Build both targets on the build host. Copy the staged tree to each test machine. Use unique output roots per trial.

```powershell
$P='D:\Lab\ShambleFrontlinesUnreal.uproject'
$B='D:\Stage'
$maps='/Game/Shamble/Maps/L_GroundIntegration_Test+/Game/Shamble/Maps/Lvl_Map01_Blockout'
& 'D:\UE59\Engine\Build\BatchFiles\RunUAT.bat' BuildCookRun "-project=$P" -nop4 -build -cook -stage -pak -iostore -server -platform=Win64 -serverplatform=Win64 -clientconfig=Development -serverconfig=Development "-map=$maps" "-stagingdirectory=$B"
```

Set the same trial ID and map on every host. Assign one role per host. Use six load hosts with first seats 1, 9, 17, 25, 33 and 41. Replace the server address with the lab address.

```powershell
$B='D:\Stage'
$M='/Game/Shamble/Maps/L_GroundIntegration_Test'
$Run='Ground30_A'
$Addr='192.0.2.1:7777'
$Role='server'  # server, player or load
$First=1
function Get-TrialFlags($Seat) {
    $D="D:\Runs\$Run\$Seat"
    New-Item -ItemType Directory -Path $D -ErrorAction Stop | Out-Null
    @("-SFRun=$Run","-SFSeat=$Seat","-UserDir=$D","-abslog=$D\play.log",
      '-unattended','-UseIrisReplication=0','-NetTrace=1','-statnamedevents',
      '-trace=default,cpu,frame,counters,bookmark,gpu,memory,net',"-tracefile=$D\play.utrace")
}
$Game="$B\Windows\ShambleFrontlinesUnreal.exe"
if ($Role -eq 'server') {
    $F=Get-TrialFlags 'host'
    & "$B\WindowsServer\ShambleFrontlinesUnrealServer.exe" "${M}?MaxPlayers=48" -port=7777 -nullrhi -nosound @F
} elseif ($Role -eq 'player') {
    $F=Get-TrialFlags 0
    & $Game $Addr -windowed -ResX=1920 -ResY=1080 -d3d12 -novsync @F
} elseif ($Role -eq 'load') {
    foreach ($Seat in $First..([Math]::Min(47,$First+7))) {
        Start-Process -FilePath $Game -WindowStyle Hidden -ArgumentList (@($Addr,'-nullrhi','-nosound') + (Get-TrialFlags $Seat))
    }
}
```

Start the server first. Gate the run on 48 distinct connections, 16 per faction, verified Epic settings and the correct camera. Warm 60 s. Synchronise `CsvProfile Start`, phase bookmarks and `CsvProfile Stop` through the harness. Run 180 s of movement, aim, firing, reloads, roof occlusion and vehicle entry, driving and exit. Wait for CSV flush. Repeat three times on each map, including `/Game/Shamble/Maps/Lvl_Map01_Blockout`. Record any added fixtures. Repeat with 80 ms RTT and 1% packet loss. Reject missing clients, saturated generators, leaked updates or script warnings. Compare lightweight runs separately from full traces.

Start at 30 Hz, the installed IP driver's default. Require server work ≤12 ms p95 excluding pacing waits. Trial 60 Hz separately via approved `NetServerMaxTickRate` settings. Keep 60 only if the same budget holds, tick deadlines hold and measured input-to-hit latency improves. Check actual cadence. A 60 FPS client does not require a 60 Hz server.


### Chair fights, 8 at the same time · 29 December 2026

Unreal 5.9 Play in the editor, Midtown, picture scaled to 1920 x 1080, the game held still at the moment of the hit. Eight sets of trail, star, splinters, words and broken pieces were shown and hidden by turns, 5 pairs per row, middle of 220 pictures each.

| Picture | Without, ms | More with 8 fights, ms (all 5 pairs) |
| --- | --- | --- |
| 1920 x 1080 | 11.9 | 0.37, 0.33, 0.03, 0.53, 0.03 |
| Twice as many pixels each way | 17.1 | -0.27, 0.15, -0.14, -0.12, -0.14 |
| Tiny picture, only the processor | 13.1 | 0.64, 0.16, 0.69, 0.21, -0.98 |

**The effects cost less than the measuring wobbles** (about 0.5 ms). Making one, once per blow: star and words 0.56 ms, pieces 0.29 ms (worst of 40: 0.72 and 0.41), with the editor's own overhead in it. No Tick, no light, no timer that repeats; the star goes after 0.9 s. Not measured: a packaged game, and 8 blows that land in the very same picture. Script: `docs/Core/tools/chair_1229/cost8.py`.

### Packaged frame rate, Gym street and Midtown · 29 December 2026

Packaged Development build of a separate copy, real window, 1920 x 1080, quality 3, 100 % resolution, no frame limit, mains power, the editor open in the background. Two runs each, first 12 s and the end with the screenshot left out. Frames per second, run 1 and 2:

| Scene | Middle | Slowest 5 % | Slowest 1 % |
|---|---|---|---|
| Gym street, player only | 122, 133 | 87, 104 | 78, 85 |
| Gym street, 12 soldiers, 4 shooting | 133, 132 | 103, 104 | 89, 94 |
| Gym street, 48 soldiers, 16 shooting | 130, 128 | 113, 98 | 98, 87 |
| Midtown, player only | 141, 150 | 99, 94 | 86, 85 |
| Midtown, 12 soldiers, 4 shooting | 139, 139 | 93, 93 | 83, 82 |
| Midtown, 48 soldiers, 16 shooting | 97, 108 | 72, 70 | 64, 64 |

- Midtown with 48 is held up by the game thread (8.5 to 9.9 ms; graphics card 6.2 to 6.5 ms).
- Not covered: soldiers who walk, vehicles, a network game, other PCs. Not to be compared run by run with the 180 s runs of 19 December.
- Scripts: `docs/tools/packaging_1229`. The copy: `D:\SFCook_1229`.

## How to Re-Verify & Update This File

### Measuring changes near one millisecond · 20 December 2026

1. Record the exact source SHA-256 manifest, engine revision, cooked inputs, allocator, resolution, camera, fixed simulation step, power source, plan and GPU clocks and temperatures throughout each scored run. Preserve Windows settings. Surface clock variation or battery operation at the top of the report. Split by power condition and keep thermal warm-up separate.
2. Measure the unchanged original repeatedly first. Publish individual runs and the full range of their game-thread and frame medians, p95s and p99s, including failed attempts. Use **60 s warm-up and 180 s measured** for each scored repetition. Keep a second fixed-index comparison for matched poses. Fixed simulation seconds and elapsed seconds are different. Record the actual CSV interval. Compare only like scenes, build types, roles, allocators and controls.
3. Keep the synthetic input indexed by simulation step. Check fitted bodies, speeds, pose phase, owner, camera and on-screen counts at both ends. Include dense carry, 12 visible plus 36 off-screen, and the 1440p diagnostic. Keep continuity captures separate. When testing proxies also log the host's frame times next to every client trial.
4. Run at least **five interleaved original/candidate pairs per scored condition**. Use paired differences and publish the noise range beside each. Do not call a win or regression from a difference within the original range, inconsistent pairs or a shift in workload or clocks. Compare whole runs as independent observations. Avoid treating correlated frames as independent experiments. Quote results against the proposed budget.
5. Use `-mimalloc` consistently for the current asynchronous CSV study. Keep verification with `-csvNoProcessingThread` separate because it changes where work runs. Require closed logs, exit 0, full windows, and zero project script-guard findings. Keep failure captures. Do not rely on the presence of a CSV or the last log line alone.

### Preserve evidence and prove the workload

1. Read [the measurement rules](HOW_TO_MEASURE.md), [Blueprint guide](BLUEPRINTS_FOR_MUSTAFA.md), [vision rule](VISION.md), [Conscript](Characters/Soviets/CONSCRIPT.md) and [the approved art rule](file:///D:/ChetGTP/outputs/AGENTS.md). Check the editor and other Assistant work. Hash the live Content tree, Config and project descriptor. Use a fresh disposable copy of the saved files. Keep unsaved work in its own session. Record changelist, plugins, power state, clock speed, GPU driver, temperature, competing processes and scene hashes.
2. Open the saved `/Game/Shamble/Maps/L_GroundIntegration_Test` for one character. For 48, reproduce the [test-only map generator](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/make.py) in a copy. Place 47 copies in eight columns at 140 cm spacing. For movement, `BP_SyntheticInput` broadcasts forced ±X input each Tick, direction `sign(sin(3.8 × game seconds))`. Preserve normal CMC acceleration, collision and animation gates. Verify speeds, actual mesh, controller, pitch, mouse override, visible actors and aim before comparing. Exclude the harness from estimates of shipping logic. Do not copy Lab content into the game.
3. Use a unique capture directory per case. The [capture scripts](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/) record the full argument lists and path guards. The original workspace is a frozen study. Rebase the working and output roots to new empty folders first. The runner must refuse the live path. Use the same Epic settings and RHI. Run cold startup separately, prime PSOs, then alternate A/B/A and B/A/B. No shader compile, cook or Insights analysis should run during scored captures. Use thermal steady state and three or more independent trials for acceptance. In PIE, verify the game viewport size directly.
4. Save `dumpticks`, `Trace.Status`, the active CVars, `stat unit`, `stat RHI`, `stat GPU`, `r.VT.ListPhysicalPools`, `r.VT.DumpPoolUsage`, `r.SkinCache.PrintMemorySummary 1` and `rhi.DumpResourceMemory all -csvfile` outside the scored window. Take matching screenshots after timing. Record `rhi.DumpMemory` for RTAS. Audit non-resident and marked-for-delete resources separately. Do not add a resource dump to the local usage number.

### Capturing a Development build

The real [packaging command](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/Package.ps1) ran Win64 Development BuildCookRun with typed map list, `-skipbuild -cook -stage -pak -iostore`, using the installed UnrealGame target. The first attempt required a generated target receipt because UnrealCanvasGraph has a runtime module. The cook-only descriptor scoped UnrealCanvas to Editor. The test did not author a gameplay module or enable a plugin. Check runtime parity with the intended final shipping plugin list before treating this as a release candidate.

Use these commands on a new staged copy with the same layout. For each **separate** process, select one map and change the ID to match. Use a path without spaces for export. The first line below selects a working directory containing the staged Windows subfolder. The parent [trial runner](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/Play.ps1) records further CVar and actor checks.

```powershell
$B='D:\Stage\Windows'
$id='SoloFull01'
$D="D:\Runs\$id"
$Map='/Game/Shamble/Maps/L_GroundIntegration_Test' # or /Game/Lab/Still or /Game/Lab/Moving
New-Item -ItemType Directory -Path $D -ErrorAction Stop | Out-Null
$Commands="24:scalability 3,26:r.ScreenPercentage 100,26:t.MaxFPS 0,26:r.VSync 0,100:stats.NamedEvents 1,102:bp.VerboseStats 1,210:dumpticks,210:Trace.Status,375:Trace.Bookmark Begin_$id,375:Trace.RegionBegin $id,555:Trace.RegionEnd $id,555:Trace.Bookmark End_$id,571:rhi.DumpResourceMemory all -csvfile,571:rhi.DumpMemory,620:Trace.Stop"
Push-Location "$B\Engine\Binaries\Win64"
try {
  & '.\UnrealGame.exe' '../../../ShambleFrontlinesUnreal/ShambleFrontlinesUnreal.uproject' $Map -unattended -NoSound -nosplash -nop4 -NoSourceControl -NoAnalytics -NoSaveConfig -NoCrashDialog -DisablePlugins=ModelContextProtocol -RenderOffscreen -windowed -ForceRes -ResX=1920 -ResY=1080 -d3d12 -sm6 -novsync -NetTrace=1 "-UserDir=$D" "-abslog=$D\play.log" '-trace=default,cpu,frame,counters,bookmark,gpu,region,net,memory' "-tracefile=$D\$id.utrace" -csvCaptureFrames=640 "-csvExecCmds=$Commands" -csvCompression=0 -ExitAfterCsvProfiling | Out-Host
  if ($LASTEXITCODE -ne 0) {throw "Process failed with $LASTEXITCODE"}
} finally {Pop-Location}
```

`bookmark` is the engine’s channel spelling. `default` also includes it. `stats.NamedEvents 1` is the idempotent equivalent of toggling `stat namedevents` once. Verify the channel list and named-event state in the log. For a lower-overhead pass remove memory and the two named/verbose commands, use frames 375–735, stop after 820 frames and adjust all later commands consistently. For a no-Insights control omit trace arguments and file commands. CSV events supply the alignment. Capture a separate run without CSV to quantify measurement cost. Treat any nonzero exit as a failed process, even with usable timing data. Reproduce in a minimal stock project and collect a diagnostic stack before trusting the shutdown path.

### Export, analyse and guard

```powershell
$UE='C:\Program Files\Epic Games\UE_5.9\Engine\Binaries\Win64'
@("TimingInsights.ExportThreads $D/threads.csv",
  "TimingInsights.ExportCounters $D/counters.csv",
  "TimingInsights.ExportTimingEvents $D/events.tsv -columns=ThreadId,ThreadName,TimerId,TimerName,StartTime,EndTime,Duration,Depth -region=$id") |
  Set-Content "$D\export.rsp" -Encoding ASCII
& "$UE\UnrealInsights.exe" "-OpenTraceFile=$D\$id.utrace" "-ABSLOG=$D\analysis.log" -unattended -AutoQuit -NoUI -NullRHI "-ExecOnAnalysisCompleteCmd=@=$D/export.rsp" | Out-Host
if ($LASTEXITCODE -ne 0) {throw "Insights export failed with $LASTEXITCODE"}
```

- Confirm the named region, thread list and event counts. Compare untrimmed stutters and trimmed steady state. Use [the GT parser](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/gt.py) and [other lanes](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/offgt.py) on exported TSV files. Test frame clipping, negative-time residuals and missing counters. Keep the work and wait lanes separate. Inspect Memory Insights errors before using heap data.
- Run [play_guard.py](tools/play_guard.py) for every Play check. In the editor, call `pg.log_mark()` before and `await pg.log_since(mark)` after. For a closed dedicated log, use [the offline scanner](file:///D:/ChetGTP/outputs/Performance/UE59_48/2026-12-19/scripts/stats.py) against the full file through EOF. It executes the project scanner’s original warning logic without importing Unreal. Require zero LogScript warnings/errors, zero Blueprint runtime errors, no dropped clients, no GPU resets, no shader fallback and clean process exits. Audit other warning categories separately. A clean script guard alone cannot pass a build.
- In the future network harness, set timestamps against server simulation step, correlate per-client GT with RPCs and the authority tick, and inspect hidden actor payloads including subobjects. Count corrections, bytes and lost acknowledgments per connection. Run memory captures on the server and focus client separately from the acceptance trials. Keep load generators lightly instrumented.
- **Update before reporting completion** whenever a change touches movement, animation, tick ownership, visibility, level density, renderer, replication, packaging, camera, hardware or UE revision. Append a dated row here and in the findings log, keep the old evidence and compare the same scene. Include exact command line, fixture changes, traces, CSV, timings, image pairs, log counts, process exits, sign-off and rollback path. Record failed trials as failed. Use `Fixed` only when a change exists and `Verified` only after the required retest. Run `python docs/tools/check_links.py` from the project root and recheck the protected-file manifest.

**19 December 2026 · Installed merge.** Replay both weapons on the saved Gym and GroundIntegration copies. Select the TYPE-69 attached at HandGrip_R and verify any loose gun stays inactive. Compare cold graph exports, shot and reload timings, per-owner UI, enabled ticks and matched poses. Repeat the timed crowd test in both orders. [Installation report](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Report.md)

**19 December 2026 · Candidate C.** Repeat the [matched workload](file:///D:/ChetGTP/outputs/Performance/GT48/Report.md) and check [camera and controller ownership](file:///D:/ChetGTP/outputs/Performance/GT48/network/CProxy01/summary.json) before interpreting timings. For the release gate use the 48-connection protocol above.
