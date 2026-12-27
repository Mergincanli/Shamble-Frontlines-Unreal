# Project state

Last updated: 2026-12-26 02:15 (Amsterdam)

Cap: 2,000 words. What the Unreal project and Astra's library hold now. Paths sit under `/Game/Shamble/`, levels in `Maps`; "lib" is `D:\ChetGTP\outputs\`. Status: tool reports; "unseen": not yet in Play.

## Project & Tools

| Item | Now |
|---|---|
| Engine | Unreal Engine 5.9, Blueprint only; plugins `Kimodo` and `AnimGenOffline` (21 Dec); `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Lore | Local server on the PC, a revision per save ([`LORE.md`](LORE.md)). Last check-in by Mustafa: 26 Dec, 01:35, the nine guns with their comic effects |
| Unreal Assistant | Claude Code in the editor; Opus 5.6 at Xhigh since 21 Dec |
| Blender | PC 5.2.3 LTS, Blender Lab MCP add-on 1.0.3; cloud 4.3.2. Plants: TreeGen 2.30.0 |

## Levels & Maps

| Level | What it is | Status |
|---|---|---|
| `Lvl_Design_01` (the Gym) | 160×160 m: museum, Houses A and B, the Headquarters between them, ranges, two Leapers (one with a test gunner), gunfire panels | In use |
| `Lvl_Map01_Blockout` | Map 01 from Mustafa's sketch, about 370 m; nine `BP_HarvesterSpot`; three team starts | Blockout, no navmesh; the painted ground is a look only, the hidden mesh `Ground` is the floor |
| `Lvl_ThirdPerson`, `Lvl_ShambleCameraTest`, `Lvl_GroundEdge_Landscape`, `Lvl_GroundEdge_Tools`, `L_GroundIntegration_Test` | Test levels | Exist |
| `L_Gruender_District`, `L_Gruender_District_Dusk` | The two showcase gyms; Dusk adds 21 shadow-casting lights | Unseen, cost unmeasured |

## Characters & Animation

| Character | Assets | Numbers | Status and open items |
|---|---|---|---|
| Conscript (Soviets) | `SKM_Conscript_CDX` on `SK_Mannequin` in `BP_ThirdPersonCharacter`; runs in `Characters/Soviets/Conscript/Run` (`BPC_ConscriptRun`, `SKM_Conscript_Run`, `AS_Conscript_Run_A`, `AS_Conscript_Run_B`, `BS_Conscript_Carry`, `ABP_Soldier_Rifle`); lib `Character\The Soviets\Conscript\Current` | 41,688 triangles, one LOD (Q70); 630 cm/s | Run 20; untested on the network, in crowds, on slopes. Astra's next install of `BPC_ConscriptRun` or `ABP_Soldier_Rifle` wipes our work in them; the project's `Characters/README.md` puts it back |
| Aim, all soldiers | `BPC_ConscriptRun` (`AimRaiseSpeedPerS`, `SP70Pose`, `bAimGripOnRight`), `ABP_Soldier_Rifle` (`AimOrCarry`) | Rifles up in 0.25 s, SP-70 and the Conscript's TYPE-69 0.3 s; the Conscript's `AimElbowDropDeg` 60 | Other players don't see a soldier aim |
| Conscript: fast turn | `BPC_ConscriptRun` (Tuning/Turn) | `AimTurnSpeedDegPerSec` 1440, `StandTurnSpeedDegPerSec` 900, `MoveTurnSpeedDegPerSec` 720, `bUseLegacyTurnClamp` off | Boots can slide (Q104) |
| Crouch | Left Ctrl; `MayCrouch` | Capsule 90→70 cm, speed 0, eyes stay at 165 cm | Lower eyes are OPEN |
| Imperial Soldier (Empire) | `Characters/Empire/ImperialSoldier`: `SK_ImperialSoldier`, `M_ImperialSoldier`, `BP_ImperialSoldier`, `MI_ImperialSoldier_Empire`; his walk: `ABP_ImperialSoldier` (child of `ABP_Soldier_Rifle`), `Walk/BS_ImperialWalk`, 32 clips | LODs 17,994/8,988/3,952/1,496, LOD2 at the camera; 196 cm; 4096 at 2048 | LOD1 at the camera decided (LOD2 switch to 0.20), not applied; Q84. Rifle walk since 23 Dec |
| Allied Peacekeeper V3.1 (Allies) | `Characters/Allies/Peacekeeper`: `SK_AlliedPeacekeeper`, `M_AlliedPeacekeeper`, `BP_AlliedPeacekeeper` (SP-70 by default), `MI_AlliedPeacekeeper_Allies` | LODs 17,994/8,928/3,992/1,600, LOD2 at the camera; 186.13 cm; four 4096 maps at 2048 | Hands cross the gun at LOD3; unarmed walk clips; trait Q99 |

## Weapons

| Part | Now |
|---|---|
| Parent | `BP_WeaponBase` in `Weapons`: DecideShot and ShowShot, not replicated yet; slots for mesh, name, sounds, animation, casing and comic look; `PutAway` and `TakeOut` for a swap |
| Table | `DT_Weapons`, struct `S_WeaponNumbers`; each weapon names its row in `NumbersRow`. Enums `E_WeaponFireMode` (Single, Automatic), `E_WeaponDamageType` (all Bullet so far) |
| Test loadout | `bTestLoadout` on `BP_ThirdPersonCharacter`, on by default: the player carries `LoadoutSlots` (nine guns), 1 to 9 or the wheel call `SwapWeapon` |

| Weapon | Blueprint | Numbers | Sound | Open |
|---|---|---|---|---|
| AMK-9 rifle | `BP_Weapon_AMK9` (`SM_AMK9`) | 1 round, 1.2 s a shot, 50 damage, range 200 m; ready 2.49 s; active reload sweet spot 70–75%, `PerfectRate` 4, `MissPenaltyS` 1.0 | `MS_AMK9_Shot`, `MS_AMK9_Handling`; heard to 130 m | Ignores `FireMode` (Q105) |
| TYPE-69 SMG | `BP_Weapon_TYPE69` (`SM_TYPE69`), row `TYPE69` | 0.1 s a shot, 13 rounds, 13 damage, 1.90 s reload; spread 0.060 rad aiming, +0.0050 a shot to 0.160, recovers 0.70 rad/s; damage 15→35 m down to 20%; range 55 m | `MS_TYPE69_Shot`, 9 voices; no reload sound | Spread doesn't open (Q72); left hand 7 cm off the grip |
| SP-70 shotgun | `BP_Weapon_SP70` (`SM_SP70`) | 8 pellets × 13 damage, fan 0.0698 rad; falloff 8→20 m to 25%; range 25 m; 0.9 s a shot; 6 shells loaded singly; empty reload 3.809 s | `MS_Gunshot` preset | Static pump, no recoil |
| BreakRifle | `BP_Weapon_BreakRifle`, row `BreakRifle`: `SM_BreakRifle`, while reloading `SK_BreakRifle` (`A_BreakRifleReload_01`); brass from `BPC_EjectedShell` | The AMK-9's as placeholders; reload 2.58 s (perfect 2.04, missed 3.59) | The AMK-9's | Damage (Q111); leftovers in [`OPEN.md`](OPEN.md) |
| M1 Garand (Astra's M64) | `BP_Weapon_M1Garand`, row `M1Garand` | Starting values: 8 rounds, 0.3 s a shot, 26 damage, range 120 m, falloff 30→70 m to 60%, reload 1.84 s | `MS_Gunshot` preset, two takes; ping after the last round | No reload animation |
| Four pistols | `BP_Weapon_Nambu14` (Empire), `_Beretta92F` (Allies), `_MakarovPM` (Soviets), `_SWM29` (all) in `Weapons/Sidearms` | 8 rounds, the SWM29 6 (Mustafa); damage 16/13/13/38, range 40–50 m, reload 1.5–2.4 s are provisional; up in 0.33 s, a click waits 0.17 s (`FireAfterAimS`) | Nambu14, SWM29: `MS_Gunshot` presets; the others the TYPE-69's | Reload is one still pose |

## Vehicles

| Vehicle | Assets | Numbers | Status and open items |
|---|---|---|---|
| Hornet (Empire, Tier 1) | `Vehicles/Empire/Hornet`: `SK_Hornet`, `M_Hornet`, `BP_Hornet`, `ABP_Hornet`, `MI_Hornet_Empire` | 3.05×1.01×3.06 m; LODs 17,728/8,900/3,996/1,452; 4096 at 2048; 12 m/s; gun ±60°, 40° up, 17.5° down; about 0.5 ms a frame | Works; dip and camera limit in [`OPEN.md`](OPEN.md) |
| Leaper (Soviets, Tier 2) | `Vehicles/Soviets/Leaper`: `SK_Leaper`, `CR_Leaper`, `ABP_Leaper`, `BP_Leaper`, `MI_Leaper_Soviets` | 5.01×7.50×4.46 m, hull 60 cm higher since 25 Dec; 5 m/s; LODs 30,332/15,768/7,164/2,800; gun reaches the ground from 5.9 m; `SetDamagedLook` switches the paint; knockdown 2.5 s | New model and walk, 25 Dec; root scale 100 (Q49) |
| Parked | `CheckParked`, `bParkWhenIdle` in both | Empty for 1 s: the tick's steps stop | Built |
| Getting in | `IA_EnterVehicle`, `BPI_Vehicle` (`Vehicles/Shared`), `ABP_Soldier_Seated` | E, nearer vehicle first | Shared seats and vehicle health not built |

## Environment & Foliage Kits (Astra)

| Kit | Unreal path; lib | Installed? | Approved? | Status |
|---|---|---|---|---|
| Townhouse Quarter | `Level-Kit/Structures/Townhouse`; lib `Environment\Townhouse Quarter` | Yes, 12–14 Dec | Yes, for now; roof A applied (Q30) | Measures in [`KIT_SPEC.md`](KIT_SPEC.md); colour per building (Q25); brick proofs in `Proofs` |
| Urban Flora V2 | `Level-Kit/Foliage/UrbanFlora`; lib `Flower_Rollout` | Yes, 15 Dec | Yes, settled | — |
| Street Props | `Level-Kit/Props/StreetProps` | Yes, 15 Dec | Yes, for now | 14 meshes |
| GroundEdge | `Level-Kit/Props/GroundEdge`; lib `Environment\GroundEdge` | Yes, 19 Dec | Yes, revision 02 | 114 assets; kerb 15 cm (Q80) |
| Gründerzeit kit (Phase 1, V1.1) | `Level-Kit/Structures/Gruenderzeit`; lib `Environment\Gruenderzeit\Building` | Yes, 19–20 Dec | Yes | 26 meshes; Quarter (default) and darker Klinker brick |
| GründerStreet (Phase 2) | `Level-Kit/Props/GruenderStreet`; lib `…\Street` | Yes | Yes, original lantern spike | 13 meshes |
| Viaduct & Works (Phase 3) | `Level-Kit/Structures/Viaduct`; lib `…\Viaduct` | Yes | Yes, with the curved viaduct | 29 meshes |
| Gründerzeit District | The two gyms; lib `…\District` | Yes, 20–21 Dec | Yes, both finishes | Own materials (Q96) |
| Large viaduct arches | 6 curved meshes | Yes, 20 Dec | Pending | `ArchReview\index.html` |
| Library only | lib `Half_Timbered` (48 meshes) with `Half_Timbered_Corner` (40); `Brick_Proof\Fidelity\Joint\FBX`; `Quarter_Damage` | No | — | Half-timbered kit (Q93); five corrected corner walls; damage set, 4 of 16 painted |
| Allies flag and insignia V01 | lib `Insignia\Allies\V01` | No | Pending | — |
| Vegetation catalogue | lib `Environment\Vegetation` | Shortcuts only | Q95 | 81 pieces, 57 in production |
| Wooden chairs | `Level-Kit/Props/WoodenChairs` | Yes, 22 Dec | Yes | 7 meshes |
| Linden trees | `Level-Kit/Foliage/Linden` | Yes, 22 Dec | Yes | Two trees, five finishes; shots pass crowns |
| Conventional Fire (Comic Blast kit) | `VFX`; lib `VFX\ComicBlast_Kit` | Yes, 23 Dec | Yes | `NS_ComicBlast`: in the Gym, J one, K five; no weapon uses it |
| Headquarters (Astra's Signal Station, infantry barracks) | `Environment/SovietBase/Headquarters` (`BP_Headquarters_Soviet`) and `/Signal_Station`; lib `Environment\Soviet_Base\Signal_Station` | Yes, 25 Dec | Yes | 22.3×13.0×9.9 m, hall 17.4×8.1 m, furnished; LODs 30,761/14,267/5,794/2,568; three gates. In it four buy terminals (`Environment/SovietBase/Terminal`: `BP_BuyTerminal`, `SM_Quartermaster`), looks only |

## Core Gameplay Systems

| System | Assets | Settings | Status |
|---|---|---|---|
| Camera | `BPC_ShambleFollowCamera`, `DA_ShambleCamera` | [`ART_DIRECTION.md`](ART_DIRECTION.md); you see 17 m across, 20 ahead, 2.5 behind | Works |
| Comic look | `PPV_ComicLook`, `MI_PP_ComicLook`, `M_PP_ComicLook` | Exposure Compensation 0; [`LOOK.md`](LOOK.md) | Works |
| Vision | `BPC_Vision`; shade `PPV_Vision` | Eyes 165 cm, 190°, 0.1 s fade | Works; every gun fades with its holder |
| See-through | `BP_SeeThrough`, `MPC_SeeThrough`; `BP_Headquarters_Hall` | Walls down to 125 cm in 0.2 s; 250 cm circle. Headquarters: to 86 cm, no circle | House B: 1.0 ms GT inside, Headquarters 0.07 ms |
| Aim | `UpdateAimPoint` on the soldier, `BPL_Aim` | One aim point for his gun and both vehicles; the gun goes down at a wall | 216 of 216 test shots right |
| Aim lines | `BP_AimLine`, `M_AimLine`, `BPC_GunArc` | Dark to where the shot stops, red on to the cursor; vehicle reach view: G | Works |
| Damage | `Core/Damage`: `BPC_Health`, `BPL_Damage`, `BPI_Damageable`, `DT_Damage`; `WBP_HealthReadout` | Soldier 100 health, back after 4 s (test only). Shares, proposed by the advisor: Bullet 1/0.5/0, AntiTank 0.5/1.5/1.5 on Soldier/Light/Medium | Soldiers and dummies; the server decides |
| Comic gunfire | `VFX/Gunfire`: `BP_ComicEffects` (one per computer), `DT_ComicGuns`, `DT_ComicSurfaces`, nine `NS_Comic…` | One call a shot (`PlayComicShot`); 400 marks for 10 s, 144 hits, 64 flashes | On all nine guns since 26 Dec; vehicles keep their old lines. 48 firing: +58 draws, 0.38 ms GPU, about 0.33 ms GT |
| Menu and UI | `WBP_GameMenu`, `IA_Menu`, `WBP_ReloadBar`, `WBP_AmmoReadout`, `SG_GameOptions` | Low to Ultra via `r.ForceLOD`; reload bar and aim line edge; the gun's name above the ammo, for now | Placeholder look |
| Local player services | The ownership fix | Local player only: ticks 650→225 with 48 | No network sign-off |
| Shots | `ShotChannel` on `BP_WeaponBase` | Channel `Shot` (`Config/DefaultEngine.ini`); sight on Visibility | Part B OPEN |
| Sound | `MS_Gunshot` (near to 20 m, far from 50 m), `CON_Gunshot`, `CON_Casing`, `BPC_AudioListener`; the Gym's sound range | Shots to 130 m, 16 at once; two casings within 12 m. Volume tag `Indoor` plays Astra's Hall; `IndoorTight` (none yet) Medium, and Small from 50 m | No room shots for the TYPE-69, Beretta, Makarov |
| Casings | `NS_Casings`, `BP_Casings`, five models in `Weapons/Casings` | Lie 10.5 s, 500 at most, within 25 m | Every gun; +14 draws, up to 0.1 ms GPU |
| Custom stencils | — | 1 crates, 2 characters and weapons, 3 foliage, 4 kit | — |

## Performance (Laptop, Game Thread)

| Measurement | Median/95th (ms) | Notes |
|---|---|---|
| Stage 1, packaged, 48 running (20 Dec) | 9.63/13.94 | Before the fix. More rows, and Astra's unsigned budgets (Q86): [`PERFORMANCE_AND_UE59_STANDARDS.md`](PERFORMANCE_AND_UE59_STANDARDS.md) |
| Floor machine | Ryzen 5 5600, RTX 3060, 16 GB, Medium | The laptop at Epic is the reference |

## Known Problems / Technical Debt

- Not run over a real network: shots, damage, aim, comic gunfire, doors.
- `DumpDetailedPrimitives` crashes the editor in Play, and so can deleting an asset in the open editor before saving. `HighResShot` always draws the best versions: use `Shot`.
- A grey halo behind a tank's fire at pale walls, from the project's Lumen setting.
- At House B's door the see-through swaps 418 materials in one frame (9.5 ms).
- `r.ForceLOD` is missing in Shipping (Q56, Q57).
- Never change a column default in `S_WeaponNumbers`: it rewrites every row still holding it.
