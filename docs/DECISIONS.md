# Decisions

Newest at the bottom. Format: date, decision, and why where known.

- 2026-12-11: Try the Shamble comic look in Unreal Engine 5.9 as an experiment, alongside the browser build.
- 2026-12-11: Use the Unreal Assistant (local Claude Code, on the subscription) for engine work, not paid API keys.
- 2026-12-11: The comic look is a post-process: depth and normal ink, 2–3 cel bands, dark-brown ink colour.
- 2026-12-11: No line boil. Smooth, steady lines fit the lighting better. Mustafa later set the environment wobble to 0.23 with boil at 0.
- 2026-12-11: Hatching only in cast shadows on the ground, fixed to the world, with no animation.
- 2026-12-11: Paper-white floor as a neutral test surface.
- 2026-12-11: Build the conscript directly on Manny's skeleton (`SK_Mannequin`), so Manny's animations work with no retargeting.
- 2026-12-11: On the conscript, remove the button below the belt. Mustafa reads it as an AI artefact.
- 2026-12-11: Merge modular props into one mesh only after detailing, keeping the source pieces.
- 2026-12-12: Split tools: Claude for Unreal and reasoning-heavy work, Astra for Blender modelling and textures.
- 2026-12-12: Keep the colour fix without replacing the tonemapper (the replacement crashed on Play stop). Exposure Compensation stays at 0.
- 2026-12-12: Version the Unreal project with Lore, on a local server only. Not Perforce.
- 2026-12-12: Modular kit grid: 400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner.
- 2026-12-12: Kit doors and windows must be real openings you can walk, see and shoot through. Closed versions are optional pieces.
- 2026-12-12: Foliage gets no ink line, following the Shamble rule of no black line on vegetation.
- 2026-12-12: Variety matters: several building types, and per-piece variation within a kit.
- 2026-12-12: The player character is excluded from the line wobble, because it's noticeable up close.
- 2026-12-12: Generate LODs in Unreal, not in Blender.
- 2026-12-12: Keep a text-only docs repo (this one) as memory across chats and models.
- 2026-12-12: Build an architecture reference library: research first, then a database site, then curate, generate and build.

## Pending

- Whether Shamble Frontlines moves to Unreal or stays in the browser. Suggested test: one to two weeks rebuilding the core loop in Unreal (one soldier, shooting, the comic look) plus a small web-export test, then compare honestly.
