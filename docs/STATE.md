# Project state

Last updated: 2026-12-23 01:30 (Amsterdam)

Cap: 2,000 words. What is in the Unreal project and Astra's library now. Paths sit under `/Game/Shamble/`, levels in `Maps`; "lib" is `D:\ChetGTP\outputs\`. Status is from the tools' reports; "unseen" means not yet seen in Play.

## Project & Tools

| Item | Now |
|---|---|
| Engine | Unreal Engine 5.9, Blueprint only; plugins `Kimodo` and `AnimGenOffline` (21 Dec); `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Lore | Local server on the PC, a revision per save ([`LORE.md`](LORE.md)). Last check-in with a message: 22 Dec, 17:46; the animation work and pistols of 23 Dec not yet |
| Unreal Assistant | Claude Code in the editor; Opus 5.6 at Xhigh since 21 Dec |
| Astra | ChatGPT/Codex: models, textures, audits, installs; [skills](../.agents/skills/) |
| Blender | PC 5.2.3 LTS, Blender Lab MCP add-on 1.0.3; cloud 4.3.2 |

## Levels & Maps

| Level | What it is | Status |
|---|---|---|
| `Lvl_Design_01` (the Gym) | 160×160 m: museum, wall gallery, Houses A and B, ranges, `BP_TargetDummy` pawns, sound range, GroundEdge display | In use |
| `Lvl_Map01_Blockout` | Map 01 from Mustafa's sketch, about 370 m; nine `BP_HarvesterSpot`; three team starts (`BP_StartTagGameMode`) | Blockout, no navmesh; painted ground since 22 Dec, a look only: the hidden mesh `Ground` stays the floor |
| `Lvl_ThirdPerson`, `Lvl_ShambleCameraTest` | Template with the first test street; Mustafa's own test level | Exist |
| `Lvl_GroundEdge_Landscape`, `Lvl_GroundEdge_Tools`, `L_GroundIntegration_Test` | Nine-layer Landscape; tools board; ground pass 2 (RVT, splines, PCG) | Exist |
| `L_Gruender_District`, `L_Gruender_District_Dusk` | The two showcase gyms: district, curved viaduct and track curves in both bricks; Dusk adds 21 shadow-casting lights | Unseen, cost unmeasured |

## Characters & Animation

| Character | Assets | Numbers | Status and open items |
|---|---|---|---|
| Conscript (Soviets) | `SKM_Conscript_CDX` on `SK_Mannequin` in `BP_ThirdPersonCharacter`; runs in `Characters/Soviets/Conscript/Run` (`BPC_ConscriptRun`, `SKM_Conscript_Run`, `AS_Conscript_Run_A`, `AS_Conscript_Run_B`, `BS_Conscript_Carry`, `ABP_Soldier_Rifle`); lib `Character\The Soviets\Conscript\Current` | 41,688 triangles, one LOD; run mesh about 187 MB (Q70); 630 cm/s; 443 coat shapes | Run 20 since 20 Dec; untested on the network, in crowds, on slopes. 13 Dec Blender fix not reimported. Not Astra's, lost at her next install: the fast turn, the aim elbow, `FittedGun`, the raise and the SP-70's stock, and `SupportTurn` in `ABP_Soldier_Rifle`; the project's `Characters/README.md` puts them back |
| Aim, all soldiers | `BPC_ConscriptRun` (`AimRaiseSpeedPerS`, `SP70Pose`), `ABP_Soldier_Rifle` (`AimOrCarry`) | Rifles up in 0.25 s, SP-70 and the Conscript's TYPE-69 0.3 s; SP-70's stock in the shoulder; the Conscript's `AimElbowDropDeg` 60 | 23 Dec; other players don't see a soldier aim |
| Conscript: fast turn | `BPC_ConscriptRun` (Tuning/Turn) | `AimTurnSpeedDegPerSec` 1440, `StandTurnSpeedDegPerSec` 900, `MoveTurnSpeedDegPerSec` 720, `bUseLegacyTurnClamp` off: 90°/180° standing in 0.10/0.20 s | Boots can slide (Q104) |
| Crouch | Left Ctrl; `bAllowsCrouch` | Capsule 90→70 cm, speed 0, eyes stay at 165 cm | SP-70, or any gun on the Conscript; lower eyes and hit height are OPEN |
| Imperial Soldier (Empire) | `Characters/Empire/ImperialSoldier`: `SK_ImperialSoldier`, `M_ImperialSoldier`, `BP_ImperialSoldier`, `MI_ImperialSoldier_Empire`; his walk: `ABP_ImperialSoldier` (child of `ABP_Soldier_Rifle`), `Walk/BS_ImperialWalk`, 32 clips | LODs 17,994/8,988/3,952/1,496, LOD2 at the camera; 196 cm; 4096 at 2048 | LOD1 at the camera decided (LOD2 switch 0.2779→0.20), not applied; hand 8 cm into the armour; Q84. Rifle walk since 23 Dec: feet slide 2–3 cm a step aiming (was 11–27), rifles 4–7 cm lower |
| Allied Peacekeeper V3.1 (Allies) | `Characters/Allies/Peacekeeper`: `SK_AlliedPeacekeeper`, `M_AlliedPeacekeeper`, `BP_AlliedPeacekeeper` (SP-70 by default), `MI_AlliedPeacekeeper_Allies` | LODs 17,994/8,928/3,992/1,600, LOD2 at the camera; 186.13 cm; four 4096 maps at 2048 | Since 20 Dec; hands cross the gun at LOD3; unarmed walk clips; trait Q99 |

## Weapons

| Part | Now |
|---|---|
| Parent | `BP_WeaponBase` in `Weapons`: DecideShot and ShowShot, not replicated yet; slots `Mesh`, `ShotSound`, `FireAnim`, `TracerMaterial`, `MuzzleFlash`; `PutAway` and `TakeOut` for a swap |
| Table | `DT_Weapons`, struct `S_WeaponNumbers` (44 columns); each weapon names its row in `NumbersRow`, read once at Begin Play. Enums `E_WeaponFireMode` (Single, Automatic), `E_WeaponDamageType` (Bullet, unread). |
| Test loadout | `bTestLoadout` on `BP_ThirdPersonCharacter`, on by default: the player's soldier carries `LoadoutSlots` (four guns, four pistols), and 1 to 8 (`IA_WeaponSlot`) or the wheel (`IA_WeaponCycle`) call `SwapWeapon`, instantly |

| Weapon | Blueprint | Numbers | Sound | Open |
|---|---|---|---|---|
| AMK-9 rifle | `BP_Weapon_AMK9` (`SM_AMK9`) | 1 round, 1.2 s a shot, 50 damage, range 200 m; ready 2.49 s; active reload sweet spot 70–75%, `PerfectRate` 4, `MissPenaltyS` 1.0 | `MS_AMK9_Shot`, `MS_AMK9_Handling`; heard to 130 m | Ignores `FireMode` (Q105) |
| TYPE-69 SMG | `BP_Weapon_TYPE69` (`SM_TYPE69`), row `TYPE69` | 0.1 s a shot, 13 rounds, 8 damage, 1.90 s reload; spray-tool spread: at rest 0.060 rad aiming, 0.100 from the hip, +0.0050 a shot to 0.160, recovers 0.70 rad/s; damage 15→35 m down to 20%; range 55 m; LOD1 reads at the camera (Q89) | `MS_TYPE69_Shot`, 9 voices; no reload sound | Spread doesn't open, sounds overlap (Q72); left hand 7 cm off the grip |
| SP-70 shotgun | `BP_Weapon_SP70` (`SM_SP70`) | 8 pellets × 13 damage, fan 0.0698 rad; falloff 8→20 m to 25%; range 25 m; 0.9 s a shot; 6 shells loaded singly; empty reload 3.809 s | The TYPE-69's shot; no pump or shell sound | Static pump, no recoil |
| BreakRifle | `BP_Weapon_BreakRifle`, row `BreakRifle`: `SM_BreakRifle`, while reloading `SK_BreakRifle` (`A_BreakRifleReload_01`); brass from `BPC_EjectedShell` | The AMK-9's as placeholders; reload 2.58 s (perfect 2.04, missed 3.59); LODs 4,200/2,000/836/528, two 2048 maps; 0.05–0.07 ms per reloading rifle, editor | The AMK-9's | Role and damage (Q111); leftovers in [`OPEN.md`](OPEN.md) |
| Four pistols | `BP_Weapon_Nambu14` (Empire), `_Beretta92F` (Allies), `_MakarovPM` (Soviets), `_SWM29` (all) in `Weapons/Sidearms`; rows by the same names | 8 rounds, the SWM29 6 (Mustafa); damage 16/12/13/38, range 40–50 m, reload 1.5–2.4 s are provisional | Borrowed: TYPE-69's, SWM29 the AMK-9's | Still held like a rifle; [`OPEN.md`](OPEN.md) |

## Vehicles

| Vehicle | Assets | Numbers | Status and open items |
|---|---|---|---|
| Hornet (Empire, Tier 1) | `Vehicles/Empire/Hornet`: `SK_Hornet`, `M_Hornet`, `BP_Hornet`, `ABP_Hornet`, `MI_Hornet_Empire` | 3.05×1.01×3.06 m; LODs 17,728/8,900/3,996/1,452; 4096 at 2048; 12 m/s; gun ±60°, 40° up, 17.5° down; about 0.5 ms a frame | Works; stencil 2 for now; dip and camera limit in [`OPEN.md`](OPEN.md) |
| Leaper (Soviets, Tier 2) | `Vehicles/Soviets/Leaper`: `SK_Leaper`, `CR_Leaper`, `ABP_Leaper`, `BP_Leaper`, `MI_Leaper_Soviets` | 5.01×7.50×4.46 m; LODs 31,876/15,984/7,124/2,800; knockdown 2.5 s (`KnockTimeS`, `KnockWeapon`) | Seats, gun, leap, knockdown built. The rest in [`OPEN.md`](OPEN.md); circle: Q108; root scale 100 (Q49) |
| Samovar (Soviets, Tier 1), Babushka | None | — | No models; the Samovar first |
| Parked | `CheckParked`, `bParkWhenIdle` in both | Empty and at rest for 1 s: the tick's steps stop | Built 22 Dec |
| Getting in | `IA_EnterVehicle`, `BPI_Vehicle` (`Vehicles/Shared`), `ABP_Soldier_Seated` | E, nearer vehicle first | Shared seats not built |

## Environment & Foliage Kits (Astra)

| Kit | Unreal path; lib | Installed? | Approved? | Status |
|---|---|---|---|---|
| Townhouse Quarter | `Level-Kit/Structures/Townhouse`; lib `Environment\Townhouse Quarter` | Yes, 12–14 Dec | Yes, for now; roof A applied (Q30) | Measures in [`KIT_SPEC.md`](KIT_SPEC.md); colour per building (Q25) |
| Urban Flora V2 | `Level-Kit/Foliage/UrbanFlora`; lib `Flower_Rollout` | Yes, 15 Dec | Yes, for now; the foliage look is settled | — |
| Street Props | `Level-Kit/Props/StreetProps` | Yes, 15 Dec | Yes, for now | 14 meshes |
| GroundEdge | `Level-Kit/Props/GroundEdge`; lib `Environment\GroundEdge` | Yes, 19 Dec | Yes, revision 02 | 114 assets; kerb 15 cm (Q80) |
| Gründerzeit kit (Phase 1, V1.1) | `Level-Kit/Structures/Gruenderzeit`; lib `Environment\Gruenderzeit\Building` | Yes, 19–20 Dec | Yes | 26 meshes; Quarter (default) and darker Klinker brick |
| GründerStreet (Phase 2) | `Level-Kit/Props/GruenderStreet`; lib `…\Street` | Yes | Yes, original lantern spike | 13 meshes |
| Viaduct & Works (Phase 3) | `Level-Kit/Structures/Viaduct`; lib `…\Viaduct` | Yes | Yes, with the curved viaduct | 29 meshes: arches (563 cm crown), 15° track curves (16 m radius), turnout, buffers, factory, chimney |
| Gründerzeit District | The two gyms; lib `…\District` | Yes, 20–21 Dec | Yes, both finishes | Own materials (Q96); Klinker recipe in the project's `LevelDesign\SHOWCASE_GYMS.md` |
| Large viaduct arches | 6 curved meshes | Yes, 20 Dec | Pending | `ArchReview\index.html` |
| Half-timbered kit | lib `Half_Timbered` (48) and `Half_Timbered_Corner` (40), both needed | No | — | 68 meshes, 4K atlas (Q93) |
| Five corrected corner walls | lib `Brick_Proof\Fidelity\Joint\FBX` | No | — | Newer than the game's |
| Damage set | lib `Quarter_Damage` | No | — | 16 shapes: 4 painted and exported, 12 waiting |
| Allies flag and insignia V01 | lib `Insignia\Allies\V01` | No | Pending | — |
| Vegetation catalogue | lib `Environment\Vegetation` | Shortcuts only | Q95 | 81 pieces, 57 in production |
| Brick and roof proofs | `Proofs` | Yes | Roof A applied | Brick rollout to pick |
| Wooden chairs | `Level-Kit/Props/WoodenChairs` | Yes, 22 Dec | Yes | 7 meshes, in the Gym's museum |
| Linden trees | `Level-Kit/Foliage/Linden` | Yes, 22 Dec | Yes | Two trees, five finishes, in the Gym's museum; shots pass crowns |
| Conventional Fire (Comic Blast kit) | `VFX`; lib `VFX\ComicBlast_Kit` | Yes, 23 Dec | Yes, third pass | Nine meshes, three textures; `NS_ComicBlast` only tests ink and colour so far |
| Soviet HQ (Tech Bunker) | lib `Environment\Soviet_Base\HQ_Bunker` | No | Pending | 4 meshes, 9.7×9.4 m, opening doors, radar; 6,164 triangles at the camera |

## Core Gameplay Systems

| System | Assets | Settings | Status |
|---|---|---|---|
| Camera | `BPC_ShambleFollowCamera`, `DA_ShambleCamera` | 24.5 m up, 34.7 m back, 30.7° down, 13° lens ([`ART_DIRECTION.md`](ART_DIRECTION.md)) | Works; turn limit on the Leaper gun only |
| Comic look | `PPV_ComicLook`, `MI_PP_ComicLook`, `M_PP_ComicLook` | Exposure Compensation 0; [`LOOK.md`](LOOK.md) | Works |
| Vision | `BPC_Vision`; shade `PPV_Vision` | Eyes 165 cm, 190°, 0.1 s fade | Works; every gun fades with its holder (`FadeActor`) |
| See-through | `BP_SeeThrough`, `MPC_SeeThrough` | Walls down to 125 cm in 0.2 s; 250 cm circle | House B only; 1.3 ms GT while inside |
| Aim line | `BP_AimLine`, `BPI_ShotLine`, `BPC_GunArc` | Magenta, owner only; debug reach view: G | Works |
| Menu and UI | `WBP_GameMenu`, `IA_Menu`, `WBP_ReloadBar`, `SG_GameOptions` | Low to Ultra via `r.ForceLOD`; reload bar toggle | Built |
| Local player services (the ownership fix) | `BP_ThirdPersonCharacter`, `BPC_Vision`, `BP_Weapon_AMK9`, `BPC_HandlingClock`, `BP_SeeThrough` | Local player only: ticks 650→225 with 48 local; a client with 47 soldiers 554→176 | No network sign-off |
| Shots | `ShotChannel` on `BP_WeaponBase`; tracer `M_ShotTracer` | Channel `Shot` (`Config/DefaultEngine.ini`); sight and aim on Visibility | Part B OPEN |
| Sound | `BPC_AudioListener`; the Gym's sound range | Shots to 130 m, at most 12 at once | — |
| Custom stencils | — | 1 crates, 2 characters and weapons, 3 foliage, 4 kit | — |

## Performance (Laptop, Game Thread)

| Measurement | Median/95th (ms) | Notes |
|---|---|---|
| Stage 1, packaged, 48 running (20 Dec) | 9.63/13.94 | Before the fix; more rows in [`PERFORMANCE_AND_UE59_STANDARDS.md`](PERFORMANCE_AND_UE59_STANDARDS.md) |
| Budgets (Astra's proposal) | GT and RT 9, RHI 8, GPU 11 at the 95th; frame 16.67 at the 99th, none over 20; server 12 | Unsigned (Q86) |
| Floor machine | Ryzen 5 5600, RTX 3060, 16 GB, Medium | The laptop at Epic is the reference |

## Known Problems / Technical Debt

- A standing soldier can't be hit: capsule and mesh ignore `Shot`. The cursor passes the Leaper's legs (Q110).
- Knock-down below 60 fps: `KnockStep` drags the body, at 30 fps up to 80 m.
- `BPC_ConscriptRun` and `BPC_Vision` cast to weapon classes (20 Dec); not rechecked since the BreakRifle changed both.
- See-through swap frame about 37 ms.
- `r.ForceLOD` is missing in Shipping (Q56, Q57). Room reverb on every sound (Q55).
- Never change a column default in `S_WeaponNumbers`: it rewrites every row still holding it.
