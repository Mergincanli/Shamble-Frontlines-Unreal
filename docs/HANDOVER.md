# Handover for the advisor chat

Written Monday 14 December 2026, 00:50 (Amsterdam time), by the advisor chat that ran from 13 December, for the chat that takes over. Updated 18 December 2026, 00:11, and on the evening of 18 December by a project thread in the advisor's role (the lines dated that day).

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
- **Decisions are Mustafa's.** Ask him before going against one in `DECISIONS.md`, and say so when something contradicts one. A quiet change to a decision is hard for him to spot later (the last of the "Lessons from this chat" is one that slipped through).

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
| Astra (ChatGPT / Codex) | Blender: models, textures, audits. Outputs in `D:\ChetGTP\outputs`. Since 14 December it also installs its work in Unreal and writes its own change-log entries | Start with the skill line, then "Read D:\ChetGTP\outputs\AGENTS.md first." |
| Unreal Assistant (Claude Code inside the editor, on Opus 5.5 since 14 December; on 17 December on Fable 5.2) | Everything inside Unreal | Start with "Read docs/README.md first, then docs/HANDOFF.md", then the docs the task needs |
| Voice brainstorm chat | Talks open questions through with Mustafa | It reads `lateststatus.md` and `QUESTIONS.md` from this repo |
| Nano Banana (Gemini) | Concept art | Mustafa prompts it himself |

Astra's skill lines:

- Units and weapons: `$senior-tech-artist (load the skill before doing anything)`
- World and kits: `[$environment-tech-artist](C:\\Users\\MErgi\\.codex\\skills\\environment-tech-artist\\SKILL.md) (load the skill before doing anything)`
- Character animation, since 18 December: `$animation-tech-artist (load the skill before doing anything)`

In a cloud chat `$skill` does not load (Mustafa tried it on 18 December). There the chat gets the skill as a file to read from GitHub, one line before the task:

- Units: `Before doing anything, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/.agents/skills/senior-tech-artist/SKILL.md in full and work by it as your skill for units (characters, vehicles, weapons). Where it says AGENTS.md, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/docs/ART_DIRECTION.md. If you can't open a file, tell me and stop.`
- World: `Before doing anything, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/.agents/skills/environment-tech-artist/SKILL.md in full and work by it as your skill for the world (kits, foliage, props). Its references/ and scripts/ folders sit next to it at the same address: open them when the skill points there. Where it says AGENTS.md, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/docs/ART_DIRECTION.md. If you can't open a file, tell me and stop.`
- Animation: `Before doing anything, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/.agents/skills/animation-tech-artist/SKILL.md in full and work by it as your skill for character animation. Its references/ folder sits next to it at the same address: open those guides when the skill points there. Where it says AGENTS.md, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/docs/ART_DIRECTION.md. If you can't open a file, tell me and stop.`

## Standing rules

- **"Update the repo"** means: add the recent, useful project information to `docs/`, neat and without bloat. Rewrite `lateststatus.md`, and keep `STATE.md`, `OPEN.md`, `DECISIONS.md` and `QUESTIONS.md` in step.
- **Questions file:** `QUESTIONS.md` is the one place for open questions. Add new ones at every update. A question keeps its number. When Mustafa brings an answer, write it under the question with the date and move it to "Answered". If it is a decision, add a dated line to `DECISIONS.md`.
- **Settled means settled.** The foliage look is marked settled: Mustafa chose it from the game camera after comparing versions, so it changes only when he asks.
- **Text only in this repo.** It is public, so secrets, keys and anything personal about Mustafa stay out. Binaries stay out too: pictures go into presentation material (Q10).
- **Prompts that worked** go under `prompts/`, each with two lines on what it produced. Mustafa's "good job" or "well done" is the signal, a soft one (Q11).
- **How this chat changed the repo:** a branch, a pull request, a squash merge into `main`.

## Prompt habits that work

For every prompt:

- Plain words, short bullets, exact names and paths.
- Say what stays as it is, and why in a few words.
- Say what to show and what to report.
- A check number becomes a target. Ask for the measured number; don't ask to hit it.
- Say which pieces a rule applies to, and name the shape you mean ("square shafts", not "proper pillars").
- Write a rule as a plain sentence with its reason ("leave the lighting as it is, because the look is judged under it"). No capitals and no "important" or "never" for weight: the newer Claude models apply a pushed rule too widely, and the reason tells the tool where the rule stops. From Anthropic's "Rethinking Claude Code best practices" (https://claude.dev/blog/rethinking-claude-code-best-practices/), applied to this repo on 18 December 2026.

For Astra:

- Big jobs run in stages with "Then stop" after each: a grey blockout with a fit or motion test, then final shapes with a paint proof on a few pieces, then paint and export.
- Changes to existing assets happen in place, same folders and names, with one zip of the old version in `_archive` first.
- When a budget would cost an approved look, ask for both versions side by side from the game camera. Mustafa approved the look by eye, so the trade is his to make.
- Ask for the Blender version it saved with. Its cloud workspace runs 4.3.2, the PC runs 5.2.3.
- Give it the artwork as a file at full size.

For the Unreal Assistant:

- A time budget in every prompt: "Budget: about 30 minutes. Use the smallest test that proves the point. If a step needs a new tool, a project-wide setting or more than N captures, stop and ask me first."
- "Don't change" lists post-process, lighting, project-wide settings and whatever the task doesn't own, with the reason in a few words. The first three carry the look Mustafa judges by, and every before-and-after comparison depends on them staying fixed.
- "Write it down": an entry on top of `docs/CHANGELOG.md` and the write-up the task needs.
- End with: "When you're done, save the level and every changed asset."
- State what the prompt builds on, and tell it to reload from disk what it changes when other chats were active.
- Custom stencil sits on the placed piece: 1 crates, 2 characters and weapons, 3 foliage, 4 kit.

## What this chat could reach

- **Files on the PC**, read-only, through a device bridge: the Unreal project folder, its `docs` (writable), `D:\ChetGTP\outputs\Environment`, `D:\ChetGTP\outputs\Weapons\AMK9`, the two Astra skill folders and two download folders. Not reachable: `D:\ChetGTP\outputs\AGENTS.md` and the Hornet folder. If you have no such access, ask Mustafa to attach the files. What a session can reach changes: on the afternoon of 14 December only the Unreal project's `docs` was connected, on 15 December the Unreal project folder, the Hornet folder and `Sickle_Stage1`, and on 16 December also the Leaper and `Sounds` folders (read-only) and the project's `docs` (to write the Map 01 layout).
- **This repo**, with write access.
- **How reports were checked:** by reading the FBX files directly (size, triangles, collision boxes, bone positions), by measuring colours and contrast on the render sheets, and by reading the tools' own audit files. The numbers in `STATE.md` come from that.

## Where things are

| What | Where |
| --- | --- |
| Unreal project | `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal` |
| Its own docs | `docs` in that folder; text copy here in `unreal-project/` |
| Astra's rules | `D:\ChetGTP\outputs\AGENTS.md`; copy of 18 December, 20:05 here in `ART_DIRECTION.md`, for her cloud chats |
| Astra's handover notes | `D:\ChetGTP\outputs\Docs\Blender Modeler V1` (`README.md`, `ART_NOTES.md`, `WORKFLOW.md`); her chats on the PC change them almost daily. Copy of 18 December, 22:25 here in `astra/` |
| Astra's skills | `D:\ChetGTP\outputs\.agents\skills`: three since 18 December (units, the world, character animation). Copy in `.agents/skills/` at the top of this repo; its `README.md` has the date of each |
| Townhouse kit | `D:\ChetGTP\outputs\Environment\Quarter_UE` (`FBX`, `Textures`, `Recipes`, `PLACEMENT.md`, `Audit_Roof.html`) |
| Rifle | `D:\ChetGTP\outputs\Weapons\AMK9` |
| Hornet | `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`; in Unreal `/Game/Shamble/Vehicles/Empire/Hornet` |
| Leaper (was Sickle) | Astra's package: `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper` (with the `FBX` the Unreal Assistant exported); in Unreal `/Game/Shamble/Vehicles/Soviets/Leaper` |
| Sounds | `D:\ChetGTP\outputs\Sounds` (the AMK-9 shots; `Springfield_01_Reload_Set` for the reload); in Unreal `/Game/Shamble/Audio` |
| Map 01 | Layout traced from Mustafa's sketch: the project's `docs\Claude outputs\Map01` (`Map01_Layout.json` copied here to `unreal-project/Claude outputs/Map01/`); in Unreal `/Game/Shamble/Maps/Lvl_Map01_Blockout` |
| Damage set | Stage 1: `D:\ChetGTP\outputs\Environment\Quarter_Damage_Blockout`. Stage 2 goes to `Quarter_Damage`, which exists (seen 15 December, 01:15; not checked) |
| Roof proofs | `Quarter_UE\Textures\T_Kit_QuarterRoof_ProofA.png` and `_ProofB.png`; in Unreal `/Game/Shamble/Proofs/Roof`. Proof A was applied on 14 December, 16:04, so these can go |
| The Unreal Assistant's handover | `docs/HANDOFF.md` in the project. Its `docs\Claude outputs` holds a copy of this file from 00:41 |
| Design level, the Gym | `/Game/Shamble/Maps/Lvl_Design_01` |
| Menu | `/Game/Shamble/UI/Menu`; quality levels in `Config/DefaultScalability.ini` |
| Game systems | `/Game/Shamble/Core`: `Vision`, `SeeThrough`, `AimLine`, `Audio`, `HarvesterSpot` |
| Proofs in Unreal | `/Game/Shamble/Proofs`: `Brick` (with `Brick/Variety`), `Foliage`, `Roof` |
| Astra's placement guides | The project's `docs/Placement_Guides` (balconies, bricks, decals, the townhouse); the Markdown ones are copied to `unreal-project/Placement_Guides/` |

## Where each track stands

- **Unreal project:** three levels: the test street, `Lvl_Design_01` (the Gym) and `Lvl_Map01_Blockout`. The camera, the comic look, the kit, a soldier with a rifle (ammo, reload, sound), the vision rule, see-through in House B, the Hornet, the Leaper (walking, no gun or leap yet), the aim line and a menu work. Since 17 December the soldier reads E for every vehicle (`IA_EnterVehicle`, `BPI_Vehicle`). The project's docs are in topic folders since 16 December; this repo's copy (`unreal-project/`) is still the flat one of 16 December, 12:40. Details in `STATE.md`.
- **Map 01:** the blockout is built from the layout traced from Mustafa's sketch (`unreal-project/Claude outputs/Map01/Map01_Layout.json`). He has started dressing it (17 December); Q37 and Q38 ask whether its scale and heights hold for 48 players. The refinery may become a silo (Q58).
- **Leaper:** Parts 1 and 2 done. The go for Part 3 (gunner seen in his seat, gun, leap with two aiming modes, knock-down, arc lines) was written on 16 December with the answers to Q43 to Q45. It needs an update for the shared seat system (17 December) and for E now going through the soldier; likely the next big task (Q60).
- **Rifle:** one round, the active reload with its bar, a 130 m reach (16 December, 15:50), sound. How it feels: Q61. No walk or strafe set, front hand not fitted, no reload animation.
- **Menu:** works, with "Reload bar: On / Off"; the editor has restarted, the check per quality level is still open; Q56 and Q57 decide textures and detail levels in a shipped game.
- **Townhouse kit:** up to date; brick variety proofs wait for a rollout route; the plinth (Q24) and colour per building (Q25) are decided and not built; damage set stage 2 not checked.
- **Foliage and flora:** done for now, petal lines included.
- **Hornet:** drives and fires; its look passes (Q33, Q07). The reach view is built since 18 December (gym pass), so its dip (Q34) is Mustafa's to pick by eye.
- **Game loop:** the buy terminal is the first slice; no prompt yet.
- **Open questions:** Q59 to Q62 are new for the walk of 18 December; still open are Q29, Q34, Q37, Q38, Q42, Q44, Q46 to Q49, Q55 (the reverb), Q56 to Q58.

## Not known here: ask Mustafa

- Whether the Lore check-in happened. A save on 17 December showed Lore's Check Out window, so Lore is connected in the editor.
- What the first three fixes of 17 December were: the Unreal Assistant's review before the four reported ones (the project's `CHANGELOG.md` has them).
- Whether the three Leaper lane walls deleted on 16 December at 14:46 were kept or restored. The Gym had nothing unsaved on 17 December.
- What came back from the Leaper's second pass in Blender beyond what the package shows, and what Astra's damage set stage 2 (`Quarter_Damage`) holds.
- Whether the Unreal Assistant's bookkeeping prompt of 15 December (save the prompts already sent) went out. Astra's did: she saved her prompts of 14 and 15 December on 15 December, 13:53.

## Prompts given, results not back yet

- Unreal Assistant, written 16 December: the Leaper's Part 3 go, the gym pass and the vision change (Q32), with their paths updated at 16:30 for the new doc folders. None of them is in the reports of 17 December. The gym pass came back on 18 December (saved 21:45, reported): see `STATE.md`. The AMK-9 pass (15:50) and the link fix after the folder move are done.
- Unreal Assistant, written 18 December, 18:30 by a project thread, not by the advisor chat: the camera's turn limit at the gun (done 19:23, reported) and the Leaper gunner's pose in two parts (Part A done 18:40, reported; the go for Part B is written and waits for Mustafa's look at the pose).
- Astra, written 18 December, 19:35 by a project thread: the Imperial soldier's blockout, second pass (shape fixes and a comic preview, then stop). Next after it: final shapes with a paint proof on the helmet, one shoulder pad and the chest. Since 20:25 its first two lines point at the copies on GitHub, because that chat runs in the cloud.
- Astra, written 18 December, 20:25 by a project thread: a starter for her cloud chats, the cloud version of "Open a new chat" in her handover `README.md`. It names the copies on GitHub (`ART_DIRECTION.md`, `astra/`, `.agents/skills/`) instead of `D:\` and asks for the date of the copies read. Not tried yet; it works once those copies are on `main`.
- Unreal Assistant, written 18 December, 22:05 by a project thread: reword the rules in the project's docs that steer it, as plain sentences with their reason. Text only, about 20 minutes. Game rules and measured facts stay word for word, and so do the saved prompts and the old change-log entries. It reports a before-and-after table and the rules it left alone.
- Unreal Assistant, written 18 December, 22:13 by a project thread: why the soldier and his rifle look soft in Mustafa's Play view, and why the dark band under the rifle is as thick as the rifle. Part A reads out what the Play view renders at and tests one cause at a time (the render size, the temporal pass, the ink before or after it, the texture mips), changing nothing. Part B shows versions behind switches. It leaves the soldier's own 3 px line, the other stencils and the project-wide settings as they are. Mustafa attaches his two screenshots and the mock-up when he sends it.
- Astra: the damage set, stage 2 (14 December, about 15:30).
- Unreal Assistant: the bookkeeping prompt that saves its older prompts word for word (15 December), if sent.

Back on 18 December, 22:03: Astra's animation chat wrote the third skill, `animation-tech-artist` (prompt of 21:45). It is copied to `.agents/skills/` here; what it holds and what it leaves open is in that folder's `README.md`.

Everything else prompted up to 16 December is done: see the project's `docs/CHANGELOG.md`. On 17 December Mustafa ran a review and fixes with the Unreal Assistant without a prompt from this chat.

## Other prompts that will be needed

- **Buy terminal** (Unreal Assistant): the loop's first slice, with the browser game's rules and numbers: start money, buying a unit, losing the unit on death while the money stays. The spawn moves inside a barracks.
- **Brick variety rollout** (Astra, then the Unreal Assistant), once Mustafa picks the route. The advisor's advice: one clean atlas with a mortar slider and the mark decals, rather than a full 8K copy per look, and raised bricks that follow their wall and drop with the see-through.
- **See-through for every house** (Unreal Assistant): House A and new houses into `Houses`, wall-mounted pieces dropping with their wall, a slab with an opening and real stairs.
- **The menu's follow-up** (Unreal Assistant), after Q56 and Q57: the texture route and the detail levels for a shipped game.
- **Colour per building** (Unreal Assistant) and **the plinth** (Astra).
- **Damage set in Unreal** (Unreal Assistant), after checking Astra's stage 2.
- **Rifle, next step** (Unreal Assistant): the eight-direction walk and jog set from `/Game/Characters/Mannequins/Anims/Rifle`, the front hand on the fore-end, the barrel following the target sideways.
- **Vehicle health** (Unreal Assistant): health for every vehicle, the driver dying with his vehicle, the Leaper between the Hornet and the Hammer (Q45).
- **Later:** the headshot replay panels (Q35), the teammates' green outline, a shot channel (Q47), harvester chip-in from anywhere with the loop (Q39).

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
- A tool's number can be its own measuring error. The Unreal Assistant's "85 cm gap" in House B was one. Ask how a number was measured before building on it.
- When the game hides or cuts geometry, every trace the aim uses must skip it too: inside houses the soldier faced backwards because the cursor ray hit hidden pieces.
- A separate actor doesn't follow its wall. Raised bricks built as their own actor don't move with a wall or drop with the see-through unless that is built.
- Keep a copy of every prompt you write in the chat's own workspace: a long chat gets summarised, and a prompt's text is gone afterwards. The Unreal Assistant and Astra now save the prompts they get, too (`unreal-project/prompts/`).
- The PC can be out of reach (the desktop app closed or the computer asleep). Then work from the reports Mustafa pastes, say in every file what wasn't checked against the files, and sync the project docs later.
- A fix can quietly change a decision: on 17 December hiding a hidden soldier's rifle also hid his tracer, against "shots are never hidden". Read fixes against `DECISIONS.md`.
