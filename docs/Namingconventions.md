# Naming conventions

Mustafa's rules for names in the Unreal project. They come from his own code standards page and are in this repo since 21 December 2026, on his word: "so everyone that works on the projects stick to them so there is consistency". Everyone means Mustafa, the Unreal Assistant, Astra and every other chat.

The folder order is not part of this file. The project has its own, in its `docs/FOLDERS.md`.

## How to use this file

- **Everything new follows these rules:** assets, variables, and the types added later.
- **Old names stay** (decided by Mustafa on 21 December 2026: the rules count for new things). No chat renames an existing asset on its own. Astra installs Blueprints from her own copies of the project, and her scripts, her guides and the project's docs find assets by name, so a rename can break an install or come back undone. A single rename happens on Mustafa's go, inside Unreal, after a Lore check-in.
- **If a type is not in this file,** look under "Not on his page" below. If it is not there either, ask Mustafa and add the answer here.

## General rules

- **PascalCase after the prefix:** every word starts with a capital, and there are no spaces.
- **Underscores only after the prefix and before a number.** A texture's type letters also follow an underscore.
- **Number meshes, animations and material instances, the first one too.** Start at `_01`. Right: `SM_Crate_01`. Wrong: `SM_Crate`.
- Right: `BP_PlayerCharacter`, `BP_PickupHealthPotion`. Wrong: `BP_playercharacter`, `BP_Pickup_Health_Potion`.

## Blueprints

| Type | Format | Example |
| --- | --- | --- |
| Blueprint | `BP_[AssetName]` | `BP_PlayerCharacter` |
| Blueprint component | `BPC_[AssetName]` | `BPC_Health` |
| Blueprint interface | `BPI_[AssetName]` | `BPI_Interactable` |
| Widget Blueprint | `WBP_[AssetName]` | `WBP_AmmoCounter` |
| Structure | `S[AssetName]`, with no underscore | `SWeapon` |
| Enumeration | `E[AssetName]`, with no underscore | `EGameMode` |
| Curve | `Curve_[AssetName]_[VariableType]` | `Curve_Jump_Float` |

Structures and enumerations have no underscore after the prefix. That is on purpose.

## Variables

- **Yes/no variables:** a small `b`, then the state, without "Is". A yes/no variable is always a state, so "Is" adds nothing. Right: `bJumping`, `bAirborne`, `bDead`. Wrong: `bIsJumping`, `bIsAirborne`, `bIsDead`.
- **All other variables:** the purpose, and nothing else. Right: `Score`, `Kills`, `TargetEnemy`, `MaxHealth`.
- **No context in front:** you already know which Blueprint you are in. Wrong: `PlayerScore`, `MyTargetEnemy`, `CharacterMaxHealth`.
- **No data type behind:** Unreal shows the type. Wrong: `ScoreInt`.

## 3D assets

| Type | Format | Example |
| --- | --- | --- |
| Static mesh | `SM_[AssetName]_[Number]` | `SM_Barrel_01` |
| Skeletal mesh | `SK_[AssetName]_[Number]` | `SK_Character_01` |
| Animation | `A_[AssetName]_[Number]` | `A_Jump_01` |

## Materials and textures

| Type | Format |
| --- | --- |
| Material | `M_[AssetName]` |
| Master material | `MM_[AssetName]` |
| Material instance | `MI_[AssetName]_[Number]` |
| Material function | `MF_[AssetName]` |
| Texture | `T_[AssetName]_[Type]` |

Texture types:

| Ending | Holds |
| --- | --- |
| `_D` | Base colour (diffuse, albedo) |
| `_N` | Normal |
| `_R` | Roughness |
| `_M` | Metallic |
| `_O` | Ambient occlusion |
| `_A` | Opacity (alpha) |
| `_H` | Height (displacement) |
| `_ORM` | Occlusion, roughness and metallic packed in one texture |

One packed texture is better than three separate ones: `T_Barrel_ORM`, next to `T_Barrel_D` and `T_Barrel_N`.

## AI

| Type | Prefix |
| --- | --- |
| AI controller | `AIC_` |
| Behavior tree | `BT_` |
| Blackboard | `BB_` |
| Decorator | `BTD_` |
| Service | `BTS_` |
| Task | `BTT_` |
| Environment query | `EQS_` |

## Effects (Niagara)

| Type | Prefix |
| --- | --- |
| System | `NS_` |
| Emitter | `NE_` |
| Module | `NM_` |

## Not on his page: what the project uses today

His page has no rule for these. The project already names them one way, so new ones follow it until Mustafa says otherwise. These lines are the project's habit, not his rule.

| Type | Prefix | Example |
| --- | --- | --- |
| Animation Blueprint | `ABP_` | `ABP_Soldier_Rifle` |
| Data asset, and the class behind it | `DA_`, `PDA_` | `DA_TYPE69_Handling`, `PDA_WeaponHandling` |
| Data table | `DT_` | `DT_Weapons` |
| Input action, input mapping context | `IA_`, `IMC_` | `IA_Crouch` |
| Sound wave, MetaSound | `SW_`, `MS_` | `MS_AMK9_Shot` |
| Foliage type | `FT_` | |
| Level | `Lvl_` on six levels, `L_` on three | `Lvl_Design_01`, `L_Gruender_District` |

- **Levels have two prefixes today.** Which one new levels get is Q107 in `QUESTIONS.md`. Until then a new level takes the prefix of the levels it belongs with, and no third one appears.
- **Functions start with a verb:** `StartReload`, `DecideShot`, `LoadNumbers`.
- **A number carries its unit at the end:** `RangeCm`, `ShotIntervalS`, `AimTurnSpeedDegPerSec`. A unit is not a data type: Unreal shows that a value is a float, but not whether it is centimetres or metres.

## Kit pieces: the one exception

Astra's kit pieces follow `KIT_SPEC.md` and her own rules file: `SM_Kit_<Kit>_<Name>`, `T_Kit_<Name>` and `M_Kit_<Name>`, as in `SM_Kit_Gruend_Upper_Plain`. That has more underscores than the rule above allows. Decided by Mustafa on 21 December 2026: kit pieces keep that pattern, new ones too, so that the pieces of one kit are named alike and her scripts keep finding them.
