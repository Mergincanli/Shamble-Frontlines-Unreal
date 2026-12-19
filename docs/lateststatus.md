# Latest status

**Written: Saturday 19 December 2026, 16:11 (Amsterdam time), with the 48-player guardrail and what happened until then added at 17:44, the Imperial soldier's import and the TYPE-69's new prompt at 18:53, Astra's work on the 48-player cost at 19:25, and her investigation's results with the prompt for her next pass at 20:20.** By Claude, in the advisor's role, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

> **Where this page's facts come from.** The answers of the walk of 19 December come from the write-up Mustafa brought back; the advisor chat did not hear the walk. Astra's install of the ground kit that afternoon was read on the PC at 16:00, from the project's change log and her write-up, and not checked in Play. The work in Unreal of 17 and 18 December comes from the Unreal Assistant's reports as Mustafa pasted them, and from his screenshots; three entries of the project's own change log were read on the PC on 19 December (the Leaper's Part 3, the vision change, Astra's install). What Astra's chats delivered in the night to 19 December was read from her folders on the PC, `D:\ChetGTP\outputs`, and the install of Run 12 was checked against the project's files. This repo's copy of the project docs (`unreal-project/`) is still from 16 December, 12:40, in the old flat layout.

## In short

- **Mustafa's walk of 19 December answered 27 questions and set the order of work.** The task list is on top of `OPEN.md`: the Imperial soldier's import, shots project-wide, the TYPE-69's import, Run 14, the soldier's feel, a Leaper and Hornet pass, and on to teams, an optimization pass and the buy terminal.
- **A rule change:** every faction plays its own soldier. Rifle, SMG and shotgun are kits that every faction gets.
- **The ground kit is in the live project** since 15:55 that day, installed by Astra: 114 assets, four levels of its own and a display in the Gym.
- **The Imperial soldier is in the project** since 18:40 on 19 December, as `BP_ImperialSoldier` with a test copy in `Lvl_Design_01`. Nine points wait for Mustafa (Q84); the first is the detail level at the game camera.
- **Still not in Unreal:** the TYPE-69. It is next, in a fresh Unreal Assistant chat on Opus 5.5, with the numbers of Mustafa's spray tool and ahead of the shots task. Run 12 of the conscript's runs is installed; Run 14 is approved and waits for Astra's install.
- **Four prompts are written for the first four tasks,** two more from 18 December wait, and tasks 5 to 16 get theirs one at a time. Task 1, the Imperial soldier's import, was sent at about 17:32.
- **A guardrail for every building chat** (17:36): 48 networked players, the budgets, no quiet trade of an approved look, and the standards kept up to date. It is `PERFORMANCE_GUARDRAIL.md`, with one line to paste at the start of a fresh chat. The standards file it names exists since 19:37 (Astra) and is copied here as `PERFORMANCE_AND_UE59_STANDARDS.md`; its budgets are her proposals, not signed by Mustafa. A copy of the guardrail page is in the project's `docs` folder on the PC.
- **48 players, measured** (Astra, the evening of 19 December; one player and 47 copies on one laptop): in the packaged build the game thread is at about 10 to 13 ms with 48 moving soldiers, against her proposed 9 ms; the editor shows 17 to 26 ms. Movement and animation are the two big costs. The fix for the local player's parts running on every soldier exists as "Candidate C" in an isolated copy (about 1.1 ms saved, no visible change in her checks) and stays out of the live project on Mustafa's word. Walking into House B costs a frame of about 37 ms, from the see-through's material swap.
- **The advisor's check of it:** her runs last a few seconds on a laptop in the Balanced power plan, and the same build measured 8.4 and 11.8 ms, so a change of 1 ms can't be shown yet. The realistic packaged runs are the ones ruled out by a failed exit. The three items Mustafa means to approve do not reach 60 FPS by themselves. The prompt for her next pass is written and starts with the measuring. Three questions for Mustafa: Q85, Q86 and Q87.
- **Two more kits from Astra,** approved in isolation and not installed: the Gründerzeit building kit and the GründerStreet street set.
- **Open for Mustafa:** the Hornet's dip (Q34), how far the sounds carry (Q55) and the wall join (Q67) at the PC; the rest of the TYPE-69's numbers (Q72); and six new questions, of which the ground kit (Q80) and the Allies' soldier (Q77) come first. Since that evening also Q85 to Q87, on performance.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules, and it takes over the browser game's loop and numbers.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Designs levels and tunes in Unreal, and makes every decision. |
| Unreal Assistant | Work inside Unreal, on Opus 5.5 and, since 17 December, Fable 5.2. It writes every task up in the project's `docs` and saves every prompt it gets in `docs/prompts`. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing, animation and audits, with three skills. Some of her chats run on the PC and some in the cloud; the cloud ones read her rules, notes and skills from this repo. It also installs its work in Unreal and writes its own change-log entries; its prompts are kept in the project's `docs/Astra/prompts`. |
| Nano Banana (Gemini) | Concept art. |
| Advisor chat | Reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. On 18 December a project thread did this job and could read the PC's folders. |
| Voice chat | Talks open questions through with Mustafa and writes the session notes. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works; since 18 Dec a turn limit any gun seat can use | A starting turn per base (decided 19 Dec, task 12); the turn limit on the Hornet too (decided, task 6) |
| Comic look | Works. In Mustafa's Play view the soldier and rifle look soft, and the line under the rifle is as thick as the rifle | The crispness prompt: find the cause, show versions, he picks |
| Vision rule | Works; the shade stays a debug view (B); since 17 Dec no flash of hidden enemies; since 18 Dec a lower building in between hides an enemy on a roof | An unseen enemy's shots show again, and shots get their own trace channel (decided 19 Dec; prompt written, task 2); teammates' green outline |
| Seeing inside | Works in House B; three inner-wall faults fixed, about 1.0 ms a frame (17 Dec) | Every house; things on walls; real stairs |
| Rifle | One round, active reload with a bar, 130 m reach, sound | The reload stays as built until playtests (19 Dec); a thinner line underneath; more rifles wanted |
| Conscript's animation | Astra's two rifle runs are in the live game since 18 Dec, 23:19 (Run 12): A with two hands, B a low one-hand carry, on a fitted second mesh, for standing, running forward and stopping. Run 13 (turns) and Run 14 (B's stop) are proofs | Astra installs Run 14 (decided 19 Dec; prompt written, task 4). Then the soldier's feel: a turn speed while aiming, a smooth aim height, crouch, and B in bursts (task 5) |
| Hornet | Drives, aims, fires; its look passes; E through the soldier; the gun's reach view (18 Dec) | Mustafa picks the dip in the reach view (Q34); the camera's turn limit, always on while driving (task 6) |
| Leaper | Walks on its own legs; Part 3 built on 18 Dec (two seats, the gun, the leap, the knock-down); the gunner's camera limit; the gunner's pose, Part A | One pass (task 6): the re-import with root scale 1, slower steps and slower on rubble, a leap icon, the gunner's pose Part B. A punchier landing from Astra (task 7) |
| Imperial soldier | In the project since 19 Dec, 18:40: `BP_ImperialSoldier`, a child of the soldier's Blueprint, with 2048 textures, the conscript's capsule and the shared animations; a test copy stands in `Lvl_Design_01`. The game camera draws LOD2, where his left hand sits 8 cm inside the chest armour | Mustafa's nine points (Q84): LOD1 or LOD2 at the game camera; the apron and the landing go to Astra |
| TYPE-69 (SMG) | Finished in Blender (18 Dec, revision 02): four detail levels, 88 cm, a side magazine that bends forward; shot sounds at 80 and 100 ms. Not in Unreal; no FBX yet. Its name and its starting numbers are decided (19 Dec) | The import prompt (task 3), after the shots task. Astra moves the magazine and animates a one-hand carry (task 8). The rest of its numbers (Q72) |
| Ground and verges | Astra's first ground kit, revision 02, approved on 19 Dec. In the live project since 19 Dec, 15:55: 114 assets, four levels, a display in the Gym, a Landscape material and spline tools | Mustafa's look; whether her display is the museum he meant, and what Map 01's ground uses (Q80, task 9) |
| Map 01 | Blockout built; Mustafa has started dressing it; a drop-only sound post beside Start_C. Scale and heights stay (19 Dec); the base gets a silo | The optimization pass with 48 soldiers runs here (task 14); the ground (Q80) |
| Menu | Graphics quality; "Reload bar: On / Off" | Textures by device profile and a minimum detail level per mesh (decided 19 Dec, task 11); the check per quality level |
| The Gym | Museum, wall gallery, test houses, vehicle spot, Leaper lane; since 18 Dec the Combos row, the sound range and the gun reach block; since 19 Dec the ground kit's display west of the floor | The wall join (Q67); a sound gym of its own, with the range moved there (task 10) |
| Townhouse kit | Up to date; roof A; balconies; decals | Colour per building (Q25), plinth (Q24) |
| Brick variety | Proofs in Unreal | Pick the rollout route |
| Foliage and flora | Leaf edges as a setting; leaf knots; Urban Flora V2 with petal lines | None |
| Damage set | Stage 2 folder at Astra | Check its report |
| Game loop | Decided: the browser game's loop, in slices; three teams of 16; every faction plays its own soldier, with shared kits (19 Dec) | Teams (task 13), then the buy terminal and the silo (task 15) |
| Astra's rules, notes and skills | On GitHub for her cloud chats: `ART_DIRECTION.md`, `astra/`, `.agents/skills/` (rules and notes copied 19 Dec, 01:01). Since 19 Dec `main` is the master and the PC may be a step ahead; it is: her notes changed at 15:59 and 16:03 | A push when Mustafa says the notes are ready; one line in her rules on the PC (task 17) |
| Project docs | Sorted into topic folders; 631 links checked, none broken (17 Dec). The folders stay, and Astra keeps her own (19 Dec) | Sync this repo's copy |

## The walk of 19 December, and that afternoon

A voice session from 13:48, typed from 15:26, wrapped up at 15:45. Every answer is under its question in `QUESTIONS.md`, and every decision has a line in `DECISIONS.md`.

1. **The night's deliveries are settled.** The Imperial soldier is imported from Astra's folder (no other copy exists), with 2048 textures and the conscript's hitbox. Run 14 goes in. The TYPE-69 keeps its name and starts from the Testlines numbers. The ground kit's revision 02 is approved.
2. **Every faction plays its own soldier:** the conscript, the peacekeeper (a working name; the Allies' soldier does not exist yet) and the Imperial soldier. Rifle, SMG and shotgun are kits for all three.
3. **How the soldier should feel:** a turn speed while aiming, an aim height that glides, crouch, run A as normal and run B in bursts.
4. **Shots:** an unseen enemy's shots show again, and shots get a trace channel of their own before more weapons come in.
5. **Vehicles:** the Hornet gets the camera's turn limit; the Leaper gets one pass (re-import, slower steps, a leap icon, the gunner's pose) and a punchier landing; its driver gets no gun.
6. **Map 01 and the loop:** scale and heights stay; a silo in place of the refinery; a starting turn per base; teams next, then the buy terminal.
7. **Measure before more fitted runs:** an optimization pass with 48 soldiers on Map 01, led by the Unreal Assistant on Fable 5.2.
8. **The menu:** textures through a device profile, detail levels through a minimum per mesh, no C++.
9. **That afternoon, at 15:55, Astra installed the ground kit** in the live project on Mustafa's prompt of 15:32: 114 assets in `Level-Kit/Props/GroundEdge`, the levels `L_Ground_Day`, `L_Ground_Dusk`, `Lvl_GroundEdge_Landscape` and `Lvl_GroundEdge_Tools`, and 141 actors in the Gym west of its floor. By her write-up nothing existing changed. Not in her checks: a shipping cook, replication, navigation, wind, a GPU budget.
10. **At 16:38 Astra finished a second pass on the ground kit** (Mustafa's prompt of 16:05): a test level `L_GroundIntegration_Test` with a Landscape, paired runtime virtual textures, a rain setup, road and kerb splines, two PCG graphs and six Blueprints. Two of the kit's materials changed, 28 Gym actors moved off proof content, and the Day and Dusk levels were archived outside the project. From the project's change log; her write-up was not read here.
11. **At 17:36 Mustafa set the 48-player guardrail** for every chat that designs, builds or imports something. The page is `PERFORMANCE_GUARDRAIL.md`.
12. **One correction from the walk's own tool:** with the Testlines numbers the TYPE-69's spread does not open while the trigger is held; the recovery outruns what a shot adds.

## What came in during the night of 18 to 19 December

Read on the PC on 19 December between 00:56 and 01:15. `STATE.md` has the details.

1. **The conscript's rifle runs** (Astra's animation chat, Runs 11 to 14).
   - **Run 12 is installed in the live project** (23:19, on Mustafa's go). The soldier has a `ConscriptRun` component: Low Carry off is run A (two hands, the stock dipping), on is run B (low, one hand, the body bowed); Original Only gives the old locomotion back. While he stands, runs forward or stops, a fitted second mesh with 443 coat shapes takes over, and one time value moves body, coat and hands together. Aiming, strafing and jumping use the original mesh.
   - Measured by Astra: no coat, sleeve, hand or rifle crossing in 1,884 sampled poses; the earlier blend had the coat in a leg in 113 (A) and 123 (B) frames.
   - **Run 13** (turns, a proof): a boot that slid 30.9 cm in one frame now moves 1.4 cm. Mustafa: "Looks good". **Run 14** (B's straight stop, a proof): 4.19 cm down to 0.03 cm; waits for his review.
   - Not measured: a crowd, network play, a packaged game. The fitted mesh is about 187 MB before cooking and has one detail level. Not checked in to Lore.
2. **The Imperial soldier is finished in Blender** (Astra's cloud chat). Painted, four detail levels (17,994 down to 1,496 triangles), 88 bones on the conscript's rig, four 4096 maps with the faction colour as a mask. The package has an import guide and an export script, and no FBX. He is not in the Unreal project; a note of Astra's says Mustafa reported an implementation by another chat (Q75).
3. **The TYPE-69**, the second weapon, a side-fed SMG (Astra, revision 02). Four detail levels (3,068 down to 508 triangles), 88 cm, the magazine out to the left and bending forward, a grip under the barrel. Mustafa corrected two things in revision 01: it was held upside down, and the magazine bent down. No FBX, socket or Blueprint yet. Shot sounds exist at 80 ms and 100 ms between shots.
4. **Ground and verges** ("GroundEdge", Astra, revision 02). Nine ground surfaces on a 4 m repeat, a three-layer verge that blends by height, kerbs, loose stones, tufts, a 3D crater and three decals, in a proof project of its own. Its standard: kerb +15 cm, pavement +12 cm. Mustafa approved 95% and got his four fixes; the integration is his own prompt.
5. **Astra's library was reordered** (00:50): characters and vehicles sit under their faction, the notes moved from `Docs\Blender Modeler V1` to `Docs`, and her rules name `D:\ChetGTP\outputs` as the main local library. The copies here were refreshed at 01:01; the Imperial soldier's skill additions had been copied at 00:47 by another project thread.
6. **Two prompts written** (01:10): the Imperial soldier into Unreal with every animation the conscript has, and the TYPE-69 into Unreal with placeholder numbers.

## What was done on 18 December

1. **The Leaper's gunner** (decided 18:30, built the same evening, reported).
   - The gunner's seat is in: he sits at the gun, and the turret aims 60° to each side. It runs on the Leaper's own seat functions. The shared seat piece of 17 December is not built.
   - **Camera:** at the gun the camera turns only as far as the gun can. Measured: it stops at −60.0° and +60.0° from the hull's front; 0.024 ms a frame. On foot, in the driver's seat and in the Hornet the camera stays free (Q63). While the hull turns, the camera holds its direction in the world by default; a switch makes it turn with the hull (Q64).
   - **Pose, Part A:** the placeholder that played the rifle's aiming pose is replaced. He sits upright with a hand on each handle. Measured with the gun level: palms 0.00 cm from the grips, knees 92°, back 3.9° from upright, elbows 117° where the pose sheet shows about 90° (Q65). Rough still: open fingers, no breathing, his eye line runs into the drum. Part B (the whole range, getting in and out) waits for Mustafa's look.
2. **The Imperial soldier**, the Empire's tier-one infantry (19:35). Artwork and Astra's first blockout were compared on the front views: the outline matches within 4% of body height except at the neck, the cream is greyer and the skin darker than the artwork. Mustafa's two changes to the artwork: a pad on both shoulders and centre lines on the helmet bowl. A second pass is prompted.
3. **Astra's rules, notes and skills on GitHub** (19:55 to 22:25), read from the PC and copied word for word under a dated note: her rules as `ART_DIRECTION.md`, her three handover notes in `astra/`, her skills in `.agents/skills/` at the top of the repo. One sentence about Mustafa is left out of the unit skill. A starter for her cloud chats is written.
4. **Astra's third skill** (prompted 21:45, written 22:03, copied 22:25): `animation-tech-artist`, written by her animation chat from its ten runs on the conscript. It holds the method in five steps, how to measure a motion, the conscript as a worked example, and 63 findings with who caught each and the rule it led to. It marks what it did not verify: the live animation graph, runtime cloth, other stances.
5. **Rules as plain sentences** (21:55). After Anthropic's article "Rethinking Claude Code best practices", the rules for the AI tools in this repo are written as plain sentences with their reason: three rules in `AGENTS.md`, six lines and a new prompt habit in `HANDOVER.md`, one line in `LOOK.md`, two in `DECISIONS.md`. No rule changed in meaning. Game rules keep their "never". A prompt for the same sweep in the project's own docs is written.
6. **The gym pass** (saved 21:45, reported).
   - **Museum:** the 16 placed leaves are out and the moss clumps moved; the level holds 777 actors.
   - **Combos:** a row of seven labelled joins of kit pieces, positions copied from Astra's placement guide and the house recipes.
   - **The wall join:** the change of shade on the cap comes from the brightness variation per piece: 1.5% on a bare pair, 4.8% with a pilaster, up to 14% elsewhere. Nothing changed; four ways out (Q67).
   - **Sound range:** posts at 15, 30, 60, 90, 130 and 150 m on the Gym's east edge, played with the number keys. Map 01 has a drop-only post.
   - **The Hornet gun's reach view:** green where the gun can hit and red where it can't, with Page Down and Page Up changing the dip for one Play session. 1.1 ms a frame while aiming.
   - Left over: the gun clipping into its mount past about 20° was not looked at, two combos are in no picture, real mouse and keyboard were not tried.
7. **A crisper soldier and rifle** (22:04). On two of Mustafa's screenshots the edges take about 2 px with a grey halo above the head, and the dark band under the rifle is 4 to 8 px on about 5 px of wood. He plays at about 1440p, where the soldier is about 250 px tall; the Unreal Assistant measured at 1080p. The cause is not known. A prompt is written: measure first, then versions behind switches.

## Before that, since 16 December

- **AMK-9 pass** (16 December, checked against its write-up): one round, a Gears-style active reload with a bar, and the shot goes silent at 130 m.
- **Docs sorted** into topic folders (16 December); by 17 December every link resolved again.
- **Review and fixes** (17 December, reported): the Unreal Assistant, on Fable 5.2, reviewed the project and made seven fixes, among them timers set to 0, hidden enemies flashing at a refresh, E going through the soldier only, and the see-through's inner walls. Then it rewrote the docs to match the game as it stands.

## Decided

The full, dated list is in `DECISIONS.md`. New on 19 December, from the walk:

- **The 48-player guardrail** (that evening, after the walk): every chat that designs, builds or imports something for the Unreal project reads `PERFORMANCE_GUARDRAIL.md` and the standards file it names first, and updates the standards when its work changes a measured cost.
- **Every faction plays its own soldier,** with rifle, SMG and shotgun as kits for all. A kit never turns a player into another faction's unit.
- **The Imperial soldier:** imported from Astra's folder, 2048 textures, the conscript's capsule and hit heights, the shared animations.
- **The conscript's runs:** Run 14 goes in. A is the normal run, and B plays in bursts: rising from a crouch, after a vault, under fire. Crouch gets built.
- **The soldier turns at a speed while aiming,** and his aim height glides in about 0.1 s.
- **The TYPE-69:** that name; the Testlines numbers as its start; fire only while aiming; a one-hand carry of its own later, run B until then.
- **Shots always show,** also an unseen enemy's, and shots get their own trace channel.
- **The Hornet gets the camera's turn limit,** always on while driving, as a switch to try.
- **The Leaper:** the gunner's pose and camera stay as built; the leap's numbers stay for now; slower steps and slower on rubble; a leap icon; the re-import with root scale 1; no gun for the driver.
- **Teams next, then the buy terminal.** The base gets a silo; the camera gets a starting turn per base; Map 01 keeps its scale and heights for now.
- **An optimization pass comes before more fitted runs.**
- **A sound gym of its own;** the room's echo later, from a split recording.
- **The menu's routes:** a device profile for textures, a minimum detail level per mesh, no C++.
- **GitHub's `main` is the master for Astra's rules;** Astra keeps her own folder on the PC.
- **The ground kit's revision 02 is approved.**

New on 18 December:

- **The Leaper's gunner** holds his gun as on the pose sheet of 14 December: seated upright, a hand on each rear handle. Only the gun tips; he turns with the turret.
- **At a manned gun the camera turns only as far as the gun can.** On foot the turn stays free.
- **The Imperial soldier** follows its artwork, with a pad on both shoulders and centre lines on the helmet bowl. A blockout is judged on its outline, with a comic preview beside the plain render.
- **Astra's rules, her handover notes and her skills go on GitHub**, so her cloud chats can read them.
- **Astra gets a third skill, for animation.** It is written and copied here.
- **Rules for the AI tools are plain sentences with their reason.** Game rules stay concrete and may say "never".
- **The soldier and his rifle read crisp at the game camera, and the line under the rifle gets thinner.** Read as: for the weapon only, so the soldier's own 3 px line of 14 December stays.

New on 18 and 19 December, read from Mustafa's prompts to Astra:

- **The conscript has two rifle runs**, and Astra may put them into the game once starts and stops hold. Run 13's turns stay.
- **The second weapon is a side-fed SMG**, the TYPE-69: a grip under the barrel, the magazine curving forward only, held with the sights up.
- **The ground kit is approved for 95%**, with a kerb at +15 cm and a pavement at +12 cm.
- **`D:\ChetGTP\outputs` is the main local place for game assets** before Unreal, with shared documentation in its `Docs`.
- **Next into Unreal:** the Imperial soldier and the TYPE-69.

From 16 and 17 December: three teams of 16, the vision shade stays a debug view, and one shared seat system for vehicles.

## Open questions

The full questions are in `QUESTIONS.md`.

- **For the PC, by eye and ear:** Q34 the Hornet's dip; Q55 how far the sounds carry; Q67 the wall join.
- **Answered in part:** Q72 the TYPE-69's spread while the trigger is held, its hip fire, its active reload and its reload sound; Q70 fitted runs for every soldier, after the optimization pass.
- **New from the walk's answers:** Q80 the ground kit after Astra's install; Q77 who the Allies play until the peacekeeper exists; Q79 crouch and what sets off run B; Q78 the shotgun and how a kit shows.
- **Parked:** Q81 the Leaper's tier; Q82 progression.
- **New that evening:** Q84 the Imperial soldier after his import. Q83 is answered: Astra writes the standards file.

## Prompts ready to send

`HANDOVER.md` lists what each one asks for. The first four are tasks 1 to 4 of the walk's list, in that order. Tasks 2, 3 and 4 start with the guardrail line; a fresh building chat gets that line first (`HANDOVER.md` has it).

| For | Prompt | Waits on |
| --- | --- | --- |
| Unreal Assistant | 1. The Imperial soldier: FBX export, import, material, a test pawn and every animation measured (19 Dec, 01:10, updated 16:05) | **Sent at about 17:32;** its report |
| Unreal Assistant | 2. Shots, project-wide: a trace channel for shots, and every shot shows (19 Dec, 16:07) | The TYPE-69 (Mustafa's order of 19 Dec, 18:44) |
| Unreal Assistant | The starter for a fresh chat on Opus 5.5: reading only, then a short report (19 Dec, 18:48) | Nothing; it goes first |
| Unreal Assistant | 3. The TYPE-69, version 3: FBX export, the model and the hold, run B as its carry, firing with the numbers of Mustafa's spray tool and its table by distance to match (19 Dec, 18:50) | The starter's report |
| Astra | 4. Install Run 14 (19 Dec, 16:07). Its first stage only compares, then waits for Mustafa's go | **Sent 19 Dec, 18:58;** her comparison, then his go |
| Unreal Assistant | A crisper soldier and rifle: find the cause, then show versions (18 Dec) | Mustafa attaches his two screenshots and the mock-up |
| Unreal Assistant | The gunner's pose, Part B (18 Dec); it becomes part of task 6 | Task 6 |
| Unreal Assistant | Reword the rules in the project's own docs (18 Dec) | Nothing |
| Astra (cloud) | The starter for a new cloud chat (18 Dec) | Not tried yet |

## To do, in order

The full list, with every task of the walk, is in `OPEN.md`.

0. A Lore check-in: Astra's Run 12 and her ground kit are not checked in, as far as known here.
1. Import the Imperial soldier: done on 19 December, 18:40.
2. Shots, project-wide (prompt written); moved behind task 3 on 19 December.
3. Import the TYPE-69: next, in a fresh chat on Opus 5.5 (the starter, then version 3 of the prompt).
4. Astra installs Run 14 (prompt written).
5. The soldier's feel: turning while aiming, aim height, crouch, the run rule.
6. The Leaper and Hornet pass. 7 and 8 are Astra's: the leap's landing, and the TYPE-69's magazine and carry.
9. The ground kit: what is left after Astra's install (Q80). 10. A sound gym. 11. The graphics menu. 12. The camera's starting turn per base.
13. Teams. 14. The optimization pass on Map 01. 15. The buy terminal, then the silo.

## Risks and known problems

- The 48-player guardrail points at a standards file that Astra is still writing (19 December, 19:23): until it exists, a chat that reads the guardrail has the four rules and no budgets. The game has only been built and played with one player so far.
- Astra's optimization (Mustafa's go of 19 December, 19:15) and the TYPE-69's import would both change the soldier's Blueprint and the rifle. Run them one after the other, or one chat overwrites the other's save.
- By Astra's numbers in Mustafa's prompt of 18:48, 48 standing soldiers already cost 14.77 ms of game thread in the editor, mostly from parts meant for one local player running on every soldier and from the conscript's fitted run mesh. Not checked here.
- The soldier and the rifle look soft in Mustafa's Play view, and the cause is not known. The Unreal Assistant's captures are 1920 x 1080; his view is bigger.
- Since 17 December an unseen enemy's tracer and hit marks are hidden, against the rule of 14 December. Decided on 19 December: back to the rule. The prompt is written (task 2); until it runs, the game still hides them.
- The shared seat system decided on 17 December is not built, as far as the reports show; the Leaper's seats run on the Leaper's own functions.
- The copies of Astra's notes here age within hours: her chats on the PC changed them at least four times on 18 December and again at 00:50 on 19 December, when they also moved folder. Go by the date on top of each copy. Two project threads refreshed copies in the same hour that night.
- The conscript's runs swap in a fitted mesh of about 187 MB with one detail level, and the cost of 48 soldiers is not measured (Q70). The swap back to the original mesh can show on a quick change of stance.
- Not checked in to Lore, as far as known here: Astra's install of Run 12 (two gameplay Blueprints changed; her zip of the old packages is the way back) and her ground kit of 19 December (114 assets, four levels, and 141 actors added to the Gym as external packages).
- The runs act on the conscript's meshes and the AMK-9 only, and the carry is set before Play. The walk's plan asks more of them: B in bursts during a run, and B as the TYPE-69's carry. Astra's install prompt asks what her component needs for that; the soldier's feel task waits for her answer.
- The Imperial soldier and the TYPE-69 have no FBX: each import starts with an export from Blender.
- The Allies have no soldier: the peacekeeper is a working name without a model, and teams are the next big task (Q77). The shotgun, the third kit, has no model either (Q78).
- With its starting numbers the TYPE-69's spread does not open while the trigger is held (Q72), and at 72 ms between shots none of its burst sounds fit, so it fires one sound per round.
- Astra and the Unreal Assistant work in the same project on the same day: the ground kit went in at 15:55 while the import prompts were being prepared. Each prompt says to reload from disk, and Astra's install of Run 14 waits for Mustafa's go.
- Shipping and Test builds have no `r.ForceLOD`, so the menu's detail caps work only in the editor and Development builds, and the texture rule is not in the menu yet. Both routes are decided (19 December) and not built: a minimum detail level per mesh, and a device profile.
- Unreal puts the listener's room reverb on every sound, not the shooter's (Q55).
- The Leaper's root bone has a scale of 100 since its import, and its legs block sight until shots have their own channel. Both fixes are decided (19 December) and not built.
- A rebuild of Map 01 deletes its `Map01` folders: dress it in other folders.
- Several chats and Astra work in the same editor. On 17 December a save that wasn't the Unreal Assistant's ran in the middle of its task; nothing half-done went to disk.
- The Lore store exists only on the PC.
- This repo's copy of the project docs is behind: 16 December, in the old layout.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, a rose about 18 px |
| In Mustafa's own Play view | soldier about 250 px tall (measured on his screenshots of 18 December); his monitor is 2560 x 1440 |
| Soldier | runs 6.3 m/s, 3.47 m/s while aiming; eyes 165 cm |
| Kit grid | bay 400 cm, storey 350 cm, wall 40 cm, mansard roof 250 cm, ground-floor sill 95 cm |
| Climbing | steps up to 45 cm, ledges up to about 1 m |
| Vision | eyes 165 cm, 190° cone, 0.1 s fade |
| See-through | walls drop to 125 cm in 0.2 s, circle 250 cm |
| Texture sizes | never below 2K; flora 2K, big things 4K. Medium and Low quality: 4K drops to 2K, 2K stays (decided 19 December) |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| Rifle | 50 damage; one round; 2.49 s from shot to ready (2.00 to 2.06 s with a perfect press, about 3.5 s after a miss); sweet spot 70 to 75% of the bar |
| TYPE-69 (starting numbers of 19 December, from the Testlines) | 36 rounds; a shot every 0.072 s; 8 damage; a 1.9 s reload; spread ±3.4° aiming, up to ±9.2°; damage falls from 15 m to 35 m down to 20%; range 55 m; 88 cm long against the rifle's 112 |
| Conscript's runs | both at 630 cm/s; A 1,333 keys at 240 Hz, B 334 at 60 Hz; 443 coat shapes |
| Imperial soldier | 196 cm with the crest; 17,994 / 8,988 / 3,952 / 1,496 triangles; about 199 px at the game camera at 1080p (Astra's estimate) |
| Ground kit | surfaces repeat every 4 m at 5.12 px per cm; kerb +15 cm, pavement +12 cm |
| Sound reach | shots full to 15 m, heard to 130 m; reloads heard to 30 m |
| Shot level by distance (worked out, not heard) | 0.0 dB at 15 m, −7.8 at 30 m, −23.5 at 60 m, −39.1 at 90 m, silent at 130 m |
| Teams | three teams of 16 (decided, not built) |
| Hornet | 3.05 x 1.01 x 3.06 m; 12 m/s; gun ±60°, 40° up, 17.5° down |
| Hornet's gun reach | at 17.5° down: flat ground from 4.20 m, below a 3.5 m block from 13.6 m; at 25°: 3.25 m and 9.0 m |
| Leaper | 6.50 m between the planted leg tips, 5.01 x 7.50 x 4.46 m with its legs; walks 6 m/s; steps up to 110 cm; gunner's arc 120°, and the gunner's camera stops at 60° to each side |
| Map 01 | about 370 m across; centre and hills 3.5 m; 20.4 s from base C to the centre ramp |

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
- For visual questions he wants a comparison page: the screenshot next to an edited mock-up.
- "Good job" or "well done" from him marks a prompt worth saving under `prompts/`.
- Rules for the AI tools are plain sentences with their reason. Game rules stay concrete and may say "never" (18 December).
