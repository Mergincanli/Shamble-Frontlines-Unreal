# The AMK-9 rifle in the project

Written 13 December 2026 by the Unreal Assistant (Claude). This covers how the rifle got into the project and into the soldier's hand. How it fires is in [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md).

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The source | `D:\ChetGTP\outputs\Weapons\AMK9` (4 FBX, 2 PNG, `HANDOFF.md`) | all **13 Dec 2026 23:14** |
| Mesh, material, textures | `Content/Shamble/Weapons/AMK9/` (`SM_AMK9`, `M_AMK9`, `T_AMK9_BC`, `T_AMK9_ORM`) | 13 Dec 2026 23:39 to 23:48 |
| The rifle Blueprint | `Content/Shamble/Weapons/AMK9/BP_Weapon_AMK9.uasset` | **13 Dec 2026 23:55** |
| The rifle animation | `Content/Shamble/Characters/Shared/ABP_Soldier_Rifle.uasset` | **13 Dec 2026 23:51** |
| The soldier | `Content/ThirdPerson/Blueprints/BP_ThirdPersonCharacter.uasset` | **13 Dec 2026 23:48** |

**Rule: compare these dates with the files first. Look again only at what changed, then update the date here.**

## What came from the source

A rigid static mesh in four detail levels and two textures, with a handoff note. No Blueprint, no skeleton, no sockets, no collision. Everything below was built in the project on 13 December 2026.

## The import

- **`SM_AMK9`**: `SM_AMK9_LOD0.fbx` as a Static Mesh at scale 1, with the file's normals, no collision, no generated material. `LOD1` to `LOD3` imported as custom levels of the same mesh.
- **Triangles per level:** 4,198 / 2,214 / 1,204 / 664, as the handoff lists them.
- **Bounds:** x -25.8 to 86.4, y -3.6 to 7.6, z -12.6 to 12.7 cm. The front is +X, as delivered. Y came in mirrored against the handoff's numbers, which is the usual FBX axis change.
- **Nanite was on after import** (the project's import default) and the first level showed 1,566 triangles. Switched off, as the handoff asks; then 4,198.
- **Level thresholds (screen size):** 1.0 / 0.5 / 0.06 / 0.03. At the game camera the rifle's screen size is about 0.12 (my calculation), so the game shows LOD1, which is what the handoff recommends testing first. Not tuned by eye.
- **`M_AMK9`**: `T_AMK9_BC` (sRGB) into Base Color; `T_AMK9_ORM` (sRGB off, Masks) with R into Ambient Occlusion, G into Roughness, B into Metallic.
- **Socket `Muzzle`** on the mesh at (86.43, 0, 8.36): the centre of the foremost ring of vertices.

## In the soldier's hand

- **`BP_Weapon_AMK9`** is an Actor with the mesh, no collision, custom depth on with stencil 2 like the soldier.
- **The soldier makes one at Begin Play** and attaches it to the socket `HandGrip_R` of his skeleton (on the bone `hand_r`), snapped to the socket.
- **The mesh is turned inside the Blueprint:** yaw 90 and pitch -12.
  - Yaw 90 because that socket's +Y is the barrel direction and the mesh's front is +X. Measured: without it the barrel pointed 83° off his facing; with it, within 0.6°.
  - Pitch -12 because in the template's aiming pose the barrel rested 12° above level. Measured from seven aim points; after the change the barrel follows the pitch asked for within 1°.
- **`ABP_Soldier_Rifle`** is a copy of `ABP_Unarmed` with the template's rifle animations layered on from `spine_01` up: `MF_Rifle_Idle_ADS`, the aim offset `AO_Rifle`, and a slot for `MM_Rifle_Fire`. The soldier's Anim Class now points at it.
- **The aim offset's scale:** its up-down input runs from -1 to 1, and 1 stands for 88° (measured slope). `AimOffsetMaxDeg` in the animation Blueprint holds that number.
- **Heights with the rifle level:** grip 138 cm and muzzle about 146 cm above his feet; the muzzle is about 119 cm ahead of his middle.

## Not done, or simple on purpose

- The rifle is held in the aiming pose all the time; there is no lowered carry and no rifle walk or jog animation yet (the template has them: `Anims/Rifle/Walk` and `Jog`).
- The left hand is where the animation puts it; it was not fitted to this rifle's fore-end.
- The look of the rifle (ink, colour bands, the level switches in motion) was not judged. It is in two captures in `weapon_fire/`.
- Review pictures and the Blender files of the source were not opened.

## For the next chat

- The graphs were written as text with the Blueprint graph tools. The text of each is in [tools/weapon_dsl/](tools/weapon_dsl/): `weapon.dsl`, `dummy.dsl`, `character.dsl`, `abp_event.dsl`, `abp_animgraph.dsl`.
- In that text, a call on a component or another actor needs its target written as the `self` keyword (`` :`self` (`self.Tracer`) ``). Given as the first plain argument it was wired into the wrong pin and the write was refused.
- A new World Partition mesh import here switches Nanite on; check the triangle count after any import.
- Blueprint variables that are not Instance Editable cannot be set from the Python tool in Play. Read them, or make the test go through real input.
