# Latest status

**Written: Friday 18 December 2026, 22:35 (Amsterdam time).** By Claude, in the advisor's role, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

> **Where this page's facts come from.** The work in Unreal of 17 and 18 December comes from the Unreal Assistant's reports as Mustafa pasted them, and from his screenshots. It was not checked against the project's files. Astra's rules, notes and skills were read from the files on the PC on 18 December. This repo's copy of the project docs (`unreal-project/`) is still from 16 December, 12:40, in the old flat layout.

## In short

- **18 December was a full day.** The Leaper's gunner seat is in, with a camera that stops where the gun stops and a seated pose at the handles. The gym pass came back. The Empire got its first infantry model as a blockout. Astra's rules, notes and three skills are on GitHub for her cloud chats.
- **Built in Unreal that day, as reported:** the gunner's camera limit, Part A of the gunner's pose, and the gym pass (the museum tidied, a Combos row, the sound range, the Hornet gun's reach view).
- **Decided that day:** how the gunner sits and what his camera may do, the Imperial soldier's two changes to its artwork, Astra's files on GitHub, a third skill for Astra, rules for the AI tools as plain sentences, and a crisper soldier and rifle.
- **Mustafa's to pick now:** the Hornet's dip (Q34), how far the sounds carry (Q55), the wall join (Q67), the gunner's elbows (Q65), and the walk's questions (Q59 to Q62).
- **Five prompts are written and not sent yet, as far as this page knows.** They are listed under "Prompts ready to send".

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
| Camera | Works; since 18 Dec a turn limit any gun seat can use | The starting turn per base (Q42) |
| Comic look | Works. In Mustafa's Play view the soldier and rifle look soft, and the line under the rifle is as thick as the rifle | The crispness prompt: find the cause, show versions, he picks |
| Vision rule | Works; the shade stays a debug view (B); since 17 Dec no flash of hidden enemies | Unseen enemies' shots (Q59); lower buildings hide roof enemies (prompted, Q32); teammates' green outline |
| Seeing inside | Works in House B; three inner-wall faults fixed, about 1.0 ms a frame (17 Dec) | Every house; things on walls; real stairs |
| Rifle | One round, active reload with a bar, 130 m reach, sound | How it feels (Q61); walk and strafe |
| Conscript's animation | Astra's ten runs of two carries (quick two-hand, bowed low carry) exist as proofs on the PC; nothing is installed in the live game | Mustafa reviews Runs 03 to 07 |
| Hornet | Drives, aims, fires; its look passes; E through the soldier; the gun's reach view (18 Dec) | Mustafa picks the dip in the reach view (Q34) |
| Leaper | Walks on its own legs; the gunner's seat with its camera limit; the gunner's pose, Part A | Mustafa looks at the pose (Q65), then Part B; the shared seat system and the leap (Q60) |
| Imperial soldier | Artwork and Astra's first blockout; the outline matches within 4% of body height except at the neck | Blockout pass 2 (prompted): 14 shape fixes and a comic preview |
| Map 01 | Blockout built; Mustafa has started dressing it; a drop-only sound post beside Start_C | Scale and heights for 48 players (Q37, Q38); refinery or silo (Q58) |
| Menu | Graphics quality; "Reload bar: On / Off" | The check per quality level; Q56, Q57 |
| The Gym | Museum, wall gallery, test houses, vehicle spot, Leaper lane; since 18 Dec the Combos row, the sound range and the gun reach block | The wall join (Q67); the sounds by ear (Q55) |
| Townhouse kit | Up to date; roof A; balconies; decals | Colour per building (Q25), plinth (Q24) |
| Brick variety | Proofs in Unreal | Pick the rollout route |
| Foliage and flora | Leaf edges as a setting; leaf knots; Urban Flora V2 with petal lines | None |
| Damage set | Stage 2 folder at Astra | Check its report |
| Game loop | Decided: the browser game's loop, in slices; three teams of 16 | Buy terminal first |
| Astra's rules, notes and skills | On GitHub for her cloud chats: `ART_DIRECTION.md`, `astra/`, `.agents/skills/` (copies of 18 Dec, 22:25) | Which copy is the master (Q66); try the cloud starter |
| Project docs | Sorted into topic folders; 631 links checked, none broken (17 Dec) | Folders final? (Q62); sync this repo's copy |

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

The full, dated list is in `DECISIONS.md`. New on 18 December:

- **The Leaper's gunner** holds his gun as on the pose sheet of 14 December: seated upright, a hand on each rear handle. Only the gun tips; he turns with the turret.
- **At a manned gun the camera turns only as far as the gun can.** On foot the turn stays free.
- **The Imperial soldier** follows its artwork, with a pad on both shoulders and centre lines on the helmet bowl. A blockout is judged on its outline, with a comic preview beside the plain render.
- **Astra's rules, her handover notes and her skills go on GitHub**, so her cloud chats can read them.
- **Astra gets a third skill, for animation.** It is written and copied here.
- **Rules for the AI tools are plain sentences with their reason.** Game rules stay concrete and may say "never".
- **The soldier and his rifle read crisp at the game camera, and the line under the rifle gets thinner.** Read as: for the weapon only, so the soldier's own 3 px line of 14 December stays.

From 16 and 17 December: three teams of 16, the vision shade stays a debug view, and one shared seat system for vehicles.

## Open questions

The full questions are in `QUESTIONS.md`.

- **Built, now Mustafa's to pick:** Q34 the Hornet's dip, by eye in the reach view; Q55 how far the sounds carry, by ear on the sound range; Q67 the wall join; Q65 the gunner's elbows; Q64 the gunner's camera while the hull turns.
- **New on 18 December:** Q59 an unseen enemy's shots; Q60 the big task; Q61 how the active reload feels; Q62 the doc folders; Q63 the camera limit on the Hornet; Q66 where Astra's rules live.
- **Still open:** Q37 and Q38, Map 01's scale and heights, now for 48 players; Q58 refinery or silo; Q42 the camera's starting turn; Q46 to Q49 before the Leaper's Part 3; Q55's reverb; Q56 and Q57 the menu's routes; Q29 the driver's gun.
- **After a build:** Q44 the leap.

## Prompts ready to send

Written on 18 December. `HANDOVER.md` lists what each one asks for.

| For | Prompt | Waits on |
| --- | --- | --- |
| Unreal Assistant | A crisper soldier and rifle: find the cause, then show versions | Mustafa attaches his two screenshots and the mock-up |
| Unreal Assistant | The gunner's pose, Part B | Mustafa's look at Part A (Q65) |
| Unreal Assistant | Reword the rules in the project's own docs | Nothing |
| Astra (cloud) | The Imperial soldier, blockout pass 2 | Nothing; its first lines point at the copies on GitHub |
| Astra (cloud) | The starter for a new cloud chat | Not tried yet |

## To do, in order

The full list is in `OPEN.md`.

1. The walk: Q59 to Q62, then the older ones.
2. A crisper soldier and rifle. Mustafa called it a need.
3. The big task (Q60): most likely the Leaper's Part 3, with the shared seat built first.
4. Check in to Lore.
5. The vision change (Q32).
6. Sync this repo's copy of the project docs.
7. The buy terminal.

## Risks and known problems

- The soldier and the rifle look soft in Mustafa's Play view, and the cause is not known. The Unreal Assistant's captures are 1920 x 1080; his view is bigger.
- Since 17 December an unseen enemy's tracer and hit marks are hidden, against the decision of 14 December that shots never hide (Q59).
- The shared seat system decided on 17 December is not built; the Leaper's gunner runs on the Leaper's own seat functions.
- The copies of Astra's notes here age within hours: her chats on the PC changed them at least four times on 18 December. Go by the date on top of each copy.
- Astra's animation runs are proofs. Runs 03 to 07 wait for review and nothing is installed in the live game.
- Shipping and Test builds have no `r.ForceLOD`, so the menu's detail caps for static meshes work only in the editor and Development builds (Q57); the texture rule is not in the menu yet (Q56).
- Unreal puts the listener's room reverb on every sound, not the shooter's (Q55).
- The Leaper's root bone has a scale of 100 since its import (Q49), and its legs block sight until there's a shot channel (Q47).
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
| Texture sizes | never below 2K; flora 2K, big things 4K |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| Rifle | 50 damage; one round; 2.49 s from shot to ready (2.00 to 2.06 s with a perfect press, about 3.5 s after a miss); sweet spot 70 to 75% of the bar |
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
