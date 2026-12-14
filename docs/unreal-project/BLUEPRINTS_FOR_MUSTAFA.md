# The Blueprints this chat made: a guide for Mustafa

Written 14 December 2026 by the Unreal Assistant (Claude), at the end of its session. Every default value in this file was read from the assets that day.

This file is the map: what exists, how the parts talk to each other, how to watch them run, and what is safe to change. The node-by-node walk through every graph is in [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md). Read this one first, then open that one next to the graph you are looking at.

## 1. What exists

| Asset | Folder in the Content Browser | What it is | New or changed |
| --- | --- | --- | --- |
| `BP_Weapon_AMK9` | `/Game/Shamble/Weapons/AMK9` | The rifle. All firing logic lives here | new |
| `BP_TargetDummy` | `/Game/Shamble/Weapons/Targets` | The dummy you shoot at | new |
| `ABP_Soldier_Rifle` | `/Game/Shamble/Characters/Shared` | The soldier's animation with a rifle: carrying and aiming | new, a copy of `ABP_Unarmed` with parts added |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier | changed: two boxes added to its Event Graph, one variable (`Weapon`), and its Anim Class |
| `IA_Fire` | `/Game/Shamble/Core/Input/Actions` | The input action "fire" | new |
| `IMC_Default` | `/Game/Shamble/Core/Input` | The key list | changed: one line added, Left Mouse Button gives `IA_Fire` |
| `M_ShotTracer` | `/Game/Shamble/VFX` | The bright material of the tracer and the hit mark | new |
| `M_TargetDummy` | `/Game/Shamble/Weapons/Targets` | The dummy's material, with a `Flash` value | new |
| `M_Kit_QuarterRoof` | `/Game/Shamble/Level-Kit/Structures/Townhouse/Materials` | The roof material | new, a copy of `M_Kit_Quarter` with the roof texture |

Not made by this chat, but the rifle depends on them:

- **The camera component** on the soldier (shown as `ShambleCamera` in his Components list). It sets `bAimHeld` to true while right mouse is held. How it was built: [CAMERA_BUILD.md](CAMERA_BUILD.md).
- **The aim point on the soldier:** his Blueprint already worked out, every frame, the point under the cursor (`AimPoint`, `bHasAimPoint`, `RayFrom`, `RayDir`, `AimTraceCm`). The rifle only reads these.

## 2. From a click to a hit

```
RIGHT MOUSE held
   IA_Aim  ->  the camera component sets bAimHeld = true
                  |-> the aim line shows (camera work, not this chat's)
                  '-> ABP_Soldier_Rifle reads bAimHeld: he raises the rifle

LEFT MOUSE clicked
   IA_Fire ->  BP_ThirdPersonCharacter asks: "is he aiming AND does he have a rifle?"
                  '-> yes: it calls Fire on his BP_Weapon_AMK9

BP_Weapon_AMK9, event Fire
   1. bolt free?            no: stop here.  yes: block the bolt for BoltTimeS
   2. FindShotTarget        where is he aiming? (a point on a floor is lifted by ChestHeightCm)
   3. wall check            a short line from his chest to the muzzle
   4. the shot              a long line from the muzzle through the target, RangeCm long
   5. Apply Point Damage    to whatever the line hit
   6. hit mark, tracer, fire animation

BP_TargetDummy, event AnyDamage
   lose health -> flash -> show the number -> at 0: drop, and stand up after RespawnTimeS
```

Three things follow from this layout:

1. **The soldier knows nothing about shooting.** He only passes the click on. To change how the rifle behaves, open the rifle, not the soldier.
2. **The dummy knows nothing about the rifle.** It reacts to "damage" from anything. A second weapon would work on it with no change.
3. **`bAimHeld` is the one switch** for three things: the aim line, the aiming pose, and permission to fire. If one of the three is wrong and the other two are right, the fault is in the part that reads it, not in the switch.

## 3. Each Blueprint in plain words

### BP_ThirdPersonCharacter (the soldier)

- **Box "Rifle: make a BP_Weapon_AMK9 that he owns..."** runs once at Begin Play: it makes a rifle, snaps it to the socket `HandGrip_R` on his right hand, and remembers it in the variable `Weapon`.
- **Box "Fire: only pass the click on..."** runs on each left click: if `bAimHeld` is true and `Weapon` exists, it calls `Fire` on the rifle.
- His body's **Anim Class** is `ABP_Soldier_Rifle` (select **Mesh** in the Components list, section Animation).
- The rifle is made when Play starts. There is no rifle in the level to select before that.

### BP_Weapon_AMK9 (the rifle)

- **Parts:** `Mesh` (the model, with a socket `Muzzle` at the barrel tip), `Tracer` (a stretched cube, hidden until a shot) and `HitMark` (a 12 cm ball, hidden until a hit).
- **Event Tick** runs `FindShotTarget` every frame, so the animation always knows where the rifle should point.
- **Event Fire** is eight comment boxes in a row; they are steps 1 to 6 of the picture above.
- **Function FindShotTarget** takes the soldier's `AimPoint`. It repeats the camera's ray to learn whether that point lies on a floor (the surface faces up). If so it lifts the point by `ChestHeightCm`, so a click at someone's feet hits the body.
- **The wall check** is why he cannot shoot through a wall he leans on: if anything stands between his chest and the muzzle, that thing takes the shot.

### BP_TargetDummy (the dummy)

- **Parts:** `Body` (a cylinder 60 cm wide, 180 cm tall; it writes stencil 2 like a character) and `DamageText` (the number above its head).
- **Begin Play:** full health, and a material of its own, so one dummy can flash without the others.
- **AnyDamage:** five boxes: only while standing; lose health; flash; show the number turned toward the camera; at 0 health lie down, stop blocking shots, and set a timer to stand up.
- Three dummies stand in `Lvl_Design_01`, folder `Targets`. Each can have its own `MaxHealth` and times: select it in the level and look at the Details panel.

### ABP_Soldier_Rifle (the animation)

- **AnimGraph**, left to right: the normal walking body is saved as `Body`. Two branches use it:
  - **Aiming:** the template's rifle-at-shoulder pose from the spine up, bent up or down by `AimPitch`, on top of the walking legs.
  - **Carrying:** the whole walking body, then four nodes that put the right hand at the hip, turn it (this sets the rifle's angle), and put the left hand on the rifle.
- **Blend Poses by bool** on `bAiming` picks one; the change takes 0.2 s. After it come the slot where the fire animation plays, and the foot placement.
- **Event Graph:** one added branch sets `bAiming` from the camera component's `bAimHeld`, and `AimPitch` from the rifle's `AimPitchDeg`.
- The carrying pose is not an animation file. It is six numbers (category **Carry Stance**). How they were worked out: [WEAPON_AMK9.md](WEAPON_AMK9.md), "The two stances".

## 4. Watch it run

This is the fastest way to understand a graph: let the editor show you which wires are live.

1. **Open the Blueprint** (double-click `BP_Weapon_AMK9`) and open the graph **EventGraph**.
2. **Play in a separate window:** the arrow next to the Play button, **New Editor Window (PIE)**. Put the game window beside the Blueprint window.
3. **Pick the debug object.** In the Blueprint's toolbar there is a drop-down that says "No debug object selected". Choose the `BP_Weapon_AMK9` entry in it. It only appears while Play runs, because the rifle is made at Begin Play.
4. **Shoot.** Hold right mouse and click. The white wires that run light up and pulse. The Tick wire pulses all the time; the Fire wire only on a shot.
5. **Stop at a node.** Select a node, press **F9**: a red dot appears. The next time the game reaches that node it pauses. Hover the mouse over any pin to read its value at that moment. **F10** goes one node further; the **Resume** button in the toolbar lets the game run on. F9 again removes the dot.
6. **Keep an eye on a value.** Right-click a pin, **Watch this value**. Its value is then written beside the pin while the game runs.
7. **Free the mouse** from the game with **Shift+F1** when you want to click in the editor.

Good first breakpoints:

| Put the red dot on | What you learn |
| --- | --- |
| The **Branch** in box 1 of Fire (`BP_Weapon_AMK9`) | Whether the click reaches the rifle at all, and whether `bBoltBusy` stops it |
| **Set ShotTarget** in `FindShotTarget` | Where the shot is aimed, and whether the 120 cm lift was added |
| **Apply Point Damage** in box 6 | What was hit: hover the Hit Actor pin |
| The first **Branch** of AnyDamage (`BP_TargetDummy`; debug object: one of the three dummies) | Whether damage arrives at the dummy |
| The **Branch** of the Fire box in `BP_ThirdPersonCharacter` | Whether `bAimHeld` and `Weapon` are both true at the click |

For the animation: open `ABP_Soldier_Rifle`, graph **AnimGraph**, pick the soldier's entry as debug object while Play runs. The wires then show numbers. On **Blend Poses by bool** you see the weight slide between carrying and aiming when you press right mouse.

## 5. What is safe to change

All of these are **Class Defaults** (the button in the Blueprint's toolbar), then **Compile**, then Play. To undo, type the default back.

| Blueprint | Variable | Default | Try |
| --- | --- | --- | --- |
| `BP_Weapon_AMK9` | `BoltTimeS` | 1.2 | 0.3: a faster rifle |
| | `DamagePerShot` | 50 | 100: one shot, one dummy |
| | `RangeCm` | 20000 | 1000: the far dummy at 15 m is out of reach |
| | `ChestHeightCm` | 120 | 0: a click at the feet goes into the floor |
| | `TracerTimeS` | 0.08 | 1.0: a tracer you can look at |
| | `HitMarkTimeS` | 0.5 | 2.0 |
| `BP_TargetDummy` | `MaxHealth` | 100 | 200 on one dummy in the level |
| | `RespawnTimeS` | 3.0 | 10 |
| | `FlashTimeS` | 0.12 | 0.5 |
| | `DamageTextTimeS` | 0.8 | 2.0 |
| `ABP_Soldier_Rifle` | `CarryRightHandRot` | pitch -57, yaw -152.3, roll 0 | pitch -47 or -67: the rifle tips. Change one number, by 10 at most |
| | `AimOffsetMaxDeg` | 88 | leave it; it is a measured value |

The other Carry Stance values, in case one gets changed by accident:

| Variable | Default |
| --- | --- |
| `CarryRightHandPos` | -12.6, 17.9, 16.6 |
| `CarryLeftHandPos` | -41.3, 7.4, -2.2 |
| `CarryLeftHandRot` | pitch 9.7, yaw 52.8, roll 170.2 |
| `CarryRightElbow` | -30.1, -30, 105 |
| `CarryLeftElbow` | 44.9, 12.7, 110 |

In the materials: `M_ShotTracer` has `Colour` (1 / 0.85 / 0.35) and `Glow` (20). `M_TargetDummy` has `Colour` and `Flash`; the graph sets `Flash`, so change only `Colour`.

**Leave alone unless you mean it:** the wires inside the Fire event, the two **Two Bone IK** nodes in the AnimGraph, and the socket name `HandGrip_R`.

## 6. If something stops working

| What you see | Look here first |
| --- | --- |
| No rifle in his hand | `BP_ThirdPersonCharacter`, the "Rifle" box at Begin Play. Is the class `BP_Weapon_AMK9`, the socket `HandGrip_R`? |
| He stands unarmed-style, arms down | His **Mesh**, Anim Class: must be `ABP_Soldier_Rifle` |
| A click does nothing | Is right mouse held? Then: red dot on the Branch of the Fire box in the soldier. If that passes: the Branch in box 1 of the rifle (`bBoltBusy`) |
| The click never arrives | `IMC_Default`: is there a line Left Mouse Button giving `IA_Fire`? |
| The shot goes through a thing it should hit | That thing's collision must block the **Visibility** channel |
| The shot stops in thin air near him | The wall check hit something between chest and muzzle. Red dot on box 3 |
| The dummy does not react | Is it lying down (`bDown`)? It ignores hits until it stands up |
| He never raises the rifle | `ABP_Soldier_Rifle`, Event Graph, the added branch: `bAiming` must follow `bAimHeld` |

If a graph is damaged beyond repair: every graph is kept as text in `docs/tools/weapon_dsl/`. A Claude chat can read those files and rebuild the graph from them.

## 7. Words used

- **Event** (red node): where a chain starts. Something happens (Play begins, a click, damage) and the white wire runs from there.
- **White wire / coloured wire:** white is the order of things; coloured carries a value.
- **Branch:** a fork with a true side and a false side.
- **Variable:** a named value the Blueprint remembers. **Class Defaults** are its starting values.
- **Cast To X:** "treat this thing as an X". It fails safely if the thing is not an X.
- **Is Valid:** "does this thing exist?" Used before touching something that may be missing.
- **Owner:** the actor another actor belongs to. The rifle's owner is the soldier.
- **Socket:** a named point on a model. `HandGrip_R` on the hand, `Muzzle` on the barrel.
- **Line Trace:** an invisible straight line through the world that reports the first thing it touches. The shot is one.
- **Channel (Visibility):** the kind of line. A thing can block one channel and let another through.
- **Timer:** an alarm clock: "run this event in 1.2 seconds".
- **Apply Point Damage / AnyDamage:** Unreal's built-in way for one actor to say "you were hit" and another to hear it.
- **Animation Blueprint:** the Blueprint that decides the body's pose each frame. Its **AnimGraph** blends poses; its **Event Graph** prepares the values the AnimGraph uses.
- **Two Bone IK:** "put this hand here"; it bends elbow and shoulder to reach the point.
- **Blend:** mixing two poses by a weight from 0 to 1.
- **Slot:** a place in the AnimGraph where a short animation (the recoil) can play on top.
- **Debug object:** the one copy of a Blueprint in the running game that the editor shows live.
