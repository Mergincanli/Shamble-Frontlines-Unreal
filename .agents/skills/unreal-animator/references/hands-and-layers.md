# Hands, aim and layers

The gun leads. The right hand holds it, the left hand reaches it, the shot leaves its muzzle. A layer that moves the chest moves all three.

## 1. Where a layer goes in

| You add | Where | Because |
|---|---|---|
| Lean, breathing, a run's sway | Before aim | The aim corrects it |
| Aim up and down | From `spine_01` up, in mesh space | The legs may turn without turning the gun |
| Flinch, recoil, landing | Additive, after aim | It rides on every stance and needs no copy for each |
| Reload, equip | Montage in `DefaultSlot`, upper body | See below: the slot is whole body today |
| Hands on the gun | After everything that moves the chest or the gun | Otherwise the hand is right for the pose before |
| Feet on the ground | After hips, before hands | A lowered hip moves the gun |

**The slot covers his whole body.** A reload that is not additive stops his legs too. For actions while he runs he needs a second slot, blended from `spine_01` up. That slot goes into `ABP_Soldier_Rifle`: add it once, with the reload that needs it.

**With the SP-70** the last branch solves neck, arms and fingers again after the slot. A flinch or reload shows in his chest and hips there, not in his arms.

**On the Conscript** the run component writes the hold on every frame. A layer in the graph adds to it; a value set from outside loses.

## 2. Flinch and recoil

- The eight hit reactions and `MM_Rifle_Fire` are additive already. The AMK-9 and the BreakRifle play the fire clip through **Play Slot Animation as Dynamic Montage**: `DefaultSlot`, 0.05 s in, 0.1 s out. A flinch can go the same way without a new node.
- What Mustafa wants: "leans forward a little, as in films", one layer on top, big enough to read at the game camera, for looks only. He may record his own, so ask before you pick a clip. It is parked, waiting for that recording (`docs/PARKED.md` in the GitHub repo).
- It must not move the aim or the muzzle. The shot starts at the `Muzzle` socket. Either keep the motion below and beside the gun, in hips, shoulders and head, or solve the hands again after it. Check: the muzzle in the same place, within 1 cm*, with and without the flinch.
- A new hit during a flinch restarts it at half strength at most*. At ten shots a second a full restart shakes him like a toy; the TYPE-69 has no fire clip for that reason.
- For automatic fire play one looping additive while the trigger is held and fade it in 0.1 s*, or kick one value per shot that springs back. Don't restart a clip per shot.
- Direction from the shot: four sides are enough from above.
- It shows a hit that happened. It gives away no soldier the player can't see.

## 3. The right hand

Mustafa does not want finger work: the camera is too far away. Fix a hand only when the arm or the gun looks wrong at the game camera, and then in the aiming clip, not with a component or a graph that runs on every soldier.

Measured on 22 December 2026 while aiming the AMK-9, for when that happens:

| | Imperial soldier | Conscript |
|---|---|---|
| Index fingertip to trigger | 8 cm: above it, beside the bolt | 12 cm, mostly behind it |
| What the hand does | Lies flat on the right of the stock, fingers pointing forward | Comes over the stock from the wrong side; the forearm crosses under the rifle |
| Wrist bend, elbow below the shoulder | 37°, 25 cm | 78 to 83°, 18 cm |
| Butt ahead of the shoulder joint | 7 cm | 17 cm |
| Cause | The pose in `MF_Rifle_Idle_ADS` was made for a pistol grip, the AMK-9 has a straight stock | The rifle keeps the grip of the carry across his body, and that grip is swung up to the shoulder |

The TYPE-69 and the BreakRifle have the same fault on all three soldiers; the SP-70 looks right on the Imperial soldier and the Peacekeeper. A version with the finger on the trigger was built and dropped; how it worked is in `Saved/UnrealAnimatorCheck/AimHand/RECIPE.md` in the Unreal project.

Decide first which of the two is wrong: a good hand with the gun misplaced in it, or a well-placed gun with the wrong hand. Moving the gun moves the muzzle, the stock and the left hand with it.

## 4. The left hand

Most "bad hands" are a reach problem, so measure before you turn a wrist.

1. **Distance** from shoulder to grip. His arm is 55 cm; past about 52 cm* the elbow locks. If the grip is too far, bring the gun or the shoulder nearer. No solver makes an arm longer without it showing.
2. **Direction.** The solver needs a joint target for the elbow: down and outward. If the elbow flips, the target crosses the line from shoulder to hand.
3. **Wrist.** Turn the palm onto the grip after the arm is solved. Bent further than about 60°* it folds the sleeve: change the elbow or the grip.
4. **Fingers** last, one pose per grip.

- Use the gun's own socket as the target, read in the frame of the right hand. Each gun then brings its own grip. The BreakRifle has `LeftHand_Grip`, 14 cm further forward than the rifle's hold, and still wears the rifle's arm pose: that needs a pose of its own from Astra.
- When a part of the gun moves in a reload, the hand turns with it: `GetSupportTurn` in `BP_WeaponBase`. Put the next gun's motion there, not in a new graph.
- The graph holds seven Two Bone IK nodes. Look whether one of them can take your target before you add an eighth.

## 5. A reload and other two-hand actions

The weapon already keeps the time. Its `ReloadClock` runs through named moments (on the TYPE-69 `MagOut`, `MagIn`, `BoltRelease`, `Ready`) and sends each out as `OnReloadEvent`. The rule never waits for a clip; the clip follows the clock.

1. **Drive the clip by the clock's position**, 0 at the start and 1 at `Ready`, with a Sequence Evaluator. A clip on its own time runs out of step: the active reload can make the rest four times faster, a miss makes it a second longer.
2. Make the clip hit the weapon's moments. The AMK-9 loads one round at 1.60 s of 2.17 s, the shotgun loads shell by shell: a start, a repeatable middle and an end.
3. The left hand's IK goes off when the hand leaves the gun and on when it comes back, over 0.1 s*, by a curve in the clip.
4. What he holds, a magazine or a shell, sits in his hand meanwhile, and swaps in a frame where it can't be seen.
5. `Cancel` arrives when a vehicle stops it. Break it off there and at every moment: weapon change, hit, crouch, knock-down. Hand back on the gun, nothing left in the air.

## 6. Aim

- `AO_Rifle` has a centre, an up and a down. The gun's `AimPitchDeg` drives it. Sideways he turns with his whole body.
- Judge aim by the barrel, not by the arms: angle between the muzzle's forward and the line to the target point, before and after the change. The barrel sits about 10 cm right of his middle, so a few degrees off at 2 m is geometry, not a fault.
- **The elbow (Q109):** the Conscript has `AimElbowDropDeg` on 60 since 23 December 2026. It swings the elbow out rather than down, but at the game camera that is what makes the arm show, from behind and in front. Up close the stock sinks into his sleeve a little.
- **The raise** takes 0.25 s with a rifle on all three soldiers (Mustafa: "smooth in a slightly realistic way"): `AimRaiseSpeedPerS` 4 on `BPC_ConscriptRun` for the Conscript, Blend Time 0 of `AimOrCarry` in `ABP_Soldier_Rifle` for the other two. The SP-70 and the Conscript's TYPE-69 keep 0.3 s. Shooting never waits for it.
- **The butt belongs in the shoulder pocket,** under the collarbone and right above the armpit. Hang it on the right collarbone, not on a fixed place in the body: the SP-70 hung 8 to 14 cm in front of the shoulder as soon as he walked. `SPPocket` in `SP70Pose` does it, with a step per soldier for his armour. It reads the collarbone of the frame before, so on stairs it lags a few centimetres.
- **A raise can fail where the hold is fine.** Photograph it at 10, 35, 50, 65 and 90 percent, and once at full speed: a lag of one frame snapped a wrist to 95° for a single frame.
