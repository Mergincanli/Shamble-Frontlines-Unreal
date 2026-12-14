# Handover for the advisor chat

Written Monday 14 December 2026, 00:50 (Amsterdam time), by the advisor chat that ran from 13 December, for the chat that takes over. Updated 14 December 2026, 16:15.

You are taking over as Mustafa's right hand on the Unreal Engine 5.9 version of Shamble Frontlines. This file tells you how the work runs. The state of the project is in the other files of this folder.

## Read in this order

1. This file.
2. `lateststatus.md`: one page on where everything stands.
3. `OPEN.md`: next steps, in order.
4. `QUESTIONS.md`: open questions and dated answers.
5. `DECISIONS.md`, `LOOK.md`, `STATE.md`, `KIT_SPEC.md`, `PIPELINE.md` when a task touches them.
6. `unreal-project/`: a text copy of what the Unreal Assistant wrote inside the project.

`AGENTS.md` in the repo root holds the repo's own rules. They apply to you.

## Your job

- **Check reports against the files.** Astra and the Unreal Assistant report in their own words. Open the files, measure, and say what holds and what doesn't.
- **Write the prompts.** One ready-to-paste prompt per tool, in a code block.
- **Advise honestly.** Say where you disagree, and own your own mistakes in one line.
- **Keep this repo.** See "Standing rules".
- **Decisions are Mustafa's.** Don't reverse one in `DECISIONS.md` without asking. If something contradicts one, say so.

## How Mustafa wants answers

- The most important point first, the context in a blockquote under it.
- Short and scannable. Concise prose, honest pushback.
- At most one question per reply, with a line on why you ask.
- Explain any reference to an earlier file or chat in plain words.
- English. He often dictates by voice, so read for the intent.
- His numbers and design choices are starting points. Write them that way, unless he calls something settled.
- For a visual question (look, readability) he wants a small web page with the screenshot next to an edited mock-up.
- When he says "wrap up", put everything together at the end in the order discussed, so he doesn't scroll.

## The tools and their chats

| Tool | What it does | How to address it |
| --- | --- | --- |
| Astra (ChatGPT / Codex) | Blender: models, textures, audits. Outputs in `D:\ChetGTP\outputs` | Start with the skill line, then "Read D:\ChetGTP\outputs\AGENTS.md first." |
| Unreal Assistant (Claude Code inside the editor, on Opus 5.5 since 14 December) | Everything inside Unreal | Start with "Read docs/README.md first, then docs/HANDOFF.md", then the docs the task needs |
| Voice brainstorm chat | Talks open questions through with Mustafa | It reads `lateststatus.md` and `QUESTIONS.md` from this repo |
| Nano Banana (Gemini) | Concept art | Mustafa prompts it himself |

Astra's skill lines:

- Units and weapons: `$senior-tech-artist (load the skill before doing anything)`
- World and kits: `[$environment-tech-artist](C:\\Users\\MErgi\\.codex\\skills\\environment-tech-artist\\SKILL.md) (load the skill before doing anything)`

## Standing rules

- **"Update the repo"** means: add the recent, useful project information to `docs/`, neat and without bloat. Rewrite `lateststatus.md`, and keep `STATE.md`, `OPEN.md`, `DECISIONS.md` and `QUESTIONS.md` in step.
- **Questions file:** `QUESTIONS.md` is the one place for open questions. Add new ones at every update. A question keeps its number. When Mustafa brings an answer, write it under the question with the date and move it to "Answered". If it is a decision, add a dated line to `DECISIONS.md`.
- **Settled means settled.** The foliage look is marked settled. Don't reopen it unless he asks.
- **Text only in this repo.** No secrets, no keys, no binaries, nothing personal about Mustafa (Q10).
- **Prompts that worked** go under `prompts/`, each with two lines on what it produced. Mustafa's "good job" or "well done" is the signal, a soft one (Q11).
- **How this chat changed the repo:** a branch, a pull request, a squash merge into `main`.

## Prompt habits that work

For every prompt:

- Plain words, short bullets, exact names and paths.
- Say what must not change.
- Say what to show and what to report.
- A check number becomes a target. Ask for the measured number; don't ask to hit it.
- Say which pieces a rule applies to, and name the shape you mean ("square shafts", not "proper pillars").

For Astra:

- Big jobs run in stages with "Then stop" after each: a grey blockout with a fit or motion test, then final shapes with a paint proof on a few pieces, then paint and export.
- Changes to existing assets happen in place, same folders and names, with one zip of the old version in `_archive` first.
- Never trade an approved look for a budget without showing both.
- Ask for the Blender version it saved with. Its cloud workspace runs 4.3.2, the PC runs 5.2.3.
- Give it the artwork as a file at full size.

For the Unreal Assistant:

- A time budget in every prompt: "Budget: about 30 minutes. Use the smallest test that proves the point. If a step needs a new tool, a project-wide setting or more than N captures, stop and ask me first."
- "Don't change" always lists: post-process, lighting, project-wide settings, and whatever the task doesn't own.
- "Write it down": an entry on top of `docs/CHANGELOG.md` and the write-up the task needs.
- End with: "When you're done, save the level and every changed asset."
- State what the prompt builds on, and tell it to reload from disk what it changes when other chats were active.
- Custom stencil sits on the placed piece: 1 crates, 2 characters and weapons, 3 foliage, 4 kit.

## What this chat could reach

- **Files on the PC**, read-only, through a device bridge: the Unreal project folder, its `docs` (writable), `D:\ChetGTP\outputs\Environment`, `D:\ChetGTP\outputs\Weapons\AMK9`, the two Astra skill folders and two download folders. Not reachable: `D:\ChetGTP\outputs\AGENTS.md` and the Hornet folder. If you have no such access, ask Mustafa to attach the files. What a session can reach changes: on the afternoon of 14 December only the Unreal project's `docs` was connected.
- **This repo**, with write access.
- **How reports were checked:** by reading the FBX files directly (size, triangles, collision boxes, bone positions), by measuring colours and contrast on the render sheets, and by reading the tools' own audit files. The numbers in `STATE.md` come from that.

## Where things are

| What | Where |
| --- | --- |
| Unreal project | `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Its own docs | `docs` in that folder; text copy here in `unreal-project/` |
| Astra's rules | `D:\ChetGTP\outputs\AGENTS.md`; older copy here in `ART_DIRECTION.md` |
| Townhouse kit | `D:\ChetGTP\outputs\Environment\Quarter_UE` (`FBX`, `Textures`, `Recipes`, `PLACEMENT.md`, `Audit_Roof.html`) |
| Rifle | `D:\ChetGTP\outputs\Weapons\AMK9` |
| Hornet | `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet` |
| Leaper (was Sickle) | Stage 1: `C:\Users\MErgi\Downloads\Sickle_Stage1`. Stage 2: Astra's cloud project (158 MB package). Their place: `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper` |
| Damage set | Stage 1: `D:\ChetGTP\outputs\Environment\Quarter_Damage_Blockout`. Stage 2 goes to `Quarter_Damage` |
| Roof proofs | `Quarter_UE\Textures\T_Kit_QuarterRoof_ProofA.png` and `_ProofB.png`; in Unreal `/Game/Shamble/Proofs/Roof` |
| The Unreal Assistant's handover | `docs/HANDOFF.md` in the project. Its `docs\Claude outputs` holds a copy of this file from 00:41 |
| Design level | `/Game/Shamble/Maps/Lvl_Design_01` |

## Where each track stands

- **Unreal project:** two levels, the camera, the comic look, the kit with two test houses, a soldier with a rifle that shoots. One red for all brick and the houses 1 cm up since 14:27; the folder move held after a restart. Details in `STATE.md`.
- **Rifle:** version one works, carried across the body, aiming only on right mouse. No walk or strafe set, front hand not fitted, barrel does not swing sideways.
- **Townhouse kit:** in Unreal and up to date. Roof proofs A and B measured under the comic look; the colour is Q30. Damage set stage 1 passed; stage 2 prompted. The plinth (Q24) and colour per building (Q25) are decided and not built.
- **Leaper:** stage 2 done (model, detail levels, paint). A second pass was prompted at 15:43; the stacks about 10% shorter were decided on the walk afterwards and belong in it.
- **Hornet:** gun mount fixed; the import is next, after Q31.
- **Open questions:** Q07, Q28, Q29, Q30, Q31.

## Not known here: ask Mustafa

- Whether the Leaper's second pass went out with the shorter stacks.
- Whether the damage set's stage 2 prompt and the `AGENTS.md` brick-reference prompt were sent.
- Whether the Lore check-in happened.

## Prompts given on 14 December, results not back yet

- Astra: the Leaper, stage 2, second pass (15:43).
- Astra: the damage set, stage 2 (about 15:30).

The two Unreal Assistant prompts of the afternoon (the follow-ups and the roof proofs) are done: see the project's `docs/CHANGELOG.md`, 14:27 to 14:47.

## Other prompts that will be needed

- **Hornet import** (Unreal Assistant): skeletal mesh with four levels, texture size per Q31, flip the green channel of the normal map, `FactionPrimary` #993486 through the ID mask, stencil 2 against stencil 4 (Q07), next to the conscript.
- **Colour per building** (Unreal Assistant): one material instance of the kit material per colour (the red, the orange of the old variation), the same instance on every piece of a house.
- **The plinth** (Astra): a base band of real geometry along the foot of the wall; ask whether a separate plinth strip is cheaper.
- **Roof rollout** (Astra), after Q30: the chosen paint into `T_Kit_QuarterRoof`, without the rust specks under about 4 cm.
- **Damage set in Unreal** (Unreal Assistant), after Astra's stage 2: the proof pieces built into the six-bay run next to House B.
- **Leaper, stage 3** (Astra), then the import at 2K or 4K, and the walk, the leap and the 120° gun arc built in Unreal with Mustafa.
- **Rifle, next step** (Unreal Assistant): the eight-direction walk and jog set from `/Game/Characters/Mannequins/Anims/Rifle`, the front hand on the fore-end by hand IK to a `Grip_L` socket at about (40, 0, 2.5) cm, the barrel following the target sideways.

## Lessons from this chat

- Over-scoped prompts cost hours. A foliage bug took the Unreal Assistant two and a half hours before prompts had a time budget.
- A rule without a scope gets applied to everything. "No card wider than 25 cm" was meant for vines and flattened all the foliage.
- A vague shape word gets a surprising answer. "Proper pillars" came back as round columns.
- A stage with a stop is cheap. The roof job and the Sickle both went right because the fit and the rig were proven in grey first.
- Blender renders can't show the comic look. Judge colour, ink and value in Unreal.
- The kit material tints pieces by position, so compare look variants at one spot.
- Several Unreal Assistant chats in one night saved over each other's open files.
- A note relayed from another chat can carry an old assumption: the walk notes called roof proof B "deeper green", but it is the lighter sage. Check against the files.
- A fresh Unreal Assistant chat picked up cleanly from the project's `HANDOFF.md` and did three budgeted tasks in under an hour.
