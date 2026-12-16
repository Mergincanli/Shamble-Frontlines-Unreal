# How the AMK-9 fires: the Blueprints, step by step

Written 13 December 2026 by the Unreal Assistant (Claude), version one of the firing. This file is for opening the Blueprints and playing with the values. How the rifle itself got into the project is in [WEAPON_AMK9.md](WEAPON_AMK9.md).

## In one minute

1. You hold **right mouse** (aim) and click **left mouse**.
2. The soldier's Blueprint only passes the click on: "rifle, fire".
3. The rifle checks its bolt. If the last shot was less than `BoltTimeS` ago, nothing happens.
4. The rifle takes the point you aim at. If that point is on a floor it lifts it by `ChestHeightCm`, so a shot at feet hits the body. The result is `ShotTarget`.
5. It draws an invisible line from the muzzle through `ShotTarget` and on for `RangeCm`. The first thing on that line is hit.
6. Before that it draws a short line from his chest to the muzzle. If a wall is in between, the wall is hit instead.
7. The thing hit takes `DamagePerShot`. A bright tracer and a mark show for a moment, and the soldier plays the fire animation.

![A shot at the near dummy](weapon_fire/shot_near_dummy.jpg)

![A shot through the open window](weapon_fire/shot_through_window.jpg)

In both pictures the tracer, the mark and the number were held for 4 seconds so they could be photographed. In the game they last 0.08, 0.5 and 0.8 seconds.

## Where everything is

| Asset | Path | What it is |
| --- | --- | --- |
| `IA_Fire` | `/Game/Shamble/Core/Input/Actions` | The input action "fire" (a Boolean: pressed or not) |
| `IMC_Default` | `/Game/Shamble/Core/Input` | The key list. New line: Left Mouse Button gives `IA_Fire` |
| `BP_ThirdPersonCharacter` | `/Game/Shamble/Core` | The soldier. Two new parts in its Event Graph |
| `BP_Weapon_AMK9` | `/Game/Shamble/Weapons/AMK9` | The rifle. All firing logic is here |
| `ABP_Soldier_Rifle` | `/Game/Shamble/Characters/Shared` | The soldier's animation with a rifle |
| `BP_TargetDummy` | `/Game/Shamble/Weapons/Targets` | The dummy to shoot at |
| `M_ShotTracer` | `/Game/Shamble/VFX` | The bright material of tracer and mark |
| `M_TargetDummy` | `/Game/Shamble/Weapons/Targets` | The dummy's material, with a `Flash` value |

## How to read a graph

- Open a Blueprint by double-clicking it in the Content Browser. Graphs are listed on the left under **My Blueprint**.
- **White wires** carry the order of things: a node runs when the white wire reaches it. **Coloured wires** carry values (a number, a point, a thing).
- A **red node** starts a chain: an event such as "Begin Play" or "Fire".
- A **Branch** is a fork: one way out if its condition is true, another if false.
- Every part of every graph sits in a **comment box** with a title. The numbered steps below follow those boxes.
- To change a value: select the Blueprint's **Class Defaults** button in the toolbar and look for the category **Tuning** on the right. Press **Compile**, then Play.

---

## 1. BP_ThirdPersonCharacter (the soldier)

Graph: **EventGraph**. Two new parts; everything else in the graph is as it was.

### Box "Rifle: make a BP_Weapon_AMK9 that he owns and snap it to the grip socket of his right hand"

1. **Event BeginPlay** (red). Runs once when the soldier appears. *Why: the rifle has to exist before anything else.*
2. **Spawn Actor from Class**. Class = `BP_Weapon_AMK9`. Spawn Transform comes from **Get Actor Transform** (where the soldier is). Collision Handling = Always Spawn. Owner = **Self**. *Why: this makes the rifle, and "Owner" lets the rifle know whose it is.*
3. **Attach Actor To Component**. Target = the new rifle (blue wire from step 2). Parent = **Mesh** (the soldier's body). Socket Name = `HandGrip_R`. Location and Rotation Rule = Snap to Target. *Why: from now on the rifle moves with his right hand.*
4. **Set Weapon**. Value = the new rifle. *Why: the soldier remembers his rifle in the variable `Weapon`, so step 3 of the next box can find it.*

### Box "Fire: only pass the click on, and only while aiming with a rifle in hand. The rifle does the rest"

1. **EnhancedInputAction IA_Fire** (red), pin **Started**. Runs once per click. *Why: "Started" fires once when the button goes down, not every frame while it is held.*
2. **Branch**. Condition = **AND** of two things: `bAimHeld` read from the **ShambleCamera** component (true while right mouse is held), and **Is Valid** of `Weapon` (true when he has a rifle). *Why: no shot without aiming, and no error if he has no rifle.*
3. **Fire**, Target = `Weapon`. On the True side of the Branch. *Why: the soldier only says "fire". The rifle decides whether and where.*

Also changed on the soldier: his body's **Anim Class** is now `ABP_Soldier_Rifle` (select **Mesh** in the Components list, look under Animation).

### The aim point: the first thing under the cursor that you can see (changed 15 December 2026)

Every frame, his **Event Tick** turns the cursor into a ray (`RayFrom`, `RayDir`) and finds the aim point on it (`AimPoint`). He turns to face it, the vision cone points at it while he aims, and the rifle shoots at it.

- **The rule:** the aim point is the first thing under the cursor that you can see. Inside a house, the see-through hides some pieces and cuts others away, but they all keep their collision. The ray looks past:
  - hidden pieces (the floors above and the roof);
  - a dropped wall above its cut height;
  - anything the circle cuts.
- **Why:** before this, the ray stopped on those invisible pieces, which lie above him and towards the camera. He turned the wrong way, his vision cone with him, and the shot went into a wall you couldn't see.
- **In the graph:** in the Tick, the box after the ray asks the level's `BP_SeeThrough` (found once and kept in the variable `SeeThrough`) for **AimTrace**. Its answer goes into `bAimVisibleHit` and `AimVisiblePoint`, and from there into `AimPoint` as before.
  - In a level without a `BP_SeeThrough`, the same **Line Trace By Channel** as before runs instead.
  - Outside a house nothing is hidden or cut, so AimTrace gives the same point as the old trace.
  - How AimTrace decides is in [SEE_THROUGH.md](SEE_THROUGH.md#6-the-fixes-of-15-december-2026).
- **`RayFrom`:** when something was looked past, it moves forward to 5 cm before the visible point. The rifle's floor check (FindShotTarget, box 2) repeats the ray from `RayFrom`, so it now reads the surface you see. Without this it would meet the hidden ceiling, take it for a floor and lift the shot 120 cm.
- **Unchanged:** shots, movement and sight. The bullet line, the wall check, the soldier's walking and `BPC_Vision`'s lines all still use the real walls, including the invisible parts.
- **Checked in Play** (House B, ground and first floor, four camera turns each): he faced the dummy within 4.4°, and so did the vision cone. The aim point was on the dummy, and every shot hit it.

### The aim line: where the shot really goes (15 December 2026)

While right mouse is held, a thin magenta line starts at the muzzle of the weapon in his hands and follows the shot's own line. It ends where the shot would stop, with a small dot there. It replaces the old debug line from his chest to the floor under the cursor.

![The line ends on the dummy](weapon_fire/aim_line_dummy_open.jpg)

- **What it shows:**
  - from the muzzle, through the point the shot flies through (the rifle's `ShotTarget`), to the first thing the shot would hit;
  - if he is pressed against a wall and the muzzle is past it, the shot stops at the wall the chest-to-muzzle check finds (box 3 of Fire), and so does the line;
  - if nothing is hit, it fades out `FadeCm` (3 m) past the aim point, never past the weapon's range.
- **Where it shows:** only while right mouse is held, only on your own screen (the meshes are "only owner see"), and in a packaged game too, because it is a real mesh, not a debug line. `bShowAimLine` on the soldier switches it off; the camera panel's "aim line" box is that switch.
- **The comic look leaves it alone.** It is a translucent, unlit material, and `M_PP_ComicLook` runs before translucency is put into the picture, so there is no ink and no banding. Walls in front of it still hide it, as before.
- **How it works:**
  - The soldier spawns one **`BP_AimLine`** (in `/Game/Shamble/Core/AimLine`) at Begin Play and owns it.
  - Every frame, after the animation, it asks **the weapon in use** for its shot line. That is the rifle in his hands, or the Hornet while he rides it.
  - The question is the Blueprint Interface **`BPI_ShotLine`** (in `/Game/Shamble/Weapons`), function **`GetShotLine`**. Its answers:
    - `bHasLine`;
    - `Muzzle`;
    - `Through`: a point on the shot's line;
    - `RangeCm`;
    - `bWallCheck`;
    - `WallFrom`: where the wall check starts.
  - Then it runs the same two traces as Fire: the wall check, then the shot itself. It stretches its `Line` (a thin cube) to the first hit and puts its `Dot` (a small sphere) there.
- **The rifle's answer:** the `Muzzle` socket; `ShotTarget` (or straight ahead without one, as in box 4); `RangeCm`; and the wall check from his chest. These are the same values its Fire uses, so the line can't drift from the shot.
- **No rules changed:** the shot, the aim point and his facing are untouched; the line only reads them.

**How a new weapon gets the line:**

1. Give its mesh a socket named **`Muzzle`** at the barrel tip.
2. Add **`BPI_ShotLine`** (Class Settings → Implemented Interfaces) and fill in **`GetShotLine`**. Copy the rifle's: it returns the Muzzle socket's location, the point its shot flies through, its range, and whether its shot checks walls from the holder.
3. **Or duplicate `BP_Weapon_AMK9`**: the copy already has both.
4. A weapon without the interface still gets a line: from its `Muzzle` socket, through the soldier's aim point, `DefaultRangeCm` long.
5. Nothing else is needed. The line finds the weapon in use by itself: the soldier's `Weapon`, or what he rides.

**Its variables** are the Class Defaults of `BP_AimLine`, category **Aim Line**. It is spawned in Play, so change them there, or select the `BP_AimLine` actor in the Outliner while Play runs:

| Variable | Default | What it does |
| --- | --- | --- |
| `LineColour` | magenta (1, 0, 1) | Colour of the line and the dot |
| `LineWidthCm` | 1.5 | Thickness of the line; at the default camera about 1 px per cm |
| `LineOpacity` | 0.9 | 0 to 1 |
| `LineBrightness` | 1.0 | Multiplies the colour; above 1 it washes towards white |
| `DotSizeCm` | 8 | The dot where the shot stops |
| `FadeCm` | 300 | With no hit: how far past the aim point the line fades out |
| `DefaultRangeCm` | 20000 | Range for a weapon without `BPI_ShotLine` |
| `MuzzleSocket` | `Muzzle` | Socket or bone a weapon without `BPI_ShotLine` is searched for |

**Checked in Play** (15 December 2026, default camera):
- **Not aiming:** no line, no dot.
- **Dummy in the open:** the line ends on `Target_Near_8m` with the dot. `ShotTarget` lies on the line, 0.03 cm off.
- **Floor beside that dummy:** the line goes through `ShotTarget`, 120 cm above the floor point, past the dummy, and stops 30 m on at the vision test's low wall. That is where that bullet goes.
- **A wall:** it ends on House A's front wall.
- **Pressed against it, aiming into it:** the muzzle is 76 cm past the wall face. The line ends exactly where the rifle's own chest-to-muzzle check hits, (1313.5, 3200, 121.6). From the default camera his body hides that dot.
- **While the rifle comes up:** in all 24 frames sampled, the line started at the muzzle (0.0 cm off), while the muzzle dropped from 158 to 147 cm.
- **The Hornet:** see HORNET.md, "The aim line".

![Aiming at the floor beside the dummy: the shot flies 120 cm above that point, past the dummy](weapon_fire/aim_line_floor_beside_dummy.jpg)

---

## 2. BP_Weapon_AMK9 (the rifle)

### Its parts (Components list)

| Component | What it is |
| --- | --- |
| `Mesh` | The rifle model `SM_AMK9`. Turned 90° and tipped 12° down inside the Blueprint so the barrel lines up with the hand (see WEAPON_AMK9.md). No collision. It has a socket named **Muzzle** at the barrel tip |
| `Tracer` | A plain cube with the bright material, hidden until a shot. The graph stretches it into a thin line |
| `HitMark` | A plain ball, 12 cm, with the bright material, hidden until a hit |

`Tracer` and `HitMark` have "absolute" location, rotation and scale ticked, so they stay where the graph puts them instead of moving with the rifle.

### Graph: EventGraph

#### Box "Start: remember the soldier who carries this rifle (its owner)"

1. **Event BeginPlay**.
2. **Get Owner** into **Cast To BP_ThirdPersonCharacter**. *Why: "Owner" is just "some actor". The cast says "treat it as our soldier", so his variables can be read.*
3. **Set Soldier**. *Why: remembered once, used by every shot.*

#### Box "Every frame: work out where a shot would go, so the rifle can point there"

1. **Event Tick**. Runs every frame.
2. **Find Shot Target** (the function below). *Why: the animation needs to know the target all the time, not only at the click.*

#### The event "Fire" (eight boxes in a row)

**Box 1, "The bolt: fire only if the bolt is free, a soldier holds the rifle and a round is in it. Then block clicks for BoltTimeS. During a reload a click ends the reload early instead (StopReloadEarly)"** (changed 16 December 2026)

1. **Fire** (red). The soldier's Blueprint calls it.
2. **Branch** on `bReloading`. True: **StopReloadEarly** and nothing else (the round being pushed in still goes in, then the bolt closes). False: on to the next Branch. *Added 16 December 2026; see [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md).*
   
   **Branch**. Condition = **AND** of **NOT** `bBoltBusy`, **Is Valid** `Soldier` and `Ammo` > 0. Only the True side goes on. *Why: this is the 1.2 second wait. While the bolt is busy, or with no round in the rifle, the click ends here.*
3. **Set bBoltBusy** = true. *Why: closes the gate of step 2.*
4. **Set Timer by Event**. Event = the red pin of **BoltReady**; Time = `BoltTimeS`. Its result goes into **Set TH_Bolt**. *Why: an alarm clock. After `BoltTimeS` it runs BoltReady, which opens the gate again.*
5. **Set ShotsFired** = `ShotsFired` + 1. *Why: a counter, handy for checking and later for ammo.*

**Box 2, "Where the shot goes: refresh ShotTarget for this very moment"**

6. **Find Shot Target**. *Why: the same function as every frame, run once more so the shot uses the newest aim.*

**Box 3, "Wall check: trace from his chest to the muzzle. Anything in between takes the shot"**

7. **Line Trace By Channel**. Start = **Get Actor Location** of `Soldier` plus (0, 0, 30), which is his chest. End = **Get Socket Location** of `Mesh`, socket `Muzzle`. Trace Channel = Visibility. Actors to Ignore = a **Make Array** holding `Soldier`. *Why: when he leans on a wall the barrel pokes through it. If this short line hits something, he is not allowed to shoot past it.*

**Box 4, "The shot: trace from the Muzzle socket through ShotTarget and on, RangeCm long"**

8. **Get Socket Location** (`Mesh`, `Muzzle`). *Why: the shot starts at the barrel tip.*
9. **Select** (direction). If `bHasShotTarget` is true: **Normalize** of (`ShotTarget` minus muzzle). If false: **Get Forward Vector** of `Mesh`. *Why: the direction from muzzle to target, as an arrow of length 1. Without a target, straight ahead.*
10. Muzzle **+** direction **×** `RangeCm`. *Why: the far end of the line, 200 m away.*
11. **Line Trace By Channel**. Start = muzzle, End = the far end, Visibility, ignoring `Soldier`. *Why: this is the bullet. It stops at the first thing that blocks sight, and passes through open windows and doors because nothing is there.*

**Box 5, "Which hit counts: the wall check wins over the shot. No hit at all: the shot ends in the air at full range"**

12. **Select** (the hit). If step 7 hit something: its hit. Otherwise: the hit of step 11.
13. **OR** of the two traces' Return Values. *Why: "did the shot hit anything?"*
14. **Select** (the end point). If something was hit: **Break Hit Result**, pin Impact Point. If not: the far end from step 10. *Why: the tracer needs an end either way.*

**Box 6, "Damage and the mark at the hit"**

15. **Branch** on step 13. The next four steps only run on True.
16. **Apply Point Damage**. Damaged Actor = **Break Hit Result**, pin Hit Actor. Base Damage = `DamagePerShot`. Hit From Direction = the direction. Hit Info = the hit. Event Instigator = **Get Controller** of `Soldier`. Damage Causer = **Self**. *Why: Unreal's standard way to say "you were shot". Anything that listens (the dummy does) reacts; a wall ignores it.*
17. **Set World Location** on `HitMark` = the end point, then **Set Visibility** = true.
18. **Set Timer by Event**. Event = **HideHitMark**; Time = `HitMarkTimeS`. Result into **Set TH_HitMark**.

**Box 7, "Tracer: a thin bright box stretched from the muzzle to the hit, shown for TracerTimeS"**

19. **Set World Location And Rotation** on `Tracer`. Location = (muzzle + end point) × 0.5, the middle. Rotation = **Find Look at Rotation** from muzzle to end point. *Why: put the cube halfway and turn it to point along the shot.*
20. **Set World Scale 3D** on `Tracer`. **Make Vector**: X = **Vector Length** of (end point minus muzzle) ÷ 100, Y = 0.03, Z = 0.03. *Why: the cube is 100 cm long, so length ÷ 100 stretches it exactly from muzzle to hit. 0.03 makes it 3 cm thin.*
21. **Set Visibility** on `Tracer` = true.
22. **Set Timer by Event**. Event = **HideTracer**; Time = `TracerTimeS`. Result into **Set TH_Tracer**.

**Box 8, "The fire animation on the soldier"**

23. **Play Slot Animation as Dynamic Montage**. Target = **Get Anim Instance** of the **Mesh** of `Soldier`. Asset = `MM_Rifle_Fire`. Slot Node Name = `DefaultSlot`. Blend In 0.05, Blend Out 0.1. *Why: plays the short recoil on top of whatever he is doing.*

**Box 9, "The shot's sound at the muzzle, in this same frame as the tracer. One round less; then the bolt's sounds, or, after the last round, the reload"** (added 16 December 2026)

24. **PlayShotSound**. *Why: `MS_AMK9_Shot` at the `Muzzle` socket, the short shot when the muzzle is inside an Audio Volume tagged `Indoor`.*
25. **Set Ammo** = `Ammo` − 1, then **UpdateAmmo** (the "4 / 5" readout).
26. **AfterShot**. *Why: with rounds left, the bolt's three sounds during `BoltTimeS`; after the last round, the reload starts on its own 0.3 s later.*

How the sounds, the ammo and the reload work: [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md).

#### The three small events

- **BoltReady**: **Set bBoltBusy** = false. *The bolt is worked; the next click fires.*
- **HideTracer**: **Set Visibility** on `Tracer` = false.
- **HideHitMark**: **Set Visibility** on `HitMark` = false.

### Graph: FindShotTarget (a function)

**Box 1, "Only with a soldier who has an aim point. Otherwise there is no target"**

1. **Branch**: **Is Valid** `Soldier`. Then a second **Branch**: `bHasAimPoint` read from `Soldier`. If either is false: **Set bHasShotTarget** = false and stop. *Why: the soldier's own Blueprint already finds the point under the cursor every frame (`AimPoint`). No point, no target.*

**Box 2, "Is the aim point on a floor? Repeat the camera's ray and read which way the surface it hits is facing"**

2. **Line Trace By Channel**. Start = `RayFrom` of the soldier. End = `RayFrom` + `RayDir` × `AimTraceCm` (all three read from `Soldier`). Visibility, ignoring `Soldier`. *Why: the soldier stores where the cursor's ray starts and which way it goes. Repeating it tells us what kind of surface the aim point is on.* Since 15 December 2026, inside a house, `RayFrom` can start 5 cm before the aim point, past what the see-through hides (see "The aim point" in part 1).

**Box 3, "ShotTarget: the aim point, raised by ChestHeightCm when it lies on a floor (or on the open ground plane)"**

3. "On a floor" = **OR** of: the trace hit nothing (**NOT** Return Value), or **Break Hit Result**, pin Impact Normal, Z **>** 0.7. *Why: Impact Normal is an arrow pointing out of the surface. Up (Z near 1) means floor or roof; sideways (Z near 0) means wall. No hit means the open ground.*
4. **Set ShotTarget** = `AimPoint` of the soldier **+** **Make Vector** (0, 0, **Select**: `ChestHeightCm` if on a floor, else 0).
5. **Set bHasShotTarget** = true.

**Box 4, "The pitch the rifle needs to point at ShotTarget (ABP_Soldier_Rifle reads it)"**

6. **Set AimPitchDeg** = the Pitch of **Find Look at Rotation** from the rifle's own location (**Get Actor Location**) to `ShotTarget`. *Why: how many degrees up or down the rifle must tilt.*

---

## 3. ABP_Soldier_Rifle (the animation)

A copy of the soldier's old animation Blueprint (`ABP_Unarmed`) with two rifle stances added: **carrying** (rifle across the body) and **aiming** (rifle at the shoulder). He aims only while right mouse is held.

![Carrying and aiming](weapon_fire/stance_carry_and_aim.jpg)

### Graph: AnimGraph (the last node on the right is the pose you see)

1. **Box "Body: the walk, run and jump states of the unarmed soldier, unchanged. Saved as Body and used twice below"**: the state machines **Locomotion** and **Main States**, as before, into a **Save cached pose** named `Body`. *Why: both stances start from the same moving body, so it is worked out once.*
2. **Box "Aiming: the rifle aiming pose from spine_01 up, tilted by AimPitch, on top of the body's legs"**: a **Sequence Player** with `MF_Rifle_Idle_ADS` (rifle shouldered) feeds an **Aim Offset** node `AO_Rifle` (X = 0, Y = `AimPitch`). A **Layered blend per bone** puts that on the body from the bone `spine_01` up. *Why: legs from the walk, upper body from the aiming pose, bent up or down toward the target.*
3. **Box "Carrying: the whole body as it is, with the right hand put at the hip and the left hand on the rifle (Carry Stance values)"**: the body goes through four nodes in a row. **Two Bone IK** moves the right hand to `CarryRightHandPos` (measured from the chest bone `spine_03`). **Transform (Modify) Bone** turns that hand to `CarryRightHandRot`; the rifle is fixed to this hand, so this sets the rifle's angle. A second **Two Bone IK** moves the left hand to `CarryLeftHandPos` (measured from the right hand, so it stays on the rifle). A second **Transform (Modify) Bone** turns the left hand to `CarryLeftHandRot`. *Why: the template has no "rifle across the body" pose, so the two arms are placed directly. The rest of the body keeps walking and breathing as before.*
4. **Box "Choose: aiming while right mouse is held, else carrying. Then the slot for the fire animation, foot IK, out"**: **Blend Poses by bool** on `bAiming` (True = aiming, False = carrying, 0.2 s to change over), then **Slot 'DefaultSlot'**, the **Control Rig** for the feet, and **Output Pose**. *Why: one switch, and the slot is where step 23 of Fire plays `MM_Rifle_Fire`.*

### Graph: EventGraph

Everything is as in `ABP_Unarmed`, plus one new branch **Then 3** of the Sequence node:

1. **Cast To BP_ThirdPersonCharacter** from `Character`.
2. **Branch**: **Is Valid** of his **ShambleCamera**, then **Set bAiming** = that component's `bAimHeld`. *Why: `bAimHeld` is true exactly while right mouse is held, the same value that shows the aim line.*
3. **Branch**: **Is Valid** of his `Weapon`.
4. **Set AimPitch** = **Clamp** of (`AimPitchDeg` of the rifle ÷ `AimOffsetMaxDeg`), between -1 and 1. *Why: the rifle speaks in degrees, the aim offset in -1 to 1. 88° is what "1" means in this aim offset (measured).*

---

## 4. BP_TargetDummy (the dummy)

### Its parts

| Component | What it is |
| --- | --- |
| `Body` | A cylinder 60 cm wide and 180 cm tall. Blocks everything. Writes stencil 2, like a character |
| `DamageText` | A text above the head, hidden until a hit |

### Graph: EventGraph

**Box "Start: full health, and a material of its own so this dummy can flash without the others"**

1. **Event BeginPlay**, then **Set Health** = `MaxHealth`.
2. **Create Dynamic Material Instance** on `Body`, Element Index 0. Result into **Set BodyMaterial**. *Why: a private copy of the material, so changing its `Flash` value lights up only this dummy.*

**The event "AnyDamage"** (Unreal runs it whenever something damages this actor)

3. **Box 1, "Hits only count while it stands"**: **Branch**, Condition = **NOT** `bDown`.
4. **Box 2, "Lose health"**: **Set Health** = `Health` minus the event's **Damage** pin.
5. **Box 3, "Flash: glow for FlashTimeS"**: **Set Scalar Parameter Value** on `BodyMaterial`, Parameter Name `Flash`, Value 1. Then **Set Timer by Event** (Event = **EndFlash**, Time = `FlashTimeS`) into **Set TH_Flash**.
6. **Box 4, "Show the damage as a number above the head, turned to the camera, for DamageTextTimeS"**: **Set Text** on `DamageText` = **To Text (Float)** of Damage. **Set World Rotation** on `DamageText` = **Find Look at Rotation** from the text's own place to the camera (**Get Player Camera Manager**, **Get Camera Location**). **Set Visibility** = true. **Set Timer by Event** (Event = **HideDamageText**, Time = `DamageTextTimeS`) into **Set TH_DamageText**.
7. **Box 5, "At 0 health: drop flat, stop blocking shots, and stand up again after RespawnTimeS"**: **Branch**, `Health` **<=** 0. On True: **Set bDown** = true; **Set Relative Location And Rotation** on `Body` (location 0, 0, 30; rotation pitch 90, which lays it on its side); **Set Collision Enabled** on `Body` = No Collision; **Set Timer by Event** (Event = **StandUp**, Time = `RespawnTimeS`) into **Set TH_Respawn**.

**The three small events**

- **EndFlash**: `Flash` back to 0.
- **HideDamageText**: hide the number.
- **StandUp**: `Body` back to location (0, 0, 90) and rotation 0, collision back on, `Health` = `MaxHealth`, `bDown` = false.

---

## Every variable

### BP_Weapon_AMK9

| Variable | Category | Default | What it does |
| --- | --- | --- | --- |
| `BoltTimeS` | Tuning | 1.2 | Seconds after a shot in which clicks do nothing |
| `DamagePerShot` | Tuning | 50 | Damage of one hit |
| `RangeCm` | Tuning | 20000 | Length of the shot line (200 m) |
| `ChestHeightCm` | Tuning | 120 | How far an aim point on a floor is lifted |
| `TracerTimeS` | Tuning | 0.08 | Seconds the tracer shows |
| `HitMarkTimeS` | Tuning | 0.5 | Seconds the mark shows. Not on your list; added so the half second is not hidden in the graph |
| `bBoltBusy` | State | false | True while the bolt is being worked |
| `bHasShotTarget` | State | false | True while there is an aim point |
| `ShotTarget` | State | 0, 0, 0 | Where the shot is aimed |
| `AimPitchDeg` | State | 0 | Degrees the rifle must tilt to point at `ShotTarget` |
| `ShotsFired` | State | 0 | Shots since Play started |
| `Soldier` | State | none | The soldier who holds the rifle |
| `TH_Bolt`, `TH_Tracer`, `TH_HitMark` | State | | Handles of the three timers |

The variables added on 16 December 2026 for the ammo, the reload and the sounds are listed in [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md#the-new-variables-on-bp_weapon_amk9).

The six Tuning variables are editable on the instance. The rifle is made when Play starts, so there is no rifle in the level to select beforehand: change the Class Defaults, or select the rifle in the Outliner while Play runs.

### BP_TargetDummy

| Variable | Category | Default | What it does |
| --- | --- | --- | --- |
| `MaxHealth` | Tuning | 100 | Health when standing |
| `RespawnTimeS` | Tuning | 3.0 | Seconds on the ground |
| `FlashTimeS` | Tuning | 0.12 | Seconds of flash per hit |
| `DamageTextTimeS` | Tuning | 0.8 | Seconds the number shows |
| `Health` | State | 100 | Health now |
| `bDown` | State | false | True while it lies on the ground |
| `BodyMaterial` | State | none | This dummy's own material |
| `TH_Flash`, `TH_DamageText`, `TH_Respawn` | State | | Handles of the three timers |

The four Tuning variables can be set per dummy: select a dummy in the level and look in the Details panel.

### Others

| Where | Variable | Default | What it does |
| --- | --- | --- | --- |
| `BP_ThirdPersonCharacter` | `Weapon` (category Weapon) | none | His rifle, set at Begin Play |
| `ABP_Soldier_Rifle` | `AimPitch` (category Rifle) | 0 | Aim offset input, -1 to 1 |
| `ABP_Soldier_Rifle` | `AimOffsetMaxDeg` (category Rifle) | 88 | Degrees that `AimPitch` = 1 stands for |
| `ABP_Soldier_Rifle` | `bAiming` (category Rifle) | false | True while right mouse is held: aiming stance instead of carrying |
| `ABP_Soldier_Rifle` | `CarryRightHandPos` (category Carry Stance) | -12.6, 17.9, 16.6 | Where the right hand goes, measured from the chest bone |
| `ABP_Soldier_Rifle` | `CarryRightHandRot` (Carry Stance) | roll 0, pitch -57, yaw -152.3 | How the right hand, and with it the rifle, is turned |
| `ABP_Soldier_Rifle` | `CarryLeftHandPos` (Carry Stance) | -41.3, 7.4, -2.2 | Where the left hand goes, measured from the right hand |
| `ABP_Soldier_Rifle` | `CarryLeftHandRot` (Carry Stance) | roll 170.2, pitch 9.7, yaw 52.8 | How the left hand is turned |
| `ABP_Soldier_Rifle` | `CarryRightElbow`, `CarryLeftElbow` (Carry Stance) | -30.1, -30, 105 and 44.9, 12.7, 110 | The points the elbows bend toward |
| `M_ShotTracer` | `Colour`, `Glow` | 1 / 0.85 / 0.35, 20 | Colour and brightness of tracer and mark |
| `M_TargetDummy` | `Colour`, `Flash` | 0.42 / 0.40 / 0.27, 0 | The dummy's colour; `Flash` is set to 1 by the graph |

## Things to try

1. **A faster rifle.** `BP_Weapon_AMK9`, Class Defaults, `BoltTimeS` from 1.2 to 0.3. Compile and Play: four clicks in just over a second now all fire.
2. **One shot, one dummy.** `DamagePerShot` from 50 to 100. Or the other way round: select `Target_Far_15m` in the level and set its `MaxHealth` to 200; it now takes four hits.
3. **A tracer you can study.** `TracerTimeS` from 0.08 to 1.0. For a fatter line, open the Fire event, box 7, and change the two 0.03 values on **Make Vector** to 0.1. For another colour, open `M_ShotTracer` and change `Colour`.
4. **See what ChestHeightCm does.** Set it to 0, aim at the floor just in front of a dummy and fire: the shot now goes into the floor. Set it back to 120 and the same click hits the body.
5. **A short-range rifle.** `RangeCm` from 20000 to 1000 (10 m). The near dummy at 8 m still falls; shots at the far one at 15 m end in the air, and no mark appears.

## What was checked in Play

All with real key presses (right mouse held, left mouse tapped), the cursor set by script.

| Check | Result |
| --- | --- |
| Click without right mouse | The click arrived (handler ran), 0 shots |
| Right mouse held, one click | 1 shot; near dummy 100 to 50 |
| Second click 0.53 s later | Still 1 shot |
| Third click 1.42 s after the first | 2 shots; near dummy at 0 and down |
| Click while the dummy lies | The shot passes over it and hits the floor 42 m on |
| 3.3 s after the drop | Dummy standing, health 100 |
| Aim at the floor by the dummy's feet | Aim point at height 0, `ShotTarget` at 120; dummy hit at height 120 |
| Through the open window, 7 m away | Dummy behind it 100 to 50 |
| At the brick under the sill, dummy right behind | Mark on the wall; dummy still 50 |
| Pressed against the brick beside the window, aiming at the dummy inside | Muzzle 18 cm inside the room; mark on the wall's outer face; dummy still 50 |
| Fire animation | A 0.53 s montage was playing right after the click and had ended a second later (read on one shot) |
| Rifle pitch against the pitch asked for | 29.0 for 28.0, -1.5 for -1.7, 6.6 for 6.9 degrees |

## What is simple on purpose, and what differs from the request

- **The dummy behind a window stands behind a ground-floor window.** The house has no open window upstairs; the upstairs windows are glazed and stop the shot.
- **The tracer and the mark are two hidden shapes on the rifle** (a stretched cube and a ball with an unlit, see-through material) that the graph moves and shows. No effect system, nothing that is missing in a packaged game. One tracer at a time.
- **The rifle tilts to the target but does not swing sideways.** He holds it at the right shoulder, so the barrel sits about 10 cm right of his centre line. At 7 m and more the barrel is within 2° of the shot; at 2 m up to 8°. The shot itself always goes from the muzzle exactly to `ShotTarget`.
- **The carrying stance is six numbers, not an animation.** They put the hands where a rifle held across the body needs them; they are hard to change by hand. WEAPON_AMK9.md says how they were worked out and how to work out new ones. His fingers are not closed around the rifle.
- **The magenta aim line** (since 15 December 2026) starts at the muzzle and ends where the shot stops; see "The aim line" in part 1. The old debug line ended at the aim point, while on a floor the shot went 120 cm above it.
- **The dummy drops in one step**, without a falling motion.
- **The soldier has the rifle in every level**, also in `Lvl_ThirdPerson`.
- **No pictures of the graphs.** The tools at hand could not frame a graph without a further round of clicking through the editor. Each part of each graph has a titled comment box instead.

## Later steps

- ~~Ammo and reload~~ Done 16 December 2026, with the rifle's sounds: [WEAPON_AMK9_SOUND.md](WEAPON_AMK9_SOUND.md). Still to come: the active reload, a reload animation, a real HUD
- Spread and recoil
- Muzzle flash
- The comic sound word
- A moving bolt
- A visible bullet
- A weapon collision channel
