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
- 2026-12-13: The Unreal version gets its own art rules and direction, separate from the browser game's.
- 2026-12-13: The Empire purple in the Unreal version follows the Empire artworks: a plum purple, starting at #993486 and tuned in Unreal. It replaces #7B2FD6, which was a blue-violet.
- 2026-12-13: The Hornet is 1.5 times bigger than Astra's first build (about 3.05 m long), so it reads as if a pilot fits inside. A starting point.
- 2026-12-13: Never trade an approved look for a budget without showing both versions side by side from the game camera.
- 2026-12-13: "Update the repo" means: add the recent, useful project information to `docs/` in this repo, as summary or data. Keep it neat and organised, with no unnecessary bloat.

## Pending

- **Leaf rim.** No rim, a dark green rim, or a near-black rim like the first kit? A near-black rim breaks "foliage gets no ink line" (2026-12-12). Waiting for Astra's proof.
- **Detail levels.** "Generate LODs in Unreal, not in Blender" (2026-12-12) against the Hornet, which has four levels made in Blender. One of the two has to give.
- **Hornet size.** At 1.5 times a pilot only just fits. Go to about 1.9 times, widen the hull, or leave it.
- **Hornet gun.** Does it turn separately from the wheel, or does the whole unit face where it aims?
- **Motion blur.** Off, as `LOOK.md` says, or on as it is now.
- Whether Shamble Frontlines moves to Unreal or stays in the browser. Suggested test: one to two weeks rebuilding the core loop in Unreal (one soldier, shooting, the comic look) plus a small web-export test, then compare honestly.
