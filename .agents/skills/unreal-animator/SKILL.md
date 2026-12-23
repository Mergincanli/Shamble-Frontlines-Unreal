---
name: unreal-animator
description: Make, change, fix or review animation inside Unreal Engine 5.9 for Shamble Frontlines. Use for locomotion, strafing, starts, stops, turning, foot sliding, crouch, Animation Blueprints, Blend Spaces, montages, hit reactions, recoil, reloads, aim and weapon hands, retargeting, Control Rig, Sequencer, Kimodo clips, animation plugins and what animation costs with 48 soldiers. For Blender motion sources and the Conscript's own run and coat use animation-tech-artist.
---

# Unreal Animator

## Start with the project

Read the project's `docs/HANDOFF.md`, `docs/PERFORMANCE_GUARDRAIL.md` and the standards file it names, then [The soldier's pose](references/soldier-rig.md). The latest explicit brief wins. Look at the live graph before you rely on a written one: Astra's installs and Mustafa's own work change it between tasks. Without a connection to his editor you can still read, plan and write the job for the chat that has one; say that nothing was tried.

The target is a top-down shooter with 3 × 16 players: he turns to the cursor at once, he moves the moment a key goes down, and his body makes that look planned. A move that adds delay has failed, however good it looks.

Numbers marked * are starting points to replace with measurements. What was read in the 5.9 files and what has never run in this project is listed at the end.

## Who does what

| Part | Who |
|---|---|
| Animation Blueprints, Blend Spaces, montages, clips made or cleaned in Unreal, retargeting, measurements | This skill |
| The weapon holds, `BPC_ConscriptRun` and `ABP_Soldier_Rifle` | This skill since 23 December 2026: Mustafa made the animation thread the main animation builder. Astra made both files and her next install replaces them, so keep one copy (the last good version, not a row of backups: old copies once grew to 600 GB) and a row in the project's `docs/Characters/README.md` |
| Blender sources in Astra's library, meshes, coat and glove shapes | Mustafa's yes first. He says when Astra does an animation task |
| The look and the feel; plugins, C++, project settings | Mustafa's yes first |
| Detail levels, compression, update rate, hidden soldiers, animation budget | No approval, and the standards say not to prepare candidates. Report what you measure |

## 1. Place the fault before you touch anything

Play the clip alone, then the soldier in Play, and find the first place where it goes wrong. Whatever the task is about, also give him [the animator's look](references/prove-it.md#0-the-animators-look-before-any-number) at the game camera: does the action read? Name what does not. Mustafa expects you to see that yourself, and he does not want work or running cost spent on what the camera can't show.

| What you see | Look here first |
|---|---|
| Feet slide while he runs | Is the clip made for this speed, and for this direction? [Locomotion](references/locomotion.md#1-why-feet-slide) |
| Legs run forward while he moves sideways or back | The Conscript has one run, forward: [the aimed strafe](references/locomotion.md#3-the-aimed-strafe-the-largest-gap) |
| The clip is right, the soldier is wrong | A later step in the graph changes it: [the order of the pose](references/soldier-rig.md#1-the-order-of-one-frame) |
| A pop or a slow start between two moves | The transition: [starts, stops and pivots](references/locomotion.md#4-starts-stops-and-pivots) |
| The left hand leaves the gun, a wrist folds, a flinch moves the barrel | [Hands and layers](references/hands-and-layers.md) |
| Right on your own soldier, wrong on the others | [Animation Blueprint, network](references/anim-blueprint.md#4-the-other-47-soldiers) |
| The move does not exist | [Making clips](references/make-clips.md) |

## 2. Take the smallest tool that does it

1. A setting on a clip, a Blend Space or a transition.
2. A clip that is already in the project. Its 8-way rifle walks and jogs carry the Imperial soldier since 23 December 2026 (`Empire/ImperialSoldier/Walk`); the Peacekeeper still walks on the unarmed ones.
3. A new clip: Kimodo for the first draft of a whole-body move, Control Rig in Sequencer to shape it. With cloth in it, ask Mustafa who makes it.
4. A new node or layer in the graph.
5. A plugin. [The verdicts](references/plugins.md) say which hold up in 5.9, which need a test first and which to leave out.

Epic ships its own instructions inside the editor. Load them for the exact calls (`AgentSkillToolset.ListSkills`, then `GetSkills`): `AnimGenOfflineSkill`, `KimodoSkill`, `SequencerCoreSkill`, `SequencerKeyframingSkill`, `SequencerControlRigSkill`, `SequencerImportExportSkill`. This skill says what to make and how to judge it.

## 3. Build in this order

1. **Record the start.** Save the graph as text and name the way back. Run [the foot check](references/prove-it.md#1-numbers) on the clips you will use.
2. **Rough it out on a safe soldier.** Use an Imperial soldier who holds a rifle, in a test spot. He runs the plain path of the graph: no run component, no coat shapes. With the SP-70 in his hands the run component takes him over too. To swap only clips, give him a child of `ABP_Soldier_Rifle` with an asset override, as `ABP_ImperialSoldier` is: one asset differs, the casts to the parent still work and a change in the parent reaches him. For a change in the graph itself use a copy, and remember that it is a class of its own: the weapon hold and the run component cast to `ABP_Soldier_Rifle` and fail there without a message.
3. **Timing and feet first,** without polish. Show Mustafa this at the game camera, before the work that makes it hard to change.
4. **Hips, spine, head,** then the gun and the right hand, then the left hand, then fingers.
5. **Layers** such as aim, recoil and flinch go on top of a base that already works.
6. **Try to break it** with [the interruption list](references/prove-it.md#3-interrupt-it), all three soldiers and all four guns.
7. **Bring it to the real files** after his yes, one named save at a time.

## 4. Rules that hold for every move

- **Movement decides where he is; animation follows.** The capsule obeys the movement component. Don't let root motion move a walking soldier: it works against prediction online, and it takes his pose off the worker threads.
- **Keep the travel in the clip.** Set Enable Root Motion and Force Root Lock on the clip, as Epic's jogs in the project have it, and leave the Animation Blueprint on Root Motion from Montages Only. He stays on his capsule, and speed matching and warping can still read the travel. Without the lock the body walks off its capsule; a clip baked in place has lost the travel.
- **Contact before beauty.** A planted foot stands still, a hand stays on the gun, the muzzle points where the shot goes.
- **Big shapes read, small ones do not.** At the game camera 1 cm on the ground is 1.1 px. Hip height, stride, lean and the hit of a step carry the move. Finger work is for close-ups.
- **No layer moves the aim or the muzzle** unless the task says so. The shot, the tracer and the aim line start there.
- **A pose is data, not a chain of nodes.** Constant corrections belong in a one-frame clip. The graph already holds 124 Transform Bone nodes, each paid for on every soldier.
- **Nothing cosmetic goes over the network.** Each client works the pose out from what is replicated anyway. An animation, a notify sound or a flinch gives away no soldier the player can't see.
- **Names** follow `docs/Namingconventions.md` in the GitHub repo: `A_[Name]_[Number]` for a clip, `ABP_` for an Animation Blueprint. It has no prefix for a montage, Blend Space, Control Rig, IK Rig, retargeter or level sequence: use what the neighbours use and tell him.

## 5. Report

Lead with what he can look at: the clip at the game camera and the key or spot that plays it. Then the numbers before and after, what a change in Astra's file means at her next install, the checks that failed or did not run, and one choice for him at most. You see stills and numbers, so say that motion and feel are his to judge.

Then clean up: test soldiers, frames and old copies go to the Recycle Bin, which he empties himself. Keep the scripts that make or measure something again and the one last good copy. Pictures for him don't go into the project's `docs`.

## What this skill rests on

Read on 22 December 2026 in Mustafa's 5.9.0 install and project: plugin status, node settings, the graph's text, the toolsets' own instructions. Run in his editor that evening and night: `scripts/foot_check.py` on 24 clips, the aimed walk in Play, a comparison with the live graphs, Kimodo's readiness check, and four changes that are in the real soldiers now: the Imperial's rifle walk, the Conscript's elbow, the raise in 0.25 s and the SP-70's butt in the shoulder. Not run yet: a Kimodo take, the warping nodes, distance matching and everything about cost in [the verdicts](references/plugins.md). The first task that uses one of them tests it on a copy and corrects this skill.
