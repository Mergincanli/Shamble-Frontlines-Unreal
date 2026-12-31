# Shamble Frontlines (Unreal Engine 5.9): docs

Last updated: 2026-12-28 02:30 (Amsterdam)

Cap: 400 words. Shamble Frontlines is a top-down team shooter with a "Living Comic" look: 48 players fight 16 against 16 against 16 as the Soviets, the Allies and the Empire. It is built in Unreal Engine 5.9 with Blueprints only, versioned with Lore on Mustafa's PC. This public repo holds text only: where the project stands, Mustafa's decisions and the rules for the AI tools that build it.

## Tools

| Tool | Role |
|---|---|
| Astra (ChatGPT/Codex in Blender) | Models, textures, animation and audits; installs her work in Unreal |
| Unreal Assistant (Claude Code in the editor; "Fable" on Fable 5.2) | Everything inside Unreal: Blueprints, levels, imports |
| Advisor chat and this GitHub repo | Checks reports against files, writes prompts, keeps these docs |

## Reading Map

**Core Onboarding** (about 10,500 words), in this order:

1. [`docs/lateststatus.md`](docs/lateststatus.md): where things stand.
2. [`docs/DECISIONS.md`](docs/DECISIONS.md): Mustafa's rulings and his reasons.
3. [`docs/GAME_LOOP.md`](docs/GAME_LOOP.md): the match, money and what you buy.
4. [`docs/STATE.md`](docs/STATE.md): assets, settings, tools.
5. [`docs/OPEN.md`](docs/OPEN.md): tasks in his order.
6. [`docs/QUESTIONS.md`](docs/QUESTIONS.md): open questions.
7. [`docs/HANDOVER.md`](docs/HANDOVER.md): how the advisor role works.

**On-Demand References**, only when a task touches them:

- [`docs/VEHICLES.md`](docs/VEHICLES.md): every vehicle and its rules.
- [`docs/ART_DIRECTION.md`](docs/ART_DIRECTION.md): Astra's art rules (camera, palettes, construction).
- [`docs/LOOK.md`](docs/LOOK.md): the comic look's recipe and values.
- [`docs/KIT_SPEC.md`](docs/KIT_SPEC.md): what is installed, and kit rules.
- [`docs/PIPELINE.md`](docs/PIPELINE.md): concept art to Unreal, and prompting habits.
- [`docs/PERFORMANCE_GUARDRAIL.md`](docs/PERFORMANCE_GUARDRAIL.md): read before building anything, with Astra's [`docs/PERFORMANCE_AND_UE59_STANDARDS.md`](docs/PERFORMANCE_AND_UE59_STANDARDS.md).
- [`docs/LORE.md`](docs/LORE.md): the Lore setup.
- [`docs/Namingconventions.md`](docs/Namingconventions.md): Mustafa's naming rules for anything new.
- [`docs/PARKED.md`](docs/PARKED.md): ideas that wait, each with what it waits for.
- [`docs/astra/`](docs/astra/): Astra's handover notes.
- [`.agents/skills/`](.agents/skills/): Astra's three skills, and [`vfx-tech-artist`](.agents/skills/vfx-tech-artist/SKILL.md) for combat effects, shared with the Unreal Assistant, and [`unreal-animator`](.agents/skills/unreal-animator/SKILL.md) for animation in Unreal.
- [`prompts/`](prompts/): prompts that worked.
- [`docs/archive/`](docs/archive/): history, read only when Mustafa asks.

The live per-system Unreal docs, changelogs and Blueprint guides are on Mustafa's PC in `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal\docs\`, not in Lore yet (Q127), and not mirrored here.

Rules for AI assistants: [`AGENTS.md`](AGENTS.md).

## Related

- Shamble Frontlines repo (look brief, rendering plan, unit docs): https://github.com/Mergincanli/Shamble-Frontlines
- The loop's rules: https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/LOOP_V2.md
- Look brief: https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/LOOK_V2.md
