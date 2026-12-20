# Open items and next steps

Status as of 20 December 2026, 02:05 (the TYPE-69 is in the project; during the night Astra installed the ownership fix, Run 16 and the railway and district kits; the performance prompt of 19 December, 20:20 needs a correction). Before that 19 December, 20:20 (Astra's performance investigation was back, the ownership fix existed as an isolated candidate, and the prompt for her next pass was written). Before that 19:25 (Astra is on the 48-player cost and writes the standards file; Run 14's install is sent). Before that 18:53 (task 1 done, the TYPE-69 moved ahead of the shots task, and a fresh Unreal Assistant chat on Opus 5.5; before that 17:44 for the 48-player guardrail; the rest is from 16:11): the list "Do next" is the task list of the walk of that day, and "Waiting for an answer" is what the walk left open. The lines under "From before the walk" and the small fixes are older, each with its own date. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

**The task list of the walk of 19 December,** in Mustafa's order. "Claude" is the Unreal Assistant, on Fable 5.2 where marked. Astra's tasks can run next to Claude's. The advisor gives the prompts one at a time in this order and folds each report into the next prompt. The prompts written so far are in the project's shared files (`prompts/2026-12-19_...`) and listed in `HANDOVER.md`.

**Since 19 December, 17:36, every prompt that opens a fresh building chat starts with the guardrail line** (`HANDOVER.md` has it; the page is `PERFORMANCE_GUARDRAIL.md`). The prompts for tasks 2, 3 and 4 carry it. Task 1 was sent just before and runs without it. The standards file the guardrail names exists since 19:37 on 19 December (Astra), and its copy is `PERFORMANCE_AND_UE59_STANDARDS.md` here (last refreshed on 20 December from the PC's file of 00:46): **refresh that copy when the PC's file changes** (`HANDOVER.md` says how).

**Performance for 48 players, since the evening of 19 December** (`STATE.md` under "Tools" has the numbers and the advisor's check):

- **The ownership fix is in the live project since 19 December, 21:32.** On Mustafa's prompts of about 20:53 and 21:20, Astra's street-set chat merged it with the TYPE-69's support, put it into the five Blueprints, retired the candidate copies and kept a rollback archive; 166 checks passed (`STATE.md` under "Tools"). That answers Q87.
- **Mustafa: the prompt for her next pass needs a correction.** The prompt (`prompts/2026-12-19_astra_performance-next-pass.md` in the project's shared files, written 19 December, 20:20) still treats the fix as a separate candidate, and the TYPE-69 and Run 14 as still to come. If it went out, send the correction after it (`prompts/2026-12-20_astra_performance-next-pass-update.md`); if not, send the two together. The rest of it stands: a measurement that can show 1 ms, with the packaged build's shutdown failure first; the see-through's swap; movement and animation measured by role; the laptop on mains and in its best-performance mode before she measures.
- **One chat at a time on the five Blueprints** (the soldier, `BPC_Vision`, `BP_SeeThrough`, the rifle and `BPC_HandlingClock`): the street-set chat installed the fix, and the investigation chat scores it next.
- **The installs of 19 December went in this order:** the TYPE-69 (the Unreal Assistant, last saved at 21:04), the ownership fix with the TYPE-69's support (Astra, 21:32), and Run 16 with B's sideways stop (Astra, 21:55). Run 14 never went in on its own.
- **Mustafa's to decide:** her list of decisions (Q85) and what the budgets count against (Q86).

0. **Mustafa: a Lore check-in.** One happened on 19 December before Run 16 went in (Astra's log in the standards file: Run 16 approved "after Lore check-in", about 21:36). Not checked in since, as far as known here: Run 16 (21:55) and the railway and district kits (19 December, 23:51; 20 December, 00:17 and 00:39: 105 packages and eight example levels).
1. **Claude: import the Imperial soldier.** **Done on 19 December, 18:40** (the project's change log; his write-up is `docs/Characters/Empire/IMPERIAL_SOLDIER.md`). He is in the project as `BP_ImperialSoldier` with a test copy in `Lvl_Design_01`; nine points wait for Mustafa (Q84). Prompt written 19 December, 01:10 and updated 16:05 with the walk's answers: no other copy exists (Q75); 2048 textures, the conscript's capsule and hit heights, the detail level by eye (Q74); the shared animations, not the fitted runs.
2. **Claude: shots, project-wide.** **Next for the Unreal Assistant, now that task 3 is done** (Mustafa moved it behind task 3 on 19 December, 18:44). Before the prompt goes out, the advisor folds the TYPE-69 in: it keeps its trace channel in one variable (`ShotChannel`, Visibility for now), so the new channel covers both guns. Prompt written 16:07: a trace channel for shots (Q47), and an unseen enemy's tracers and hit marks drawn again (Q59). It changes one project setting, so `Config/DefaultEngine.ini` belongs in the check-in after it.
3. **Claude: import the TYPE-69.** **Done in part on 19 December** (saves at 20:16, 20:55 and 21:04; the write-up is the project's `docs\weapons\WEAPON_TYPE69.md`, copied here as `unreal-project/WEAPON_TYPE69.md`). It fires with the spray tool's numbers, and the game's hits and damage match the tool's table within about two points at every distance. Not done: run B as its carry (Astra's run component drives only an AMK-9 holder) and the left hand in aim, 7 cm off the grip. What it leaves for Mustafa is in Q72, Q88 and Q89. It was sent in a fresh chat on Opus 5.5 after the starter prompt: version 3 of this prompt (18:50), with the numbers of Mustafa's spray tool screenshots and the tool's table by distance to match. It no longer waits for task 2: the weapon traces on the rifle's channel. Prompt written 01:11 and updated 16:06: the name (Q73), the Testlines numbers with the spread and the damage falling with distance (Q72), fire only while aiming, run B as its carry for now.
4. **Astra: install Run 14** (Q69). **Overtaken on 19 December:** Run 14 never went in on its own. Astra built Runs 15 and 16 on a copy of it, and on Mustafa's go Run 16 with B's sideways stop went into the live project at 21:55 (`BPC_ConscriptRun` and `ABP_Soldier_Rifle`). Runs 17 and 18 are review copies, and Run 19 is begun (`STATE.md` under the conscript). The prompt of 16:07 was sent on 19 December, 18:58 (the project's `docs/prompts`), without the guardrail line.
5. **Claude: the soldier's feel.** A turn speed while aiming; a smooth aim height; crouch; the run rule: A as normal, B for a second or two after rising from a crouch, after a vault, or under fire (Q68, Q79). **Moved on in part during the night of 19 December:** Mustafa asked Astra for B straight out of a crouch and A otherwise, with B carrying the TYPE-69 too (22:04); that is her Run 17, a review copy. Left for the Unreal Assistant: crouch itself (not in the game yet), the turn speed while aiming, the smooth aim height, and the rest of Q79 (after a vault, under fire). Prompt not written.
6. **Claude: the Leaper and Hornet pass.** First the Leaper's re-import with root scale 1, after a check-in (Q49). Then slower steps and a little slower on rubble (Q46), the leap icon at the bottom left (Q44), the gunner's pose Part B (its go was written on 18 December; Q65), and the Hornet's camera limit, always on while driving (Q63). Prompt not written.
7. **Astra: a punchier leap landing,** from Mustafa's Red Alert 3 clip, after the re-import (Q44). Prompt not written; it needs the clip.
8. **Astra: the TYPE-69.** The fix for the magazine that points left, then the one-hand carry from the Band of Brothers clip (Q73). Prompt not written. **Moved on in part during the night of 19 December:** Mustafa asked her for the TYPE-69 in run B only (23:16) and a separate aiming grip for it (20 December, 00:11); both are in her Run 18, a review copy. Run 19 (begun 00:45) lowers the elbow that comes up near his face with the TYPE-69 and shortens the fingers.
9. **Claude, on Fable: the ground kit.** The walk's plan was a fresh ground museum gym with revision 02, then Map 01's ground in folders other than `Map01` (Q76). Astra installed the kit and a display in the Gym that afternoon (15:55), so what is left of this task is Q80. Prompt not written.
10. **Claude: a sound gym,** a level only for sound, with the sound range moved in (Q55). Prompt not written.
11. **Claude: the graphics menu.** The device profile for textures (Q56) and the minimum detail level per quality level on each mesh (Q57), with the rules in `DECISIONS.md`. Prompt not written.
12. **Claude: the camera's starting turn per base** (Q42). Prompt not written.
13. **Claude: teams,** with the faction rule: every player plays his own faction's soldier, with the shared kits rifle, SMG and shotgun (Q60, Q71). Before it: who the Allies play (Q77). Prompt not written.
14. **Claude, on Fable: the optimization pass on Map 01.** 48 soldiers; what costs, and fixes that keep the look; then the decision on fitted runs for every soldier (Q70, Q38). Prompt not written. **Overtaken in part on 19 December:** Mustafa gave the investigation to Astra (prompts of 18:48 and 19:15: profiling in a disposable copy, a plan with a go/no-go list, the standards file, then optimizing for a stable 60 FPS without giving up approved visuals). Her report came at 19:37 and a first candidate at 20:05 (the paragraph above this list). What is left for this task depends on her next pass. Her ownership fix went into the live project on 19 December, 21:32, after the TYPE-69 (Q87).
15. **Claude: the buy terminal** (Q60), then the silo (Q58) and where the factory goes (Q40). Prompt not written.
16. **Astra, later:** the AMK-9's shot split into a dry shot and a tail (Q55); the Leaper's look pass as a tier-two vehicle (Q81); more weapons, starting with rifles.
17. **The advisor, in the repo:** Astra's rules with GitHub's `main` as the master (Q66). The routine is written in `HANDOVER.md` since 19 December. Still to do on the PC: one line in Astra's rules there, so her chats say when they change these files.

**Written before the walk and still waiting, outside this list:** the crisper soldier and rifle (prompt of 18 December, 22:13; by the walk's write-up it needs Mustafa's two screenshots), and the rewording of the rules in the project's own docs (prompt of 18 December, 22:05).

**From before the walk, still to do:**

- **Check in to Lore**, then delete `_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`. A save on 17 December showed a Check Out window, so Lore is connected in the editor, and Astra's log has a check-in on 19 December before Run 16 (task 0). Whether the backup is gone is not known here.
- **Sync this repo's copy of the project docs** (`unreal-project/`) to the topic folders. A project thread could read the PC on 18 and 19 December while Mustafa's desktop app was on; the sync was not done.
- **Map 01:** keep dressing it in folders other than `Map01`, which a rebuild deletes. Retag the centre spots (Q39).
- **Brick variety, rollout** (Astra, then the Unreal Assistant), once Mustafa picks the route. The advisor's advice: one clean atlas plus a mortar slider in the material, and the mark decals, rather than a full 8K copy per look. Raised bricks must follow their wall and drop with the see-through. The mark decal texture is 1024: under the texture rule it goes to 2048, unless Mustafa makes an exception.
- **Damage set** (Astra): its stage 2 folder `Quarter_Damage` exists. Check the report, then build the proof pieces into a run next to House B.
- **Colour per building** (Q25) and **the plinth** (Q24). The gym pass's look at the wall join feeds the first: the step on the cap is the brightness variation per piece, and one variation per building is one of four ways out (Q67).
- **Rifle:** Astra's two runs cover standing, running forward and stopping since 18 December (Run 12, installed), with turns and B's sideways stop since 19 December, 21:55 (Run 16, installed). Still the older animation: walking, strafing, aiming and jumping. Then the Game Animation Sample, the conscript reimport and the half-timbered kit.

## Waiting for an answer

- **For the PC:** Q34 the Hornet's dip, by eye in the reach view; Q55 how far the sounds carry, by ear, once the sound gym exists; Q67 the wall join.
- **Answered in part:** Q72 the TYPE-69's spread while held, its hip fire, its active reload and its reload sound; Q70 fitted runs for every soldier, after the optimization pass.
- **New from the walk's answers:** Q80 the ground kit after Astra's install; Q77 the Allies' soldier; Q79 crouch and what sets off run B; Q78 the shotgun and how a kit shows.
- **Parked:** Q81 the Leaper's tier; Q82 progression.
- **New on the evening of 19 December:** Q84 the Imperial soldier after his import (the detail level at the game camera first); Q85 Astra's list of decisions; Q86 what the budgets count against. Q83 is answered: Astra writes the standards file. Q87 is answered: the ownership fix went in at 21:32.
- **New on 20 December, from the TYPE-69's report:** Q88 one parent for all weapons; Q89 the TYPE-69 at the game camera.
- **Mustafa's own to-do from the walk:** give Astra the Red Alert 3 clip for the landing. (The TYPE-69's starting numbers are picked: his spray tool's, 19 December, 18:44.)

## Small fixes

- The roof proof assets in `/Game/Shamble/Proofs/Roof` can go: proof A is applied (Q30).
- The Leaper's exhaust stacks: about 10% shorter was decided on 14 December (Q26), after its second pass was prompted, and Astra's notes don't mention it. Check them on the model.
- The vision shade and see-through exist only in `Lvl_Design_01`. Map 01 needs a copy of `PPV_Vision` with its tag `VisionShade`, and a `BP_SeeThrough` once it has houses.
- Map 01 has no navigation mesh yet; harvesters and bots will need one. Its water plate also stops a shot aimed down into the water.
- `WBP_AmmoReadout` ("1 / 1", bottom left) is for testing: remove it, and the two places in the rifle that use it, when the real HUD comes.
- Not proven on 17 December: enemies hidden from the first frame of Play, and the menu-click retry against a freshly started editor.
- Map 01's three centre harvester spots are tagged as each base's third (`Spot_A_Third` and so on), but they're open to every team (Q39). Retag them at the next rebuild.
- The project's `docs\Claude outputs\HANDOVER.md` is a copy of this repo's `HANDOVER.md` from 14 December, 00:41. The one here is the live one.
- Prompts: the Unreal Assistant saves every prompt it gets since 15 December, and Astra saved hers of 14 and 15 December on 15 December, 13:53 (all in `unreal-project/prompts/`; her Leaper prompts are not among them). The Unreal Assistant's older ones that worked are still not saved: the vision rule, the Hornet, the see-through fixes, the aim line. Its bookkeeping prompt of 15 December would fetch them from its own logs.
- The doorway rows in `unreal-project/FOLIAGE_POPPING.md` describe a camera 3 m too high. A rerun is optional.
- Four painted foliage pieces are buried under rubble or a ramp and can never be seen.
- `Conscript_ColourCheck` and the crate stack still stand in the test street.
- Astra's ground kit tested its colours against soldiers with the purple `#7B2FD6`; the Empire's colour is the plum `#993486` since 13 December. The kit is in the project since 19 December, 15:55; the recheck with the plum is part of Q80.
- The ground kit's install added actors to `Lvl_Design_01` as external packages: Astra's write-up says to include the two `Content/__External*__/Shamble/Maps/Lvl_Design_01` groups when the additions are shared or checked in.
- Astra's ground kit write-up calls the kerb standard (+15 cm, pavement +12 cm) "the Fable 5.2 kerb". It is Mustafa's standard of 18 December.
- The TYPE-69's files at Astra still carry the name SMG (`SM_SMG_LOD0`, `M_SMG`, `T_SMG_BC`). The import renamed the assets (`SM_TYPE69`, `M_TYPE69`), but the mesh's material slot is still called `M_SMG`.
- The animation skill's guides still name the conscript's run folders at their old place and know nothing of Runs 11 to 19 (the skill files on the PC were unchanged when read on 20 December). Astra's animation chat owns that update.
- Wording of rules (18 December): this repo's own rules are plain sentences with their reason now. The Unreal Assistant's own docs in the project (`HANDOFF.md`, `HOW_TO_MEASURE.md` and others) are changed in the project, not in the copy here: a prompt for that sweep was written on 18 December, 22:05. Not done: Astra's rules and skills, which her chats on the PC own. The saved prompts keep their original words.

## Later

- **The rest of the loop**, in this order: the harvester, tech boxes, buildings with their cores and repair bots, then three teams, the knock-out and the match end.
- **Seeing inside, the rest:** every house in `Houses`, pieces mounted on walls dropping with them, a kit slab with an opening and real stairs, inner walls found by a tag.
- **Teammates** show through walls as a green outline, as in the browser game.
- **Headshot replay panels:** two comic panels per headshot, built with a scene capture, following the vision rule (Q35).
- **Punch:** the rifle's shot is in; still to come are the comic sound words, the effects, a reverb per shot rather than per listener (Q55), and the other weapons (tool: Q36).
- **Tier-one infantry:** one shared set of models first, the faction versions later. A role reads the same in every faction.
- **Vaulting:** ledges up to about 1 m, so every ground-floor window is a way in (Q18). Climbable break variants for the damage set once vaulting is built.
- **After the Leaper's Part 3:** the leap's punch (sound, the comic word, effects).
- **Vehicle health** for every vehicle, with the driver dying with his vehicle: the Leaper between the Hornet and the Hammer (Q45). None has a number yet.
- **Harvester chip-in from anywhere** (Y while building, F5 later) and repair bots at the core, with the loop's slices (Q39).
- **Active reload, parked:** a half circle under the crosshair in step with the bar. A dry click for firing while empty, once there's a file.
- **An ability for every unit**, infantry included: an intention, with the strength each ability adds and the weakness it exposes.
- **Architecture reference library:** on pause. Scope: Western, Northern, Central and Eastern Europe, before 1800 and from 1830 to 1945, with places such as Switzerland, Slovenia, northern France and Alsace-Lorraine. Opus gathers and sorts the sources, Fable makes the judgement calls. Check Opus usage before a big research run.
- Rifle: spread and recoil, muzzle flash, the comic sound word, a moving bolt, a visible bullet, a reload animation, a channel for shots (Q47).
- Damaged and ruined versions of the roof and corner pieces.
- Openings: a darker, cooler interior behind open doors and windows (Q15).
