# Astra's skills

Copies of the three skills Astra (the Blender artist) works with, taken from Mustafa's PC so her cloud chats can read them. The folder on the PC is `D:\ChetGTP\outputs\.agents\skills`, where her chats write them; a change there is pushed here when it is ready, and for her rules GitHub's `main` is the master (Mustafa, 19 December 2026; the routine is in `docs/HANDOVER.md`).

| Skill | For | Last changed on the PC | Copied here |
|---|---|---|---|
| `senior-tech-artist` | Units: characters, vehicles, weapons. Since 19 December with one guide (`references/`) and one read-only check (`scripts/`) | 19 December 2026, 00:45 | 19 December 2026, 00:47 |
| `environment-tech-artist` | The world: building kits, foliage, props. With its guides (`references/`), its checks (`scripts/`) and an example inventory | 16 December 2026 | 18 December 2026, 20:12 |
| `animation-tech-artist` | Character animation on an existing rig: locomotion, foot sliding, weapon carries and grips, clothing in motion, matched Unreal replays. With six guides in `references/` | 19 December 2026, 00:45 | 19 December 2026, 00:47 |

Times are Amsterdam time. On 18 December at 22:25 the first two were unchanged on the PC since their copy. On 19 December at 00:45 the Imperial soldier's additions (below) went into both skill folders on the PC, `D:\ChetGTP\outputs\.agents\skills` and `C:\Users\MErgi\.codex\skills`, which match file for file, and then here.

- The files are word for word, with one exception: one sentence of `senior-tech-artist/SKILL.md` that describes Mustafa instead of the work is left out here (this repo holds nothing personal, see `docs/HANDOVER.md`).
- The skills tell Astra to read the project's `AGENTS.md` first. For Astra that file is `docs/ART_DIRECTION.md` in this repo. Where a skill names the handover notes (`Docs/`, until 18 December `Docs/Blender Modeler V1`), read `docs/astra/`.
- The environment skill's scripts only read a Blender scene, pictures or JSON and write one new report file. They change no scene and reach nothing outside the folder they are given. The animation skill has no scripts.
- `.agents/skills` at the top of a repo is where Codex looks for skills, so a chat that works in a checkout of this repo may load them by name (`$senior-tech-artist`, `$environment-tech-artist`, `$animation-tech-artist`). In Mustafa's cloud chats the name does not load (he tried it on 18 December). There the chat reads the `SKILL.md` as a file: `docs/HANDOVER.md` has one line per skill to paste before a task.

## The animation skill

Astra's animation chat wrote it on 18 December 2026 from its ten runs on the Soviet conscript (16 to 18 December): the method as it works now, the mistakes it made and the check that would have caught each one, and what got measurably better.

- `SKILL.md`: the method in five steps, from finding the motion that actually plays to showing the decision.
- `references/methods.md`: how to measure and build timing, feet, rifle and hands, garments and replays.
- `references/conscript.md`: the worked example with its numbers, and what the proofs cannot establish.
- `references/playback-failures.md`, `hold-failures.md`, `cloth-failures.md`: 63 findings from Runs 01 to 10, each with who caught it and the rule it led to.

What to keep in mind when reading it here:

- Its numbers belong to one test lane with the conscript. The skill says so itself and asks for new values per actor and camera.
- When the skill was written, Runs 03 to 07 waited for Mustafa's review and no run was installed, so it treats them as methods and measurements, not as approved looks. Since then Run 12 is installed in the live game (18 December, 23:19) and Runs 13 and 14 are proofs; the skill does not cover them yet (`docs/STATE.md`, Characters).
- The paths in the guides (`outputs/Character/Run_01` to `Run_10`) are on the PC, and the folders moved on 19 December to `outputs\Character\The Soviets\Conscript\`. The run folders, their films and their scripts are not in this repo.
- Left out by its author: the asset-specific scripts, because they depend on fixed mesh indices and run folders, and the reference footage.

## The Imperial soldier's additions (19 December)

They came as a small companion to the Imperial soldier's character download of 19 December. Each skill got new files and one reading link in its `SKILL.md`; nothing else in the two skills changed.

- `senior-tech-artist/references/paint-across-lods.md`: extending approved paint across moving detail levels. Save an approval mask before painting, bake contact shading per group of parts that move together, and prove that the protected texels stayed the same. Linked under "4. UVs, paint and repeatable bakes".
- `senior-tech-artist/scripts/compare_paint.py`: compares two folders of PNG maps wherever a black-and-white approval mask is white and reports the changed pixels. It only reads PNG files and prints its result; it changes no map and needs NumPy and Pillow.
- `animation-tech-artist/references/armour-in-motion.md`: rigid armour over moving cloth. Isolate the fault, separate the skin change from the animation, and measure the surface the player sees. Linked under "4. Try to disprove the fix".

Not copied from the download: the soldier's approval mask (`Approved.png`, a picture, so it stays out of this text-only repo and off the PC's skill folders), its installer (`UpdateSkills.py`, not needed once the files were in place) and its two notes (`README.md`, `Lessons.md`).
