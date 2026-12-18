# Astra's skills

Copies of the two skills Astra (the Blender artist) works with, taken from Mustafa's PC on 18 December 2026 at 20:12 (Amsterdam time), so her cloud chats can read them. The folder on the PC is `D:\ChetGTP\outputs\.agents\skills`, and that one is the master.

| Skill | For | Last changed on the PC |
|---|---|---|
| `senior-tech-artist` | Units: characters, vehicles, weapons | 13 December 2026 |
| `environment-tech-artist` | The world: building kits, foliage, props. With its guides (`references/`), its checks (`scripts/`) and an example inventory | 16 December 2026 |

- The files are word for word, with one exception: one sentence of `senior-tech-artist/SKILL.md` that describes Mustafa instead of the work is left out here (this repo holds nothing personal, see `docs/HANDOVER.md`).
- Both skills start with "read the project-root `AGENTS.md`". For Astra that file is `docs/ART_DIRECTION.md` in this repo.
- The scripts only read a Blender scene, pictures or JSON and write one new report file. They change no scene and reach nothing outside the folder they are given.
- `.agents/skills` at the top of a repo is where Codex looks for skills, so a chat that works in a checkout of this repo may load them by name (`$senior-tech-artist`, `$environment-tech-artist`). Not tested in a cloud chat yet. If the name does not load, read the `SKILL.md` as a file.
