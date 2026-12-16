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
| `BPC_Vision` | `/Game/Shamble/Core/Vision` | The vision rule: which enemies the soldier sees, their fade, the debug view, and the darker shade on what he cannot see. 14 Dec 2026, 20:55; [VISION.md](VISION.md) | new |
| `M_PP_VisionShade`, `MPC_Vision`, `RT_VisionRays` | `/Game/Shamble/Core/Vision` | The shade's post-process material, the values it reads, and the texture the fan writes | new |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier | changed again on 14 Dec 2026, 20:55: the component `Vision` (a `BPC_Vision`) added. Nothing else |
| `M_TargetDummy` | `/Game/Shamble/Weapons/Targets` | The dummy's material | changed on 14 Dec 2026, 20:55: Masked, so it can dissolve while the vision rule fades it |
| `BP_Hornet` | `/Game/Shamble/Vehicles/Empire/Hornet` | The Empire's one-wheeler: get in and out with E, drive with W/A/S/D, aim with the mouse, fire with left mouse. 14 Dec 2026, 22:30; [HORNET.md](HORNET.md) | new |
| `ABP_Hornet` | `/Game/Shamble/Vehicles/Empire/Hornet` | The Hornet's animation: wheel, lean, gun turn, gun nod, all worked out by `BP_Hornet` | new |
| `SK_Hornet`, `M_Hornet`, `MI_Hornet_Empire`, the four `T_Hornet_` maps | `/Game/Shamble/Vehicles/Empire/Hornet` | Astra's mesh (four levels), its lit material with the Empire plum, and the textures | new |
| `BPC_Vision` | `/Game/Shamble/Core/Vision` | The vision rule | changed on 14 Dec 2026, 22:30: `EyeSource` (while riding, the cone starts at the gun) and `VehicleTag` (vehicles block sight; the one you ride does not block yours) |
| `BP_SeeThrough` | `/Game/Shamble/Core/SeeThrough` | The see-through: inside a house, the near walls drop, the floors above hide and a circle opens around the soldier. One is placed in `Lvl_Design_01` as `SeeThrough`. 14 Dec 2026, 23:40; [SEE_THROUGH.md](SEE_THROUGH.md) | new |
| `MF_SeeThrough`, `MPC_SeeThrough`, `MI_Kit_Quarter_SeeThrough`, `MI_Kit_QuarterRoof_SeeThrough` | `/Game/Shamble/Core/SeeThrough` | The cut in the material, the values it reads, and the see-through copies of the two kit materials | new |
| `M_Kit_Quarter`, `M_Kit_QuarterRoof` | `/Game/Shamble/Level-Kit/Structures/Townhouse/Materials` | The kit materials | changed on 14 Dec 2026, 23:40: a switch `SeeThrough` (off) and `MF_SeeThrough` on Opacity Mask. With the switch off they draw exactly as before |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier | changed on 15 Dec 2026, 00:45: only his aim. The aim trace in his Tick asks `BP_SeeThrough.AimTrace` for the first visible thing under the cursor. New variables `SeeThrough`, `bAimVisibleHit` and `AimVisiblePoint` (category Aim). [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) |
| `BP_AimLine`, `M_AimLine` | `/Game/Shamble/Core/AimLine` | The aim line: while right mouse is held, a magenta line from the muzzle of the weapon in use to where its shot would stop, with a dot there. Spawned by the soldier at Begin Play. 15 Dec 2026; [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md) | new |
| `BPI_ShotLine` | `/Game/Shamble/Weapons` | The question the aim line asks every weapon: `GetShotLine` (muzzle, a point on the shot's line, range, wall check) | new |
| `BP_Weapon_AMK9`, `BP_Hornet` | | The rifle and the Hornet | changed on 15 Dec 2026: each answers `GetShotLine` from the values its own firing uses. Nothing in their firing changed |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier | changed on 15 Dec 2026: the old chest-height debug line is gone; Begin Play spawns his `AimLine` |
| `BP_SeeThrough`, `MF_SeeThrough`, `MPC_SeeThrough` | `/Game/Shamble/Core/SeeThrough` | The see-through | changed on 15 Dec 2026, 00:45: the circle cuts only what is nearer the camera than he is; `CircleSkipsOuterWalls`; the functions **AimTrace**, **CircleCuts** and **CutZ**. [SEE_THROUGH.md](SEE_THROUGH.md#6-the-fixes-of-15-december-2026) |
| `WBP_GameMenu` | `/Game/Shamble/UI/Menu` | The in-game menu (placeholder): Resume, Options (Graphics Quality), Main Menu. 15 Dec 2026, 14:30; [MENU.md](MENU.md) | new |
| `IA_Menu` | `/Game/Shamble/Core/Input/Actions` | Escape and P (in `IMC_Default`) open and close the menu | new |
| `BP_ThirdPersonPlayerController` | `/Game/Shamble/Core` | The player controller | changed on 15 Dec 2026, 14:30: **OpenMenu**, **CloseMenu**, the `IA_Menu` event, and the editor's own quality put back when Play-in-Editor stops |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier | changed on 15 Dec 2026, 14:30: variable `bMenuOpen`; while it is true he does not turn to the cursor |
| `BP_Leaper` | `/Game/Shamble/Vehicles/Soviets/Leaper` | The Soviets' four-legged walker: get in and out with E, walk with W/S/A/D, L shows the feet. It decides where each foot goes and how the hull sits. 16 Dec 2026; [LEAPER.md](LEAPER.md#part-2--legs-and-walking) | new |
| `ABP_Leaper` | `/Game/Shamble/Vehicles/Soviets/Leaper` | The Leaper's animation: puts the hull bone and the four foot markers where `BP_Leaper` says, then runs `CR_Leaper` | new |
| `CR_Leaper` | `/Game/Shamble/Vehicles/Soviets/Leaper` | A Control Rig: bends each leg so its blade tip lands on its foot marker, within Astra's limits | new |
| `BPC_HandlingClock` | `/Game/Shamble/Weapons` | The reload clock: plays a list of named events in time, at a speed that can change at any moment. Any weapon can use it. 16 Dec 2026; [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md) | new |
| `PDA_WeaponHandling`, `DA_AMK9_Handling` | `/Game/Shamble/Weapons`, `.../Weapons/AMK9` | The kind of data asset that holds a weapon's magazine, reload and bolt numbers, and the AMK-9's own one | new |
| `BPC_AudioListener` | `/Game/Shamble/Core/Audio` | On the soldier as `AudioListener`: the game is heard from his eyes, turned with the camera | new |
| `WBP_AmmoReadout` | `/Game/Shamble/UI/HUD` | "4 / 5" at the bottom right, temporary | new |
| `IA_Reload` | `/Game/Shamble/Core/Input/Actions` | R (in `IMC_Default`) | new |
| `MS_AMK9_Shot`, `MS_AMK9_Handling` | `/Game/Shamble/Audio/Weapons/AMK9` | The two MetaSounds: the shot, and the bolt and reload pieces. Their mix assets are in `/Game/Shamble/Audio/Mix` | new |
| `BP_Weapon_AMK9` | `/Game/Shamble/Weapons/AMK9` | The rifle | changed on 16 Dec 2026: ammo (5), the reload, the shot and bolt sounds, `OnReloadEvent`. Fire's eight boxes unchanged; box 9 added |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier | changed on 16 Dec 2026: the `AudioListener` component and the R event. Nothing else |
| `BP_HarvesterSpot` | `/Game/Shamble/Core/HarvesterSpot` | A harvester spot on a map: a flat green pad with its name (A1, C3...), with `Team` and `Kind` for harvesters to find later. Nine stand in `Lvl_Map01_Blockout`. 16 Dec 2026; [MAP01.md](MAP01.md) | new |
| `E_Team`, `E_HarvesterSpotKind` | `/Game/Shamble/Core`, `.../Core/HarvesterSpot` | Two lists of choices (enums): A, B, C and First, Second, Third | new |
| `BP_StartTagGameMode` | `/Game/Shamble/Core` | The game mode of `Lvl_Map01_Blockout` only: like `BP_ThirdPersonGameMode`, but Play starts at the Player Start tagged `StartTag` (`TeamC`) | new |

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

### BPC_Vision (the vision rule, on the soldier as `Vision`)

Added 14 December 2026, 20:55. The full write-up, with the tests and costs, is [VISION.md](VISION.md).

- **Event BeginPlay:** finds the soldier and his camera component, then calls **RefreshLists**.
  - That function lists the enemies (every actor of `EnemyClass`).
  - It also lists what the eye lines pass through: every soldier, every enemy, his rifle, and actors tagged `SeeThrough`.
  - And it finds the shade's volume, the actor tagged `VisionShade` (`PPV_Vision`).
- **Event Tick:**
  - A press of `DebugKey` (V) switches the debug view.
  - A press of `ShadeKey` (B) switches the shade.
  - Then it calls **UpdateVision**.
- **UpdateVision** runs every frame, in four boxes:
  1. His eyes and where he looks (**GetEye**).
  2. The cone's edges, if the debug view is on.
  3. The shade (**UpdateShade**).
  4. For every enemy: **CanSee**, then the fade.
- **CanSee** is the whole rule for one enemy:
  1. Is he inside the cone, across the ground?
  2. If so, **PointSeen** for his head, then for his chest.
- **PointSeen:**
  1. The straight line (**LineFree**).
  2. If that is blocked and `HeightCounts` is off, the height path: straight up or down, then level across.
- **LineFree** is one invisible line on the Visibility channel, like the rifle's shot.
- **ApplyFade:** at 0 the enemy is hidden. In between, his material dissolves.
- **UpdateShade:**
  0. Switches the volume `PPV_Vision` on or off with `bShadeOn`. When the shade is off (the default since 14 Dec 2026, 21:05) it stops here, so the shade costs nothing.
  1. Writes his eyes and the shade values into `MPC_Vision`.
  2. Traces the fan, one line per degree of the cone at eye height.
  3. Writes how far each line got into `RT_VisionRays`.
  4. The post-process `M_PP_VisionShade` (in the volume `PPV_Vision`) reads both and darkens the ground he cannot see.
- **CanSee needs only three things:** an eye point, a look direction and an enemy. That is the part a server can run later.

### BP_Hornet (the Empire's one-wheeler)

Added 14 December 2026, 22:30. The full write-up, with the tests and costs, is [HORNET.md](HORNET.md).

- **What it is:** a Character, like the soldier.
  - It has the soldier's movement component, so walls, floors, gravity and steps work as they do for him. No physics.
  - Its collision is one capsule, 100 cm wide and 280 cm tall. It blocks soldiers, sight and shots.
- **Parts:**
  - `CharacterMesh0` (the Hornet, with `ABP_Hornet`, stencil 2);
  - `VisionEye` (where the driver's vision starts);
  - eight tracers, eight hit marks and one beam, made at Begin Play by the event **MakeFx**.
- **Event Tick** runs five functions in a row:
  1. **CheckEnterKey:** a press of E. Parked, it calls **TryEnter**; driven, **TryExit**.
  2. **ReadKeys:** while driven, reads W/S/A/D and the left mouse button. A press starts the charge (**FirePressed**); a release fires (**FireReleased**).
  3. **UpdateDrive:** turning, the speed (speed up, brake, reverse, coast), **LedgeAhead** (a step taller than `StepUpCm` is a wall), the move itself, and the wheel's turn.
  4. **UpdateLean:** the lean spring.
  5. **UpdateAim:** where the gun points, and the driver's vision eye.
- **Getting in (TryEnter):**
  - The soldier hides, stops colliding and moving, and rides along attached to the Hornet. The game camera keeps following him, so it follows the Hornet.
  - His rifle hides, and his `Weapon` is set to none while he rides.
  - His vision now starts at the gun.
- **Getting out (TryExit, ExitSpot, PlaceRiderOut):**
  - The first free spot beside the Hornet: right, left, behind, in front.
  - He comes back visible and walking, with his rifle and his own vision.
- **Firing:**
  - **FirePellets:** 8 lines from the muzzle in a vertical fan, each through Apply Point Damage, like the rifle.
  - **FireSlug:** one line, the purple beam, then the kick and the weak moment.
  - **ShowTracer** stretches a tracer from the muzzle to the hit.
- **Why the Hornet reads the keys itself:** in Unreal a Pawn only takes keys from the controller that possesses it. Possessing the Hornet would take the camera and the cursor away from the soldier. So he stays possessed, and these keys are not in `IMC_Default` (no remapping or gamepad yet).

### ABP_Hornet (the Hornet's animation)

- **AnimGraph:** the rest pose, then four **Transform (Modify) Bone** nodes. Each adds a rotation to one bone, in that bone's own space:
  - `wheel_roll` (the wheel);
  - `chassis` (the lean);
  - `head_turn` (the gun's turn);
  - `head_nod` (the gun's nod).
- **Event Graph:** each frame it reads `WheelRollDeg`, `LeanDeg`, `GunYawDeg` and `GunNodDeg` from `BP_Hornet` and turns them into the four rotations.
- **No tuning values:** the ABP has none of its own; all the numbers are on `BP_Hornet`.
- **Which axis each bone turns about** was found in Play and is written in HORNET.md, "The bone axes". Don't change the axes; change the numbers in `BP_Hornet`.

### The Leaper's legs, in plain words (`BP_Leaper`, `ABP_Leaper`, `CR_Leaper`)

Added 16 December 2026. The full write-up, with the tests and numbers, is [LEAPER.md](LEAPER.md#part-2--legs-and-walking).

Three assets share the work, each doing one job:

- **`BP_Leaper` decides where each foot goes.** Every frame:
  - **The body moves.** It slides the whole Leaper flat along the ground, at the speed W/S/A/D ask for (it speeds up and slows down smoothly).
  - **Two feet step at a time,** diagonally: front-left with rear-right, then front-right with rear-left.
    - A pair steps when its feet would end up too far from their spots under the hull.
    - A foot in the air aims at where its spot will be when it lands, a little further on. It comes down on the ground a line trace finds there.
    - **The other two feet stay exactly where they are in the world.** That is what keeps them from sliding.
  - **It looks ahead of the front feet.** Anything taller than 110 cm (`MaxStepUpCm`), or a drop deeper than 150 cm, and it slows down and stops in front of it.
  - **The hull follows the feet.** Its height is the average of the ground under them. Its tilt is the front feet against the back feet, and the left against the right, at most 15°.
  - **It writes it down:** the four foot positions and the hull's lift, pitch and roll go into variables.
- **`ABP_Leaper` passes them on.** It reads those variables and moves two kinds of bone to them:
  - the `body` bone (the hull);
  - the four `ik_foot` bones (invisible markers).
- **`CR_Leaper` bends the legs.** For each leg it does what Astra's Blender rig does:
  1. It turns the hip (`leg_XX_yaw`) left or right to face that leg's marker.
  2. It bends the upper leg and the blade at their hinges until the blade's tip touches the marker. Like an elbow, each hinge bends about one axis only.
  3. It never goes past Astra's limits: hip ±40°, upper leg 46° up / 38° down, blade 50° out / 10° in. If a marker is out of reach, the leg reaches as far as it can.

**Try it:**
1. Play, and walk the soldier to the Leaper.
2. Press E to get in, and walk with W/S/A/D.
3. Press L to see the feet: green planted, yellow in the air, red where they will land.
4. Press E to get out.

**Safe to change:**
- Every number in `BP_Leaper`'s `Tuning` category: speed, turning, step time and height, bob, tilt, step-up limit.
- `CR_Leaper`'s five limits.
- **Leave alone:** the hinge axes and the order of the steps in the graphs. They are not tuning.

### BP_SeeThrough (the see-through, placed as `SeeThrough`)

Added 14 December 2026, 23:40. The full write-up is [SEE_THROUGH.md](SEE_THROUGH.md).

- **What it is:** a plain Actor placed once in the level. It doesn't touch the soldier. It finds him with Get Player Character.
- **Begin Play:**
  - **Classify** sorts every piece attached to each house in `Houses`. It gives each piece:
    - its floor, from the Storey tag;
    - its kind, from the mesh name: wall, slab, roof or shutter;
    - which way it faces, from its yaw (PLACEMENT.md).
  - **AddPiece** does that for one piece. **AddInner** adds the walls listed in `InnerWalls`.
  - **CollectSwap** finds every static mesh that wears a kit material.
  - The `StairOpenings` slabs are hidden.
- **Event Tick** runs three functions:
  1. **FindHouse:** which house his feet are in, and which floor. On the stairs: up at `FloorUpCm`, down at `FloorDownCm`.
  2. **FindRoom:** which box in `Rooms` his feet are in.
  3. **UpdatePieces:** for every piece:
     - hide it if it is above his floor or part of the roof;
     - drop it if it is on his floor and faces the camera (**Faces** for outer walls, **InnerFaces** for inner walls);
     - move its drop towards 0 or 1 over `DropTimeS`. **ApplyCut** writes the cut height into the piece's Custom Primitive Data.
     
     Then it puts the see-through materials on or takes them off (**SetSwap**), and sends the camera and soldier positions to `MPC_SeeThrough` for the circle.
- **The material does the cutting:** the Blueprint only says how high. `MF_SeeThrough` (in the `MI_*_SeeThrough` copies) clips above that height and draws the solid dark top.
- **Good red dot:** **ApplyCut**. Hover `Index` and `Drop` to see which piece is moving.
- **AimTrace** (15 Dec 2026), called by the soldier every frame: the first thing under the cursor that you can see. It traces, and when the hit is hidden, above a dropped wall's cut, or cut by the circle (**CircleCuts**), it traces again past that piece, up to 8 times. A red dot on its last **Set** of `OutPoint` shows where the aim lands.

### BP_AimLine (the aim line) and BPI_ShotLine

Added 15 December 2026. The full write-up is [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md), "The aim line".

- **What it is:** a small actor with two meshes, `Line` (a cube stretched into a thin line) and `Dot` (a small sphere). Both use `M_AimLine`: translucent, unlit, only seen by their owner.
  - The soldier spawns it at Begin Play and keeps it in `AimLine`.
  - It ticks in the group Post Update Work, after his animation, so the line starts where the muzzle is this frame.
- **Begin Play:** finds its soldier (its owner) and makes a material of its own for each mesh.
- **Tick → UpdateLine:**
  1. Hide unless his `bShowAimLine` is on, right mouse is held, and he is the local player.
  2. **The weapon in use:** his `Weapon`, or what he is attached to (the Hornet).
  3. **Ask it:** a **message** node `GetShotLine` (from `BPI_ShotLine`). A message node works on any actor; one that doesn't implement the interface answers nothing. A weapon without the interface still gets a line from its `Muzzle` socket, through his aim point, `DefaultRangeCm` long.
  4. **Two line traces, as the rifle's Fire:** the wall check from the holder to the muzzle, then the shot from the muzzle through the target. The first thing hit is where the line stops.
  5. **Draw:** **SetSegment** stretches `Line` from A to B and sets the colour, opacity and fade. The dot goes on the hit; with no hit, the line fades out `FadeCm` past the aim point.
- **`BPI_ShotLine`** is a Blueprint Interface, a list of questions without answers. Each weapon that adds it answers **GetShotLine** in its own graph:
  - the rifle, from `Muzzle`, `ShotTarget` and `RangeCm`;
  - the Hornet, from its `muzzle` bone and the middle of its pellet fan.
- **Good red dot:** **SetSegment**. Hover `A` and `B` to see where the line starts and ends.

### The in-game menu (`WBP_GameMenu` and the player controller)

- **Who owns it:** the player controller (`BP_ThirdPersonPlayerController`), so the menu works whether he walks or rides the Hornet. Its event **`IA_Menu`** (Escape or P) calls **OpenMenu** or **CloseMenu**.
- **OpenMenu:**
  - makes the menu once and puts it on screen;
  - sets `bMenuOpen` on the controller and on the soldier, and lets go of aim and camera turn;
  - switches the input mode to **UI Only**. That one node is why no click or key reaches the game while the menu is open.
- **CloseMenu:** takes the menu away and sets the input mode back to **Game and UI**, as Begin Play does.
- **In the widget:**
  - each button's **On Clicked** calls one small event (**ShowOptions**, **ApplyQuality** with 0 to 3, **ShowMain**, and so on);
  - **ApplyQuality** asks **Game User Settings** to set the overall level, apply it and save it;
  - **OnKeyDown** closes the menu when the key is one of `IA_Menu`'s keys.
- **Good red dots:** **OpenMenu** in the controller, and **ApplyQuality** in the widget. Hover `Level`.
- What each level does, and the config file with the rules: [MENU.md](MENU.md).

### The rifle's sounds, ammo and reload (`BP_Weapon_AMK9`, `BPC_HandlingClock`)

Added 16 December 2026. The full write-up, with the event table and the tests, is [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md).

- **The idea: one clock, and everything hangs on it.** The reload is not a row of Delay nodes. It is a list of named events with times:
  - BoltOpen 0.00, Casing 0.67;
  - Fill 1.44, then one every 0.45, each followed by RoundIn 0.16 later;
  - BoltClose and Ready at the end.
  
  A component, `ReloadClock` (a `BPC_HandlingClock`), counts up and calls its event **OnClockEvent** as each time comes. Every sound starts from one of those events. Speed the clock up and the sounds come sooner with it: they cannot drift.
- **In the rifle, from left to right:**
  1. **R** (the soldier passes it on) → **RequestReload**: full, riding or already reloading? Then nothing. During the bolt it waits.
  2. **StartReload** builds the list from `DA_AMK9_Handling` and the rounds missing, and starts the clock.
  3. **ReloadClock.OnClockEvent** fires for each event. It writes the event to the log, broadcasts **OnReloadEvent**, then a **Switch on Name** does the work: a trigger on the `HandlingAudio` MetaSound, one more round on RoundIn, end of reload on Ready.
- **Fire, box 9 (new):** the shot sound at the muzzle, one round less, the readout, then **AfterShot**. AfterShot either starts the second clock, `BoltClock` (the bolt's three sounds within `BoltTimeS`), or, after the last round, a 0.3 s timer to reload on its own.
- **Tick:** if he is riding a vehicle during a reload, **CancelReload**.
- **The ears:** `BPC_AudioListener` on the soldier tells his player controller "hear from here" (**Set Audio Listener Override**). Every frame it sits 165 cm above his feet and turns with the camera.
- **A MetaSound** is a sound with a graph inside (open one: it looks like a Blueprint). The rifle talks to it in two ways:
  - **Set Bool Parameter** (`Indoor`, set before each shot);
  - **Set Trigger Parameter** (BoltOpen, Casing, Fill, BoltClose, Stop).
- **Good red dots:**
  - the **Switch on Name** in `ReloadClock.OnClockEvent`: hover `EventName` and `Round`;
  - **PlayShotSound**: hover `Inside`, the short or long shot.

### Map 01's harvester spots and team starts (`BP_HarvesterSpot`, `BP_StartTagGameMode`)

Added 16 December 2026. The full write-up is [MAP01.md](MAP01.md).

- **`BP_HarvesterSpot` has no events at all,** only a **Construction Script**. That graph runs in the editor whenever you place a spot or change one of its values. It:
  - scales the pad to `LengthCm` × `WidthCm`;
  - writes the label from `Team` and `Kind` (Team C + Second = "C2").
  
  Select a spot in the Outliner (`Map01/HarvesterSpots`) and change `Team`: the label changes at once.
- **How a harvester will find its spots later:** **Get All Actors Of Class** `BP_HarvesterSpot`, then keep the ones whose `Team` is its team. `Kind` says which: First in the base, Second beside the base exit, Third on the centre.
- **`BP_StartTagGameMode` overrides one function, ChoosePlayerStart.** Unreal asks it once, when Play starts, "where does the player begin?".
  - It looks through the Player Starts for the one whose **Player Start Tag** equals `StartTag`, and returns it.
  - If none matches, it asks the parent (**Parent: ChoosePlayerStart**), which picks one at random.
  - The level uses it through **World Settings > GameMode Override**; no other level does.
- **Good red dot:** the **Return Node** inside ChoosePlayerStart. Hover `Return Value` to see which start was picked.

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
| The first **Branch** in `CanSee` (`BPC_Vision`; debug object: the soldier's `Vision`) | Whether an enemy is inside the cone. Hover `Target` to see which one. It stops once per enemy per frame, so remove the dot again soon |
| **FireReleased** in `BP_Hornet` (debug object: `Hornet_Test`) | How long you held fire: hover the charge value. Below 1 the pellets, at 1 the slug |
| The **Switch on Name** in `ReloadClock.OnClockEvent` (`BP_Weapon_AMK9`) | Each reload event as it comes: hover `EventName` and `Round`. It stops the game at every event, so the reload's timing is lost while you look |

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

**The vision rule (`BPC_Vision`).**
- **During Play:** select `BP_ThirdPersonCharacter` in the Outliner, then its component `Vision`, and change a value in the Details panel. It takes effect at once; press V for the debug view.
- **For good:** open `BPC_Vision`, then Class Defaults, then Compile.

| Variable | Default | Try |
| --- | --- | --- |
| `HeightCounts` | off | on: the browser game's strict rule; the dummy on House B's roof disappears from the street |
| `ConeWidthDeg` | 190 | 120: enemies at his side vanish |
| `EyeHeightCm` | 165 | 100: he sees as if crouching; the dummy behind the waist-high wall gets harder to see |
| `TargetHeadCm` / `TargetChestCm` | 165 / 125 | the two points looked at on an enemy |
| `FadeTimeS` | 0.1 | 1.0: watch the dissolve slowly |
| `bVisionOn` | on | off: every enemy shows again |
| `EnemyClass` | `BP_TargetDummy` | what counts as an enemy |
| `SeeThroughTag` | `SeeThrough` | put this tag on a fence or water and sight passes through it |
| `bDebugView` / `DebugKey` / `DebugConeLengthCm` | off / V / 2500 | the debug view |
| `bShadeOn` | off | on, or press B in Play: the darker shade on what he cannot see. A debugging view; the game runs with it off |
| `ShadeKey` | B | the key that switches the shade |
| `ShadeStrength` | 0.3 | 0.15: a lighter shade; 0.5: darker |
| `ShadeTopCm` | 100 | 0: only the ground darkens, no wall |
| `ShadeRayStepDeg` | 1 | 2: half the cost, coarser shade edges |
| `ShadeRangeCm` | 10000 | how far the fan reaches |
| `ShadeBiasCm` | 30 | slack at the shade's edge |

`FadeDataIndex` (0) must match the slot the enemy material reads; leave it.

Since 22:30 the vision component also has `VehicleTag` (`Vehicle`: pawns with this tag block sight). `EyeSource` is set by the Hornet while you ride; leave it.

**The Hornet (`BP_Hornet`).**
- **During Play:** select `Hornet_Test` in the Outliner (folder `Targets/Hornet`) and change a value in the Details panel.
- **For good:** open `BP_Hornet`, then Class Defaults, then Compile.

All values are under the categories **Hornet|Drive**, **Ride**, **Lean**, **Gun** and **Fire**.

| Variable | Default | Try |
| --- | --- | --- |
| `TopSpeedCmS` | 1200 | 800: a slower Hornet |
| `AccelCmS2` / `BrakeCmS2` / `CoastCmS2` | 700 / 1400 / 250 | the feel of W, S and letting go |
| `ReverseSpeedCmS` | 400 | top speed backwards |
| `TurnRateDegS` | 140 | 90: a heavier turn |
| `StepUpCm` | 30 | 60: it drives up the 55 cm test step |
| `EnterRangeCm` / `ExitDistanceCm` | 200 / 160 | how close you must be for E; where you come out |
| `ForwardKey`, `BackKey`, `LeftKey`, `RightKey`, `FireKey`, `EnterKey` | W, S, A, D, left mouse, E | the keys |
| `LeanForwardMaxDeg` / `LeanBackMaxDeg` | 12 / 22 | how far it leans |
| `LeanRecovery` / `LeanSettle` | 7 / 0.35 | the spring: higher recovery is quicker; settle 1 means no swing past |
| `GunYawLimitDeg` / `GunUpLimitDeg` / `GunDownLimitDeg` | 60 / 40 / 17.5 | the model's tested limits: don't go past 17.5 down, it clips at 20 |
| `PelletCount` / `PelletDamage` / `PelletRangeCm` / `PelletSpreadDeg` | 8 / 12 / 2200 / 8 | the tap |
| `ShotIntervalS` / `ChargeTimeS` | 0.45 / 1.0 | the rhythm |
| `SlugDamage` / `SlugRangeCm` | 120 / 4000 | the full charge |
| `KickLeanDeg` / `KickSlideCm` / `KickSpeedLossCmS` | 30 / 6 / 300 | the kick |
| `WeakTimeS` / `WeakTurnFactor` | 0.9 / 0.3 | the weak moment after the slug |
| `BeamColour` / `BeamGlow` / `BeamThicknessCm` / `BeamTimeS` | purple / 3 / 12 / 0.15 | the beam; Glow 20 turns any colour white |
| `bAimOverride` / `AimOverride` | off | the gun aims at this point instead of the cursor (for tests) |

In `MI_Hornet_Empire`:
- `FactionPrimary` (#993486), `HalftoneStrength` (1), `GlintStrength` (1), `InkColor`, `GlintColor`.
- The stencil (2) is on `BP_Hornet`'s mesh: Custom Depth Stencil Value.

### The see-through (`SeeThrough` in `Lvl_Design_01`, folder Houses)

These are on the placed actor, not the Blueprint's Class Defaults. Select `SeeThrough` in the Outliner; the values are in Details under **See-through**. During Play, select it in the Outliner (Shift+F1 frees the mouse) and change a value: it works at once and is lost at Stop. All of them are explained in [SEE_THROUGH.md](SEE_THROUGH.md#2-where-to-change-the-values).

| Variable | Default | Try |
| --- | --- | --- |
| `CutHeightCm` | 125 | 150: higher cut tops; window notches get deeper |
| `DropTimeS` | 0.2 | 0.5: you can watch the walls go down |
| `CircleRadiusCm` | 250 | 150: a smaller hole that bites fewer side walls |
| `CircleAboveFeetCm` | 30 | where the hole starts above his feet |
| `FloorUpCm` / `FloorDownCm` | 210 / 140 | when the stairs count as the next floor up or down |
| `FaceMargin` | 0.05 | 2: no wall drops (only the circle is left) |
| `CircleMarginCm` | 20 | how much nearer the camera than him something must be (along the ground) before the circle cuts it. Keep it under 40 |
| `CircleSkipsOuterWalls` | on | off: the circle may cut his house's outer walls too |
| `bEnabled` | on | off: every house stays solid |

The colour of the cut top is `SeeThroughCapColor` in `MI_Kit_Quarter_SeeThrough` and `MI_Kit_QuarterRoof_SeeThrough`.

### The aim line (`BP_AimLine`, Class Defaults, category Aim Line)

It is spawned in Play, so change the Class Defaults, or select `BP_AimLine` in the Outliner while Play runs. `bShowAimLine` on the soldier is the switch, and so is the camera panel's "aim line" box. How a new weapon gets the line: [WEAPON_FIRE_BLUEPRINTS.md](WEAPON_FIRE_BLUEPRINTS.md), "The aim line".

| Variable | Default | Try |
| --- | --- | --- |
| `LineColour` | magenta (1, 0, 1) | any colour; the dot takes it too |
| `LineWidthCm` | 1.5 | 3: a bolder line (about 1 px per cm at the default camera) |
| `LineOpacity` | 0.9 | 0.5: see-through |
| `LineBrightness` | 1.0 | above 1 washes the colour towards white |
| `DotSizeCm` | 8 | 15: a bigger dot where the shot stops |
| `FadeCm` | 300 | how far past the aim point a line with no hit fades out |
| `DefaultRangeCm` | 20000 | the range of a weapon that has a `Muzzle` socket but no `BPI_ShotLine` |
| `MuzzleSocket` | `Muzzle` | the socket name looked for on such a weapon |

In the materials: `M_ShotTracer` has `Colour` (1 / 0.85 / 0.35) and `Glow` (20). `M_TargetDummy` has `Colour` and `Flash`; the graph sets `Flash`, so change only `Colour`.

### The rifle's ammo, reload and sounds

**The numbers** are in `DA_AMK9_Handling` (`/Game/Shamble/Weapons/AMK9`): double-click it, change, save. The next reload uses them, also during Play. The full table: [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md#how-to-change-it).

| Field | Default | Try |
| --- | --- | --- |
| `MagazineSize` | 5 | 10: a longer reload from empty |
| `AutoReloadDelayS` | 0.3 | 1.0: a pause before the empty rifle reloads |
| `ReloadRate` | 1.0 | 2.0: every reload twice as fast, sounds included |
| `ActiveReloadRate` | 1.5 | what R again during a reload sets |
| `FirstFillS` / `FillEveryS` | 1.44 / 0.45 | when the first round goes in, and the gap between rounds |
| `CasingS`, `RoundInAfterFillS`, `BoltCloseAfterFillS`, `ReadyAfterBoltCloseS` | 0.67, 0.16, 0.43, 0.30 | the rest of the table |
| `CycleBoltOpenFraction`, `CycleCasingFraction`, `CycleBoltCloseFraction` | 0.0833, 0.6417, 0.75 | the bolt's sounds after a shot, as parts of `BoltTimeS` |

**On the rifle** (Class Defaults, or select the rifle in the Outliner during Play):

| Variable | Default | Try |
| --- | --- | --- |
| `BoltCycleSounds` | on | off: no bolt sounds between shots |
| `DebugActiveReload` | on | off: R again during a reload does nothing |
| `ShotVoiceCount` | 6 | how many shot tails can ring at once |
| `IndoorTag` | `Indoor` | the tag that makes an Audio Volume "inside" |

**In the MetaSounds** (open, then the Members panel on the left, select an input):
- `MS_AMK9_Shot`: `PitchPercent` 2, `VolumeDb` 1 (the variety per shot), and `Waves` (outdoor, indoor).
- `MS_AMK9_Handling`: `FillPitchPercent` 1.5, and the five waves.

**The mix** (`/Game/Shamble/Audio/Mix`):
- `SC_Foley`'s Volume: 0.398 is 8 dB under the shots; 0.5 is 6 dB under.
- `ATT_Gunshot`'s Inner Radius (1500, full volume) and Falloff Distance (23500).

**On the soldier's `AudioListener`:** `EyeHeightCm` 165 and `bFollowCameraYaw` on.

### Map 01's spots and starts

| Where | Variable | Default | Try |
| --- | --- | --- | --- |
| `BP_StartTagGameMode` (Class Defaults) | `StartTag` | `TeamC` | `TeamA`: Play starts at base A |
| a spot in `Map01/HarvesterSpots` | `Team`, `Kind` | as the layout | the label follows |
| a spot | `LengthCm`, `WidthCm` | as the layout | the pad follows |
| a spot | `bShowLabel` | on | off: just the green pad |

A rebuild with `build_map01.py` places the spots again from the JSON, and so undoes these changes on the spots.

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
| A dummy he can clearly see stays hidden | Press V. Is the line to it red? Then something blocks the Visibility channel there. Grey line? He is not looking that way: the cone follows the cursor |
| Every dummy shows, even behind walls | `bVisionOn` on the soldier's `Vision` component; is the component still on the soldier? |
| No darker shade on the ground | It is off by default: press B. Still nothing? The level needs the volume `PPV_Vision` with the tag `VisionShade` (only `Lvl_Design_01` has it) |
| E does nothing next to the Hornet | Within 2 m of its side, with nothing between you? Red dot on the first **Branch** in `TryEnter` (`BP_Hornet`; debug object: `Hornet_Test`) |
| The Hornet won't move | Are you in (`bDriven` on `Hornet_Test`, Details panel)? Is something taller than `StepUpCm` right ahead (`LedgeAhead`)? |
| E doesn't let you out | No free spot: a soldier needs room 1.6 m out on one of the four sides, with no wall between |
| The gun doesn't follow the cursor | `bAimOverride` must be off |
| The rifle fires while riding | It shouldn't: `BP_Hornet` sets your `Weapon` to none while you ride. Check `TryEnter`, box 2 |
| A click does nothing, and the readout says "0 / 5" or he is reloading | That is the reload: no shot until it ends. Red dot on box 1 of Fire: `bReloading`, `Ammo` |
| R does nothing | Magazine full, riding, or the bolt still busy (then it starts when the bolt is free). `IMC_Default` must have R giving `IA_Reload` |
| A reload never ends | Red dot on the **Switch on Name** in `ReloadClock.OnClockEvent`. If Ready never comes, check `DA_AMK9_Handling` on the rifle's `HandlingData` |
| Every sound is far away and quiet | The ears are back on the camera: is the soldier's `AudioListener` component still there? |
| The short shot plays outdoors, or the long one inside | The Audio Volumes tagged `Indoor` (folder `Houses/Audio`): their boxes decide |
| No bolt or reload sounds | `HandlingAudio` on the rifle must have `MS_AMK9_Handling` and Auto Activate on; `BoltCycleSounds` on for the bolt |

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
- **MetaSound:** a sound with a graph inside. A Blueprint can set its inputs (a true/false, a trigger) while it plays.
- **Data Asset:** a file that only holds numbers (or other values) for Blueprints to read. `DA_AMK9_Handling` is one.
- **Event Dispatcher:** a Blueprint's "I'm telling everyone who listens". `OnReloadEvent` is one; anything can bind to it.
- **Audio Volume:** a box in the level. Sounds heard inside it can get a reverb; the rifle also uses the tagged ones to tell inside from outside.
- **Attenuation:** how a sound gets quieter and duller with distance.
- **Listener:** where the game "hears" from. Normally the camera; here the soldier.
