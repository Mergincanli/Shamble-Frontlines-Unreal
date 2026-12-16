# The AMK-9 rifle in the project

Written 13 and 14 December 2026 by the Unreal Assistant (Claude). This covers how the rifle got into the project, how it sits in the soldier's hands, and his two stances. How it fires is in [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md).

## Valid while these are unchanged

| What | Files | Last saved (file time on this machine) |
| --- | --- | --- |
| The source | `D:\ChetGTP\outputs\Weapons\AMK9` (4 FBX, 2 PNG, `HANDOFF.md`) | all **13 Dec 2026 23:14** |
| Mesh, material, textures, Blueprint | `Content/Shamble/Weapons/AMK9/` (5 files) | 13 Dec 2026 23:39 to **14 Dec 2026 00:31** |
| The rifle animation | `Content/Shamble/Characters/Shared/ABP_Soldier_Rifle.uasset` | **14 Dec 2026 00:42** |
| The soldier | `Content/Shamble/Core/BP_ThirdPersonCharacter.uasset` | **14 Dec 2026 00:31** |

**Rule: compare these dates with the files first. Look again only at what changed, then update the date here.**

16 December 2026, 11:20: `BP_Weapon_AMK9` and `BP_ThirdPersonCharacter` were saved again for the rifle's sounds, ammo and reload ([WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md)). Nothing in this file changed with it: the mesh, the socket, the hand and the stances are as described.

## What came from the source

A rigid static mesh in four detail levels and two textures, with a handoff note. No Blueprint, no skeleton, no sockets, no collision. Everything below was built in the project.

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
- **The soldier makes one at Begin Play** and attaches it to the socket `HandGrip_R` of his skeleton (on the bone `hand_r`), snapped to the socket. The rifle follows his right hand in everything he does.
- **The mesh is turned inside the Blueprint:** yaw 90 and pitch -12.
  - Yaw 90 because that socket's +Y is the barrel direction and the mesh's front is +X. Measured: without it the barrel pointed 83° off his facing; with it, within 0.6°.
  - Pitch -12 because in the template's aiming pose the barrel rested 12° above level. Measured from seven aim points; after the change the barrel follows the pitch asked for within 1°.

## The two stances

[Pictures of both](weapon_fire/stance_carry_and_aim.jpg). `ABP_Soldier_Rifle` is a copy of `ABP_Unarmed` (same walk, run and jump) that ends in one of two stances.

| | Carrying | Aiming |
| --- | --- | --- |
| When | right mouse not held | right mouse held, the same moment the aim line shows |
| Looks like | rifle across the body: butt at the right hip, muzzle up past the left shoulder, as in Mustafa's reference drawing | rifle at the shoulder, pointing at the shot target |
| Made from | his whole unarmed body, with the two hands placed on the rifle by the Carry Stance values | the template's `MF_Rifle_Idle_ADS` and aim offset `AO_Rifle` from the bone `spine_01` up |
| Measured | barrel 45° up; muzzle 168 cm above his feet standing, 153 cm at a run | barrel within 1° of the pitch asked for; muzzle about 146 cm above his feet |

- **The switch takes 0.2 s.** A click 0.1 s after pressing right mouse already fires, from wherever the muzzle is at that moment, and hit the dummy in the test.
- **Why the carrying stance is built from numbers:** the template has no pose like the drawing. Its rifle poses are the aiming one, a run with the muzzle down, and the rifle held level across the chest in the jumps. Eight were put on the soldier and compared before building this one.
- **The aim offset's scale:** its up-down input runs from -1 to 1, and 1 stands for 88° (measured slope). `AimOffsetMaxDeg` holds that number.

### The Carry Stance values and how to get new ones

The six values in `ABP_Soldier_Rifle` (category Carry Stance) are hand positions and turns. They are not meant to be typed by hand. They come from a description of where the rifle should be:

| Input | Value used | Meaning |
| --- | --- | --- |
| `butt_right`, `butt_fwd`, `butt_z` | 30, 12, 80 | where the butt is: cm to his right of the chest's centre, cm forward, cm above his feet |
| `angle_up` | 45 | how steeply the barrel rises toward his left |
| `angle_fwd` | 8 | how far the muzzle leans forward |
| `left_hand_at` | 34, -5.4, 5 | where the left hand holds the rifle: cm ahead of the grip, to the side, above |

- [tools/weapon_dsl/carry_solve.py](tools/weapon_dsl/carry_solve.py) turns these into the six values. It reads the rifle's place in the right hand and the left hand's turn from the aiming pose, so the hands stay on the rifle.
- [tools/weapon_dsl/carry_run.py](tools/weapon_dsl/carry_run.py) starts Play, tries a list of such descriptions one after the other, and makes a sheet of close-ups. Both expect to sit in `Saved/WeaponBuild/` (copy them there first).
- Three descriptions were tried (38°, 45°, 32°), then three left-hand positions; "45°, butt at 80, left hand 34 cm up" was chosen as closest to the drawing. In every try both hands ended within 1.3 cm of where they were asked to be.

## Not done, or simple on purpose

- The stance is the same standing, walking and running: the arms do not swing.
- His fingers are not closed around the rifle, and the left hand's turn is borrowed from the aiming pose.
- The rifle walk and jog animations of the template (`Anims/Rifle/Walk`, `Jog`) are not used.
- The look of the rifle (ink, colour bands, the level switches in motion) was not judged.
- Review pictures and the Blender files of the source were not opened.

## For the next chat

- The graphs as text are in [tools/weapon_dsl/](tools/weapon_dsl/), read back from the assets after the folder move of 14 December.
- In that text, a call on a component or another actor needs its target written as the `self` keyword (`` :`self` (`self.Tracer`) ``). Given as the first plain argument it was wired into the wrong pin and the write was refused.
- A mesh import here switches Nanite on; check the triangle count after any import.
- Blueprint variables that are not Instance Editable cannot be set from the Python tool in Play. Read them, or make the test go through real input.
- A click sent right after a high-resolution screenshot is lost (the game is frozen for the capture). Fire first, capture after.
- Writing or renaming a Blueprint can report "Accessed None" from an editor preview of the soldier. The write still goes through; read the graph back to confirm.
