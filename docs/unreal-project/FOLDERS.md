# Folder rules

Set by Mustafa on 13 December 2026. This is the target layout for the project's own content.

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
    Soviets/<unit>/
  Weapons/
  VFX/
  Audio/
  UI/
  Core/                             game Blueprints, camera, input
  Maps/
```

## Rules

- **Every new asset goes in its place in this layout from now on.** One folder per unit under Characters and Vehicles; one folder per building type under Structures.
- **Existing assets stay where they are.** Mustafa moves them himself. A chat does not move, rename or redirect existing assets unless he asks.
- **After a move:** right-click the parent folder, choose Fix Up Redirectors (Update Redirector References), save, and check in to Lore.

## State on 13 December 2026

- `/Game/Shamble/` exists since the night of 13 December 2026. At midnight it held: `Maps/Lvl_Design_01`; `Weapons/AMK9` (rifle mesh, material, textures, Blueprint); `Weapons/Targets` (dummy and its material); `Characters/Shared/ABP_Soldier_Rifle`; `Core/Input/IA_Fire`; `VFX/M_ShotTracer`; and `Proofs/Brick` (made by another chat, see BRICK_PROOF.md).
- Two choices made on 13 December inside the layout: input actions go in `Core/Input`, and an animation Blueprint shared by all soldiers goes in `Characters/Shared`.
- Existing content sits in the old folders, as seen during the foliage work: `/Game/Level-Kit/Quarter/` (Meshes, Materials, Textures, Foliage), `/Game/ShambleCamera/`, `/Game/PostProcess/`, `/Game/ThirdPerson/`, `/Game/Input/`. `/Game/Kit/Quarter/` holds 71 redirectors from an earlier move (see CAMERA_BUILD.md, section 6).
- Not decided by the layout, ask when it comes up: where the comic-look post-process assets go, and where test levels and test materials go.
