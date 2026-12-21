# Project state

Last updated: 2026-12-21 21:14 (Amsterdam)

Cap: 2,000 words. What is in the Unreal project and Astra's library now. Rules: [`DECISIONS.md`](DECISIONS.md); tasks: [`OPEN.md`](OPEN.md). Paths sit under `/Game/Shamble/`, levels in `Maps`; "lib" is `D:\ChetGTP\outputs\`. Status is from the tools' reports; "unseen" means not yet seen in Play.

## Project & Tools

| Item | Now |
|---|---|
| Engine | Unreal Engine 5.9, Blueprint only; plugins `Kimodo` and `AnimGenOffline` (21 Dec); `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Lore | Local server on the PC, a revision per save ([`LORE.md`](LORE.md)). Last check-ins with a message: 21 Dec, 16:42 and 19:18. Not in them, automatic backups only: the test loadout, the TYPE-69's numbers, the aim-elbow knob |
| Unreal Assistant | Claude Code in the editor; Opus 5.5 or Fable 5.2; effort High or Medium, Xhigh when hard |
| Astra | ChatGPT/Codex: models, textures, animation, audits, installs; [skills](../.agents/skills/) |
| Blender | PC 5.2.3 LTS with the Blender Lab MCP add-on 1.0.3; cloud 4.3.2, which may not open 5.2.3 files |

## Levels & Maps

| Level | What it is | Status |
|---|---|---|
| `Lvl_Design_01` (the Gym) | 160×160 m: museum, wall gallery, Houses A and B, ranges, `BP_TargetDummy` pawns, sound range, GroundEdge display | In use |
| `Lvl_Map01_Blockout` | Map 01 from Mustafa's sketch, about 370 m; nine `BP_HarvesterSpot`; three team starts (`BP_StartTagGameMode`) | Blockout, no navmesh; ground is OPEN |
| `Lvl_ThirdPerson`, `Lvl_ShambleCameraTest` | Template with the first test street; Mustafa's own test level | Exist |
| `Lvl_GroundEdge_Landscape`, `Lvl_GroundEdge_Tools`, `L_GroundIntegration_Test` | Nine-layer Landscape, the base for Map 01's ground; tools board; ground pass 2 (RVT, splines, PCG) | Exist |
| `L_Gruender_District`, `L_Gruender_District_Dusk` | The two showcase gyms (2,922 and 2,943 actors): the district after the concept art, the curved viaduct and the track curves, with Klinker copies beside the Quarter ones; Dusk adds 21 shadow-casting lights | Merged 21 Dec; unseen in Play, cost unmeasured; no dusk lights on the Klinker district |

## Characters & Animation

| Character | Assets | Numbers | Status and open items |
|---|---|---|---|
| Conscript (Soviets) | `SKM_Conscript_CDX` on `SK_Mannequin` in `BP_ThirdPersonCharacter`; runs in `Characters/Soviets/Conscript/Run` (`BPC_ConscriptRun`, `SKM_Conscript_Run`, `AS_Conscript_Run_A`, `AS_Conscript_Run_B`, `BS_Conscript_Carry`, `ABP_Soldier_Rifle`); lib `Character\The Soviets\Conscript\Current` | 41,688 triangles, one LOD; run mesh about 187 MB (Q70); 630 cm/s; 443 coat shapes | Run 20 installed 20 Dec, 17 routes passed; untested on the network, in crowds, on slopes, firing. 13 Dec Blender fix not reimported. The aim-elbow knob (`AimElbowDropDeg`, 0; `DropAimElbow`) isn't Astra's: her next install removes it (Q109) |
| Conscript: fast turn | `BPC_ConscriptRun` (Tuning/Turn) | `AimTurnSpeedDegPerSec` 1440, `StandTurnSpeedDegPerSec` 900, `MoveTurnSpeedDegPerSec` 720, `bUseLegacyTurnClamp` off: 90°/180° standing in 0.10/0.20 s | Built 21 Dec, unseen; boots can slide (Q104) |
| Crouch | Left Ctrl; `bAllowsCrouch` | Capsule 90→70 cm, speed 0, eyes stay at 165 cm | SP-70, or any gun on the Conscript; lower eyes and hit height are OPEN |
| Imperial Soldier (Empire) | `Characters/Empire/ImperialSoldier`: `SK_ImperialSoldier`, `M_ImperialSoldier`, `BP_ImperialSoldier`, `MI_ImperialSoldier_Empire`; `ImperialSoldier_Test` in the Gym | LODs 17,994/8,988/3,952/1,496, LOD2 at the camera; 196 cm; 4096 at 2048 | In since 19 Dec. LOD1 at the camera decided (LOD2 switch 0.2779→0.20), not applied; hand 8 cm into the armour; no run of his own; Q84 |
| Allied Peacekeeper V3.1 (Allies) | `Characters/Allies/Peacekeeper`: `SK_AlliedPeacekeeper`, `M_AlliedPeacekeeper`, `BP_AlliedPeacekeeper` (SP-70 by default), `MI_AlliedPeacekeeper_Allies` | LODs 17,994/8,928/3,992/1,600, LOD2 at the camera; 186.13 cm; four 4096 maps at 2048 | Installed 20 Dec, unseen; hands cross the gun at LOD3; no run of his own; trait Q99 |

## Weapons

| Part | Now |
|---|---|
| Parent | `BP_WeaponBase` in `Weapons`: DecideShot and ShowShot, not replicated yet; slots `Mesh`, `ShotSound`, `FireAnim`, `TracerMaterial`, `MuzzleFlash`; `PutAway` and `TakeOut` for a swap |
| Table | `DT_Weapons`, struct `S_WeaponNumbers` (44 columns); each weapon names its row in `NumbersRow`, read once at Begin Play. Enums `E_WeaponFireMode` (Single, Automatic), `E_WeaponDamageType` (Bullet, unread) |
| Old data assets | `DA_AMK9_Handling`, `DA_TYPE69_Handling`, `DA_SP70_Handling`: unread, except `BP_SoundPost` reads the AMK-9's (Q105) |
| Test loadout | `bTestLoadout` on `BP_ThirdPersonCharacter`, on by default: the player's soldier carries `LoadoutSlots` (all three guns), and 1, 2, 3 (`IA_WeaponSlot`) or the wheel (`IA_WeaponCycle`) call `SwapWeapon`. Instant (`DrawWeapon` holds a later draw time); a swap cancels a reload; 30 of 30 swaps passed; untested in vehicles |

| Weapon | Blueprint | Numbers | Sound | Open |
|---|---|---|---|---|
| AMK-9 rifle | `BP_Weapon_AMK9` (`SM_AMK9`), with its own bolt and reload graphs | 1 round, 1.2 s a shot, 50 damage, range 200 m; ready 2.49 s; active reload sweet spot 70–75%, `PerfectRate` 4, `MissPenaltyS` 1.0 | `MS_AMK9_Shot`, `MS_AMK9_Handling`; heard to 130 m | Ignores `FireMode` (Q105) |
| TYPE-69 SMG | `BP_Weapon_TYPE69` (`SM_TYPE69`), row `TYPE69` | 0.1 s a shot and 13 rounds (Mustafa, 21 Dec): 104 damage a magazine; 8 damage, 1.90 s reload; spray-tool spread: at rest 0.060 rad aiming, 0.100 from the hip, +0.0050 a shot to 0.160, recovers 0.70 rad/s; damage 15→35 m down to 20%; range 55 m; LOD1 reads at the camera (Q89) | `MS_TYPE69_Shot`, 9 voices; no reload sound | Spread doesn't open, sounds overlap (Q72); left hand 7 cm off the grip; mesh slot still `M_SMG` |
| SP-70 shotgun | `BP_Weapon_SP70` (`SM_SP70`) | 8 pellets × 13 damage, fan 0.0698 rad; falloff 8→20 m to 25%; range 25 m; 0.9 s a shot; 6 shells loaded singly; a shell does 104/88/52/28/13/7 at 3/5/8/12/16/20 m; empty reload 3.809 s | The TYPE-69's shot as a stand-in; no pump or shell sound | The Tier 1 double barrel is parked; static pump, no recoil |

## Vehicles

| Vehicle | Assets | Numbers | Status and open items |
|---|---|---|---|
| Hornet (Empire, Tier 1) | `Vehicles/Empire/Hornet`: `SK_Hornet`, `M_Hornet`, `BP_Hornet`, `ABP_Hornet`, `MI_Hornet_Empire` | 3.05×1.01×3.06 m; LODs 17,728/8,900/3,996/1,452; 4096 at 2048; 12 m/s; gun ±60°, 40° up, 17.5° down; about 0.5 ms a frame | Works. Dip to about 20° decided, not applied; stencil 2 for now; driver camera limit OPEN |
| Leaper (Soviets, Tier 2) | `Vehicles/Soviets/Leaper`: `SK_Leaper`, `CR_Leaper`, `ABP_Leaper`, `BP_Leaper`, `MI_Leaper_Soviets` | 5.01×7.50×4.46 m; LODs 31,876/15,984/7,124/2,800; knockdown 2.5 s (`KnockTimeS`, `KnockWeapon`) | Seats, gun, leap, knockdown built. Knockdown 1.5 s, the pass and the landing are OPEN; who sees the circle: Q108; root scale 100 (Q49) |
| Samovar (Soviets, Tier 1), Babushka | None | — | No models; the Samovar first |
| Getting in | `IA_EnterVehicle`, `BPI_Vehicle` (`Vehicles/Shared`), `ABP_Soldier_Seated` | E, nearer vehicle first | Shared seats not built |

## Environment & Foliage Kits (Astra)

| Kit | Unreal path; lib | Installed? | Approved? | Status |
|---|---|---|---|---|
| Townhouse Quarter | `Level-Kit/Structures/Townhouse`; lib `Environment\Townhouse Quarter` | Yes, 12–14 Dec | Yes, for now (21 Dec); roof A applied (Q30) | Measures in [`KIT_SPEC.md`](KIT_SPEC.md); colour per building (Q25) |
| Urban Flora V2 | `Level-Kit/Foliage/UrbanFlora`; lib `Flower_Rollout` | Yes, 15 Dec | Yes, for now (21 Dec); the foliage look is settled | Old `UrbanFlora_V2` zips hold replaced plants |
| Street Props | `Level-Kit/Props/StreetProps` | Yes, 15 Dec | Yes, for now (21 Dec) | 14 meshes |
| GroundEdge | `Level-Kit/Props/GroundEdge`; lib `Environment\GroundEdge` | Yes, 19 Dec | Yes, revision 02 | 114 assets; kerb 15 cm (Q80) |
| Gründerzeit kit (Phase 1, V1.1) | `Level-Kit/Structures/Gruenderzeit`; lib `Environment\Gruenderzeit\Building` | Yes, 19–20 Dec | Yes | 26 meshes; Quarter (default) and darker Klinker brick |
| GründerStreet (Phase 2) | `Level-Kit/Props/GruenderStreet`; lib `…\Street` | Yes | Yes, original lantern spike | 13 meshes |
| Viaduct & Works (Phase 3) | `Level-Kit/Structures/Viaduct`; lib `…\Viaduct` | Yes | Yes, with the curved viaduct | 29 meshes: arches with a 563 cm crown, 15° track curves on a 16 m radius, turnout, buffers, sawtooth factory, chimney, their bricks fixed 20 Dec; kits now 71 meshes |
| Gründerzeit District | The two gyms; lib `…\District` | Yes, 20–21 Dec | Yes, both finishes | Curved-brick fix approved; own materials (Q96); Klinker recipe in the project's `LevelDesign\SHOWCASE_GYMS.md` |
| Large viaduct arches | 6 curved meshes | Yes, 20 Dec | Pending | `ArchReview\index.html` |
| Half-timbered kit | lib `Half_Timbered` (48) and `Half_Timbered_Corner` (40), both needed | No | — | 68 meshes, 4K atlas (Q93) |
| Five corrected corner walls | lib `Brick_Proof\Fidelity\Joint\FBX` | No | — | Newer than the game's |
| Damage set | lib `Quarter_Damage` | No | — | 16 shapes: 4 painted and exported, 12 waiting |
| Allies flag and insignia V01 | lib `Insignia\Allies\V01` | No | Pending | Art proof |
| Vegetation catalogue | lib `Environment\Vegetation` | Shortcuts only | Q95 | 81 pieces, 57 in production |
| Brick and roof proofs | `Proofs` | Yes | Roof A applied | Brick rollout to pick |
| Library check (21 Dec) | `Level-Kit`, `Proofs` | — | — | 312/312 match by MD5; Peacekeeper and SP-70 outside it |

## Core Gameplay Systems

| System | Assets | Settings | Status |
|---|---|---|---|
| Camera | `BPC_ShambleFollowCamera`, `DA_ShambleCamera` | 24.5 m up, 34.7 m back, 30.7° down, 13° lens ([`ART_DIRECTION.md`](ART_DIRECTION.md)) | Works; turn limit on the Leaper gun only |
| Comic look | `PPV_ComicLook`, `MI_PP_ComicLook`, `M_PP_ComicLook` | Exposure Compensation 0; [`LOOK.md`](LOOK.md) | Works |
| Vision | `BPC_Vision`; shade `PPV_Vision` | Eyes 165 cm, 190°, 0.1 s fade | Works; shade is a debug view |
| See-through | `BP_SeeThrough`, `MPC_SeeThrough` | Walls down to 125 cm in 0.2 s; 250 cm circle | House B only; 1.3 ms GT while inside |
| Aim line | `BP_AimLine`, `BPI_ShotLine`, `BPC_GunArc` | Magenta, owner only | Works |
| Menu and UI | `WBP_GameMenu`, `IA_Menu`, `WBP_ReloadBar`, `SG_GameOptions` | Low to Ultra via `r.ForceLOD`; reload bar toggle | Built |
| Local player services (the ownership fix) | `BP_ThirdPersonCharacter`, `BPC_Vision`, `BP_Weapon_AMK9`, `BPC_HandlingClock`, `BP_SeeThrough` | Local player only: ticks 650→225 with 48 local; a client with 47 soldiers 554→176 | Installed 19 Dec (Astra); no network sign-off |
| Shots | `ShotChannel` on `BP_WeaponBase`; tracer `M_ShotTracer` | Traces on Visibility | Own `Shot` channel OPEN; prompt written, not sent |
| Sound | `BPC_AudioListener`; the Gym's sound range | Shots to 130 m, at most 12 at once; range keys work within 5 m (`KeyRangeCm`) | Own sound gym not built |
| Custom stencils | — | 1 crates, 2 characters and weapons, 3 foliage, 4 kit | — |

## Performance (Laptop, Game Thread)

| Measurement | Median/95th (ms) | Notes |
|---|---|---|
| Stage 1, packaged, 48 running (20 Dec) | 9.63/13.94 | Before the fix (Run 12, AMK-9) |
| Same, 12 on screen, 36 off | 7.66/11.12 | 0.15 ms a soldier on screen, 0.11 off |
| Packaged, 48 moving (19 Dec) | 12.21/16.57 | Movement 4.31, animation and mesh 3.10, run 0.62, vision 0.45 |
| Ownership fix, editor, two pairs | 21.91→15.62; 24.09→15.87 | Medians, before→after |
| Run-to-run spread | Up to 2.15 | Compare five interleaved pairs |
| Budgets (Astra's proposal) | GT and RT 9, RHI 8, GPU 11 at the 95th; frame 16.67 at the 99th, none over 20; server 12 | Unsigned (Q86) |
| Floor machine | Ryzen 5 5600, RTX 3060, 16 GB, Medium | The laptop at Epic is the reference |

## Known Problems / Technical Debt

- Backups were deleted: per-save Lore revisions are the way back.
- A standing soldier can't be hit: capsule and mesh ignore Visibility. Leaper legs block sight (Q47).
- An unseen enemy's tracer and hits are hidden (Q59).
- `BPC_ConscriptRun` and `BPC_Vision` cast to weapon classes: a fourth weapon needs both changed.
- Weapon parent: no crossing test, no 47-soldier tick count.
- See-through swap frame about 37 ms.
- `r.ForceLOD` is missing in Shipping (Q56, Q57). Room reverb on every sound (Q55).
- Soldier and rifle look soft at 1440p; cause unknown.
- Library: ten hidden links at old names, holding folder in use.
- Never change a column default in `S_WeaponNumbers`: it rewrites every row still holding it.
