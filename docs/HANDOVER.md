# Handover for the advisor chat

Written Monday 14 December 2026, 00:50 (Amsterdam time), by the advisor chat that ran from 13 December, for the chat that takes over. Updated 18 December 2026, 00:11, and on the evening of 18 December, the night to 19 December and 19 December, 16:11, 17:44, 18:53 and 19:25 (after the walk of that day) by a project thread in the advisor's role (the lines dated those days).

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

The guardrail line, since 19 December, for every chat that designs, builds or imports something (Astra, the Unreal Assistant, Gemini). Mustafa pastes it as the first line of a fresh chat's first prompt, next to the skill line:

- `Before you design, build or import anything for Shamble Frontlines, read https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main/docs/PERFORMANCE_GUARDRAIL.md in full and work by it. It names the standards file to read next. Tell me first if you can't open either.`

For a chat that runs on the PC, the same line with the local copy, which needs no internet:

- `Before you design, build or import anything for Shamble Frontlines, read D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal\docs\PERFORMANCE_GUARDRAIL.md in full and work by it. It names the standards file to read next. Tell me first if you can't open either.`

Both point at `PERFORMANCE_GUARDRAIL.md`: four rules for a game of 48 networked players, and the standards file a chat reads before it builds (`docs\PERFORMANCE_AND_UE59_STANDARDS.md` in the Unreal project, with a copy here for cloud chats). The page here is the master; its copy in the project's `docs` folder is refreshed by hand when the page changes (first put there on 19 December). **The standards file is Astra's,** written at the end of her profiling of 48 soldiers (19 December, 19:37) in six sections: baseline, findings, budgets, rules, approved decisions, how to re-verify. Its copy here is `PERFORMANCE_AND_UE59_STANDARDS.md`, with its date on top. To refresh it: look at the PC's file time, stage the file, read what changed in full, keep the two bracketed places where the laptop's exact parts are left out, and set the date in the top note. Her chats change it whenever a cost changes (it changed twice within half an hour that evening), so check every time. Its budgets are her proposals until Mustafa signs them (Q86).

## Standing rules

- **"Update the repo"** means: add the recent, useful project information to `docs/`, neat and without bloat. Rewrite `lateststatus.md`, and keep `STATE.md`, `OPEN.md`, `DECISIONS.md` and `QUESTIONS.md` in step.
- **Questions file:** `QUESTIONS.md` is the one place for open questions. Add new ones at every update. A question keeps its number. When Mustafa brings an answer, write it under the question with the date and move it to "Answered". If it is a decision, add a dated line to `DECISIONS.md`.
- **Settled means settled.** The foliage look is marked settled: Mustafa chose it from the game camera after comparing versions, so it changes only when he asks.
- **Text only in this repo.** It is public, so secrets, keys and anything personal about Mustafa stay out. Binaries stay out too: pictures go into presentation material (Q10).
- **Prompts that worked** go under `prompts/`, each with two lines on what it produced. Mustafa's "good job" or "well done" is the signal, a soft one (Q11).
- **How this chat changed the repo:** a branch, a pull request, a squash merge into `main`.
- **Astra's rules, notes and skills: GitHub's `main` is the master** (Mustafa, 19 December, Q66). The copies are `ART_DIRECTION.md` (her rules), `astra/` (her notes) and `.agents/skills/` (her skills). Her chats on the PC keep working in `D:\ChetGTP\outputs`, her own folder (Q62), so the PC can be a step ahead in between. The routine:
  - **From the PC to `main`:** when a local change is ready, Mustafa says so. A chat that can reach the PC fetches `main` first, because another chat may have pushed, compares the PC's files with it, reads the difference whole, and merges it as one pull request. Until then the change is a draft that cloud chats don't see.
  - **From `main` to the PC:** when one of these files changes here first (a cloud chat's pull request, or an edit in this repo), the same chat copies it to the PC with Mustafa's go, because that writes in Astra's folder.
  - **When the two differ and nobody said which is newer,** ask Mustafa before overwriting either side. On 18 December both changed within two hours of a copy.
  - **Still to do on the PC:** a line in Astra's rules there, so her chats say in their report when they changed the rules, a note or a skill.
  - **19 December, 16:05:** the PC is ahead. Astra's three notes changed there at 15:59 and 16:03, after her install of the ground kit; the copies here are from 01:01.

## Prompt habits that work

For every prompt:

- Plain words, short bullets, exact names and paths.
- Say what stays as it is, and why in a few words.
- Say what to show and what to report.
- A check number becomes a target. Ask for the measured number; don't ask to hit it.
- Say which pieces a rule applies to, and name the shape you mean ("square shafts", not "proper pillars").
- A prompt that opens a fresh chat for building starts with the guardrail line ("The tools and their chats"), so the chat reads the 48-player standards before it designs anything. A prompt that asks for a project-wide setting says so in words, because the guardrail tells a chat to ask before it changes one.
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
| Astra's rules | `ART_DIRECTION.md` here, on `main`, is the master since 19 December (Q66); on the PC `D:\ChetGTP\outputs\AGENTS.md`. The two matched on 19 December, 20:20 (the PC's file of 19:37, with her new section on performance) |
| Astra's handover notes | `D:\ChetGTP\outputs\Docs` since 19 December (`README.md`, `ART_NOTES.md`, `WORKFLOW.md`, `Characters\Imperial_Soldier.md`; before that in its subfolder `Blender Modeler V1`); her chats on the PC change them almost daily. Copy of 19 December, 20:20 here in `astra/`, from the PC's files of 20:05 |
| The asset library | `D:\ChetGTP\outputs`, Mustafa's main local place for game assets before they go into Unreal (19 December): `Character\<faction>\<unit>`, `Vehicles\<faction>\<vehicle>`, `Weapons`, `Environment`, `Sounds`, `Docs`, `_archive` |
| Conscript and his runs | `D:\ChetGTP\outputs\Character\The Soviets\Conscript` (the model, `Run_01` to `Run_14`); in Unreal `/Game/Shamble/Characters/Soviets/Conscript`, the installed runs in its `Run` folder |
| Imperial soldier | `D:\ChetGTP\outputs\Character\The Empire\Imperial Soldier` (start with `README.md` and `Unreal\Unreal.md`); in the project since 19 December, 18:40: `/Game/Shamble/Characters/Empire/ImperialSoldier`, with the write-up in the project's `docs/Characters/Empire/IMPERIAL_SOLDIER.md` |
| TYPE-69 (the SMG) | `D:\ChetGTP\outputs\Weapons\TYPE-69` (`HANDOFF.md`); its sounds in `D:\ChetGTP\outputs\Sounds\SMG_80ms_100ms`; not in Unreal yet |
| Ground and verge kit | `D:\ChetGTP\outputs\Environment\GroundEdge` (`README.md`, `Review.html`, its own proof project in `UE59`). In the game's project since 19 December, 15:55, installed by Astra: `/Game/Shamble/Level-Kit/Props/GroundEdge`, the levels `L_Ground_Day`, `L_Ground_Dusk`, `Lvl_GroundEdge_Landscape` and `Lvl_GroundEdge_Tools`, and a display in the Gym. Her write-up: the project's `docs/Astra/Placement_Guides/GroundEdge/GroundEdge.md` |
| Performance for 48 players | The standards: `docs\PERFORMANCE_AND_UE59_STANDARDS.md` in the project, copied here. The investigation's evidence: `D:\ChetGTP\outputs\Performance\UE59_48\2026-12-19` (`Findings.md`, `Evidence.md`, `Review.html`, traces, scripts). Candidate C: `D:\ChetGTP\outputs\Performance\GT48` (`Report.md`, `GraphChanges.json`, `Protection.json`, the isolated project in `Candidate`, and `host.txt` with the power plan and the GPU clock of each run) |
| Gründerzeit kit and GründerStreet set | `D:\ChetGTP\outputs\Environment\Gruenderzeit` and `D:\ChetGTP\outputs\Environment\GruenderStreet` (each with `Review.html` and `AUDIT.md`); approved in isolation on 19 December, not in Unreal |
| Astra's skills | `D:\ChetGTP\outputs\.agents\skills`: three since 18 December (units, the world, character animation). Copy in `.agents/skills/` at the top of this repo; its `README.md` has the date of each |
| Townhouse kit | `D:\ChetGTP\outputs\Environment\Quarter_UE` (`FBX`, `Textures`, `Recipes`, `PLACEMENT.md`, `Audit_Roof.html`) |
| Rifle | `D:\ChetGTP\outputs\Weapons\AMK9`; in Unreal `/Game/Shamble/Weapons/AMK9` |
| Hornet | `D:\ChetGTP\outputs\Vehicles\The Empire\Hornet`; in Unreal `/Game/Shamble/Vehicles/Empire/Hornet` |
| Leaper (was Sickle) | Astra's package: `D:\ChetGTP\outputs\Vehicles\The Soviets\Leaper` (with the `FBX` the Unreal Assistant exported); in Unreal `/Game/Shamble/Vehicles/Soviets/Leaper` |
| Sounds | `D:\ChetGTP\outputs\Sounds` (the AMK-9 shots; `Springfield_01_Reload_Set` for the reload); in Unreal `/Game/Shamble/Audio` |
| Map 01 | Layout traced from Mustafa's sketch: the project's `docs\Claude outputs\Map01` (`Map01_Layout.json` copied here to `unreal-project/Claude outputs/Map01/`); in Unreal `/Game/Shamble/Maps/Lvl_Map01_Blockout` |
| Damage set | Stage 1: `D:\ChetGTP\outputs\Environment\Quarter_Damage_Blockout`. Stage 2 goes to `Quarter_Damage`, which exists (seen 15 December, 01:15; not checked) |
| Roof proofs | `Quarter_UE\Textures\T_Kit_QuarterRoof_ProofA.png` and `_ProofB.png`; in Unreal `/Game/Shamble/Proofs/Roof`. Proof A was applied on 14 December, 16:04, so these can go |
| The Unreal Assistant's handover | `docs/HANDOFF.md` in the project. Its `docs\Claude outputs` holds a copy of this file from 00:41 |
| Design level, the Gym | `/Game/Shamble/Maps/Lvl_Design_01`. The sound range is on its east edge; the ground kit's display is west of its floor, around (−9200, 0) |
| Menu | `/Game/Shamble/UI/Menu`; quality levels in `Config/DefaultScalability.ini` |
| Game systems | `/Game/Shamble/Core`: `Vision`, `SeeThrough`, `AimLine`, `Audio`, `HarvesterSpot` |
| Proofs in Unreal | `/Game/Shamble/Proofs`: `Brick` (with `Brick/Variety`), `Foliage`, `Roof` |
| Astra's placement guides | The project's `docs/Placement_Guides` (balconies, bricks, decals, the townhouse); the Markdown ones are copied to `unreal-project/Placement_Guides/` |

## Where each track stands

- **19 December, after the walk:** the order of work is the walk's task list on top of `OPEN.md`, and 27 questions were answered that day (`QUESTIONS.md`). The bullets below are older; where they differ from that list or from `STATE.md`, those two are right.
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

- Astra, written 19 December, 20:20: her next performance pass (`2026-12-19_astra_performance-next-pass.md`), the answer to her investigation, in place of Mustafa's draft "go ahead with items 1, 2 and 3". It names what he approves by content (the shutdown failure; ownership, ticks and the see-through; the animation data and the movement investigation), hands Candidate C to that chat, and runs in three stages in an isolated copy. Stage 1: a measurement that can show 1 ms (60 s of warm-up, 180 s measured, five interleaved pairs, and two new scenes: 48 running in the carry, and 12 on screen with 36 off). Stage 2: the candidate scored again, and the see-through's 418 material calls cut down with the same result. Stage 3: movement and animation measured by role, with only invisible changes going in. It asks for the hand-over as a change list per Blueprint, because the TYPE-69 and Run 14 change the same files. Three things in it are the advisor's proposals in Mustafa's voice: the candidate moving chats, the 12, and 90 minutes for the shutdown failure.
- Unreal Assistant, written 16 December: the Leaper's Part 3 go, the gym pass and the vision change (Q32), with their paths updated at 16:30 for the new doc folders. None of them is in the reports of 17 December. The gym pass came back on 18 December (saved 21:45, reported): see `STATE.md`. The AMK-9 pass (15:50) and the link fix after the folder move are done.
- Unreal Assistant, written 18 December, 18:30 by a project thread, not by the advisor chat: the camera's turn limit at the gun (done 19:23, reported) and the Leaper gunner's pose in two parts (Part A done 18:40, reported; the go for Part B is written and waits for Mustafa's look at the pose).
- Astra, written 18 December, 19:35 by a project thread: the Imperial soldier's blockout, second pass (shape fixes and a comic preview, then stop). Next after it: final shapes with a paint proof on the helmet, one shoulder pad and the chest. Since 20:25 its first two lines point at the copies on GitHub, because that chat runs in the cloud.
- Astra, written 18 December, 20:25 by a project thread: a starter for her cloud chats, the cloud version of "Open a new chat" in her handover `README.md`. It names the copies on GitHub (`ART_DIRECTION.md`, `astra/`, `.agents/skills/`) instead of `D:\` and asks for the date of the copies read. Not tried yet; it works once those copies are on `main`.
- Unreal Assistant, written 18 December, 22:05 by a project thread: reword the rules in the project's docs that steer it, as plain sentences with their reason. Text only, about 20 minutes. Game rules and measured facts stay word for word, and so do the saved prompts and the old change-log entries. It reports a before-and-after table and the rules it left alone.
- Unreal Assistant, written 18 December, 22:13 by a project thread: why the soldier and his rifle look soft in Mustafa's Play view, and why the dark band under the rifle is as thick as the rifle. Part A reads out what the Play view renders at and tests one cause at a time (the render size, the temporal pass, the ink before or after it, the texture mips), changing nothing. Part B shows versions behind switches. It leaves the soldier's own 3 px line, the other stencils and the project-wide settings as they are. Mustafa attaches his two screenshots and the mock-up when he sends it.
- Unreal Assistant, written 19 December, 01:10 by a project thread and updated at 16:05 with the walk's answers, **sent 19 December, about 17:32** (the project's `docs/prompts` holds it since then): the Imperial soldier into the project. Step 0 runs Astra's export script for the four FBX; Part A imports him onto the shared skeleton and builds his material, with the four maps capped at 2048; Part B makes a test pawn (a child of the soldier, the level's default pawn unchanged) and measures every animation the conscript has for armour crossings, the fade, the detail levels and the cost. He keeps the conscript's capsule and hit heights, and the prompt asks where his head sits against the conscript's. Task 1 of the walk's list.
- Unreal Assistant, written 19 December, 16:07: shots, project-wide. Part A adds a trace channel for shots, moves every bullet trace to it and proves nothing else changed, then lets the Leaper's legs and the gunner's shield stop shots without blocking sight, and lists where shot and sight could differ. Part B makes a hidden enemy's tracer and hit mark show again. One project setting changes. Task 2.
- Unreal Assistant, written 19 December, 18:48: the starter for a fresh chat (`2026-12-19_unreal-assistant_fresh-chat-starter.md`). Mustafa goes back to Opus 5.5 that evening. The starter is reading only: the guardrail line, the project's `docs/README.md`, the whole `docs/HANDOFF.md`, the change log down to 17 December, how to measure, the folders, and the Imperial soldier's write-up as the standard for a report; then the chat says what it understood and what it can do, and waits for the task.
- Unreal Assistant, version 3 of the TYPE-69 prompt, 19 December, 18:50, from Mustafa's two screenshots of his spray tool: the numbers in radians (the hip at 0.100), the spread worked out step by step as the tool does it, the tool's table by distance as the numbers to match, a section on what the guardrail means for a weapon (nothing ticks for the spread, one random stream, a limit on the shot sound, eight firing at once), a test soldier `TYPE69_Test`, one check of the hold on the Imperial soldier, and the weapon hiding with its holder. It no longer waits for task 2. The entry below describes versions 1 and 2.
- Unreal Assistant, written 19 December, 01:11 and updated at 16:06: the TYPE-69 into the project. Step 0 exports the four FBX from Astra's Blender file, because her folder has none; Part A imports it on the AMK-9's pattern, checks which side the magazine lands on, fits the hold, and switches run B on while it is held, without editing Astra's component; Part B makes it fire with the Testlines numbers as named values (0.072 s, 8 damage, 36 rounds, the spread, damage falling from 15 m to 35 m, range 55 m) and one sound per round. Task 3; it expects the shot channel of task 2.
- Astra, written 19 December, 16:07: install Run 14. Stage 1 compares the installed files with what she delivered for Run 12 and names what Run 14 replaces, then waits for Mustafa's go; stage 2 installs and checks. It also asks what her component needs so the game can switch between A and B during a run and place a weapon other than the AMK-9. Task 4.
- Astra: the damage set, stage 2 (14 December, about 15:30).
- Unreal Assistant: the bookkeeping prompt that saves its older prompts word for word (15 December), if sent.

Back on 19 December, 20:20, read on the PC: Astra's investigation finished at 19:37 (the standards file, `Findings.md`, `Evidence.md`), and a second Astra chat, the street set's, built the ownership fix as Candidate C by 20:05 on Mustafa's prompts of 19:15, 19:28 and 19:55, with the live project untouched. Mustafa brought the first report at 20:03 with a draft answer. What a check of both found is in `STATE.md` under "Tools": the runs are too short and too noisy to show 1 ms, the realistic packaged numbers are the ones ruled out by an exit code, and the two reports number the same decisions differently. When a report of hers comes with a list to approve, read the standards file and the newest folder under `D:\ChetGTP\outputs\Performance` first, and the table on top of her notes (`astra/README.md`), which lists each chat's latest work: that evening another chat had already built item 1.

Back on 19 December, 19:23, read on the PC from the prompts the project saved: Mustafa has Astra on the 48-player cost. At 18:48 he asked her for a profiling pass in a disposable copy of the project (her ground-kit check had shown a game thread of 14.77 ms median and 17.68 ms at the 95th percentile with 48 standing soldiers in the editor), a phased plan, a go/no-go list and the standards file, with nothing changed in the live project. At 19:15 he gave her the guardrail and wrote: "Go ahead and investigate the 48-player game-thread bottleneck, optimize it for a stable 60 FPS without compromising any of the approved visuals." That overlaps the walk's task 14, and her fixes would touch the soldier's Blueprint and the rifle, which the TYPE-69 task also touches: run the two one after the other. At 18:58 he also sent her the Run 14 install (task 4), without the guardrail line.

Back on 19 December, 16:38, read on the PC at 17:37 from the project's change log: Astra's second pass on the ground kit, on Mustafa's prompts of 16:01 and 16:05. It added `L_GroundIntegration_Test` with a Landscape, paired virtual textures, rain collection, road and kerb splines, two PCG graphs and six Blueprints, moved 28 Gym actors off the proof content, and archived the levels `L_Ground_Day` and `L_Ground_Dusk` outside the project. Her write-up, with a performance page: the project's `docs/Astra/Placement_Guides/GroundEdge/Pass2`. Not read whole here.

Back on 19 December, 15:55, read on the PC at 16:00: Astra installed the ground kit in the live project on Mustafa's prompt of 15:32 (114 assets, four levels, a display in the Gym). His walk that day answered 27 questions; the task list that came out of it is on top of `OPEN.md`.

Back on the night to 19 December, read on the PC: Astra's animation chat installed the conscript's Run 12 in the live project (23:19) and made the proofs Run 13 and Run 14; her cloud chat finished the Imperial soldier; the TYPE-69 is at revision 02 and the ground kit at revision 02. From the project's change log: the Leaper's Part 3 (18 December, 15:47) and the vision change (20:35) are done. `STATE.md` has each.

Back on 18 December, 22:03: Astra's animation chat wrote the third skill, `animation-tech-artist` (prompt of 21:45). It is copied to `.agents/skills/` here; what it holds and what it leaves open is in that folder's `README.md`.

Everything else prompted up to 16 December is done: see the project's `docs/CHANGELOG.md`. On 17 December Mustafa ran a review and fixes with the Unreal Assistant without a prompt from this chat.

## Other prompts that will be needed

- **First: tasks 5 to 16 of the walk's list** on top of `OPEN.md`, one at a time, in that order, each after the report of the one before. Mustafa asked for them that way on 19 December.
- **Buy terminal** (Unreal Assistant): the loop's first slice, with the browser game's rules and numbers: start money, buying a unit, losing the unit on death while the money stays. The spawn moves inside a barracks.
- **Brick variety rollout** (Astra, then the Unreal Assistant), once Mustafa picks the route. The advisor's advice: one clean atlas with a mortar slider and the mark decals, rather than a full 8K copy per look, and raised bricks that follow their wall and drop with the see-through.
- **See-through for every house** (Unreal Assistant): House A and new houses into `Houses`, wall-mounted pieces dropping with their wall, a slab with an opening and real stairs.
- **The menu's follow-up** (Unreal Assistant), after Q56 and Q57: the texture route and the detail levels for a shipped game.
- **Colour per building** (Unreal Assistant) and **the plinth** (Astra).
- **Damage set in Unreal** (Unreal Assistant), after checking Astra's stage 2.
- **Rifle, next step** (Unreal Assistant): the eight-direction walk and jog set from `/Game/Characters/Mannequins/Anims/Rifle`, the front hand on the fore-end, the barrel following the target sideways.
- **Vehicle health** (Unreal Assistant): health for every vehicle, the driver dying with his vehicle, the Leaper between the Hornet and the Hammer (Q45).
- **Later:** the headshot replay panels (Q35), the teammates' green outline, harvester chip-in from anywhere with the loop (Q39).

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
