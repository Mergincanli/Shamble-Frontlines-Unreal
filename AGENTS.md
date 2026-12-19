# Notes for AI assistants working from this repo

1. Before starting, read `docs/STATE.md`, `docs/LOOK.md`, `docs/DECISIONS.md` and `docs/OPEN.md`. The game itself is on Mustafa's PC, so these four files are how a chat knows where things stand and what he has decided.
2. Decisions are Mustafa's. Ask him before you go against a line in `docs/DECISIONS.md`, and when something you build contradicts one, say so: a quiet change to a decision is hard for him to spot later.
3. When a setting, asset or tool changes, update `docs/STATE.md` in the same change.
4. When Mustafa makes a new decision, add a dated line to `docs/DECISIONS.md`.
5. When a prompt works well, save it under `prompts/` and note what it produced.
6. This repo is public and holds text only. Keep secrets and API keys out of it, because anyone can read them here. Keep binaries out too: pictures go into presentation material instead (Q10).
7. Mustafa prefers short, back-and-forth answers over long walls of text.
8. For art work in Blender (Astra): read `docs/ART_DIRECTION.md` first. It is the copy of Astra's own rules file on Mustafa's PC, kept here so cloud chats can read it. Her handover notes are in `docs/astra/` (start with its `README.md`) and her three skills in `.agents/skills/`.
9. Before you design, build or import anything for the Unreal project, read `docs/PERFORMANCE_GUARDRAIL.md` and the standards file it names. The game has to run for 48 networked players, and a cost that looks small on one soldier is paid 48 times.
