# Open items and next steps

Status as of 19 December 2026, 01:22 for the block "First" and the lines dated 19 December; 18 December, 22:35 for the lines dated that day; the rest is from 18 December, 00:11. The open questions are in `QUESTIONS.md`. A chat that takes over the advisor role starts with `HANDOVER.md`.

## Do next, in this order

**First, from the night of 18 to 19 December:**

- **Check in to Lore before the next imports.** Astra's install of Run 12 changed two gameplay Blueprints (`BP_ThirdPersonCharacter`, `ABP_Soldier_Rifle`) and added six packages, with no check-in. Her zip of the old packages is the only way back so far.
- **Send the Imperial soldier's prompt** (Unreal Assistant, written 19 December, 01:10): the four FBX from Astra's export script, the import onto the shared skeleton, the material, then a test pawn and every animation the conscript has, measured for armour crossings. Before sending: Q75, where the implementation is that another chat reported.
- **Send the TYPE-69's prompt** (Unreal Assistant, written 01:11): the FBX export, the model and the hold, then firing with placeholder numbers and its sounds. One prompt at a time: both read the soldier's Blueprint, and each tells the Unreal Assistant to reload it from disk.
- **Look at Run 14's film**, then give Astra the go to install it, or not (Q69).
- **The ground kit:** look at revision 02, then Mustafa's own integration prompt (Q76).
- **Measure a crowd** before more fitted runs are made: 48 conscripts running in the Gym (Q70). A prompt for it is not written yet.

**Then, as before:**

1. **The walk of 19 December:** the new questions Q68 to Q76 first, then Q59 to Q62, Map 01 (Q37, Q38, Q58, Q42) and the Leaper's open points (Q46 to Q49). The order is on top of `QUESTIONS.md`.
2. **The big task** (Q60). The advisor's lean is the Leaper's Part 3 on the shared seat system. Its go of 16 December needs an update for the shared seat and for E going through the soldier: the advisor writes it after the walk.
   - **19 December:** the project's change log has the Leaper's Part 3 as done on 18 December, 15:47 (two seats, the gun, the leap, the knock-down). So Q60 is down to what follows the Imperial soldier and the TYPE-69, and the leap is Mustafa's to try (Q44).
   - **18 December, 19:55:** the gunner's seat is built (Mustafa's screenshots of 18:03), on the Leaper's own seat functions; **the shared seat piece of 17 December is not built** and still needs its task. Built the same evening, as reported: the camera's turn limit at the gun (Q63, Q64) and Part A of the gunner's pose (Q65). **Next:** Mustafa judges the pose against the sheet, then the go for Part B.
   - **Astra's rules, notes and skills on GitHub** (decisions of 18 December; Q66): `ART_DIRECTION.md` is the PC's `AGENTS.md` as of 18 December, 22:25, with a pointer in the repo's `AGENTS.md`. Her three handover notes are in `astra/` (copied 22:25) and her three skills in `.agents/skills/` at the top of the repo: the unit and the environment skill copied at 20:12, and the animation skill, written that evening, at 22:25. Astra's chats on the PC change the notes almost daily, so the copies age: refresh them from the PC when a cloud chat needs the newest entries. Not copied: the notes' `checks/` folder and the pictures and pages they link to. Not tested yet: whether a cloud chat loads the skills by name.
3. **Check in to Lore**, then delete `_Backup_ShambleFrontlinesUnreal_2026-12-14_before_folder_move`. A save on 17 December showed a Check Out window, so Lore is connected in the editor; whether a check-in happened is not known here.
4. **The vision change** (Q32) is built: 18 December, 20:35, by the project's change log (a lower building in between hides an enemy on a roof; `STATE.md`, Vision). Mustafa's to try: close under a building, an enemy who stands back from the roof's edge is now hidden.
   - **The gym pass is done** (18 December, saved 21:45, reported): the museum tidied, the Combos row, the wall join measured, the sound range and the Hornet gun's reach view. Mustafa's to pick now: the dip by eye (Q34), the sounds' reach by ear (Q55), the wall join (Q67). Left over: the gun clipping into its mount past about 20° was not looked at, two combos are in no picture, the sound picture is out of date, and real mouse and keyboard were not tried.
5. **Sync this repo's copy of the project docs** (`unreal-project/`) to the topic folders. A project thread could read the PC on 18 and 19 December while Mustafa's desktop app was on; the sync was not done.
6. **Map 01:** keep dressing it in folders other than `Map01`, which a rebuild deletes. Retag the centre spots (Q39).
7. **The menu:** the check per quality level (the editor has restarted), then the routes for textures (Q56) and for detail levels in a shipped game (Q57).
8. **Buy terminal** (Unreal Assistant, prompt to write): the first slice of the loop, with the browser game's rules and numbers: start money, buying a unit, losing the unit on death while the money stays. The spawn moves inside a barracks.
9. **Brick variety, rollout** (Astra, then the Unreal Assistant), once Mustafa picks the route. The advisor's advice: one clean atlas plus a mortar slider in the material, and the mark decals, rather than a full 8K copy per look. Raised bricks must follow their wall and drop with the see-through. The mark decal texture is 1024: under the texture rule it goes to 2048, unless Mustafa makes an exception.
10. **Damage set** (Astra): its stage 2 folder `Quarter_Damage` exists. Check the report, then build the proof pieces into a run next to House B.
11. **Colour per building** (Q25) and **the plinth** (Q24). The gym pass's look at the wall join feeds the first: the step on the cap is the brightness variation per piece, and one variation per building is one of four ways out (Q67).
12. **Rifle:** Astra's two runs cover standing, running forward and stopping since 18 December (Run 12, installed). Still the older animation: walking, strafing, aiming and jumping. Then the Game Animation Sample, the conscript reimport and the half-timbered kit.
13. **A crisper soldier and rifle** (decision of 18 December, 22:04). In Mustafa's Play view the soldier and the rifle look soft, and the dark band under the rifle is as thick as the rifle. A prompt for the Unreal Assistant is written (22:13): it finds the cause without changing anything, then shows versions behind switches, and Mustafa picks. Mustafa called it a need, so it may come before the items above.

## Waiting for an answer

- **New on 19 December:** Q75 where the Imperial soldier's implementation is; Q69 Runs 13 and 14 into the game; Q68 which run the game uses; Q70 fitted runs for every soldier; Q71 to Q73 the TYPE-69; Q74 the Imperial soldier's size, texture and detail level; Q76 the ground kit.
- **New, for the walk:** Q59 an unseen enemy's shots; Q60 the big task; Q61 how the active reload feels; Q62 the doc folders.
- **Map 01:** Q37 and Q38, now for 48 players; Q58 a refinery or a silo; Q42 the camera's starting turn.
- **The Leaper:** Q46 to Q49 (rubble speed, shot channel, step height, root scale); Q29 a gun for the driver.
- **Not discussed yet:** Q55's reverb half; Q56 and Q57 the menu's routes.
- **Built on 18 December, Mustafa's to pick:** Q34 the Hornet's dip, by eye in the reach view; Q55 how far the sounds carry, by ear on the sound range; Q67 the wall join.
- **Built, to try:** Q44 the leap (18 December, 15:47).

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
- Astra's ground kit tested its colours against soldiers with the purple `#7B2FD6`; the Empire's colour is the plum `#993486` since 13 December. A recheck with the plum belongs in the kit's integration.
- The TYPE-69's files at Astra still carry the name SMG (`SM_SMG_LOD0`, `M_SMG`, `T_SMG_BC`); the prompt renames on import.
- The animation skill's guides still name the conscript's run folders at their old place and know nothing of Runs 11 to 14. Astra's animation chat owns that update.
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
