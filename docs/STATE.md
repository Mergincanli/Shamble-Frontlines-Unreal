# Project state

Last updated: 2026-12-24 12:45 (Amsterdam)

Cap: 2,000 words. What the Unreal project and Astra's library hold now. Paths sit under `/Game/Shamble/`, levels in `Maps`; "lib" is `D:\ChetGTP\outputs\`. Status: tool reports; "unseen": not yet in Play.

## Project & Tools

| Item | Now |
|---|---|
| Engine | Unreal Engine 5.9, Blueprint only; plugins `Kimodo` and `AnimGenOffline` (21 Dec); `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Lore | Local server on the PC, a revision per save ([`LORE.md`](LORE.md)). Last check-in with a message: 24 Dec, 01:55; the Headquarters' dropping walls (11:55) not yet |
| Unreal Assistant | Claude Code in the editor; Opus 5.6 at Xhigh since 21 Dec |
| Blender | PC 5.2.3 LTS, Blender Lab MCP add-on 1.0.3; cloud 4.3.2 |

## Levels & Maps

| Level | What it is | Status |
|---|---|---|
| `Lvl_Design_01` (the Gym) | 160×160 m: museum, wall gallery, Houses A and B, the Headquarters between them, ranges, `BP_TargetDummy` pawns, sound range | In use |
| `Lvl_Map01_Blockout` | Map 01 from Mustafa's sketch, about 370 m; nine `BP_HarvesterSpot`; three team starts (`BP_StartTagGameMode`) | Blockout, no navmesh; the painted ground is a look only, the hidden mesh `Ground` is the floor |
| `Lvl_ThirdPerson`, `Lvl_ShambleCameraTest` | First test street; Mustafa's own test level | Exist |
| `Lvl_GroundEdge_Landscape`, `Lvl_GroundEdge_Tools`, `L_GroundIntegration_Test` | Landscape; tools board; ground pass 2 | Exist |
| `L_Gruender_District`, `L_Gruender_District_Dusk` | The two showcase gyms; Dusk adds 21 shadow-casting lights | Unseen, cost unmeasured |

## Characters & Animation

| Character | Assets | Numbers | Status and open items |
|---|---|---|---|
| Conscript (Soviets) | `SKM_Conscript_CDX` on `SK_Mannequin` in `BP_ThirdPersonCharacter`; runs in `Characters/Soviets/Conscript/Run` (`BPC_ConscriptRun`, `SKM_Conscript_Run`, `AS_Conscript_Run_A`, `AS_Conscript_Run_B`, `BS_Conscript_Carry`, `ABP_Soldier_Rifle`); lib `Character\The Soviets\Conscript\Current` | 41,688 triangles, one LOD; run mesh about 187 MB (Q70); 630 cm/s | Run 20; untested on the network, in crowds, on slopes. Astra's next install of `BPC_ConscriptRun` or `ABP_Soldier_Rifle` wipes our work in them (fast turn, elbow, grip, raise, stock, pistol hold, `FittedGun`, `MeshRest`, `SupportTurn`); the project's `Characters/README.md` puts it back |
| Aim, all soldiers | `BPC_ConscriptRun` (`AimRaiseSpeedPerS`, `SP70Pose`, `bAimGripOnRight`), `ABP_Soldier_Rifle` (`AimOrCarry`) | Rifles up in 0.25 s, SP-70 and the Conscript's TYPE-69 0.3 s; the Conscript's `AimElbowDropDeg` 60, his right hand on the grip of the AMK-9 and BreakRifle | Other players don't see a soldier aim |
| Conscript: fast turn | `BPC_ConscriptRun` (Tuning/Turn) | `AimTurnSpeedDegPerSec` 1440, `StandTurnSpeedDegPerSec` 900, `MoveTurnSpeedDegPerSec` 720, `bUseLegacyTurnClamp` off: 90°/180° standing in 0.10/0.20 s | Boots can slide (Q104) |
| Crouch | Left Ctrl; `bAllowsCrouch` | Capsule 90→70 cm, speed 0, eyes stay at 165 cm | SP-70, or any gun on the Conscript; lower eyes and hit height are OPEN |
| Imperial Soldier (Empire) | `Characters/Empire/ImperialSoldier`: `SK_ImperialSoldier`, `M_ImperialSoldier`, `BP_ImperialSoldier`, `MI_ImperialSoldier_Empire`; his walk: `ABP_ImperialSoldier` (child of `ABP_Soldier_Rifle`), `Walk/BS_ImperialWalk`, 32 clips | LODs 17,994/8,988/3,952/1,496, LOD2 at the camera; 196 cm; 4096 at 2048 | LOD1 at the camera decided (LOD2 switch to 0.20), not applied; Q84. Rifle walk since 23 Dec |
| Allied Peacekeeper V3.1 (Allies) | `Characters/Allies/Peacekeeper`: `SK_AlliedPeacekeeper`, `M_AlliedPeacekeeper`, `BP_AlliedPeacekeeper` (SP-70 by default), `MI_AlliedPeacekeeper_Allies` | LODs 17,994/8,928/3,992/1,600, LOD2 at the camera; 186.13 cm; four 4096 maps at 2048 | Hands cross the gun at LOD3; unarmed walk clips; trait Q99 |

## Weapons

| Part | Now |
|---|---|
| Parent | `BP_WeaponBase` in `Weapons`: DecideShot and ShowShot, not replicated yet; slots for mesh, name (`DisplayName`), shot, three reload sounds, animation, tracer, flash and `CasingModel`; `PutAway` and `TakeOut` for a swap |
| Table | `DT_Weapons`, struct `S_WeaponNumbers` (44 columns); each weapon names its row in `NumbersRow`. Enums `E_WeaponFireMode` (Single, Automatic), `E_WeaponDamageType` (unread) |
| Test loadout | `bTestLoadout` on `BP_ThirdPersonCharacter`, on by default: the player carries `LoadoutSlots` (nine guns), and 1 to 9 (`IA_WeaponSlot`) or the wheel (`IA_WeaponCycle`) call `SwapWeapon`, instantly |

| Weapon | Blueprint | Numbers | Sound | Open |
|---|---|---|---|---|
| AMK-9 rifle | `BP_Weapon_AMK9` (`SM_AMK9`) | 1 round, 1.2 s a shot, 50 damage, range 200 m; ready 2.49 s; active reload sweet spot 70–75%, `PerfectRate` 4, `MissPenaltyS` 1.0 | `MS_AMK9_Shot`, `MS_AMK9_Handling`; heard to 130 m | Ignores `FireMode` (Q105) |
| TYPE-69 SMG | `BP_Weapon_TYPE69` (`SM_TYPE69`), row `TYPE69` | 0.1 s a shot, 13 rounds, 8 damage, 1.90 s reload; spray-tool spread: at rest 0.060 rad aiming, 0.100 from the hip, +0.0050 a shot to 0.160, recovers 0.70 rad/s; damage 15→35 m down to 20%; range 55 m; LOD1 reads at the camera (Q89) | `MS_TYPE69_Shot`, 9 voices; no reload sound | Spread doesn't open, sounds overlap (Q72); left hand 7 cm off the grip |
| SP-70 shotgun | `BP_Weapon_SP70` (`SM_SP70`) | 8 pellets × 13 damage, fan 0.0698 rad; falloff 8→20 m to 25%; range 25 m; 0.9 s a shot; 6 shells loaded singly; empty reload 3.809 s | `MS_Gunshot` preset; reload start, shell, rechamber | Static pump, no recoil |
| BreakRifle | `BP_Weapon_BreakRifle`, row `BreakRifle`: `SM_BreakRifle`, while reloading `SK_BreakRifle` (`A_BreakRifleReload_01`); brass from `BPC_EjectedShell` | The AMK-9's as placeholders; reload 2.58 s (perfect 2.04, missed 3.59); LODs 4,200/2,000/836/528 | The AMK-9's | Damage (Q111); leftovers in [`OPEN.md`](OPEN.md) |
| M1 Garand (Astra's M64, dark walnut) | `BP_Weapon_M1Garand`, row `M1Garand` | Starting values: 8 rounds, 0.3 s a shot, 26 damage, range 120 m, falloff 30→70 m to 60%, reload 1.84 s | `MS_Gunshot` preset, two takes; ping after the last round | No reload animation; the clip doesn't fly out |
| Four pistols | `BP_Weapon_Nambu14` (Empire), `_Beretta92F` (Allies), `_MakarovPM` (Soviets), `_SWM29` (all) in `Weapons/Sidearms`; rows by the same names | 8 rounds, the SWM29 6 (Mustafa); damage 16/12/13/38, range 40–50 m, reload 1.5–2.4 s are provisional. One hand (`bOneHanded`): up in 0.33 s, a click waits 0.17 s (`FireAfterAimS`) | Nambu14, SWM29: `MS_Gunshot` presets; the others the TYPE-69's | Reload is one still pose |

## Vehicles

| Vehicle | Assets | Numbers | Status and open items |
|---|---|---|---|
| Hornet (Empire, Tier 1) | `Vehicles/Empire/Hornet`: `SK_Hornet`, `M_Hornet`, `BP_Hornet`, `ABP_Hornet`, `MI_Hornet_Empire` | 3.05×1.01×3.06 m; LODs 17,728/8,900/3,996/1,452; 4096 at 2048; 12 m/s; gun ±60°, 40° up, 17.5° down; about 0.5 ms a frame | Works; dip and camera limit in [`OPEN.md`](OPEN.md) |
| Leaper (Soviets, Tier 2) | `Vehicles/Soviets/Leaper`: `SK_Leaper`, `CR_Leaper`, `ABP_Leaper`, `BP_Leaper`, `MI_Leaper_Soviets` | 5.01×7.50×4.46 m; LODs 31,876/15,984/7,124/2,800; knockdown 2.5 s (`KnockTimeS`, `KnockWeapon`) | Works; root scale 100 (Q49); rest in [`OPEN.md`](OPEN.md) |
| Parked | `CheckParked`, `bParkWhenIdle` in both | Empty and at rest for 1 s: the tick's steps stop | Built |
| Getting in | `IA_EnterVehicle`, `BPI_Vehicle` (`Vehicles/Shared`), `ABP_Soldier_Seated` | E, nearer vehicle first | Shared seats not built |

## Environment & Foliage Kits (Astra)

| Kit | Unreal path; lib | Installed? | Approved? | Status |
|---|---|---|---|---|
| Townhouse Quarter | `Level-Kit/Structures/Townhouse`; lib `Environment\Townhouse Quarter` | Yes, 12–14 Dec | Yes, for now; roof A applied (Q30) | Measures in [`KIT_SPEC.md`](KIT_SPEC.md); colour per building (Q25); brick proofs in `Proofs` |
| Urban Flora V2 | `Level-Kit/Foliage/UrbanFlora`; lib `Flower_Rollout` | Yes, 15 Dec | Yes, settled | — |
| Street Props | `Level-Kit/Props/StreetProps` | Yes, 15 Dec | Yes, for now | 14 meshes |
| GroundEdge | `Level-Kit/Props/GroundEdge`; lib `Environment\GroundEdge` | Yes, 19 Dec | Yes, revision 02 | 114 assets; kerb 15 cm (Q80) |
| Gründerzeit kit (Phase 1, V1.1) | `Level-Kit/Structures/Gruenderzeit`; lib `Environment\Gruenderzeit\Building` | Yes, 19–20 Dec | Yes | 26 meshes; Quarter (default) and darker Klinker brick |
| GründerStreet (Phase 2) | `Level-Kit/Props/GruenderStreet`; lib `…\Street` | Yes | Yes, original lantern spike | 13 meshes |
| Viaduct & Works (Phase 3) | `Level-Kit/Structures/Viaduct`; lib `…\Viaduct` | Yes | Yes, with the curved viaduct | 29 meshes: arches, track curves, turnout, buffers, factory, chimney |
| Gründerzeit District | The two gyms; lib `…\District` | Yes, 20–21 Dec | Yes, both finishes | Own materials (Q96) |
| Large viaduct arches | 6 curved meshes | Yes, 20 Dec | Pending | `ArchReview\index.html` |
| Library only | lib `Half_Timbered` (48 meshes) with `Half_Timbered_Corner` (40); `Brick_Proof\Fidelity\Joint\FBX`; `Quarter_Damage` | No | — | Half-timbered kit (Q93); five corrected corner walls, newer than the game's; damage set, 4 of 16 painted |
| Allies flag and insignia V01 | lib `Insignia\Allies\V01` | No | Pending | — |
| Vegetation catalogue | lib `Environment\Vegetation` | Shortcuts only | Q95 | 81 pieces, 57 in production |
| Wooden chairs | `Level-Kit/Props/WoodenChairs` | Yes, 22 Dec | Yes | 7 meshes |
| Linden trees | `Level-Kit/Foliage/Linden` | Yes, 22 Dec | Yes | Two trees, five finishes; shots pass crowns |
| Conventional Fire (Comic Blast kit) | `VFX`; lib `VFX\ComicBlast_Kit` | Yes, 23 Dec | Yes | `NS_ComicBlast`, `BP_ComicBlastGym`: in the Gym, J one blast, K five; not on any weapon |
| Headquarters (Astra's Signal Station, infantry barracks) | `Environment/SovietBase/Headquarters` (`BP_Headquarters_Soviet`) and `/Signal_Station`; lib `Environment\Soviet_Base\Signal_Station` | Yes, 24 Dec, in the Gym | Yes; new back wall and dropping walls await his look | 22.3×13.0×9.9 m, hall 17.4×8.1 m; LODs 20,983/10,500/4,800/2,088; three gates; 43 draws outside |

## Core Gameplay Systems

| System | Assets | Settings | Status |
|---|---|---|---|
| Camera | `BPC_ShambleFollowCamera`, `DA_ShambleCamera` | Set in [`ART_DIRECTION.md`](ART_DIRECTION.md); you see 17 m across, 20 ahead, 2.5 behind (calculated) | Works |
| Comic look | `PPV_ComicLook`, `MI_PP_ComicLook`, `M_PP_ComicLook` | Exposure Compensation 0; [`LOOK.md`](LOOK.md) | Works |
| Vision | `BPC_Vision`; shade `PPV_Vision` | Eyes 165 cm, 190°, 0.1 s fade | Works; every gun fades with its holder |
| See-through | `BP_SeeThrough`, `MPC_SeeThrough`; `BP_Headquarters_Hall` | Walls down to 125 cm in 0.2 s; 250 cm circle. Headquarters: to 86 cm, no circle | House B: 1.0 ms GT inside. Headquarters since 24 Dec: 0.07 ms; needs one `BP_SeeThrough` in the level, or the cursor stops on hidden walls |
| Aim line | `BP_AimLine`, `BPI_ShotLine`, `BPC_GunArc` | Magenta, owner only; debug reach view: G | Works |
| Menu and UI | `WBP_GameMenu`, `IA_Menu`, `WBP_ReloadBar`, `WBP_AmmoReadout`, `SG_GameOptions` | Low to Ultra via `r.ForceLOD`; reload bar toggle; the gun's name above the ammo, for now | Built |
| Local player services (the ownership fix) | `BP_ThirdPersonCharacter`, `BPC_Vision`, `BP_Weapon_AMK9`, `BPC_HandlingClock`, `BP_SeeThrough` | Local player only: ticks 650→225 with 48 | No network sign-off |
| Shots | `ShotChannel` on `BP_WeaponBase`; tracer `M_ShotTracer` | Channel `Shot` (`Config/DefaultEngine.ini`); sight and aim on Visibility | Part B OPEN |
| Sound | `MS_Gunshot` (near to 20 m, far from 50 m), `CON_Gunshot`, `CON_Casing`, `BPC_AudioListener`; the Gym's sound range | Shots to 130 m, 16 at once; two casings within 12 m. Volume tag `Indoor` (Houses A, B, Headquarters) plays Astra's Hall; `IndoorTight` (none yet) Medium, and Small from 50 m | No room shots for the TYPE-69, Beretta, Makarov; `check_sounds.py` checks every gun |
| Casings | `NS_Casings`, `BP_Casings`, five models in `Weapons/Casings` | Lie 10.5 s (`CasingLifeS`), 500 at most, within 25 m | Every gun; the AMK-9 and SWM29 at the reload. +14 draws, up to 0.1 ms GPU |
| Custom stencils | — | 1 crates, 2 characters and weapons, 3 foliage, 4 kit | — |

## Performance (Laptop, Game Thread)

| Measurement | Median/95th (ms) | Notes |
|---|---|---|
| Stage 1, packaged, 48 running (20 Dec) | 9.63/13.94 | Before the fix. More rows, and Astra's unsigned budgets (Q86): [`PERFORMANCE_AND_UE59_STANDARDS.md`](PERFORMANCE_AND_UE59_STANDARDS.md) |
| Floor machine | Ryzen 5 5600, RTX 3060, 16 GB, Medium | The laptop at Epic is the reference |

## Known Problems / Technical Debt

- A standing soldier can't be hit: capsule and mesh ignore `Shot`. The cursor passes the Leaper's legs (Q110).
- Below 60 fps `KnockStep` drags the body, at 30 fps up to 80 m.
- `BPC_ConscriptRun` and `BPC_Vision` cast to weapon classes (20 Dec).
- At House B's door the see-through swaps 418 materials in one frame (9.5 ms).
- `r.ForceLOD` is missing in Shipping (Q56, Q57). Room reverb on every sound (Q55).
- Never change a column default in `S_WeaponNumbers`: it rewrites every row still holding it.
