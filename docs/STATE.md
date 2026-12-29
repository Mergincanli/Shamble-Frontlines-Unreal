# Project state

Last updated: 2026-12-29 (Amsterdam)

Cap: 2,000 words. What the Unreal project and Astra's library hold now. Paths sit under `/Game/Shamble/`, levels in `Maps`; "lib" is `D:\ChetGTP\outputs\`. "Unseen": not yet in Play.

## Project & Tools

| Item | Now |
|---|---|
| Engine | Unreal Engine 5.9, Blueprint only; plugins `Kimodo`, `AnimGenOffline`, Common UI; `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Lore | Local server on the PC, a revision per save ([`LORE.md`](LORE.md)). Last check-in by Mustafa: 29 Dec, 01:24. The project's `docs` folder isn't in Lore |
| Unreal Assistant | Claude Code in the editor; Opus 5.6 |
| Blender | PC 5.2.3 LTS, Blender Lab MCP add-on 1.0.3; cloud 4.3.2. Plants: TreeGen 2.30.0 |

## Levels & Maps

| Level | What it is | Status |
|---|---|---|
| `Lvl_Design_01` (the Gym) | 160×160 m: museum, Houses A and B, twelve Neustadt houses, both bases, four new trees, a quay with a canal (40 m), ranges, vehicles, buy terminals | In use |
| `L_MidtownMadness` | First real level, two teams: island 240 m, both bases 142 m apart (24 s on foot), 16 starts each, hill 3.5 m high and 46 m wide with the casino's floor (36×24 m), three tech spots; pieces `SM_Midtown…` in `Level-Kit/Blockout/Midtown` | Grey, real bases; a wider version is queued; 5.4 ms GPU with 48 soldiers |
| `Lvl_Map01_Blockout` | Map 01 from Mustafa's sketch, about 370 m; nine `BP_HarvesterSpot`; three team starts | Blockout, no navmesh; the hidden mesh `Ground` is the floor |
| `Lvl_ThirdPerson`, `Lvl_ShambleCameraTest`, `Lvl_GroundEdge_Landscape`, `Lvl_GroundEdge_Tools`, `L_GroundIntegration_Test` | Test levels | — |
| `L_Gruender_District`, `L_Gruender_District_Dusk` | The two showcase gyms | Unseen, cost unmeasured |

## Characters & Animation

| Character | Assets | Numbers | Status and open items |
|---|---|---|---|
| Conscript (Soviets) | `SKM_Conscript_Look2`, `M_Conscript_Look2` on `SK_Mannequin` in `BP_ThirdPersonCharacter`; runs in `Characters/Soviets/Conscript/Run` (`BPC_ConscriptRun`, `AS_Conscript_Run_A`, `AS_Conscript_Run_B`, `BS_Conscript_Carry`, `ABP_Soldier_Rifle`); lib `Character\The Soviets\Conscript` | 25,521 triangles, one LOD (Q70); 630 cm/s | Look 2 since 28 Dec. Astra's next install of `BPC_ConscriptRun` or `ABP_Soldier_Rifle` wipes our work in them; `Characters/README.md` puts it back |
| Aim, all soldiers | `BPC_ConscriptRun` (`AimRaiseSpeedPerS`, `SP70Pose`, `bAimGripOnRight`), `ABP_Soldier_Rifle` (`AimOrCarry`) | Rifles up in 0.25 s, SP-70 and the Conscript's TYPE-69 0.3 s; the Conscript's `AimElbowDropDeg` 60 | Other players don't see a soldier aim |
| Conscript: fast turn | `BPC_ConscriptRun` (Tuning/Turn) | `AimTurnSpeedDegPerSec` 1440, `StandTurnSpeedDegPerSec` 900, `MoveTurnSpeedDegPerSec` 720, `bUseLegacyTurnClamp` off | Boots can slide (Q104) |
| Crouch | Left Ctrl; `MayCrouch` | Capsule 90→70 cm, speed 0, eyes stay at 165 cm | Lower eyes are OPEN |
| Imperial Soldier (Empire) | `Characters/Empire/ImperialSoldier`: `SK_ImperialSoldier`, `M_ImperialSoldier`, `BP_ImperialSoldier`, `MI_ImperialSoldier_Empire`; his walk: `ABP_ImperialSoldier` (child of `ABP_Soldier_Rifle`), `Walk/BS_ImperialWalk`, 32 clips | LODs 17,994/8,988/3,952/1,496, LOD2 at the camera; 196 cm; 4096 at 2048 | LOD1 at the camera decided (LOD2 switch to 0.20), not applied; Q84 |
| Allied Peacekeeper V3.1 (Allies) | `Characters/Allies/Peacekeeper`: `SK_AlliedPeacekeeper`, `M_AlliedPeacekeeper`, `BP_AlliedPeacekeeper` (SP-70 by default), `MI_AlliedPeacekeeper_Allies` | LODs 17,994/8,928/3,992/1,600, LOD2 at the camera; 186.13 cm; four 4096 maps at 2048 | Hands cross the gun at LOD3; unarmed walk clips; trait Q99 |

## Weapons

| Part | Now |
|---|---|
| Parent | `BP_WeaponBase` in `Weapons`: DecideShot and ShowShot; slots for mesh, name, sounds, animation, casing and comic look; `PutAway` and `TakeOut` for a swap |
| Table | `DT_Weapons`, struct `S_WeaponNumbers`; each weapon names its row in `NumbersRow`, vehicle guns too. Enums `E_WeaponFireMode` (Single, Automatic), `E_WeaponDamageType` (all Bullet so far). `HeadshotMultiplier` 1.5 for all |
| Test loadout | `bTestLoadout` on `BP_ThirdPersonCharacter`, on: the player carries `LoadoutSlots` (nine guns), 1 to 9 or the wheel call `SwapWeapon` |

| Weapon | Blueprint | Numbers | Sound | Open |
|---|---|---|---|---|
| AMK-9 rifle | `BP_Weapon_AMK9` (`SM_AMK9`) | 1 round, 1.2 s a shot, 45 damage, range 200 m; ready 2.49 s; active reload sweet spot 70–75%, `PerfectRate` 4, `MissPenaltyS` 1.0 | `MS_AMK9_Shot`, `MS_AMK9_Handling`; heard to 130 m | Ignores `FireMode` (Q105) |
| TYPE-69 SMG | `BP_Weapon_TYPE69` (`SM_TYPE69`), row `TYPE69` | 0.1 s a shot, 13 rounds, 13 damage, 1.90 s reload; spread 0.060 rad aiming, +0.0050 a shot to 0.160, recovers 0.70 rad/s; damage 15→35 m down to 20%; range 55 m | `MS_TYPE69_Shot`, 9 voices; no reload sound | Spread doesn't open (Q72); left hand 7 cm off the grip |
| SP-70 shotgun | `BP_Weapon_SP70` (`SM_SP70`) | 8 pellets × 13 damage, fan 0.0698 rad; falloff 8→20 m to 25%; range 25 m; 0.9 s a shot; 6 shells loaded singly; empty reload 3.809 s | `MS_Gunshot` preset | Static pump, no recoil |
| BreakRifle | `BP_Weapon_BreakRifle`, row `BreakRifle`: `SM_BreakRifle`, while reloading `SK_BreakRifle` (`A_BreakRifleReload_01`); brass from `BPC_EjectedShell` | 50 damage until it becomes anti-tank with 80; reload 2.58 s (perfect 2.04, missed 3.59) | The AMK-9's | Tier (Q111); leftovers in [`OPEN.md`](OPEN.md) |
| M1 Garand (Astra's M64) | `BP_Weapon_M1Garand`, row `M1Garand` | Starting values: 8 rounds, 0.3 s a shot, 26 damage, range 120 m, falloff 30→70 m to 60%, reload 1.84 s | `MS_Gunshot` preset, two takes; ping after the last round | No reload animation |
| Four pistols | `BP_Weapon_Nambu14` (Empire), `_Beretta92F` (Allies), `_MakarovPM` (Soviets), `_SWM29` (all) in `Weapons/Sidearms` | 8 rounds, the SWM29 6 (Mustafa); damage 16/13/13/38, range 40–50 m, reload 1.5–2.4 s are provisional; up in 0.33 s, a click waits 0.17 s (`FireAfterAimS`) | Each its own `MS_Gunshot` preset; empty click | Reload is one still pose |

## Vehicles

| Vehicle | Assets | Numbers | Status and open items |
|---|---|---|---|
| Hornet (Empire, Tier 1) | `Vehicles/Empire/Hornet`: `SK_Hornet`, `M_Hornet`, `BP_Hornet`, `ABP_Hornet`, `MI_Hornet_Empire` | 3.05×1.01×3.06 m; LODs 17,728/8,900/3,996/1,452; 4096 at 2048; 12 m/s; gun ±60°, 40° up, 17.5° down; bump 25 (`BumpDamage`) | Works; dip and camera limit in [`OPEN.md`](OPEN.md) |
| Leaper (Soviets, Tier 2) | `Vehicles/Soviets/Leaper`: `SK_Leaper`, `CR_Leaper`, `ABP_Leaper`, `BP_Leaper`, `MI_Leaper_Soviets` | 5.01×7.50×4.46 m, 5 m/s; LODs 30,332/15,768/7,164/2,800; gun reaches the ground from 5.9 m; `SetDamagedLook` switches the paint; step 35, leap 65 (`FootDamage`, `LeapDamage`) | Root scale 100 (Q49) |
| Allied Humvee (Allied IFV V4) | `Vehicles/Allies/AlliedIFV`: `BP_AlliedIFV`, child of `BP_WheeledVehicle` (`Vehicles/Shared`), `ABP_AlliedIFV` | 13 m/s, 5 back; knocks down from 4, kills from 8 m/s; driver and roof gunner; 0.35–0.39 ms driving | Works; gun on the Leaper gun's numbers |
| Tyre dust | [`VEHICLES.md`](VEHICLES.md); options: Auto, Off | One driving 0.08 ms GT, six braking 0.27 | Built; beach and packed dirt throw earth |
| Asleep | `CheckParked`, `bParkWhenIdle` in all | Empty for 1 s: the tick is off | Built |
| Seats | `BPC_VehicleSeats`, `BPI_Vehicle`, `BPL_VehicleHits`, `IMC_Vehicle` (`Vehicles/Shared`), `WBP_SeatHint` | E in and out, F other seat, Space ability; after a hit 3 s of grace (`GraceAfterUpS` on the soldier) | No vehicle health |

## Environment & Foliage Kits

What is installed and approved: the table at the top of [`KIT_SPEC.md`](KIT_SPEC.md).

## Core Gameplay Systems

| System | Assets | Settings | Status |
|---|---|---|---|
| Camera | `BPC_ShambleFollowCamera`, `DA_ShambleCamera` | [`ART_DIRECTION.md`](ART_DIRECTION.md); you see 17 m across, 20 ahead, 2.5 behind | Works |
| Comic look | `PPV_ComicLook`, `MI_PP_ComicLook`, `M_PP_ComicLook` | Exposure Compensation 0; [`LOOK.md`](LOOK.md); 0.55 ms with 1 soldier, 0.72 with 16 (1440p, Ultra) | The two Gründer gyms keep the old ink |
| Vision | `BPC_Vision`; shade `PPV_Vision` | Eyes 165 cm, 190°, 0.1 s fade | Works; hides only enemies, by team; closed floors hide too, 45 µs a check |
| See-through | `BP_SeeThrough`, `MPC_SeeThrough`, `MF_SeeThrough`, `MF_SeeThrough_Hanging`; `BP_Headquarters_Hall` | Walls down to 125 cm in 0.2 s once he is on their inner side, back 60 cm outside; one cone, 250 cm to each side, leaving 90 cm of wall; open in 0.55 s. Tags `Storey 1` to `3`, `Roof`, `HangsOnWall` | Fourteen houses, both bases, four trees. +0.19 ms GPU. Not in Midtown or with two players; closed in a vehicle |
| Aim | `UpdateAimPoint` on the soldier, `BPL_Aim` | One aim point for his gun and the vehicles, chest height only on ground he can stand on | Works |
| Aim lines | `BP_AimLine`, `M_AimLine`, `BPC_GunArc` | Dark to where the shot stops, red on to the cursor; vehicle reach view: G | Works |
| Damage | `Core/Damage`: `BPC_Health`, `BPL_Damage`, `BPI_Damageable`, `DT_Damage`; `WBP_HealthReadout` | Soldier 100 health, back after 4 s (test only). Proposed shares: Bullet 1/0.5/0, AntiTank 0.5/1.5/1.5 on Soldier/Light/Medium | Soldiers and dummies; the server decides. Head: a ball, `HeadRadiusCm` 18 |
| Teams and factions | `Core/Teams`: `BP_MatchSetup`, `BPL_Teams`, `BPC_Team`, `DT_Factions`, `BP_ShambleGameState` | `FriendlyFire` off; test keys T team, Y faction | A second player shoots, reloads, dies and buys (one PC); gates and vehicles let enemies in |
| Buy menu | `UI/BuyMenu`: `WBP_BuyMenu`, `BPC_BuyMenu`, `BPL_Buy`, `DT_Units`, one `DA_BuyMenuStyle_…` per faction; `BP_BuyTerminal`; layer `WBP_GameLayer` | 300 credits, tech 0 (`BP_ShamblePlayerState`); test keys U credits, I tech | Guns can be bought, vehicles only looked at; prices are placeholders; no Empire pictures |
| Headshot panels | `VFX/Headshot`: `BP_HeadshotBooth` | Normal, Small, Off; eight places | Works; 0.5–0.6 ms CPU, 0.2 GPU in a frame with a picture |
| Comic gunfire | `VFX/Gunfire`: `BP_ComicEffects` (one per computer), `DT_ComicGuns`, `DT_ComicSurfaces`, nine `NS_Comic…` | One call a shot (`PlayComicShot`); 400 marks for 10 s, 144 hits, 64 flashes | All nine guns, 0.08–0.3 ms a shot; vehicles keep their old lines. 48 firing: +58 draws, 0.38 ms GPU, about 0.33 ms GT. `VFX/StunStars`: four stars over a knocked-down soldier, 0.01 ms |
| Pause menu and HUD | `WBP_GameMenu`, `IA_Menu`, `WBP_ReloadBar`, `WBP_AmmoReadout`, `SG_GameOptions` | Low to Ultra via `r.ForceLOD`; reload bar, aim line edge, headshot panels, tyre dust | Placeholder look |
| Local player services | The ownership fix | Local player only: ticks 650→225 with 48 | No network sign-off |
| Shots | `ShotChannel` on `BP_WeaponBase` | Channel `Shot`; sight on Visibility | Trail and hits of unseen soldiers show; vehicles not yet |
| Sound | `MS_Gunshot` (near to 20 m, far from 50 m), `CON_Gunshot`, `CON_Casing`, `BPC_AudioListener`; the Gym's sound range | Shots to 130 m, 16 at once; two casings within 12 m. Volume tag `Indoor` plays Astra's Hall; `IndoorTight` (none yet) Medium, and Small from 50 m | No room shots for the TYPE-69, Beretta, Makarov |
| Casings | `NS_Casings`, `BP_Casings`, five models in `Weapons/Casings` | Lie 10.5 s, 500 at most, within 25 m | Every gun; +14 draws, up to 0.1 ms GPU |
| Custom stencils | — | 1 crates, 2 characters and weapons, 3 foliage, 4 kit, 5 vehicles | — |

## Performance (Laptop, Game Thread)

| Measurement | Median/95th (ms) | Notes |
|---|---|---|
| Stage 1, packaged, 48 running (20 Dec) | 9.63/13.94 | Before the fix. More: [`PERFORMANCE_AND_UE59_STANDARDS.md`](PERFORMANCE_AND_UE59_STANDARDS.md) |
| Editor, 48 soldiers, 16 shooting (29 Dec), Gym/Midtown | about 21/21 | 6 of it the editor. Animation 4.8/2.9, run part 2.4/1.0, see-through 1.4–2.0/0.6, sight about 2. GPU 5.5/5.3, 1,440/700 draws |
| Floor machine | Ryzen 5 5600, RTX 3060, 16 GB, Medium | The laptop at Epic is the reference |

## Known Problems / Technical Debt

- **A second player** can't use vehicles, steer or refuel: they aren't replicated, and never sees a knock-down. Nothing has run over a real network.
- **The game doesn't run packaged**: `/Game/Sequences/TestStuff/Test2` stops the packaging, and `ABP_Soldier_Rifle`, saved with AnimGenOffline and Kimodo on, crashes it. A fix worked in a copy (Q120).
- `DumpDetailedPrimitives` crashes the editor in Play, and so can deleting an asset in the open editor before saving. `HighResShot` always draws the best versions: use `Shot`.
- A grey halo behind a tank's fire at pale walls, from Lumen.
- Walking into a new house takes one frame of about 24 ms (was 67).
- `r.ForceLOD` is missing in Shipping (Q56, Q57).
- An animation with an odd number of 60 fps steps crashes the editor, and so does a double slash in an asset path.
- Never change a column default in `S_WeaponNumbers`: it rewrites every row still holding it.
