---
name: animation-tech-artist
description: Use for Blender and Unreal character animation on an existing rig, motion reference analysis, locomotion, foot sliding, one- or two-handed weapon carries, grips, clothing in motion, transitions and matched Unreal replays. Use $senior-tech-artist instead for building or restyling the unit, base rig, skin, materials, UVs, LODs or vehicle art. Use both when an animation fault requires changing the source asset.
---

# Animation Tech Artist

## 1. Find the motion that actually plays

Read the applicable `AGENTS.md`, latest brief, art handover, relevant decisions, workflow and visual examples. In Shamble Frontlines, use `outputs/AGENTS.md` and the current `Docs/Blender Modeler V1` handover under outputs. Read the subject’s most recent proof and the current engine docs and changelog. Keep the requested stop point. A critique ends with the diagnosis, a study with a plan, a revision with the checked copy unless installation is requested.

For the Soviet Conscript, start with [the working versions and measured changes](references/conscript.md). Match the screenshot and hold before trusting a letter or filename. For motion diagnosis check the latest disk sources, imported mesh and weights, skeleton, actual pawn, animation instance, active graph, weighted samples, downstream IK and attached prop. For engine playback questions verify facing, speed and playback rate in Play when available. If a link is missing, name it and continue with the evidence available.

## 2. Establish the comparison before changing a pose

- Keep a recoverable baseline. Name the variant, phase and surfaces in scope. Protect the other take and shared data. Keep world travel and timing fixed except where the brief changes them. Adjusting support timing need not change gameplay speed. Record actual camera paths, exposure, grade, scale and frame times. Work on a copy.
- Watch reference and current motion at speed, then step through by timestamp. Separate shots, repeats and speed changes. Match loaded contact to loaded contact. Compare the same foot for a stride. Mark occlusion and uncertainty. Use visible body rhythm as a proxy if feet are cropped. Keep personal footage local and out of shared proofs and notes.
- Establish a native gameplay pair, a fixed ground view with marks for drift, and matched profile and front views for weight and reach. Use the project camera. Distinguish travel per step from foot separation, and physical angles from screen projections. Compare phase for pose and elapsed time for playback.

## 3. Build from the ground up

Change the smallest layer that explains the fault. Keep stable layers as controls. Follow [the measurement and construction methods](references/methods.md) for the part being changed.

1. Mark idle, release, weight acceptance, push-off, flight, alternating supports, braking, recovery and settled idle. Preserve the actual travel curve. Fit step timing and stride together. Solve leg reach and toe roll against the skinned sole.
2. Set pelvis and chest weight shifts, shoulder counter-turn and gaze. Read the attitude from the full silhouette before adding hand detail. Drive secondary movement from the actual unequal steps.
3. Pick the hold on the real prop. Animate one rigid path with a load response at both ends. Attach the supporting wrists in prop space, solve elbows, then shape each digit. For a release, make space before dropping the free hand. Check the reverse path into rest.
4. Fit clothing to the finished poses. Keep the neutral cut fixed through time. Preserve panel lengths, allow independent folds and check what the opening reveals. Keep lining, rim, ink and cuffs attached. Recheck earlier layers after every dependent change.

## 4. Try to disprove the fix

For rigid guards over cloth, use [armour in motion](references/armour-in-motion.md). Separate the skin change from pose compensation and verify which correction reaches the game.

Reopen the saved scene. Inspect the evaluated, visible surfaces through the whole take, including intermediate poses, seams and transitions. Repeat on the exported representation when in scope. Separate clearance, positive contact, timing and appearance. A clean collision count can coexist with a floating grip, a stiff rifle or a shrinking coat.

Use the relevant failure history before showing a revision.

- [Playback, reference, feet and delivery](references/playback-failures.md)
- [Weapon, arm and finger contacts](references/hold-failures.md)
- [Coat, coverage and stopping sleeves](references/cloth-failures.md)

Compare protected transforms, surfaces and files against the frozen take. Inspect what changed in motion at gameplay size and from the angle that exposed the defect. If a check disagrees with the eye, inspect the exact frame, coordinate system, masks and measurement window before adjusting the art again.

## 5. Show the decision

Show a revision once the reported fault has been retested, the comparison plays and protected work matches. Put old and new takes side by side at real speed, then show the decisive close-up in slow motion. Keep both variants reachable when requested. Give the time or frame to watch, a like-for-like measurement and any visible cost. If blocked, show the available evidence with the remaining test named.

Report **Blender** and **Unreal** separately, including versions and what each played. Distinguish measurements, visual judgments, owner approval and installation. State the scope of any clean check, including the phases it leaves out. A saved action, a staged replay, a reopened cache and live play answer different questions. Stop at the requested boundary.
