# Folder rules

Layout set by Mustafa on 13 December 2026. On 14 December 2026 he asked for the existing content to be moved into it; that is done and described below.

## Target layout

```
/Game/Shamble/
  Level-Kit/
    Structures/<building type>/     Townhouse, HalfTimbered, ...
    Props/
    Foliage/
    Rubble/
  Characters/
    Shared/
    Allies/<unit>/
    Empire/<unit>/
    Soviets/<unit>/
  Vehicles/
    Allies/<unit>/
    Empire/<unit>/                  e.g. Vehicles/Empire/Hornet
    Soviets/<unit>/                 e.g. Vehicles/Soviets/Leaper
  Weapons/
  VFX/
  Audio/
    Weapons/<weapon>/               waves and MetaSounds, e.g. Audio/Weapons/AMK9
    Mix/                            attenuation, concurrency, sound classes, submixes, effects, reverb
  UI/
  Core/                             game Blueprints, camera, input
  Maps/
```

## Rules

- **Everything lives under `/Game/Shamble/`.** Every new asset goes in its place in this layout. One folder per unit under Characters and Vehicles; one folder per building type under Structures.
- **One Characters folder, one Maps folder.** All levels are in `/Game/Shamble/Maps`.
- **A chat does not move, rename or redirect existing assets unless Mustafa asks.**
- **After a move:** right-click the parent folder, choose Fix Up Redirectors (Update Redirector References), save, and check in to Lore.

## What is where since 14 December 2026

| Folder | Holds |
| --- | --- |
| `Characters/Soviets/Conscript` | The conscript: mesh, physics asset, material, texture |
| `Characters/Shared` | `ABP_Soldier_Rifle` |
| `Characters/Shared/Mannequins` | The template's skeleton, rigs, materials, textures and all its animations (`Anims/Unarmed`, `Rifle`, `Pistol`, `Death`) |
| `Core` | `BP_ThirdPersonCharacter`, `BP_ThirdPersonGameMode`, `BP_ThirdPersonPlayerController` |
| `Core/Camera` | The Shamble camera: component, Data Assets, enum; its panel in `UI`, two test materials in `Test` |
| `Core/Input` | `IMC_Default`, `IMC_MouseLook`; the actions in `Actions`; the touch controls in `Touch` |
| `Core/PostProcess` | The comic look: `M_PP_ComicLook`, `MI_PP_ComicLook`, `M_PP_ComicOutput` |
| `Level-Kit/Structures/Townhouse` | The 12 wall, pillar, slab and ruin meshes of the Quarter kit, `M_Kit_Quarter`, `T_Kit_Quarter` |
| `Level-Kit/Rubble` | `SM_Kit_BrickRubble` |
| `Level-Kit/Foliage` | 34 foliage meshes, the 27 Foliage Types (`Types`), `M_Fol_Ivy`, `M_Fol_VinedMoss`, their textures |
| `Level-Kit/Props/SupplyCrateStack` | The crate stack: meshes, materials, baked maps |
| `Level-Kit/Props/StreetProps` | Astra's street furniture (15 Dec 2026): 14 meshes, `M_StreetProps_Atlas`, `M_StreetProps_LanternGlass`, 4 textures. Copied in from her `StreetProps_UE59.zip` |
| `Level-Kit/Foliage/UrbanFlora` | Astra's urban flora (15 Dec 2026): 18 meshes, `M_Flora_Props_Opaque`, `M_Flora_Cards_Masked`, 6 textures. Copied in from her `UrbanFlora_UE59.zip` |
| `LevelPrototyping` | The template's grid materials, test shapes and interactables, and `MI_Floor_Paper` |
| `Maps` | `Lvl_Design_01`, `Lvl_ThirdPerson`, `Lvl_ShambleCameraTest`, `LV_SupplyCrateStack_Pieces`; since 16 Dec 2026 `Lvl_Map01_Blockout` |
| `Weapons`, `VFX` | The AMK-9, the target dummy, the tracer material |
| `Weapons` | Shared by every weapon (16 Dec 2026): `PDA_WeaponHandling` (the class of the handling data assets), `BPC_HandlingClock` (the reload clock). Each weapon's own data asset sits with it, e.g. `Weapons/AMK9/DA_AMK9_Handling` |
| `Audio/Weapons/AMK9` | The AMK-9's 7 waves (`SW_`) and its 2 MetaSounds (`MS_`), 16 Dec 2026. [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md) |
| `Audio/Mix` | Mix and attenuation for all sounds: `ATT_`, `CON_`, `SC_`, `SUB_`, `LIM_`, `RE_` |
| `Core/Audio` | `BPC_AudioListener`: the player hears from the soldier |
| `UI/HUD` | `WBP_AmmoReadout`, temporary |
| `Maps/Map01/Blockout` | Map 01's blockout meshes (`SM_Map01_`), made by `docs/tools/map01_1216/build_map01.py`; its materials (`MI_Map01_`) in `Materials`. 16 Dec 2026, [MAP01.md](MAP01.md). A rebuild overwrites them |
| `Core/HarvesterSpot` | `BP_HarvesterSpot` (a harvester spot marker), `E_HarvesterSpotKind`, `MI_HarvesterSpot` |
| `Core` | Also `E_Team` (A, B, C) and `BP_StartTagGameMode` (Play starts at the Player Start with a given tag; `Lvl_Map01_Blockout`'s override) |
| `Proofs/Brick` | The brick proof of another chat (see BRICK_PROOF.md) |

## The move of 14 December 2026: old path to new path

Docs and changelog entries written before the move name the old paths. Use this table to read them.

| Old | New |
| --- | --- |
| `/Game/Characters/Conscript` | `/Game/Shamble/Characters/Soviets/Conscript` |
| `/Game/Characters/Mannequins` | `/Game/Shamble/Characters/Shared/Mannequins` |
| `/Game/ThirdPerson/Blueprints` | `/Game/Shamble/Core` |
| `/Game/ThirdPerson/Lvl_ThirdPerson` | `/Game/Shamble/Maps/Lvl_ThirdPerson` |
| `/Game/ThirdPerson/MI_ThirdPersonColWay` | `/Game/Shamble/LevelPrototyping/Materials` |
| `/Game/ShambleCamera` | `/Game/Shamble/Core/Camera` |
| `/Game/ShambleCamera/Test/Lvl_ShambleCameraTest` | `/Game/Shamble/Maps/Lvl_ShambleCameraTest` |
| `/Game/Input` | `/Game/Shamble/Core/Input` |
| `/Game/Shamble/Core/Input/IA_Fire` | `/Game/Shamble/Core/Input/Actions/IA_Fire` |
| `/Game/PostProcess` | `/Game/Shamble/Core/PostProcess` |
| `/Game/Level-Kit/Quarter/Meshes/SM_Kit_*` (not the rubble) | `/Game/Shamble/Level-Kit/Structures/Townhouse/Meshes` |
| `/Game/Level-Kit/Quarter/Meshes/SM_Kit_BrickRubble` | `/Game/Shamble/Level-Kit/Rubble/Meshes` |
| `/Game/Level-Kit/Quarter/Meshes/SM_Fol_*` | `/Game/Shamble/Level-Kit/Foliage/Meshes` |
| `/Game/Level-Kit/Quarter/Foliage` (the 27 Foliage Types) | `/Game/Shamble/Level-Kit/Foliage/Types` |
| `/Game/Level-Kit/Quarter/Materials`, `Textures` | `.../Structures/Townhouse/Materials`, `Textures` for the kit; `.../Foliage/Materials`, `Textures` for ivy and moss |
| `/Game/SupplyCrateStack/Meshes`, `Materials`, `Baked` | `/Game/Shamble/Level-Kit/Props/SupplyCrateStack/...` |
| `/Game/SupplyCrateStack/Source/LV_SupplyCrateStack_Pieces` | `/Game/Shamble/Maps/LV_SupplyCrateStack_Pieces` |
| `/Game/LevelPrototyping` | `/Game/Shamble/LevelPrototyping` |
| `/Game/Kit/Quarter` (71 redirectors of an earlier move) | deleted |

- **Project settings follow the move.** Editor Startup Map and Game Default Map still name `Lvl_ThirdPerson`, and the default Game Mode still names `BP_ThirdPersonGameMode`, at their new paths (`Config/DefaultEngine.ini`).
- **No redirector is left**, and the old folders are gone from disk.
- **A backup of Content, Config and docs from just before the move** is beside the project: `Project DingerDoot/_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`. Delete it once the move is checked in to Lore.

## Choices made during the move (the assistant's, not Mustafa's)

Say if any should be different; each is one folder move.

- The conscript went to `Characters/Soviets/Conscript`.
- The template's Mannequins folder went to `Characters/Shared`, whole.
- The comic look went to `Core/PostProcess`. The layout names no place for it.
- The template's `LevelPrototyping` kept its name under `Shamble`. The layout names no place for test content.
- The camera's tuning panel stayed with the camera (`Core/Camera/UI`), not in `UI`.
- The Quarter kit was split by the layout's slots: Structures/Townhouse, Foliage, Rubble. The name "Quarter" survives only in asset names.

## How a level is moved

A World Partition level keeps one file per actor, and a plain rename does not carry those. What worked on 14 December 2026:

1. Open another level. Run New Level From Template with the level as the template and the new path as the target (`LevelEditorSubsystem.new_level_from_template`).
2. Load another level, then the copy, and compare it with the original: actor count by class, foliage instances, no actor without a mesh.
3. Delete the original. Its actor files go with it.
4. If the level is a project default map, set the new path in Project Settings > Maps & Modes.
