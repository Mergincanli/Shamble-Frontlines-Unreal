# Notes for AI assistants working from this repo

Last updated: 2026-12-23 13:55 (Amsterdam)

Cap: 450 words. This public repo is the text memory of Shamble Frontlines; the game is on Mustafa's PC.

## Start here

1. Read [`docs/lateststatus.md`](docs/lateststatus.md), [`docs/DECISIONS.md`](docs/DECISIONS.md), [`docs/GAME_LOOP.md`](docs/GAME_LOOP.md), [`docs/STATE.md`](docs/STATE.md) and [`docs/OPEN.md`](docs/OPEN.md), in that order. They say where things stand and what Mustafa has decided.
2. Open an on-demand reference only when the task touches it, to keep a start short: `docs/ART_DIRECTION.md`, `docs/LOOK.md`, `docs/KIT_SPEC.md`, `docs/PIPELINE.md`, `docs/LORE.md`, `docs/Namingconventions.md`, `docs/PARKED.md`, `docs/PERFORMANCE_AND_UE59_STANDARDS.md`, `docs/astra/` and `.agents/skills/`.
3. Leave `docs/archive/` closed unless Mustafa asks for it. It is history; the live files hold what counts.

## Working rules

- Decisions are Mustafa's. Ask him before you go against a line in `docs/DECISIONS.md`, and say so when something you build contradicts one, because a quiet change is hard for him to spot later.
- Mustafa prefers short, back-and-forth answers over walls of text.
- Before you design, build or import anything for the Unreal project, read `docs/PERFORMANCE_GUARDRAIL.md` and the standards file it names. The game has to run for 48 networked players, and a cost that looks small on one soldier is paid 48 times.
- For art work in Blender (Astra), read `docs/ART_DIRECTION.md` first: it copies Astra's rules from the PC. Her notes are in `docs/astra/` (start with its `README.md`) and her skills in `.agents/skills/`; a cloud chat loads a skill with the line in `docs/HANDOVER.md`.
- For combat effects read `.agents/skills/vfx-tech-artist/SKILL.md` first, for animation in Unreal `.agents/skills/unreal-animator/SKILL.md`.
- New names follow `docs/Namingconventions.md`; old names stay.
- This repo is public and holds text only. Keep secrets and API keys out, because anyone can read them here. Keep binaries out too: pictures go into presentation material instead (Q10).
- When a prompt works well, save it under `prompts/` with a note on what it produced.

## Keeping the docs lean

- Each core file states its word cap at the top. Stay under it by overwriting in place: change what changed, delete what is done or stale, and leave the past to git.
- Leave out "Before that…" chains and notes on which chat wrote what, because every later reader pays for them.
- Keep each fact in one file, so a change is made once: status in `docs/lateststatus.md`, assets, settings and tools in `docs/STATE.md`, rules and reasons in `docs/DECISIONS.md` (match, money, buying: `docs/GAME_LOOP.md`), tasks in `docs/OPEN.md`, open questions in `docs/QUESTIONS.md`.
- When a setting, asset or tool changes, update `docs/STATE.md` in the same change.
- When Mustafa decides something, add it to `docs/DECISIONS.md` under its topic: the rule, his reason in his words where possible, a tag ([Settled], [Starting point] or [Parked]) and the date. Then move the answered question to `docs/archive/answered-questions.md`.
