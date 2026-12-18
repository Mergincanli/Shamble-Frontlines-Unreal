# Astra's skills

Copies of the three skills Astra (the Blender artist) works with, taken from Mustafa's PC so her cloud chats can read them. The folder on the PC is `D:\ChetGTP\outputs\.agents\skills`, and that one is the master.

| Skill | For | Last changed on the PC | Copied here |
|---|---|---|---|
| `senior-tech-artist` | Units: characters, vehicles, weapons | 13 December 2026 | 18 December 2026, 20:12 |
| `environment-tech-artist` | The world: building kits, foliage, props. With its guides (`references/`), its checks (`scripts/`) and an example inventory | 16 December 2026 | 18 December 2026, 20:12 |
| `animation-tech-artist` | Character animation on an existing rig: locomotion, foot sliding, weapon carries and grips, clothing in motion, matched Unreal replays. With five guides in `references/` | 18 December 2026, 22:03 | 18 December 2026, 22:25 |

Times are Amsterdam time. On 18 December at 22:25 the first two were unchanged on the PC since their copy.

- The files are word for word, with one exception: one sentence of `senior-tech-artist/SKILL.md` that describes Mustafa instead of the work is left out here (this repo holds nothing personal, see `docs/HANDOVER.md`).
- The skills tell Astra to read the project's `AGENTS.md` first. For Astra that file is `docs/ART_DIRECTION.md` in this repo. Where the animation skill names the handover under `Docs/Blender Modeler V1`, read `docs/astra/`.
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
- Runs 03 to 07 wait for Mustafa's review, and no run was installed in the live game. The skill treats them as methods and measurements, not as approved looks.
- The paths in the guides (`outputs/Character/Run_01` to `Run_10`) are on the PC. The run folders, their films and their scripts are not in this repo.
- Left out by its author: the asset-specific scripts, because they depend on fixed mesh indices and run folders, and the reference footage.
