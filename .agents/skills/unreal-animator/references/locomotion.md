# Locomotion

Two facts shape every choice here. He faces the cursor and walks where the keys say, so travel and facing differ most of the time. And he answers at once, so an animation may explain a movement, never hold it up.

## 1. Why feet slide

Work down this list and stop at the first hit. Later causes can't be judged while an earlier one is open.

| Cause | How you see it | What fixes it |
|---|---|---|
| **Speed.** The clip was made for another speed | `made_for_cm_s` in the foot check differs from his real speed | Play rate = real speed ÷ made-for speed. 0.9 to 1.1* looks natural; 0.75 to 1.25 is Epic's own limit. Beyond that he needs another clip |
| **Direction.** The legs run one way, he travels another | `travel_direction_deg` differs from travel minus facing | The right direction clip. Legs forward and travel sideways slide 1.4 × his speed: about 49 cm in a tenth of a second at 347 cm/s |
| **Blend.** Two clips with different feet down | The clip alone is clean, halfway between two samples is not | Sync markers with the same names in both, and samples closer together |
| **Turn.** The mesh turns while a foot is down | Slides only while he turns | A foot 25 cm from his centre travels 11 cm for every 25°. Turn on the foot, or let a step cover the turn (section 5) |
| **Correction.** Foot IK, a hip offset or a knee trim moves the leg afterwards | Clean before that node, wrong after it | Set that node's Alpha to 0 and compare |
| **Rate.** The pose updates less often than he moves | Only far away, or in a crowd | Report it; the update rate has no approval |

A treadmill look, where he glides although each step is clean, comes from hips that don't rise and fall with the step. That is a clip fault and no node repairs it.

## 2. Speeds and the Blend Space

He runs at 630, aims at 347 and will crouch at 315 cm/s. Clips near those three speeds matter; the rest is passing through.

`BS_Idle_Walk_Run` (`Direction` × speed: idle, 8 unarmed walks, 8 unarmed jogs) carries the plain path. The same 16 clips exist for the rifle, and they are cleaner. Measured in the editor on 22 December 2026 with the foot check; every direction is right within 1°, and root motion and the root lock are on in all of them:

| Direction | Rifle walk, made for | Rifle jog, made for | Unarmed jog, made for |
|---|---|---|---|
| Forward | 295 | 607 | 561 |
| Forward, left and right | 296 | 608 | 569 |
| Left / right | 290 / 293 | 566 / 583 | 588 / 556 |
| Back, left and right | 292 | 555 | 550 |
| Back | 292 | 563 | 559 |
| Slide in the clip itself | 1 to 3 cm | 2 to 5 cm | 8 to 14 cm, but 3 to the left |

Three faults to repair on a copy first: the root of `MF_Rifle_Jog_Fwd_Right` travels twice as far as its legs walk (1,245 against 608 cm/s), the four diagonal rifle jogs have no sync markers, and the two back-diagonal rifle walks miss two frames at the loop. Repaired copies are in `Empire/ImperialSoldier/Walk`: use those.

At 347 the walks need a play rate of 1.17 to 1.20. That gives quicker steps than he has now: 3.1 a second forward instead of 2.7, and 3.9 backward instead of 2.8. The other way, a blend of about four fifths walk and one fifth jog, was tried and slides more (10 to 39 cm in the main directions), so leave it.

To build a rifle set:

1. Start from the table. Run the foot check on a clip that is not in it.
2. Duplicate the Blend Space and swap the clips. The plugin Blend Space Motion Analysis is on by default and can read speed and direction from the clips; use it to check the table, not to replace it.
3. Place each clip at the speed it was *made for*, not at a round number. Where the game runs at another speed, add the same clip there and set that sample's Rate Scale to game speed ÷ made-for speed.
4. Put the backward clip at −180 and at +180, and let the axis wrap. Otherwise he spins through forward when he backs up and the angle flips sign.
5. Look at the points *between* samples: 22.5°, 67.5°, 112.5°, 157.5° and halfway in speed. With the rifle walks 22.5° and 157.5° are clean (2 to 3 cm), but 67.5° and 112.5° slide 24 to 47 cm, as much as the unarmed set does: the clips on either side turn the hips opposite ways, most clearly at 67.5° left and 112.5° right. His cursor reaches those angles all the time. What works is in `BS_ImperialWalk`: copies of the clips turned to those angles on both sides of the flip, and a narrow zone in which the hips swap. The zone is 10° wide; at 3° they snapped round. That brings 67.5° left and 112.5° right down to 2 to 5 cm. Inside a zone a step can still slide 20 to 45 cm and the hips turn at up to 700° a second, so look there first when he says something slides.
6. Smoothing on an axis is delay he feels. Start at none on speed and at most 0.1 s* on direction.

**Sync markers.** The rifle walks, the unarmed jogs and the four straight rifle jogs carry them, the four diagonal rifle jogs don't. A new clip needs the same names before it can blend with these; the Footstep Animation Events modifier writes them. Check one planted frame per foot by eye, since the modifier guesses from the bones.

## 3. The aimed strafe: the largest gap

The Conscript, and any soldier with the SP-70, has one leg motion, the run forward. While he aims, his body faces the cursor, his speed is 347 and that same run plays at 0.55 of its rate. Whenever he does not walk straight at the cursor, his legs go forward and he goes elsewhere. Walking back from an enemy while shooting, he runs forward and glides backward. In a shooter that is most of a fight.

Measured in Play on 22 December 2026, with the AMK-9: how far a foot travels over the ground in one step while it is low.

| Walking, seen from his aim | Conscript | Imperial soldier today | Imperial soldier, rifle walks |
|---|---|---|---|
| Straight ahead | 1.5 to 2.5 cm | 10 cm | 2 cm |
| 45° | 65 to 71 cm | 10 to 11 cm | 2 cm |
| 90° | 121 to 134 cm | 9 right, 21 left | 2 to 3 cm |
| 135° | 143 to 177 cm | 17 cm | 3 cm |
| Straight back | 157 to 193 cm | 18 cm | 3 cm |

The Conscript's column is a range, the other two are medians. He is perfect in the one direction his run was made for. The Imperial soldier's legs follow him everywhere, and his slide came from the unarmed clips; since 23 December 2026 the last column is what he plays. The SP-70 was not measured.

The way out, smallest step first:

1. **The plain path.** Done for the Imperial soldier, on Mustafa's yes of 22 December 2026; at 630 the slide went from 4 to 8 cm down to 1 to 3. The Peacekeeper is next in line and can take the same Blend Space through a child Animation Blueprint. Two things came with it. The rifle sits 4 to 7 cm lower while he walks and aims, because his hips do, and shots start there: with the TYPE-69 a 130 cm wall can catch the edge. And the clips' own right forearm rolls, which swung the rifle out in some raises on the move; check the raise while walking, not only standing.
2. **The Conscript while he aims.** Legs and hips from that set, blended in by the component's own aim value, his arms and gun left alone. His coat follows the run clock, so it needs a still or slow coat for this state: Astra's part, and Mustafa's yes for her graph.
3. **Orientation Warping**, which twists the legs of one clip toward the travel and the spine back. Worth a test for the last 45°* between clips. It does not turn a forward run into a backward one.

This is also what Q104 waits for: facing the cursor while running needs the same set at 630.

## 4. Starts, stops and pivots

**Movement first.** Read how he speeds up and brakes on the movement component, then make the motion fit that. At 2,000 cm/s² he stops from 630 in 0.32 s over about 1 m. A stop clip that needs 0.8 s of steps does not fit, whatever it looks like. Retiming movement to suit a clip changes the feel, so it is Mustafa's choice.

**What reads from above** is the lean, the hips and where the last foot lands. In rising order of cost:

1. A lean of the hips and chest from acceleration, all soldiers, one additive layer.
2. An inertial blend instead of a cross-fade between idle and run. Only the new state is worked out, so it is cheaper and it keeps his momentum.
3. Real start and stop clips, matched by distance.

**Matching by distance** plays a clip by how far he has gone, not by time, so the feet fit whatever the speed does:

- The clip has a curve named `Distance`, written by the Distance Curve modifier: below zero is the distance still to go to the stop or the turning point, above zero the distance travelled.
- *Start:* **Advance Time by Distance Matching** with the distance he moved this frame.
- *Stop:* **Predict Ground Movement Stop Location** gives where he will stand, then **Distance Match to Target** picks the frame. In the last centimetres let the clip run on by itself.
- *Pivot:* a pivot begins when he pushes against his own travel. **Predict Ground Movement Pivot Location** gives the turning point: match toward it, then away from it.
- All of these are Blueprint nodes from Animation Locomotion Library, which is off and in Beta: [the verdict](plugins.md). The Conscript's component already does the same with its own clock (`AdvanceGait`, `FollowStep`, `ChooseBrakeB`). Extend that for him; don't put a second system beside it.

**Each of them must survive a change of mind.** A tap of 0.1 s, a stop during a start, a new direction during a stop. Leave the clip in the frame the key changes, into the run at the frame with the same foot down. A move that can't be left early is wrong here.

## 5. Turning

Settled so far: snappy, with knobs; no waiting for a foot. The old turn that waited needed 0.85 s for 90° and he rejected it. Since then the body turns at 900 to 1440°/s and a boot can slide. To win the feet back without the wait:

- **Aim now, feet after.** Chest, gun and head go to the cursor at once, the hips catch up in 0.1 to 0.2 s*, the feet step under them. The gun never waits for a foot.
- `AO_Rifle` only looks up and down. The twist between hips and chest has to come from the spine, spread over `spine_01` to `spine_05`, at most about 60°*. Past that the hips must follow.
- Step in the direction of the turn with the unloaded foot first. Under about 30° don't step at all.
- For turns in place, a clip with a curve for the angle still to turn lets the hips follow the clip and stop anywhere. Kimodo has a Turn In Place generator for a first draft.
- Judge at the game camera with the cursor flicked by 90° and 180°, `bUseLegacyTurnClamp` on and off beside the new one.

## 6. The crouched walk (Q98)

- Half speed is 315 cm/s, which is no sneaking walk but a low jog. Generate or find it at that speed; a 150 cm/s crouch played at double rate looks frantic.
- Aiming stands him up today, so it needs no aimed crouch strafe. Forward is enough to begin; backward and sideways follow the cursor question in Q104.
- Today's crouch lowers the hips and bows the back over a standing pose (`CrouchDrop`, `CoverBow`). A clip that is already low gets both on top. Fade them out as the clip fades in.
- Enter and leave from either foot, and hand over to run B, his low carry after rising (Q79).
- Mustafa makes the first draft himself with Kimodo. [The recipe](make-clips.md#2-a-first-draft-with-kimodo) and the checks are your part.
- It is done when the speed goes on, his hit height matches what you see, and he fits behind the kit's cover.

## 7. Ground, jumps, windows

- `CR_Mannequin_FootIK` already traces the ground under every soldier who is not falling, and it is the dearest single part of the animation of 48 soldiers. The Foot Placement node of Animation Warping does the same job and also locks a planted foot. That makes it the most useful plugin test there is: one against the other on the same stair, never stacked, with the cost and the pictures side by side for Mustafa.
- Feet belong after the hips and before hands and gun. A leg solver lowers the hips for the lower foot, so whatever was fitted to the body before moves too: check the muzzle on a stair.
- Jump: `Jump` clips for the plain path, landing with the additive recovery so that he can run on at once. In the air the run component lets go of the Conscript, so watch the frame it takes him back.
- Climbing through windows and over walls comes later (Q12, Q18). It is the one place where root motion in a montage plus Motion Warping fits: a fixed path, for a short time, started by the server.
