# Prove it

You can measure motion and look at stills. Mustafa judges how it moves and feels. So bring him less to look at, not less checked.

## 0. The animator's look, before any number

Do this for every task, also when it is only about feet. Start at the game camera, at its real distance and angle: does it look as if the soldier does what he does? That is Mustafa's yardstick (22 December 2026): "All that matters is that it looks like these actions are happening (so general animations)."

| Look at | Right when, at the game camera |
|---|---|
| Arms | Both go to the gun; the right elbow hangs low, about 25 cm below the shoulder in his raise clip, and not out to the side |
| Stock and head | Butt at the shoulder, not hanging in front of the chest; head down behind the sights |
| Body | Leaning into the shot, shoulders level, feet apart |
| Hands | On the gun, not beside it or through it |
| In motion | The same in the middle of the raise, while walking, firing, reloading and turning; no pop, no foot that visibly slides |

A close-up helps you find the cause of a fault you see there. Name a fault that only a close-up shows in one line and leave it: a finger on the trigger "does not matter and is unecessary cost". On that day three rounds and a component of about 0.05 ms per soldier went into a hand nobody sees at that distance.

So put the test picture at the game camera next to today's before you build a second version. If you can't tell them apart, stop there.

## 1. Numbers

**A clip:** `scripts/foot_check.py`, `check_clip(path, game_speed)`. Its head says how to load it in the editor. It reads and changes nothing.

| It reports | Read it as |
|---|---|
| `made_for_cm_s`, `travel_direction_deg` | The speed and the direction the legs walk. Forward is 90 here, right 180 or −180, back −90, left 0 |
| `play_rate_for_game_speed` | Between 0.9 and 1.1* fine; outside 0.75 to 1.25 another clip |
| `slide_cm` per contact | Up to 1.5 cm* fine, from 3 cm* a fault he can see |
| `slide_at_rate_1_cm` | What you would see without matching the play rate |
| `low_steps`, `worst_low_travel_cm` | How far a foot travels while it is low, still or not. A few centimetres are clean; tens mean the wrong direction or speed. Read this one first in Play |
| `low_but_moving` | High: the foot skims without planting, or `contact_cm` is too wide for this clip |
| `root_speed_cm_s` | Zero with a made-for speed above it: the clip was baked in place |

A known good value to compare with: the Conscript's run A, measured in Blender, was made for 630.0 cm/s with 0.0 cm of slide, and B for 627.9 with 1.25 cm.

**In Play:** sample the balls of both feet in the world each frame and give them to `analyse(samples, in_place=False)`. That tests the whole chain, with IK, blends and turns. Read `low_steps` there: a foot that slides fast never counts as planted. Compare with [the Conscript's numbers](locomotion.md#3-the-aimed-strafe-the-largest-gap). Note the frame time: at 23 ms a frame a step of 0.1 s has four samples.

**Also:** both hands to their grips (cm), muzzle place and direction with and without the new layer, hip height through a loop (a line that jumps is a hitch), and the frames between key and first visible change.

## 2. Pictures

- Use the project's way of testing: `docs/tools/play_guard.py`, soldiers named `TMP_`, a test cursor on the camera component (`bDebugCursorOverride`, `DebugCursorX`, `DebugCursorY`, `bAimHeld`). Copy from what is there: `play_turn.py` and `play_elbow.py` under `docs/Characters/Soviets/tools/`, `play_fit.py` and `play_look.py` under `docs/weapons/tools/breakrifle_1222/`.
- **A strip** says more than one still: 8 poses over one cycle, from the side and from the game camera, with a fixed mark on the ground.
- **At the game camera**, 1920 × 1080, because that is the only distance that counts. A close view is for finding the cause.
- **Freeze** by slowing the game's time almost to zero before a high-resolution capture. During motion use the normal screenshot.
- **A film for Mustafa:** `SceneCaptureToolset` records the game's view to an MP4. Old and new side by side, same route, same keys, and slow motion only as an extra.
- **Rewind Debugger** shows which state, clip and weight ran in the bad frame. Use it for "sometimes it pops".
- Look for the unasked: knees crossing, a shoulder through the collar, the coat in the old rhythm, a gun through the thigh, a foot below the ground.

## 3. Interrupt it

A move is finished when it can be broken off anywhere. Do each of these at a walk, at a run and while aiming:

1. Tap a direction for 0.1 s.
2. Stop, and start again before he stands.
3. Reverse: W to S, A to D.
4. Flick the cursor 180° while running and while standing.
5. Aim and let go within 0.2 s, moving and still.
6. Crouch, move, rise, run; crouch while running.
7. Change weapon during the move, through all four.
8. Fire and reload during the move; be hit during the reload.
9. Walk into a wall, along a wall, up a stair, across a kerb.
10. Fall off an edge and land running.
11. Get in and out of a vehicle; be knocked down.
12. The same on the other two soldiers.

Look in each for: a pop, a foot that stays behind, a hand off the gun, a state that never ends, a pose that stays on.

At 30 frames a second again. Many faults show only there.

## 4. Cost

- Compare only like with like: same spot, same number of soldiers, warmed up, 30 s, old against new against old. The routine is in `docs/HOW_TO_MEASURE.md` and the standards file.
- Read animation on the worker threads *and* on the game thread. Work that moves from one to the other is no saving yet.
- One soldier proves nothing. Take 48, half of them moving.
- Give the change in milliseconds with its spread. If the spread is larger than the change, say that you can't tell.

## 5. Finish

1. Delete the `TMP_` soldiers and the drafts you made. Leave Mustafa's in the Sandbox alone.
2. Compile, read the log (`play_guard.py` has to say 0), save by name. No Save All, and ask before you switch his level.
3. Write down what changed where it belongs: the character's or weapon's page, `docs/Characters/README.md` for anything in Astra's files, `CHANGELOG.md` in six lines at most, the standards file if a measured cost moved.
4. Let Play end before you compile a Blueprint. A compile right after a Play run froze his editor on 22 December 2026.
5. If the work was risky, a Lore check-in before it, with his yes.
6. If this skill was wrong about something, say which line and what holds instead.
