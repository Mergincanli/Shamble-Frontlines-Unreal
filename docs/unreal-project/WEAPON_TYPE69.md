> **Copy of the Unreal Assistant's write-up** `docs\weapons\WEAPON_TYPE69.md` in the Unreal project on Mustafa's PC, read from the PC on 20 December 2026 at 00:46 (Amsterdam time) and copied here at 01:51. On the PC it was last changed on 19 December at 21:40, after Astra's install of the ownership fix at 21:32: the table "For 48 players · updated after the 19 December ownership merge" in section 12 is hers. Word for word below this note. Its relative links (`../prompts/...`, `tools/...`, `type69/`, `../sound/...`, `../BLUEPRINTS_FOR_MUSTAFA.md`) lead to files on the PC.
>
> **Its clock times after 21:00 are off.** It names a save at 23:31 and a span of 20:00 to 23:40, but on the PC `BP_Weapon_TYPE69`, `SM_TYPE69` and `BP_AimLine` were last written at 21:04 and this file at 21:40, and at about 21:20 Mustafa told Astra that the Unreal Assistant was idle. The saves at 20:16 and 20:55 match the files. Go by the file times; the change log's "23:45" for this entry is off the same way.

# The TYPE-69 in the project

The game's second weapon, a side-fed SMG by Astra, brought in on 19 December 2026 (20:00 to 23:40) by the Unreal Assistant (Claude Opus 5.5). The task as given: [prompts/2026-12-19_unreal-assistant_type69.md](../prompts/2026-12-19_unreal-assistant_type69.md). The AMK-9 stays the weapon every soldier starts with; one placed soldier, `TYPE69_Test`, holds the TYPE-69.

Looks and numbers are Mustafa's to decide. This doc measures and shows; section 12 lists what is open.

## Valid while these are unchanged

| What | Where | Written |
| --- | --- | --- |
| Mesh, material, textures | `Content/Shamble/Weapons/TYPE69/` `SM_TYPE69`, `M_TYPE69`, `T_TYPE69_BC`, `T_TYPE69_ORM` | 19 Dec 2026 20:16 (an editor save, section 11), `SM_TYPE69` again 23:31 |
| Blueprint, numbers | `BP_Weapon_TYPE69` (23:31), `DA_TYPE69_Handling` (20:55) | 19 Dec 2026 |
| The shared numbers' class | `Content/Shamble/Weapons/PDA_WeaponHandling` (18 new fields) | 19 Dec 2026 20:55 |
| The soldier | `Content/Shamble/Core/BP_ThirdPersonCharacter` (`WeaponClass`) | 19 Dec 2026 20:55 |
| The aim line | `Content/Shamble/Core/AimLine/BP_AimLine` (one fallback) | 19 Dec 2026 23:31 |
| Sounds | `Content/Shamble/Audio/Weapons/TYPE69/` (`SW_TYPE69_Shot_01` to `03`, `MS_TYPE69_Shot`) | 19 Dec 2026 20:55 |
| The FBX files | `D:\ChetGTP\outputs\Weapons\TYPE-69\FBX\SM_SMG_LOD0..3.fbx` | 19 Dec 2026 20:12 |

## 1. What came from Astra, and what the project held before

- **Before this task** `/Game/Shamble/Weapons` held `AMK9/` (its Blueprint, data asset, material, mesh and two textures), `Targets/` (`BP_TargetDummy`, `M_TargetDummy`), `BPC_HandlingClock`, `BPI_ShotLine` and `PDA_WeaponHandling`. No asset anywhere in `/Game` had SMG or TYPE69 in its name.
- **Astra's folder** `D:\ChetGTP\outputs\Weapons\TYPE-69` (revision 02, 18 December) has `SMG_GAME.blend` with one triangulated mesh per level (`SM_SMG_LOD0` to `LOD3`, material `M_SMG`, UV0, a shared hand origin), the two textures, and review pictures. No FBX.
- **The four FBX** were exported for this task by [tools/type69_1219/export_fbx.py](tools/type69_1219/export_fbx.py), with Blender 5.2.3 in the background, the `.blend` opened and never saved (its SHA-256 is the same before and after). The options are the AMK-9's own, copied from Astra's `AMK9\Source\Export_AMK9.py`: selected mesh only, scale 1 with the unit scale applied (centimetres in the vertices), axes Y forward / Z up, tangent space, edge smoothing, the material's node links stripped in memory. Written to the new folder `TYPE-69\FBX`, the one thing this task added to Astra's folder. [export_report.json](tools/type69_1219/export_report.json) has each file's triangles, size and FBX header.

## 2. The import

Script: [tools/type69_1219/import_mesh.py](tools/type69_1219/import_mesh.py), then [make_material.py](tools/type69_1219/make_material.py).

| Check | Result |
| --- | --- |
| `SM_TYPE69` | LOD0 at scale 1, the file's normals, no collision, no generated material; LOD1 to LOD3 as custom levels |
| Nanite | On after the import (it showed 1,528 triangles); switched off |
| Triangles LOD0 to LOD3 | **3,068 / 1,804 / 748 / 508**, equal to Astra's |
| Render vertices | 6,597 / 3,382 / 1,272 / 894 (Astra's estimate 6,837 / 3,614 / 1,321 / 919) |
| Bounds, cm | x −19.61 to 68.39, **y −24.06 to 2.43**, z −6.94 to 7.65: 88.00 × 26.49 × 14.58, as Astra's |
| **The magazine** | **at −Y, the weapon's left seen from the stock.** Blender +Y became Unreal −Y as expected: not mirrored, no negative scale |
| Collision | none (0 shapes) |
| Socket `Muzzle` | (68.389, 0, 3.54): the centre of the foremost ring of vertices. The same method on the AMK-9 gives (86.392, 0, 8.356) against its own socket at (86.434, 0, 8.356) |
| Level switches | the AMK-9's: 1.0 / 0.5 / 0.06 / 0.03 |
| Material slot | one, still named `M_SMG` (the FBX's name), holding `M_TYPE69` |

**`M_TYPE69`:** `T_TYPE69_BC` (sRGB, Default) into Base Color; `T_TYPE69_ORM` (linear, Masks) R into Ambient Occlusion, G into Roughness, B into Metallic. Both 2048 × 2048, texture group World, no virtual texture streaming, as the AMK-9's. Unlike `M_AMK9` (Opaque), it is **Masked** with the soldier's own vision fade: `VisionHidden` on Custom Primitive Data 0 → 1 − x → `DitherTemporalAA` → Opacity Mask (clip 0.3333), the graph of `M_ImperialSoldier`, `M_TargetDummy` and `M_Hornet`.

## 3. How he gets it: one variable on the soldier

- **Before:** `BP_ThirdPersonCharacter`'s Begin Play spawned `BP_Weapon_AMK9` (the class written on the node), attached it to `HandGrip_R` and kept it in **`Weapon`, a variable typed `BP_Weapon_AMK9`**. Fire, R, the knock-down, the AnimBP's aim pitch, Astra's `BPC_ConscriptRun`, the aim line and both vehicles reach the weapon only through `Weapon`.
- **Now:** a new variable **`WeaponClass`** (category Weapon, editable on a placed soldier), default `BP_Weapon_AMK9`. Begin Play spawns `WeaponClass` and attaches it as before; `Weapon` is filled through a cast to `BP_Weapon_AMK9`. With the default nothing changes; with any other class `Weapon` stays empty. The soldier, the Imperial child and all six placed soldiers read `BP_Weapon_AMK9`.
- **No shared parent class.** The TYPE-69 is its own Actor. It cannot go into `Weapon`, so it does for itself what the soldier does for the AMK-9: it binds left mouse, right mouse and R itself (input enabled on the local player's controller), and it writes its holder's `ABP_Soldier_Rifle` instance (section 4). The soldier's own fire and R handlers find `Weapon` empty and do nothing (no warnings: they check `IsValid`).
- **The aim line** (`BP_AimLine`, **UpdateLine**): one fallback after "what he rides": a weapon of another class in his hands that answers `BPI_ShotLine`. Its comment box says so.

What is still tied to an AMK-9 in `Weapon` (section 12): Astra's run component, the vehicles' hiding of the weapon, and the knock-down's taking it away.

## 4. In his hands

`BP_Weapon_TYPE69`: `Mesh` (`SM_TYPE69`, no collision, custom depth on, stencil 2), `Tracer` and `HitMark` (the AMK-9's settings), `ReloadClock` (`BPC_HandlingClock`, not ticking until a reload). It snaps to `HandGrip_R`.

- **Its own turn and offset** (on its `Mesh`): yaw 90, pitch −12, offset 0, the AMK-9's. Both weapons have their origin at the right hand's grip and Astra gave both the same rotation, so the right palm lands on the pistol grip: 1.6 cm from its surface.
- **The left hand:** the six Carry Stance values in `ABP_Soldier_Rifle` are untouched. At Begin Play the TYPE-69 writes its own `CarryLeftHandPos`, `CarryLeftHandRot` and `CarryLeftElbow` into its holder's copy of the Animation Blueprint (**ApplyHold**). Its `CarryLeftHandPos` is **(−36.98, 2.40, −11.03)** in the space of `hand_r`, worked out in Play so that the left palm sits 1.5 cm under the amber grip's lowest point at its middle (33 cm ahead of the grip); the turn and the elbow are the AMK-9's. Measured afterwards: the left palm 1.8 cm from the amber grip (it was 5.0 cm with the AMK-9's value).
- **In aim** the arms come from the rifle's aiming animation, as for the AMK-9; the left hand there is 6.7 to 7.0 cm from the amber grip (section 5). There is no left-hand IK in the aim pose.
- **The aim pitch:** `ABP_Soldier_Rifle` reads `AimPitchDeg` only from an AMK-9. While he aims, the TYPE-69's tick (on only while right mouse is held) writes `AimPitch` into his AnimBP itself (**PushAimPitch**).

## 5. The hold, measured

Method: [tools/type69_1219/play_hold.py](tools/type69_1219/play_hold.py) with [hold_geom.py](tools/type69_1219/hold_geom.py). In Play the engine's own posed meshes are copied with GeometryScript (the body as it is skinned that frame, the weapon at LOD1, the level the game camera draws). Body regions come from the nearest bone. Crossings are found by winding number in both directions (weapon points inside the body; body points inside the weapon) and their depth is the distance to the other mesh. Palms: the middle of `hand` and `middle_metacarpal`. A first version used the nearest face's normal and reported 12 cm everywhere: Astra's weapon is closed shells that touch and intersect, and the coat has layers. That run is kept as `hold_run1_normal_test.json`, not used. Results: [hold.json](tools/type69_1219/hold.json).

**The conscript** (`TYPE69_Test`; his mesh is the original `SKM_Conscript_CDX` in every state, section 7):

| State | Right palm to pistol grip | Left palm to amber grip | Barrel | Magazine nearest to | Crossings |
| --- | --- | --- | --- | --- | --- |
| Carry, standing | 1.61 | 1.80 | 45.0° up | chest 0.05 to 0.38, left upper arm 0.02 to 0.96, left hand 0.72 to 1.49, left forearm 2.6 to 3.3, coat 14.5 | none |
| Carry, moving 630 cm/s (older jog) | 1.59 | 1.59 | 45.0° up | left forearm 0.5, left hand 0.8, chest 5.8, coat 9.3 | none |
| Aim, standing | 1.61 | 6.7 to 7.0 | 0.6° to 1.0° above the aim; 5.6° to 5.8° to its side at 3.5 m | left hand 0.0 to 0.05, left forearm 0.08 | stock into right upper arm 0.27, into chest 0.21, into right hand 0.15; magazine into left hand 0.12 |
| Aim, moving 347 cm/s | 1.61 | 6.8 | 1.0° above; 7.4° to the side at 2.7 m | left hand 0.02, left forearm 0.02 | stock into right hand 0.44, into chest 0.29, into right upper arm 0.06 |

All distances in cm. The sideways angle is parallax: the shot goes from the muzzle to the aim point, and the barrel is parallel to his facing about 35 cm to its side, so at 3.5 m it points 5.8° off the line the shot takes. The AMK-9 shares the hold and was not measured this way.

**The Imperial soldier** (`ImperialSoldier_Test`, given the TYPE-69 for this measurement only, his body at LOD2 as the game camera draws him): **nothing crosses his chest armour, his shoulder guards or his apron**, in carry or in aim. In carry the magazine is 9.5 cm from his chest, 6.2 from his left arm and 3.1 from his left hand; in aim it touches his left hand (0.27) and is 3.4 cm from his left forearm. Palms: right 1.6, left 1.8 in carry and 7.8 in aim.

What did not fit is in section 12 (for Astra). The landing from a jump, the knock-down and the seat were not measured with the TYPE-69.

## 6. How it looks at the game camera

Pictures in [type69/](type69/), all at the default game camera in `Lvl_Design_01`, on the paper floor, under the level's light. 10 engine captures (one of them wasted, section 11).

| File | What |
| --- | --- |
| `t69_amk9_carry_1080.png`, `_1440`, `_x4` | The TYPE-69 (left) beside the AMK-9 (right), both held, carry |
| `t69_amk9_aim_*` | Both aiming at a point in front of them; the aim line comes from the TYPE-69 |
| `t69_amk9_moving_*` | Both moving toward the camera at 630 cm/s: the TYPE-69 in the older jog, the AMK-9 in Astra's run |
| `t69_lod0_to_lod3_1440.png`, `_x4` | SM_TYPE69 at LOD0, 1, 2, 3 forced, in a row on the floor in one frame |
| `t69_burst_dummy_10m_*` | Mid-burst at a dummy 10 m away (shot 15 of 36): the tracer, the hit mark and the aim line |

The `_x4` files are the soldiers enlarged 4 times without smoothing (`_x2` for the burst).

- **The level drawn:** **LOD1 for both weapons**, at a screen size of 0.095 (TYPE-69) and 0.118 (AMK-9), from the engine's own measure (the bounding sphere against the view). It is the same at 1920 × 1080 and at 2560 × 1440: Unreal does not count pixels. Astra's first candidate was LOD1.
- **Size on screen** (the projected mesh, pixels): carry 63 × 50 at 1080 and 84 × 67 at 1440, against the AMK-9's 76 × 88 and 101 × 117. Aiming at the camera: 31 × 66 and 41 × 89, against 12 × 66 and 16 × 87.
- **Against Astra's `Review\Comparison.png`** (by eye): her sheet shows the two guns alone and side-on at 93 × 30 and 117 × 25 px. In the engine they are held, so their boxes differ. The engine's ink is heavier and its two flat bands replace her soft shading; the blue-grey steel turns nearly black against the dark red coat, and the amber wood stays the brightest part. **In aim the side magazine tells the two apart clearly** (a curved shape off his left); in carry it faces his chest and the TYPE-69 reads as amber wood and a short dark barrel.
- **The heavy band underneath:** yes, by eye the SMG shows the same dark band under it as the rifle. Not measured; the thinner line is its own task.
- The carry pair is not one pose with two weapons: the AMK-9 conscript is in Astra's fitted carry (her component drives him even standing), the TYPE-69 conscript in the original carry (section 7).

## 7. Run B and Astra's component

- **What `BPC_ConscriptRun` does with a weapon that is not an AMK-9: nothing.** It drives a soldier only when his `Weapon` is valid, and `Weapon` is typed `BP_Weapon_AMK9`. With the TYPE-69 it never drives him: he keeps the original mesh `SKM_Conscript_CDX`, the original carry and the older jog. Measured: `SKM_Conscript_CDX` in every state above, running included.
- The TYPE-69 still switches **Low Carry** on in its holder's component at Begin Play and off at its end (**SetLowCarry**), as asked. Today that changes nothing. `BPC_ConscriptRun` was not edited.
- **So run B could not be shown with the TYPE-69,** and the list of what does not fit in run B could not be made. What the component would need, for Astra:
  1. to find the held weapon without the AMK-9's type: the actor on `HandGrip_R`, or a soldier variable of a general type;
  2. to place that weapon's mesh by a transform the weapon gives (its own A and B holds), instead of the AMK-9's two fixed ones: A (1.85129, 2.58788, 4.49995) at pitch 90; B (−1.44878, 10.0877, −31.90008) at pitch 90, yaw 90;
  3. a B hand shaped for the TYPE-69's pistol grip: B's `LowGrip` is shaped for the AMK-9;
  4. with B's AMK-9 transform, the TYPE-69's grip would sit about 32 cm from his hand along the barrel, near the amber grip and the magazine, not at the pistol grip.

## 8. How a shot is worked out

Step by step, as in **Shoot** (`BP_Weapon_TYPE69`, function graph Shoot; its boxes are numbered the same):

1. **The spread now** (**SpreadNow**): the rest value is `SpreadRestAimRad` while he aims, `SpreadRestHipRad` from the hip. Spread = the larger of the rest value and (`CurrentSpread` − `SpreadRecoverRadPerS` × the seconds since the last shot). Before the first shot: the rest value. Nothing ticks for this: it is worked out when a shot asks.
2. **The angle** (**ShotAngle**): a random angle from −spread to +spread, each as likely, from the one random stream `SpreadStream` (seeded at Begin Play; `SpreadSeed` 0 = a new seed each Play, any other number = the same angles every time).
3. **The direction:** from the `Muzzle` socket to `ShotTarget` (the aim point, raised to chest height on a floor, as the AMK-9's **FindShotTarget**), turned by the angle around the world's up axis: sideways only.
4. **Wall check and shot,** both on `ShotChannel` (Visibility, the rifle's channel, kept in this one variable): his chest to the muzzle, then the muzzle along the turned line for `RangeCm`. A wall hit takes the shot. Past `RangeCm` nothing is hit.
5. **Damage** = `DamagePerShot` × **FalloffShare**(distance from the muzzle to the hit): 1 up to `FalloffStartCm`, then a straight line down to `FalloffMinShare` at `FalloffEndCm`, and that share beyond. Applied with Apply Point Damage, as the rifle. The hit mark goes to the hit.
6. **The tracer** along the real shot, and the shot's sound at the muzzle in the same frame.
7. **After the shot:** `CurrentSpread` = the spread used + `SpreadPerShotRad`, at most `SpreadMaxRad`; one round less; the last round starts the reload.

**Automatic fire:** left mouse down fires at once if `ShotIntervalS` has passed since the last shot, then a looping timer (**AutoFire**) fires every `ShotIntervalS` while it is held and he may fire. It fires only while right mouse aims; with `AllowHipFire` on it fires from the hip too, with the hip rest value (a branch in **CanFire** and **SpreadNow**; not tried in Play). No shot while he is knocked down or rides a vehicle.

## 9. The reload

- **Events** (`DA_TYPE69_Handling`): `MagOut` 0.35 s, `MagIn` 1.15 s (the rounds count), `BoltRelease` 1.55 s, `Ready` 1.90 s (`ReloadS`), on `ReloadClock` at `ReloadRate`. Each event goes out on `OnReloadEvent` (EventName, Round), as the AMK-9's, so the reload bar follows it. The clock ticks only from the reload's start to Ready.
- **Empty:** the reload starts in the frame of the last shot (`AutoReloadDelayS` 0), so the next magazine's first shot comes `ReloadS` after the last, as in the tool; with the trigger still held he fires on at Ready.
- **Fire during a reload** (`FireStopsReload` on): before `MagOut` with rounds left, the reload stops and he fires them; between `MagOut` and `MagIn`, a dry click; after `MagIn`, straight to Ready and he fires.
- **The active reload** with the AMK-9's sweet spot (0.70 to 0.75 of Ready, `PerfectRate` 4, `MissPenaltyS` 1) is on, behind `ActiveReloadOn`. **No reload sound:** the handling is silent.

## 10. The sound

`MS_TYPE69_Shot`, one sound per round: details and the seven files in [sound/SOUND.md, section 10](../sound/SOUND.md#10-the-type-69s-shot-19-december-2026).

- One of the three single shots in turn (`WaveIndex`, set by the weapon), ±2 % pitch, the AMK-9 shot's attenuation, sound class and concurrency.
- **The limit:** `ShotVoiceCount` **9** per weapon. That is 9 audio components used in turn; the tenth shot cuts the oldest. A single shot stays above −40 dB of its peak for 0.62 s, and 0.62 / 0.072 = 8.6: with 9, each tail rings out to −40 dB before its voice is used again; fewer would cut tails audibly; more would add only tail below −40 dB. All gunshots together stay under `CON_Gunshot` (12, the farthest stopped first). Measured: at most 9 playing in a held magazine, 36 started for 36 shots.
- **Inside:** there is no indoor file. The TYPE-69 plays the same shot indoors; the house's Audio Volume reverb applies as for every sound when the listener is inside. The AMK-9's `Indoor` switch is not used.
- **The sound range** in the Gym does not play the TYPE-69: its posts play one sound per key and would need a burst function. Open.
- **I cannot hear.** How 833 shots a minute sound from single files is Mustafa's to judge (section 12).

## 11. Measured in Play

Every check ran through `docs/tools/play_guard.py`; **every log was clean** (0 script warnings, 0 runtime errors). Scripts and results in [tools/type69_1219/](tools/type69_1219/).

**Timing** ([play_fire.py](tools/type69_1219/play_fire.py), `play_fire.json`; real keys, right mouse held, left mouse held 3.2 s):

| | Measured | Expected |
| --- | --- | --- |
| Shots in a held magazine | 36 | 36 |
| First to last, game clock | **2.521 s** | 35 × 0.072 = 2.520 s |
| First to last, wall clock | 2.565 s | |
| Gap between shots | 0.054 to 0.094 s (frames of about 25 ms), 0.0720 on average | 0.072 |
| Shot sounds started / shots fired | 36 / 36 | |
| Shot sounds playing at once | at most 9 | |
| Reload after the last shot | MagOut +0.352, MagIn +1.166, BoltRelease +1.551, Ready +1.910 s | 0.35, 1.15, 1.55, 1.90 |
| A tap | 1 round | 1 |
| Fire just after MagIn | Ready 0.023 s later, and one shot | ends early |

**The spread** ([play_b.py](tools/type69_1219/play_b.py), `spread_shots.json` with every shot): three held magazines (108 shots) and nine bursts of 4 with 0.40 s between (36 shots; each burst gave exactly 4). **The current spread was 0.060 at every one of the 144 shots**: as expected with these numbers, the recovery takes back about 0.050 between shots and a shot adds 0.005. Largest angle 0.0593 rad held and 0.0596 in bursts, inside ±0.060. The angles fill the range evenly: six bins of 18, 19, 16, 12, 26, 17; Kolmogorov–Smirnov D = 0.095 against a 5 % critical value of 0.131 (bursts 0.114 against 0.227). Mean angle 0.002 rad.

**Hits and damage against the tool** (`play_b_hits.json`): aiming, 400 shots per distance (**TestShotAt**: no fire clock, each from the held-burst spread, 0.060 at every shot), at a 60 cm × 180 cm cylinder, the dummy's own body, its centre 5 to 35 m from the muzzle on a line checked clear of walls for 42 m.

| Distance | Share that hit | Tool | Damage a hit | Tool | Bullets for 100 | Tool | Time for 100 | Tool |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5 m | 99.8 % (399) | 100 % | 8.000 | 8 | 13 | 13 | 0.86 s | 0.86 s |
| 10 m | 48.8 % (195) | 50 % | 8.000 | 8 | 26 | 26 | 1.80 s | 1.80 s |
| 15 m | 30.8 % (123) | 33 % | 8.000 | 8 | 41 | 38 | 4.72 s | 4.49 s |
| 25 m | 18.0 % (72) | 20 % | 4.874 | 4.8 | 114 | 105 | 13.65 s | 11.14 s |
| 35 m | 15.8 % (63) | 14 % | 1.672 | 1.6 | 380 | 438 | 45.68 s | 53.40 s |

- **No difference reaches 5 points in the share or 0.1 in the damage.** The shares differ by 0.2 to 2.5 points, about one standard deviation of 400 shots (2.0 to 2.4 points at these shares). The damage is 0.07 higher at 25 and 35 m because the hits land on the cylinder's front, about 23 cm closer than its centre (mean hit distance 24.77 and 34.77 m). The falloff itself gives exactly 8, 8, 8, 4.8 and 1.6 at 5, 10, 15, 25 and 35 m.
- Bullets and time are worked out from the measured share and damage, with the measured cadence (0.0720 s) and reload (Ready 1.910 s after the last shot). With the tool's shares instead they come to 13, 26, 38, 103 and 419 bullets. The bullets and times differ from the tool's only through those shares and the 0.07 of damage.
- **The dummy** (`BP_TargetDummy`) is 60 cm wide and has 100 health, as the tool assumes. Fired at with the same function at 25 and 35 m: its health fell by exactly the damage logged (63.22 for 13 hits, 10.06 for 6).
- A first run used the hip spread and a cylinder standing on its middle; it is kept as `play_b_run1.json`, not used (section 13).

**The tracer and the hit mark** in a held magazine at the cylinder 10 m away: one tracer, moved by each shot; a tracer was on screen in 258 of 268 frames of the burst. **The next shot always cuts it off.** Each line shows until the next shot, about 72 ms, and the last one 80 ms (seen as 69 ms in 25 ms frames). The hit mark moves to each new hit and shows 0.5 s after the last (measured 0.49). Mid-burst picture: `t69_burst_dummy_10m_*`.

**The rifle as the baseline** ([play_last.py](tools/type69_1219/play_last.py) `RIFLE_ONLY`): a conscript with the AMK-9, aiming, its own **Fire**, three shots each. **At 10 m: 3 of 3 hit, 50 damage each** (hit mark at 970 cm, the dummy's front). **At 35 m it was not measured:** in two tries the rifle's barrel line met Gym geometry at 30.5 to 31.1 m, so the shots stopped before the dummy. By its graph the AMK-9 has no spread and no falloff (50 at any distance up to `RangeCm` 20,000 cm); that is a reading of the graph, not a measurement.

**Hidden with its holder** (`play_last.json`): **ApplyFade** on the played TYPE-69 soldier hides him and the TYPE-69 in the same frame; both come back together. Before this task, the same check on the AMK-9 (`Camera/tools/vision_1217/play_vision_checks.py`, result `vision_checks_1219_type69_before.json`): the rifle is hidden with the soldier too. **So VISION.md is right in Play.** The Imperial write-up saw the rifle stay because it set the fade value on the mesh by hand, which skips ApplyFade's hiding of attached actors. **What neither does is dissolve:** **ApplyFade** writes the fade value only on the enemy's own parts, so a weapon stays whole during the 0.1 s fade and goes at its end. `M_TYPE69` can dissolve (it has `VisionHidden`), but nothing writes it. To dissolve with him, ApplyFade would need to write slot 0 on the attached actors' parts too, which is a `BPC_Vision` change, not made. The AMK-9 would also need `M_AMK9` to become Masked with the same four nodes.

**Cost** ([play_b.py](tools/type69_1219/play_b.py) part `cost`; the editor ran at about 35 to 40 frames a second):

- **One shot: 0.066 ms** on the game thread: two traces, damage, tracer, hit mark and sound. That is 200 shots timed, less the Python call (0.006 ms).
- **While firing,** the timers' line in `stat dumpave` went from 0.006 to 0.133 ms a frame. With the stat system on, that is the upper bound for one firing TYPE-69.
- **Not firing and not aiming: nothing ticks.** The weapon's tick and its clock are off, and its 9 audio components are idle.
- **Aiming (local player only):** its tick works out the aim each frame. Its own stat line was not read.
- **8 copies firing at once was not measured: an estimate.** 8 × 13.9 shots a second × 0.066 ms is about 0.12 ms a frame at 60 frames a second, and about 1 ms with the timer line's upper bound. Sound: 8 × 9 voices asked for, `CON_Gunshot` lets 12 play, the farthest stopped first.

## 12. What is open, and what is Mustafa's

1. **The spread while held:** it does not build with these numbers (0.060 at every shot). To make it bloom, the recovery below 0.069 a second or more per shot.
2. **From the hip:** `AllowHipFire` is built, off, and not tried in Play.
3. **The active reload on a magazine weapon:** on (`ActiveReloadOn`), not tried in Play with the TYPE-69.
4. **How 833 rounds a minute sound** from three 0.84 s single shots: Mustafa's ear. If the tails pile up or it sounds thin, a file made for 72 ms is the sound tool's job. It would need:
   - a loop built at 72 ms with its own tail file, cut on release;
   - or single shots of about 0.3 s whose tails stop before the next shot (below −40 dB by 72 ms).
5. **The look:** LOD1 at the game camera; the heavy band underneath; the steel very dark against the coat; the magazine visible only in aim.
6. **For Astra, the hold:**
   - in aim his left hand is 7 cm off the amber grip (the rifle's aim pose) and the magazine touches it;
   - in carry the magazine touches his chest and left upper arm (0.05 and 0.02 cm);
   - in the jog it comes within 0.5 cm of his left forearm;
   - run B could not be shown (section 7).
7. **The tracer:** one per weapon, so a held burst shows one line jumping from shot to shot. A pool of two or three would let them overlap. Not built.
8. **No fire animation:** the rifle's `MM_Rifle_Fire` was not used. Restarted 14 times a second it would shake him; an SMG recoil is open.
9. **Tied to the AMK-9 type** (a shared weapon parent would end these):
   - the vehicles hide and give back only `Weapon`, so a TYPE-69 holder's gun stays in his hand in a vehicle. Not tried: whether hiding an empty `Weapon` logs a warning;
   - the knock-down empties `Weapon`; the TYPE-69 instead checks `bKnockedDown` before each shot (not tried);
   - Astra's run component (section 7).
10. **The sound range** does not play the TYPE-69.
11. **The Imperial soldier** with the TYPE-69 was measured for the hold only, not fired.
12. **A real mouse and keyboard** were not tried; every key was injected by the test tool.

**Reusing the rifle's functions:** they had to be copied, because the TYPE-69 cannot be a `BP_Weapon_AMK9`:
- copied: **FindShotTarget**, **GetShotLine**, **PlayShotSound**, **MakeShotVoices**, **UpdateAmmo**, **ActiveReloadPress**, **SetReloadRate**, **CancelReload**, **DryFire**, **LogEvent**, **IsRiding**, and the trace, damage, tracer and hit-mark block inside **Shoot**;
- new: the spread, the falloff, automatic fire and the magazine reload.

**What a shared weapon parent would save:**
- one copy of those functions, of the components (Mesh, Tracer, HitMark, ReloadClock, the voices) and of the local-only HUD;
- the soldier's `Weapon` typed to the parent, so fire, R, the knock-down, the vehicles, the aim line, the AnimBP's pitch and Astra's run component would work for every weapon;
- then the four workarounds of this task go: the cast in Begin Play, the aim line's fallback, the weapon binding its own keys, and the writes into the AnimBP.

**For 48 players · updated after the 19 December ownership merge.** The weapon asset and handling data are unchanged. [See the transfer and reload checks](file:///D:/ChetGTP/outputs/Performance/GT48/Installation/Report.md).

| Local-player work | TYPE-69 | AMK-9 |
| --- | --- | --- |
| Input | its own, bound only for the locally controlled, player-controlled soldier (**SetupLocal**) | through the soldier |
| Ammo readout and reload bar | SetupLocal creates them for the local holder. The pawn removes them on transfer. | BindLocalHUD creates one pair for the local holder. ReleaseLocalHUD unbinds and removes it. |
| Aim work (cursor ray, ShotTarget, pitch) | Aim Tick runs while the local player holds aim. | FindShotTarget runs for local aim and when shooting. Idle remote rifles sleep. |
| Aim line | The local pawn owns one `BP_AimLine` and the held weapon uses `BPI_ShotLine`. | Same local lifetime, with the direct rifle reference. |

**What a shot decided by the server would need:**
- **TriggerDown** and **TriggerUp** as server calls, and the fire clock and **Shoot** run on the server;
- the owner's `ShotTarget` sent with the trigger, or replicated;
- `SpreadStream`'s seed given by the server, so clients predict the same angles;
- **Shoot** split into deciding the shot (spread, angle, traces, damage: server) and showing it (tracer, hit mark, sound: a multicast with muzzle, end and hit);
- `Ammo` and the reload replicated to the owner;
- the HUD stays local.

Nothing in the build has to be rebuilt for this; Shoot is already one function with one stream.

## 13. What went wrong, and what was not done

1. **The first hit test was wrong twice:** it ran without aiming, so every shot used the hip spread (0.100). And my 60 cm cylinder stood on its centre: the engine cylinder's pivot is its middle, so it reached only 90 cm and the shots at 138 cm passed over it. Found from 0 hits and the 0.1 spread in the results; rerun aimed, with the cylinder on the floor. The first results are kept as `play_b_run1.json`.
2. **The first hold measurement** used the nearest face's normal for "inside" and reported 12 cm crossings everywhere. Replaced by winding numbers; the first results are `hold_run1_normal_test.json`.
3. **One capture was wasted:** the LOD row was out of frame after the soldiers had walked 13 m for the moving picture. Retaken in a later session after checking all four in numbers. 10 of 30 captures used.
4. **The rifle at 35 m** was blocked by Gym geometry twice (section 11).
5. **Two saves I did not call** (an editor save, each time with a Lore backup), with no Check Out window logged:
   - 20:16:18 stored `SM_TYPE69`, both textures and `M_TYPE69`, complete at that moment;
   - 20:55:10 stored 19 packages: the Blueprint, the data asset, the sounds, `PDA_WeaponHandling`, `BP_ThirdPersonCharacter`, `BP_ImperialSoldier`, `BP_AimLine`, `TYPE69_Test`, the six placed soldiers recompiled with the soldier, and two folder objects. Each was compiled and finished then.
   - **The left-hand value written afterwards into `BP_Weapon_TYPE69`'s class default did not mark it dirty**, so it was saved by name with "only if dirty" off at 23:31, with `SM_TYPE69`, `BP_AimLine` and `TYPE69_Test`.
6. **Editor noise while compiling the soldier:** compiling `BP_ThirdPersonCharacter`, and the one edit of its Begin Play, raised "Attempted to access … pending kill" from an `ABP_Soldier_Rifle` preview instance of a soldier being reinstanced. Every time the Blueprint was up to date and the write had applied (read back); no Play run logged anything.
7. **Over budget:** about 3 h 40 min against 45 + 90 minutes.
8. **Tool changes since the docs were written:**
   - `execute_python` takes `{"script": {...}}`;
   - the input tool takes one `request`;
   - the MetaSound tools return no `bOk`;
   - the Blueprint DSL `Edit` takes `edits`.

## 14. How to try it

- Select `TYPE69_Test` in `Lvl_Design_01` (folder `Weapons/TYPE69`, beside `ImperialSoldier_Test`) and set **Auto Possess Player** to **Player 0**. Press Play: you are a conscript holding the TYPE-69. Set it back to **Disabled** to play the AMK-9 conscript again.
- Hold right mouse to aim, hold left mouse to fire; R reloads, and during a reload R is the active reload try.
- His Vision component's `EnemyClass` is empty, as on `ImperialSoldier_Test`, so dummies are not hidden from him.
- **Any placed soldier can carry it:** set `WeaponClass` to `BP_Weapon_TYPE69` on him. The level's default pawn still starts with the AMK-9.
- **Every number** is in `DA_TYPE69_Handling` (see [BLUEPRINTS_FOR_MUSTAFA.md](../BLUEPRINTS_FOR_MUSTAFA.md#the-type-69--19-december-2026)). The hold and the sound limit are on `BP_Weapon_TYPE69`, categories Tuning|Hold and Tuning|Sound.

**Scripts** in [tools/type69_1219/](tools/type69_1219/):

| File | What |
| --- | --- |
| `export_fbx.py`, `export_report.json` | Step 0, in Blender |
| `import_mesh.py`, `make_material.py`, `make_data.py`, `make_bp.py` | The assets |
| `type69.dsl` | The graphs as written |
| `BP_Weapon_TYPE69.dsl`, `BP_ThirdPersonCharacter_BeginPlay.dsl`, `BP_AimLine_UpdateLine.dsl` | Read back from the assets after everything |
| `play_fire.py` | Timing |
| `play_b.py` | Spread, hits, tracer, cost |
| `play_hold.py`, `hold_geom.py` | The hold |
| `play_captures.py` | The pictures, with `DRY=True` for numbers only |
| `play_last.py` | LOD row, vision, rifle baseline |
| `play_reload_amk9_after_type69.json` | The AMK-9's reload check run again at the end |

**The rifle afterwards:** `weapons/tools/amk9reload_1216/play_reload.py` run again at the end, with a clean log. Every case gave the same result as its run of 18 December. Shot to Ready: no press 2.485 s (was 2.486); perfect early 2.013 (2.005); perfect late 2.066 (2.058); late miss 3.492 (3.479); fire during 2.497 (2.490); perfect by key 2.027 (2.056: the press landed at 0.714 of the bar instead of 0.723). The old result file was put back in its folder; this run is `play_reload_amk9_after_type69.json` here. Nothing of the AMK-9 was changed: its Blueprint, mesh, `DA_AMK9_Handling` (17 values the same before and after the new fields) and sounds.
