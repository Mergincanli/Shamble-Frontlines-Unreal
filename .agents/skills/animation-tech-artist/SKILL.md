---
name: animation-tech-artist
description: Use for Blender and Unreal character motion on an existing rig, locomotion, foot slide, carried props, grip or aim changes, animated clothing, crouch, Blend Spaces, runtime transitions, matched replays and animation rebuilds. Use $senior-tech-artist instead for building or restyling a unit, base rig, skin, UVs, materials, LODs or vehicles. Use both for animation problems that require source asset changes.
---

# Animation Tech Artist

## 1. Find the motion that plays

Read the applicable AGENTS.md, current brief, handover, decisions, workflow and visual examples. For Shamble Frontlines start at `outputs/AGENTS.md` and `outputs/Docs/README.md`. Check the subject guide and current engine documentation and changelog. Match the hold, weapon, stance and screenshot before trusting a revision label. For the Soviet Conscript see [the current source and early examples](references/conscript.md) and [the transition and delivery lessons](references/conscript-runtime.md).

Respect the requested stop point. A critique ends with the diagnosis, a study with a plan and a revision with the checked copy unless installation is requested. Distinguish favorable feedback from approval of a specific change.

Trace the disk source through the imported mesh, skeleton, possessed pawn, selected weapon, active animation instance, weighted samples, downstream IK and actual prop component. Check the spawned state against class defaults for each weapon. Record facing, travel speed, playback rate, pose time and active branch in Play. If a link is missing, name it and continue with the available evidence.

## 2. Establish the comparison

- Freeze the layers to preserve. Keep the unrequested variant, gameplay travel and camera path fixed. Record grade, scale, resolution, shot timing and exposure. Work on a copy.
- Watch at speed, then step by timestamp. Separate edits and speed changes. Compare loaded contact to loaded contact and same-foot strides. Identify occlusion. Label body rhythm as a proxy when the feet disappear. Keep personal references local and out of shared proofs and notes.
- Use the project camera at native size, a fixed ground view with marks, and matched front and profile details. Match phase for pose, elapsed time for playback. Synchronize the evaluated start phase and check the first input frame. Keep physical angles separate from projections.

## 3. Build from the ground up

Change the smallest layer that explains the fault. Follow [construction and measurement](references/methods.md). For starts, stops, turns, stance or weapon changes and engine integration, also use [runtime transitions and rebuilds](references/runtime.md).

1. Fit support timing and stride to the travel curve. Check a fixed patch of the skinned sole from weight acceptance through release. Recheck a restart during braking and the first loaded step after a turn.
2. Establish pelvis, chest, shoulder and gaze timing. Read the effort from the whole silhouette. Drive follow-through from the actual unequal steps.
3. Animate one rigid prop with weight at both ends. Fit wrists in prop space, solve elbow paths, then shape each digit. During a handoff, check which hand takes the load, space for release and the return path.
4. Keep garment cut and panel lengths stable. Allow folds and controlled lag. Check coverage, lining, rim, ink and cuffs. For rigid equipment over cloth see [armour in motion](references/armour-in-motion.md). Repeat earlier checks after each dependent change.

## 4. Try to disprove the fix

Reopen the saved work and inspect evaluated surfaces through seams and transitions. Probe between frames near small clearances. Recheck the exported representation and active graph when in scope. Test contact, separation, timing and appearance independently. A clean collision count can coexist with a floating grip, a stiff stock or a shrinking coat.

Use the relevant failure history before showing a revision.

- [Playback, reference, feet and delivery](references/playback-failures.md)
- [Weapon, arm and finger contacts](references/hold-failures.md)
- [Coat, coverage and stopping sleeves](references/cloth-failures.md)
- [Runtime failures, measured changes and rebuilds](references/conscript-runtime.md)

Compare protected transforms, surfaces and files. If the eye disagrees with a check, inspect the exact phase, view, masks, coordinate system and excluded surfaces first.

## 5. Show and hand over

Show the revision after retesting the reported fault, checking the comparison plays and verifying protected work. Show matched real speed, then the decisive close-up in slow motion. Give the time to watch, a comparable measurement and the visible cost. State which phases were sampled and what remains uncertain.

Report **Blender** and **Unreal** separately, including versions. Distinguish measured results, visual judgment, approval and installation. For delivery, verify on a clean copy before retiring dependencies. Keep a compact current source and guide according to the owner’s retention policy.

After an intensive task, record the missed symptom, who caught it, the smallest check that would have revealed it, and the result and limits of the fix. Update project guidance at the required milestone. When asked to improve this skill, add only lessons that change a future decision, then test the revised instructions on a fresh case.
