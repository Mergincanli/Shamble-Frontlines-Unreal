# Shamble Frontlines Unreal Engine 5.9 version — docs

The game files themselves live in the Unreal project **ShambleFrontlinesUnreal** (called TestSlop until 12 December 2026) and are versioned with **Lore** (see `docs/LORE.md`). This repo holds text only: no binaries, so no images.

## Start here

| File | What's in it |
| --- | --- |
| `docs/lateststatus.md` | One-page snapshot for a new chat: what was done, where things stand, open questions. Rewritten at every repo update |
| `docs/HANDOVER.md` | For a chat that takes over the advisor role: how the work runs, where everything is, what is open and which prompts come next |
| `docs/STATE.md` | Where the project stands right now: assets, settings, tools |
| `docs/OPEN.md` | Next steps and prompts not yet sent |
| `docs/LOOK.md` | The comic look recipe, its parameters and the pitfalls we hit |
| `docs/QUESTIONS.md` | Open questions for Mustafa, and their dated answers |
| `docs/DECISIONS.md` | Dated decisions |
| `docs/PIPELINE.md` | Concept art → Blender → FBX → Unreal, and how to prompt each tool |
| `docs/KIT_SPEC.md` | Rules for modular building kits: grid, budgets, collision, naming |
| `docs/ART_DIRECTION.md` | Copy of the art rules Astra works from: game camera, look order, palettes, budgets |
| `docs/PERFORMANCE_GUARDRAIL.md` | Read before building: four rules for a game of 48 networked players, and the standards file to read next. Mustafa sends a fresh chat one line that points here |
| `docs/PERFORMANCE_AND_UE59_STANDARDS.md` | Copy of the project's performance standards from the PC: what 48 soldiers cost as measured, Astra's proposed budgets (not signed by Mustafa yet), the engineering rules and the approved decisions |
| `docs/astra/` | Copy of Astra's handover notes from the PC, for her cloud chats: where the work stands, why the art changed, how to work and verify, and her guides for the Imperial soldier, the Gründerzeit district and railway kits, the 48-player optimization, and her performance pass (`Optimization/`) |
| `.agents/skills/` | Copy of Astra's three skills from the PC: `senior-tech-artist` for units, `environment-tech-artist` for the world, `animation-tech-artist` for character animation |
| `docs/unreal-project/` | Text copy of the Unreal project's own `docs` folder: change log, both levels and the Gym, the camera build, the rifle, how it fires and the aim line, the vision rule, see-through, the Hornet, the Leaper, the menu, Map 01, the rifle's sound and reload, foliage edges, urban flora, Astra's placement guides, folder rules, how to measure, the scripts as text in `tools/`, the prompts the Unreal Assistant got in `prompts/`, and Map 01's layout in `Claude outputs/Map01/`. The copy is from 16 December, 12:40: since then the project's docs are sorted into topic folders (`Camera/`, `LevelDesign/`, `Vehicles/`, `weapons/`, `sound/`, `UI/` and more), which the next sync takes over. One newer file is here already: the TYPE-69's write-up, `WEAPON_TYPE69.md` (copied 20 December). Edit those in the project, not here. The images and HTML pages they link to stay in the project |
| `docs/LORE.md` | The local Lore version-control setup and how to run it |
| `prompts/` | Prompts that worked, each with two lines on what it produced (Q11) |

## Tool split

| Job | Tool |
| --- | --- |
| Anything inside Unreal (materials, post-process, Blueprints, levels, import) | Unreal Assistant (local Claude Code) |
| Modelling, texturing, mesh audits in Blender, and installing its own work in Unreal | Astra (ChatGPT / Codex) |
| Concept art and style sheets | Nano Banana (Gemini) |
| Local setup on the PC (servers, installs, scripts) | Claude Code CLI |
| Deep research | Claude Research mode |

## Related

- Shamble Frontlines repo (look brief, rendering plan, unit docs): https://github.com/Mergincanli/Shamble-Frontlines
- Look brief: https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/LOOK_V2.md
