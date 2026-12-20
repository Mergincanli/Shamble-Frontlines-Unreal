# Handover for the advisor chat

Written Monday 14 December 2026, 00:50 (Amsterdam time), by the advisor chat that ran from 13 December, for the chat that takes over. Updated 18 December 2026, 00:11, and on the evening of 18 December, the night to 19 December and 19 December, 16:11, 17:44, 18:53, 19:25 (after the walk of that day) and 20:20, and 20 December, 02:05, 14:23, 15:38, 19:18 and 20:14, by a project thread in the advisor's role (the lines dated those days).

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
| Unreal Assistant (Claude Code inside the editor, on Opus 5.5 since 14 December; on 17 December on Fable 5.2; "Claude Fable" in Mustafa's prompts of 20 December is this tool on Fable 5.2) | Everything inside Unreal | Start with "Read docs/README.md first, then docs/HANDOFF.md", then the docs the task needs |
| Voice brainstorm chat | Talks open questions through with Mustafa, on his walks | It reads `lateststatus.md` and `QUESTIONS.md` from this repo. He brings back a file `Walk_answers_DATE.md` with the answers, a block to paste for the advisor (whom he calls Fable) and a task list (19 and 20 December) |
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
| Astra's rules | `ART_DIRECTION.md` here, on `main`, is the master since 19 December (Q66); on the PC `D:\ChetGTP\outputs\AGENTS.md`. They matched on 19 December, 20:20, and still did on 20 December at 00:46 and 14:06 (the PC's file of 19:37, with her new section on performance) |
| Astra's handover notes | `D:\ChetGTP\outputs\Docs` since 19 December (`README.md`, `ART_NOTES.md`, `WORKFLOW.md`, `Characters\Imperial_Soldier.md`, and since that night `Environment\` with the guides for the district kits and the viaduct, and `Performance\GT48_Optimization.md`, and since 20 December `Optimization\` with the guides of her performance pass; before that in its subfolder `Blender Modeler V1`); her chats on the PC change them almost daily. Copy of 20 December here in `astra/`, read at 14:06 and 14:17 from the PC's files of 13:58 and 14:10 |
| The asset library | `D:\ChetGTP\outputs`, Mustafa's main local place for game assets before they go into Unreal (19 December): `Character\<faction>\<unit>`, `Vehicles\<faction>\<vehicle>`, `Weapons`, `Environment`, `Sounds`, `Docs`, `_archive` |
| Conscript and his runs | `D:\ChetGTP\outputs\Character\The Soviets\Conscript` (the model; since 20 December one current source in `Current`, with the earlier run folders retired after Run 20's install, by the account of Astra's animation skill; at 14:10 that day there were still `Run_01` to `Run_20`, and `Storage` with the packed old captures and `Replay.ps1` to restore them); in Unreal `/Game/Shamble/Characters/Soviets/Conscript`, the installed runs in its `Run` folder (Run 16 since 19 December, 21:55; Run 20 since 20 December, by the skill's account) |
| Imperial soldier | `D:\ChetGTP\outputs\Character\The Empire\Imperial Soldier` (start with `README.md` and `Unreal\Unreal.md`); in the project since 19 December, 18:40: `/Game/Shamble/Characters/Empire/ImperialSoldier`, with the write-up in the project's `docs/Characters/Empire/IMPERIAL_SOLDIER.md` |
| TYPE-69 (the SMG) | `D:\ChetGTP\outputs\Weapons\TYPE-69` (`HANDOFF.md`, and the four FBX in `FBX` since 19 December); its sounds in `D:\ChetGTP\outputs\Sounds\SMG_80ms_100ms`. In the project since 19 December: `/Game/Shamble/Weapons/TYPE69` and `/Game/Shamble/Audio/Weapons/TYPE69`, a test soldier `TYPE69_Test` in the Gym, and the write-up in the project's `docs\weapons\WEAPON_TYPE69.md`, copied here as `unreal-project/WEAPON_TYPE69.md` |
| Ground and verge kit | `D:\ChetGTP\outputs\Environment\GroundEdge` (`README.md`, `Review.html`, its own proof project in `UE59`). In the game's project since 19 December, 15:55, installed by Astra: `/Game/Shamble/Level-Kit/Props/GroundEdge`, the levels `L_Ground_Day`, `L_Ground_Dusk`, `Lvl_GroundEdge_Landscape` and `Lvl_GroundEdge_Tools`, and a display in the Gym. Her write-up: the project's `docs/Astra/Placement_Guides/GroundEdge/GroundEdge.md` |
| Performance for 48 players | The standards: `docs\PERFORMANCE_AND_UE59_STANDARDS.md` in the project, copied here. The investigation's evidence: `D:\ChetGTP\outputs\Performance\UE59_48\2026-12-19` (`Findings.md`, `Evidence.md`, `Review.html`, traces, scripts). The ownership fix: `D:\ChetGTP\outputs\Performance\GT48` (the trial as Candidate C in `Report.md`, with `host.txt` for the power plan and the GPU clock of each run; the install of 19 December, 21:32 in `Installation\Report.md`, with the rollback archive `Installation\_archive\Before_install.zip`; the isolated copies are retired), and her guide `Docs\Performance\GT48_Optimization.md`, copied here as `astra/Performance/GT48_Optimization.md`. Stage 1 of her next pass (20 December): `D:\ChetGTP\outputs\Performance\Stage1_2026-12-20` (`Report.md`, `Tails.md` for the slow frames, `Fault\README.md` for the shutdown failure, `Review.html`), with her guides in `Docs\Optimization`, copied here as `astra/Optimization/` |
| Gründerzeit kit, GründerStreet set and railway kit | Since 20 December one library, `D:\ChetGTP\outputs\Environment\Gruenderzeit` with `Building`, `Street` and `Viaduct` (each with `Review.html` and `AUDIT.md`) and the assembled district in `District`, an `index.html` on top; the old folder names `GruenderStreet`, `ViaductInd` and `GruenderDistrict` lead there as hidden links. In the project since the night of 19 to 20 December: the pieces in `/Game/Shamble/Level-Kit/Structures/Gruenderzeit`, `Level-Kit/Props/GruenderStreet` and `Level-Kit/Structures/Viaduct`, nine example levels in `/Game/Shamble/Maps` (`L_Viaduct_...` and `L_Gruender_District...`, the ninth `L_Gruender_District_Klinker_Dusk` since 20 December, 01:05). Her guides: `Docs\Environment\`, copied here to `astra/Environment/`; her install reports: the project's `docs/Astra/Placement_Guides/Viaduct` and `GruenderDistrict` |
| Allies' flag and insignia | `D:\ChetGTP\outputs\Insignia\Allies\V01` (`README.md`), from a new Astra chat for logos, decals and effects (19 December); version 1, for review, not in Unreal |
| Astra's skills | `D:\ChetGTP\outputs\.agents\skills`: three since 18 December (units, the world, character animation). Copy in `.agents/skills/` at the top of this repo; its `README.md` has the date of each. The animation skill was upgraded on 20 December (copied from a zip Mustafa sent) |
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

- **20 December, evening:** Mustafa's second walk (a voice session, wrapped up at 19:50) put a new task list of eight in front of the old one, on top of `OPEN.md`: the weapon parent, shots, the damage table, crouch, two small tweaks, one showcase level, Map 01's ground, the tier swap. The Peacekeeper and the SP-70 are in the project since 19:26, so all three soldiers and all three Tier 1 guns exist. Prompt 1 is with him since 20:00; write the next one when its report comes (`lateststatus.md`, "The walk of 20 December, and that evening's installs").
- **20 December:** the TYPE-69, the ownership fix, Run 16 and the railway and district kits are in the live project since the night before (`lateststatus.md` has the night in six points). Since then: the district at dusk in Klinker as a ninth example level, Runs 19 and 20 for review, Stage 1 of the performance pass, and Astra's files tidied on the PC (`lateststatus.md`, "20 December, until about 14:10"). In the afternoon her animation chat upgraded its skill, which reports Run 20 installed and the run folders retired (`lateststatus.md`, "20 December, afternoon"; not checked on the PC).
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

- Whether the weapon-parent prompt of 20 December, 20:00 went out, and whether a Lore check-in came before it. The prompt tells the Unreal Assistant that one did.
- The Testlines' shotgun numbers: the prompt's numbers are the advisor's starting points (Q102).
- Whether he has looked at the large viaduct arches (in the game since 18:53; that job's two backup zips wait for his look).
- Whether a Lore check-in followed the night's installs. Astra's log has one on 19 December before Run 16 (about 21:36); Run 16, the railway and district kits, the district at dusk in Klinker and Run 20 came after it. A save on 17 December showed Lore's Check Out window, so Lore is connected in the editor.
- Whether the Stage 2 prompt of 20 December went out to Astra, and with which power mode.
- What the first three fixes of 17 December were: the Unreal Assistant's review before the four reported ones (the project's `CHANGELOG.md` has them).
- Whether the three Leaper lane walls deleted on 16 December at 14:46 were kept or restored. The Gym had nothing unsaved on 17 December.
- What came back from the Leaper's second pass in Blender beyond what the package shows, and what Astra's damage set stage 2 (`Quarter_Damage`) holds.
- Whether the Unreal Assistant's bookkeeping prompt of 15 December (save the prompts already sent) went out. Astra's did: she saved her prompts of 14 and 15 December on 15 December, 13:53.

## Prompts given, results not back yet

- The Unreal Assistant on Fable, **given to Mustafa on 20 December, 20:00** by the consulting thread (`2026-12-20_unreal-assistant_weapon-parent-sp70.md` in that thread's shared files; first written at 19:15, rewritten after the walk): one parent class for all weapons, then the shotgun's gun logic, which his prompt of 18:32 left to Claude on Fable. Task 1 of the walk of 20 December; Q88 is answered ("definitely"). Three stages, with a stop and a report after each; he says go for the next. It asks the Unreal Assistant to save the prompt word for word in the project's `docs/prompts`. Whether it went out is not known here.
  - **It builds on Astra's install of 19:26,** which changed `BP_ThirdPersonCharacter`, `ABP_Soldier_Rifle`, `BPC_ConscriptRun` and `BPC_Vision`. Her holds read the weapon's `Mesh`, `ShotTarget`, `bHasShotTarget`, the aim pitch, `GetShotLine`, the local input and HUD handling and the attachment to the right hand; the prompt keeps each of them under the same name on the parent. It tells the Unreal Assistant that the project was checked in to Lore first, so the check-in is Mustafa's step before he pastes it.
  - **Stage 1, one parent, same behaviour** (about 2.5 hours): first a list of every Blueprint that reads `Weapon`, `ServiceWeapon` or `ServiceRifle` or casts to a weapon class. Then `BP_WeaponBase` with one copy of the shared parts and functions, the three weapons as its children at their old names and paths, **Shoot** split into deciding and showing (no replication), `Weapon` and `ServiceWeapon` typed to the parent with `ServiceRifle` and the cast gone, input from the soldier for all three, the vehicles and the knock-down working for any weapon, and the fallback in `BP_AimLine` gone. It leaves `ABP_Soldier_Rifle`, `BPC_ConscriptRun` (in both, one reference's type at most), `BPC_Vision`, the three data assets, post-process, lighting, the camera, project settings and `ShotChannel` (Visibility) as they are, with no C++, plugin or new input action. Checked before and after: a dump of the class defaults, the AMK-9's reload check, the TYPE-69's timing and spread, Astra's checks, the mesh and the carry per weapon on a running conscript, the holds, a hidden enemy's weapon, the tick list and the count of readouts and bars, the three displays under `Museum/SP70`, and, new, a TYPE-69 holder and an SP-70 holder in the Hornet and knocked down.
  - **Stage 2, one table, enums and slots** (about 90 minutes, on his go): one data table with a row per weapon, shown field by field against the three data assets, which stay in the project unused as the way back. Enums for the fire mode and the damage type, the second with one value for now (normal bullets), which the damage table of task 3 builds on. Slots on the parent for the model, the muzzle flash, the tracer and the shot sound. A caution in it: the table needs a user-defined struct, and changing one later has been known to reset values, so the fields are settled first and the rows read back after every change.
  - **Stage 3, the SP-70** (about 90 minutes, on his go): pellets in an even sideways fan with a little jitter from the one `SpreadStream`, one wall check, one trace per pellet, the damage summed per target, tracers made once and reused, one sound per shell, fire only while aiming, automatic at the pump time to start, a shell-by-shell reload with an event per shell, `FireStopsReload` on and the active reload off. Measured as tables: 200 shots per distance at 3, 5, 8, 12, 16 and 20 m, beside the same from the fan's geometry.
  - **Its starting numbers are the advisor's,** marked so in the prompt (8 × 13 damage, ±4°, jitter 0.5, full damage to 8 m and a quarter at 20 m, range 25 m, 0.9 s between shells, 6 shells, a reload of 0.4 s to start, 0.5 s a shell and 0.4 s to end). The Testlines' shotgun numbers are not in this repo (Q102).
  - **What it touches for other chats:** it changes the soldier and the rifle, two of the five Blueprints that Astra's performance Stage 2 compares, so her copies have to come from before it. `ShotChannel` moves into the parent, so the shots prompt (task 2) then changes one place: write it on Stage 1's report.
- Astra's chat Blender Modeler V2, written 20 December, 15:58 by the consulting thread, on Mustafa's request of 15:54 (`2026-12-20_astra_environment-zips.md` in that thread's shared files): send 22 old backup and package zips in `outputs\Environment` to the Recycle Bin, 1,548,503,564 bytes if all go (four exact copies of loose files, nine older Townhouse backups, four flora packages with replaced plants, five older brick and foliage proof backups), each named with its size; fix eleven guide lines that link to them, and make the two flora guides send the reader to `Flower_Rollout`; a cleanup note and a line in her handover. `Quarter_UE_PreTornPlaster_20261214.zip` and the ground kit's zips stay. **Sent that afternoon with a paragraph of Mustafa's own on top (the vegetation audit and one vegetation folder), and came back at 16:51,** pasted by him: 19 of the 22 zips went to the Recycle Bin, 1,447,139,831 bytes, three stayed because workshop tools still read them, and the chat also audited the vegetation against the game and built `Environment\Vegetation` with a catalogue (`STATE.md` under "Astra's setup").
- Astra, written 20 December, 14:23: Stage 2 of her performance pass (`2026-12-20_astra_performance-stage-2.md`), for the investigation chat after its Stage 1 report. It takes the place of the correction of 02:04, which did not go out with the first prompt. Stage 2 scores what is live: two fresh copies of the live project, one as it is and one with the five Blueprints from `Before_install.zip`, so they differ only by the ownership fix; Stage 1's method (five interleaved pairs, 60 s warm-up and 180 s measured, `-mimalloc` on both sides), one pair at 2560 × 1440, and a scene where some soldiers hold the TYPE-69. The rest of the old Stage 2 stands. The power mode stays as in Stage 1 (mains, Balanced): that is the advisor's proposal in Mustafa's voice, because her report left it to him.
- Astra, written 20 December, 02:04 (**not sent, and replaced by the Stage 2 prompt above**): the correction to her next performance pass (`2026-12-20_astra_performance-next-pass-update.md`), because the ownership fix went into the live project at 21:32 on Mustafa's own prompts to the street-set chat. It tells her the fix is installed, merged with the TYPE-69's support (read `GT48\Installation\Report.md` and `Docs\Performance\GT48_Optimization.md`), that the live project also holds the TYPE-69, Run 16 and eight example levels of the district kits, and that stage 2 scores the installed version against the state before it (the rollback archive), in a fresh isolated copy, with both weapons. Everything else in the prompt of 20:20 stands. It goes after that prompt, or with it if that one has not gone out.
- Astra, written 19 December, 20:20 (**sent 20 December, about 11:53,** without the correction; the project's `docs/prompts` holds it as `2026-12-20_astra_48p_measurement.md`, with his line to write her docs in `D:\ChetGTP\outputs\Docs\Optimization`; Stage 1 came back at 13:11, see `STATE.md` under "Tools"): her next performance pass (`2026-12-19_astra_performance-next-pass.md`), the answer to her investigation, in place of Mustafa's draft "go ahead with items 1, 2 and 3". It names what he approves by content (the shutdown failure; ownership, ticks and the see-through; the animation data and the movement investigation), hands Candidate C to that chat, and runs in three stages in an isolated copy. Stage 1: a measurement that can show 1 ms (60 s of warm-up, 180 s measured, five interleaved pairs, and two new scenes: 48 running in the carry, and 12 on screen with 36 off). Stage 2: the candidate scored again, and the see-through's 418 material calls cut down with the same result. Stage 3: movement and animation measured by role, with only invisible changes going in. It asks for the hand-over as a change list per Blueprint, because the TYPE-69 and Run 14 change the same files. Three things in it are the advisor's proposals in Mustafa's voice: the candidate moving chats, the 12, and 90 minutes for the shutdown failure.
- Unreal Assistant, written 16 December: the Leaper's Part 3 go, the gym pass and the vision change (Q32), with their paths updated at 16:30 for the new doc folders. None of them is in the reports of 17 December. The gym pass came back on 18 December (saved 21:45, reported): see `STATE.md`. The AMK-9 pass (15:50) and the link fix after the folder move are done.
- Unreal Assistant, written 18 December, 18:30 by a project thread, not by the advisor chat: the camera's turn limit at the gun (done 19:23, reported) and the Leaper gunner's pose in two parts (Part A done 18:40, reported; the go for Part B is written and waits for Mustafa's look at the pose).
- Astra, written 18 December, 19:35 by a project thread: the Imperial soldier's blockout, second pass (shape fixes and a comic preview, then stop). Next after it: final shapes with a paint proof on the helmet, one shoulder pad and the chest. Since 20:25 its first two lines point at the copies on GitHub, because that chat runs in the cloud.
- Astra, written 18 December, 20:25 by a project thread: a starter for her cloud chats, the cloud version of "Open a new chat" in her handover `README.md`. It names the copies on GitHub (`ART_DIRECTION.md`, `astra/`, `.agents/skills/`) instead of `D:\` and asks for the date of the copies read. Not tried yet; it works once those copies are on `main`.
- Unreal Assistant, written 18 December, 22:05 by a project thread: reword the rules in the project's docs that steer it, as plain sentences with their reason. Text only, about 20 minutes. Game rules and measured facts stay word for word, and so do the saved prompts and the old change-log entries. It reports a before-and-after table and the rules it left alone.
- Unreal Assistant, written 18 December, 22:13 by a project thread: why the soldier and his rifle look soft in Mustafa's Play view, and why the dark band under the rifle is as thick as the rifle. Part A reads out what the Play view renders at and tests one cause at a time (the render size, the temporal pass, the ink before or after it, the texture mips), changing nothing. Part B shows versions behind switches. It leaves the soldier's own 3 px line, the other stencils and the project-wide settings as they are. Mustafa attaches his two screenshots and the mock-up when he sends it.
- Unreal Assistant, written 19 December, 01:10 by a project thread and updated at 16:05 with the walk's answers, **sent 19 December, about 17:32** (the project's `docs/prompts` holds it since then): the Imperial soldier into the project. Step 0 runs Astra's export script for the four FBX; Part A imports him onto the shared skeleton and builds his material, with the four maps capped at 2048; Part B makes a test pawn (a child of the soldier, the level's default pawn unchanged) and measures every animation the conscript has for armour crossings, the fade, the detail levels and the cost. He keeps the conscript's capsule and hit heights, and the prompt asks where his head sits against the conscript's. Task 1 of the walk's list.
- Unreal Assistant, written 19 December, 16:07: shots, project-wide. Part A adds a trace channel for shots, moves every bullet trace to it and proves nothing else changed, then lets the Leaper's legs and the gunner's shield stop shots without blocking sight, and lists where shot and sight could differ. Part B makes a hidden enemy's tracer and hit mark show again. One project setting changes. Task 2.
- Unreal Assistant, written 19 December, 18:48 (**sent;** that chat then did the TYPE-69): the starter for a fresh chat (`2026-12-19_unreal-assistant_fresh-chat-starter.md`). Mustafa goes back to Opus 5.5 that evening. The starter is reading only: the guardrail line, the project's `docs/README.md`, the whole `docs/HANDOFF.md`, the change log down to 17 December, how to measure, the folders, and the Imperial soldier's write-up as the standard for a report; then the chat says what it understood and what it can do, and waits for the task.
- Unreal Assistant, version 3 of the TYPE-69 prompt, 19 December, 18:50 (**came back on 20 December,** pasted by Mustafa at 00:45; `STATE.md` has the result, and the write-up is copied as `unreal-project/WEAPON_TYPE69.md`), from Mustafa's two screenshots of his spray tool: the numbers in radians (the hip at 0.100), the spread worked out step by step as the tool does it, the tool's table by distance as the numbers to match, a section on what the guardrail means for a weapon (nothing ticks for the spread, one random stream, a limit on the shot sound, eight firing at once), a test soldier `TYPE69_Test`, one check of the hold on the Imperial soldier, and the weapon hiding with its holder. It no longer waits for task 2. The entry below describes versions 1 and 2.
- Unreal Assistant, written 19 December, 01:11 and updated at 16:06: the TYPE-69 into the project. Step 0 exports the four FBX from Astra's Blender file, because her folder has none; Part A imports it on the AMK-9's pattern, checks which side the magazine lands on, fits the hold, and switches run B on while it is held, without editing Astra's component; Part B makes it fire with the Testlines numbers as named values (0.072 s, 8 damage, 36 rounds, the spread, damage falling from 15 m to 35 m, range 55 m) and one sound per round. Task 3; it expects the shot channel of task 2.
- Astra, written 19 December, 16:07 (**overtaken:** Run 16 went in instead on 19 December, 21:55): install Run 14. Stage 1 compares the installed files with what she delivered for Run 12 and names what Run 14 replaces, then waits for Mustafa's go; stage 2 installs and checks. It also asks what her component needs so the game can switch between A and B during a run and place a weapon other than the AMK-9. Task 4.
- Astra: the damage set, stage 2 (14 December, about 15:30).
- Unreal Assistant: the bookkeeping prompt that saves its older prompts word for word (15 December), if sent.

Back on 20 December, 15:38, from a zip Mustafa sent at 15:32 with his PC not linked: Astra's animation chat upgraded its skill (files of 15:21) with what Runs 11 to 20 taught it, and he asked for it on GitHub's `main`. The skill reports that Run 20 went into the live game on his request after a rebuild from one current source, and that the conscript's earlier run folders were retired. That is the skill's account; check it on the PC (the project's change log, `Content\Shamble\Characters\Soviets\Conscript\Run` and `Character\The Soviets\Conscript\Current`) at the next refresh.

Back on 20 December, 14:23, read on the PC at 14:06 and 14:17, after Mustafa opened the desktop app again (the link was down from about 01:46): his prompts of that morning went to Astra's chats, not through here. He sent the performance prompt of 19 December, 20:20 at about 11:53, without its correction, and her Stage 1 was back at 13:11; at 13:38 to 14:22 he asked about storage and let her chats clean up, and her chats moved and packed files on the PC while this was read (the Gründerzeit library at about 13:55, the conscript's captures until 14:10). The notes changed twice within twenty minutes. Read the project's `docs/prompts` and the top of its change log first, then her notes' table (`astra/README.md`), and check file times again just before copying.

Back on 20 December, 02:05, read on the PC at 00:46 (it went offline at about 01:46): that evening Mustafa's own prompts to Astra moved faster than the notes here. The ownership fix went into the live project at 21:32 on his prompts of about 20:53 and 21:20 to the street-set chat, Run 16 at 21:55, and the railway and district kits as example levels from 23:51 to 00:39; a new Astra chat made the Allies' first flag. The Unreal Assistant's TYPE-69 report came at 00:45, with clock times after 21:00 that the files contradict. His prompts of that night were read from the project's `docs/prompts` and Astra's `D:\ChetGTP\outputs\Docs\prompts`, and they are the quickest way to his decisions between two of his messages here.

Back on 19 December, 20:20, read on the PC: Astra's investigation finished at 19:37 (the standards file, `Findings.md`, `Evidence.md`), and a second Astra chat, the street set's, built the ownership fix as Candidate C by 20:05 on Mustafa's prompts of 19:15, 19:28 and 19:55, with the live project untouched. Mustafa brought the first report at 20:03 with a draft answer. What a check of both found is in `STATE.md` under "Tools": the runs are too short and too noisy to show 1 ms, the realistic packaged numbers are the ones ruled out by an exit code, and the two reports number the same decisions differently. When a report of hers comes with a list to approve, read the standards file and the newest folder under `D:\ChetGTP\outputs\Performance` first, and the table on top of her notes (`astra/README.md`), which lists each chat's latest work: that evening another chat had already built item 1.

Back on 19 December, 19:23, read on the PC from the prompts the project saved: Mustafa has Astra on the 48-player cost. At 18:48 he asked her for a profiling pass in a disposable copy of the project (her ground-kit check had shown a game thread of 14.77 ms median and 17.68 ms at the 95th percentile with 48 standing soldiers in the editor), a phased plan, a go/no-go list and the standards file, with nothing changed in the live project. At 19:15 he gave her the guardrail and wrote: "Go ahead and investigate the 48-player game-thread bottleneck, optimize it for a stable 60 FPS without compromising any of the approved visuals." That overlaps the walk's task 14, and her fixes would touch the soldier's Blueprint and the rifle, which the TYPE-69 task also touches: run the two one after the other. At 18:58 he also sent her the Run 14 install (task 4), without the guardrail line.

Back on 19 December, 16:38, read on the PC at 17:37 from the project's change log: Astra's second pass on the ground kit, on Mustafa's prompts of 16:01 and 16:05. It added `L_GroundIntegration_Test` with a Landscape, paired virtual textures, rain collection, road and kerb splines, two PCG graphs and six Blueprints, moved 28 Gym actors off the proof content, and archived the levels `L_Ground_Day` and `L_Ground_Dusk` outside the project. Her write-up, with a performance page: the project's `docs/Astra/Placement_Guides/GroundEdge/Pass2`. Not read whole here.

Back on 19 December, 15:55, read on the PC at 16:00: Astra installed the ground kit in the live project on Mustafa's prompt of 15:32 (114 assets, four levels, a display in the Gym). His walk that day answered 27 questions; the task list that came out of it is on top of `OPEN.md`.

Back on the night to 19 December, read on the PC: Astra's animation chat installed the conscript's Run 12 in the live project (23:19) and made the proofs Run 13 and Run 14; her cloud chat finished the Imperial soldier; the TYPE-69 is at revision 02 and the ground kit at revision 02. From the project's change log: the Leaper's Part 3 (18 December, 15:47) and the vision change (20:35) are done. `STATE.md` has each.

Back on 18 December, 22:03: Astra's animation chat wrote the third skill, `animation-tech-artist` (prompt of 21:45). It is copied to `.agents/skills/` here; what it holds and what it leaves open is in that folder's `README.md`.

Everything else prompted up to 16 December is done: see the project's `docs/CHANGELOG.md`. On 17 December Mustafa ran a review and fixes with the Unreal Assistant without a prompt from this chat.

## Other prompts that will be needed

- **First: tasks 2 to 8 of the walk of 20 December** (on top of `OPEN.md`), one at a time, in that order, each after the report of the one before and each marked Claude or Astra: Mustafa asked for them that way in the walk's write-up. Next is shots, project-wide, rewritten on the weapon parent's Stage 1 report (the prompt of 19 December was for one rifle; `ShotChannel` then sits in the parent). Then the damage table (built new: shots use the engine's point damage, and nothing has an armour type), crouch (what is on the PC is in `STATE.md` under the conscript; half speed waits on Q98), the two small tweaks, the one showcase level (Q97; a Lore check-in first), Map 01's ground (from Astra's Landscape material and `Lvl_GroundEdge_Landscape`, with the cost measured first) and the tier swap. **Then tasks 5 to 16 of the walk of 19 December** go on, one at a time, as he asked on 19 December.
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
- A report's own clock can be wrong. The Unreal Assistant's TYPE-69 report put its end at 23:45, while its last save was at 21:04 and Mustafa called it idle at about 21:20. Go by the file times.
- Mustafa's other chats install between two of his messages here. On 19 December a prompt written at 20:20 treated a fix as a candidate, and it was live at 21:32. Before a prompt that names a candidate, an install or a Blueprint, read the newest entries of the project's change log and the newest prompts in its `docs/prompts`.
