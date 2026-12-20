> **Copy for Astra's cloud chats.** `D:\ChetGTP\outputs\Docs\Optimization\README.md`, read from the PC on 20 December 2026 at 14:06 (Amsterdam time) and copied here at 14:23; last changed on the PC on 20 December at 13:11. Word for word below this note. The PC's file is the master. The other three guides of this folder and `../Performance/GT48_Optimization.md` are copied too; where a guide links to the project's performance standards, read [`../../PERFORMANCE_AND_UE59_STANDARDS.md`](../../PERFORMANCE_AND_UE59_STANDARDS.md). The evidence it links to (`../../Performance/...`, `../../Character/...`, `file:///D:/...`) is only on the PC. More on links: the note on top of Astra's [README.md](../README.md).

# Shamble Frontlines · Optimization

**20 December 2026 · Mains · Balanced · GPU 1,620–2,280 MHz and 84–88 °C across the 1080p dense and spread windows. Clocks varied. NVIDIA reported active software thermal slowdown in a spot check late in Spread03. Windows settings were left alone.** Sensor readings are samples every three seconds. The GPU warmed through the first run. Ranges include that run. The [12:36:27 GPU sample](../../Performance/Stage1_2026-12-20/Checks/thermal_spot.csv) was taken after the scored interval while the long process continued. A [second reading](../../Performance/Stage1_2026-12-20/Checks/thermal_1440.csv) showed the same flag during 1440p scoring. These readings cannot explain every hitch. Stabilise cooling and power before relying on a narrow difference.

[Open the interactive comparison](../../Performance/Stage1_2026-12-20/Review.html) · [Read the report](../../Performance/Stage1_2026-12-20/Report.md) · [UE 5.9 standards](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/PERFORMANCE_AND_UE59_STANDARDS.md)

**Handover · Stage 1 only.** The short trial's proxy p95 and count of slow frames cannot establish a regression or gain. Use the same-build ranges in the new report before comparing any candidate. The original, Candidate C, the later TYPE-69 merge and Run 16 are different baselines.

| What you need | Start here |
|---|---|
| Why packaged CSV runs exited 777003 and how to get a clean exit | [Stock and game stacks, first-chance dumps and command lines](../../Performance/Stage1_2026-12-20/Fault/README.md) |
| Repeat the test, inspect the CSV, or assess a 1 ms change | [Run procedure and scoring](HowTo.md) · [Measured windows](../../Performance/Stage1_2026-12-20/Runs/) |
| Merge by hand after a class changes | [Blueprint-by-Blueprint ownership guide](Ownership.md) · [Checklist for the next weapon, character or vehicle](Ownership.md#checklist-for-the-next-class) |
| Decide which carry behaviour is current | [Run 12, 14 and 16 evidence](Carry.md) |
| Check what was previously installed | [Installation timeline](../Performance/GT48_Optimization.md) · [Gameplay checks](../../Performance/GT48/Installation/Review.html) |
| Verify preservation | [Saved file check](../../Performance/Stage1_2026-12-20/Checks/protection.json) · [Manifest](../../Performance/Stage1_2026-12-20/SHA256.txt) |

## Scope by name

**A · Shutdown and baseline** reached the evidence checkpoint. Keep the process-only MiMalloc flag on both sides. A full fix to the engine is outside scope.

**B · Ownership, tick lifetime and cutaway** is approved only in isolation. Keep the archived C logic where it holds. Verify the current version first. Recheck all controls, including server interval and proxy role, matched timing, 32-action replays, 57 Gym checks, muzzle, impact, possession, both Leaper seats and F switching, knock-down and recovery, Imperial inheritance, 1080p and 1440p. For House B compare each slot's end state on first and later walks and teleports. Never copy old packages over the later weapon merge.

**C · Movement and animation data** is approved only in isolation. Measure the actor and component cost by role first. Preserve the existing order, acceleration, movement, collision, slopes, aimed pose and wrist keys. Keep work on the original separate from later movement gates. No live change follows from a measured gain.

**Keep out of this pass** — LOD, compression, update rate, visibility-driven skipping, changes to ray tracing, VSM, WPO, C++, server targets, plugins, and config. No change to how the game looks or plays. Preserve the original gameplay and visual proof. The budgets are proposals. Wait for explicit owner approval before any live installation.
