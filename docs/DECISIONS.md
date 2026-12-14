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
- 2026-12-13: Open questions live in `QUESTIONS.md`. Every repo update adds the new ones. When Mustafa brings an answer, it goes under its question with the date.
- 2026-12-13: Leaves get painted dark edges in a deep green-brown, never near-black. The rule becomes "no engine ink on vegetation; painted dark edges allowed". (Q01)
- 2026-12-13: The Hornet's gun is a turret with a limited arc: about 45 to 60° to each side, and about 65° up and down, tunable. Normal fire is a shotgun shell from the barrel holes, spreading vertically. Holding fire charges a beam, which is in the first version. (Q03)
- 2026-12-13: The Hornet drives like the web game's one-wheeler: it leans forward when driving forward and back when reversing, goofy but light. The lean is an animated spring on the chassis bone, not physics. (Q03)
- 2026-12-13: The Hornet keeps its size and width. The soldier disappears into it when he gets in and reappears when he gets out. A hatch or viewing slit stays optional. (Q04)
- 2026-12-13: Cream plus plum is the Empire read. The Hornet import has to confirm it next to the conscript. (Q05)
- 2026-12-13: Detail levels for units: if the 3,996-triangle Hornet looks the same as the 17,728 one in Unreal, it becomes the main model and Unreal generates anything lighter. The Hornet's textures are capped at 1024. (Q06)
- 2026-12-13: Motion blur is off. (Q08)
- 2026-12-13: Unreal and browser are separate games, developed in parallel. The Unreal version does not replace the browser game for now, and the browser game is being rewritten in Rust. Mustafa builds the Unreal version hands-on, with Astra for Blender assets and the Unreal Assistant. (Q09)
- 2026-12-13: Players can climb broken walls, and vaulting comes later. A climbable break reads as a rubble slope or as steps at vault height. Every other break is jagged and irregular. (Q12)
- 2026-12-13: Ruins match their building type in brick and material, and every building type gets its own ruin pieces. Loose rubble may share shapes and swap materials per kit. (Q13)
- 2026-12-13: The next Unreal task is a gun so the soldier can shoot, written fresh in Blueprints to learn. Heavy parts can move to C++ later. The rifle model comes from the web game's 3D design, rebuilt in Blender by Astra.
- 2026-12-13: Characters use Epic's Game Animation Sample (motion matching, on Manny's skeleton): the full library first, trimmed later.
- 2026-12-13: Procedural materials are for making textures. They are baked into plain textures before anything goes in the game, and the procedural source is kept. Grit such as dust and scratches is baked in. Variety comes from one cheap shared layer, such as decals or a dust mask.
- 2026-12-13: Content folders: everything under `/Game/Shamble/`. Level-Kit is split into Structures (by building type), Props, Foliage and Rubble. Characters (Shared, Allies, Empire, Soviets) and Vehicles (Allies, Empire, Soviets) get one folder per unit. Plus Weapons, VFX, Audio, UI, Core and Maps. Mustafa moves existing assets himself; after a move: Fix Up Redirectors, save, check in. The rules go in the project's `docs/FOLDERS.md`.
- 2026-12-13: For visual questions, Claude makes a comparison page with the screenshot next to an edited mock-up, so Mustafa can judge by eye.
- 2026-12-13: The first weapon is the AMK rifle (AMK-9 v4 from the web game). (Q20)
- 2026-12-13: The Hornet's gun tilts about 65° in total, starting at 25° down and 40° up, and Astra changes the mount where the model can't do it. The ten barrels of the artwork stay for now. (Q19)
- 2026-12-13: Whether motion matching fits the movement feel is decided by trying it. (Q21)
- 2026-12-13: **Foliage look SETTLED.** Vegetation gets no engine-drawn ink outline. Leaves and foliage sprites may carry a painted edge in a deep green-brown, never near-black: colour #383D24, about 1.3 cm wide in the world (about 1.5 px at the game camera). Ground moss uses the upright leafy cards from the earlier proof. The five rebuilt vine overlays keep their solid shapes and their look. Chosen after comparing versions with Astra from the game camera, also at reduced texture sizes. Don't reopen this unless Mustafa asks for a change. Astra handles the production work. (Q22)
- 2026-12-13: Building kits keep their shaped parts. Parts that curve or stick out (wedge stones, capitals, pillars, sills, lintels) carry the style and are modelled, never flattened to save triangles.
- 2026-12-13: The kit's pillar standard is square: flat shafts with a base block and a capital block. The curved top with its wedge stone stays on doors and balconies. The round-column doorway is kept as an extra.
- 2026-12-13: Townhouse roof: a mansard, 250 cm tall. The cut corner cuts 240 cm from the corner on both sides. Pillars run continuously: one base on the ground, plain shafts, one capital under the roof.
- 2026-12-13: Windows and balcony doors come in three states: shutters open (a real opening), shutters closed (solid) and bare (frame only). Loose shutter leaves and a loose balcony railing exist as their own meshes. Loose shutters have no collision.
- 2026-12-14: Mansard roofs are a weathered green, #75988A. The clay roof tile colour #A98470 stays for tiled roofs.
- 2026-12-13: The Unreal Assistant builds the shooting, and writes down how the Blueprints are put together so Mustafa can open them and tune them. This replaces the plan of 13 December that he writes the gun himself.
- 2026-12-13: Rifle, version one (starting points): fire only while aiming, one shot per 1.2 s, instant hit, aim point raised 120 cm on floors, 50 damage, no ammo and no spread yet. (Q20)
- 2026-12-13: The rifle model came through Astra, which rebuilt the web game's model as a game-ready mesh. (Q23)
- 2026-12-14: The soldier carries the rifle across his body when standing and walking, as on the conscript drawing. The Unreal Assistant is building that pose.
- 2026-12-13: The Sickle is built at about 6.5 m between the leg tips, smaller than on the artwork, and in three stages with a stop after each: blockout and rig proof, final model, final skin and export. It has one exhaust on each side.
- 2026-12-13: Big Astra jobs run in stages with a stop after each. The rig or the fit is proven on a grey blockout before any detail or paint.
- 2026-12-14: The Sickle is now called Leaper everywhere, files and assets included, with no spaces (`Leaper_GAME.blend`, `SK_Leaper`). (Q26)
- 2026-12-14: Leaper: 6.50 m between its planted feet; the blades and the landing reach about 7.5 m, the leap 8.25 m. Streets it should use are about 10 m wide; narrower lanes stay infantry-only. A starting point. (Q26)
- 2026-12-14: Leaper: the leg limits follow Astra: upper legs 46° up and 38° down, blades from 10° folded in to 50° out. (Q26)
- 2026-12-14: Leaper: triangle ceilings of 32,000 / 16,000 / 7,200 / 2,800. Mustafa wants to test the limits as far as possible. (Q26)
- 2026-12-14: The brick stays as it is. Its lighter bricks already help the soldier read against it. Other colour variants of the buildings will be tried later. (Q14)
- 2026-12-14: No heavier outline on units; the 3 px line stays. The heavier version looked uglier. (Q17)
- 2026-12-14: Open doors and windows get a darker, cooler interior, so they read as a way in. Floor boards running into the house are a possible extra. (Q15)
- 2026-12-14: Hatching stays as it is: it fades out before the game camera's distance, so the game shows none. Mustafa finds the look more artistic without it. (Q16)
- 2026-12-14: The Townhouse brick as it is now is the reference for every brick kit. The line "Keep environmental reds, blues and violets muted and light" in Astra's `AGENTS.md` was never Mustafa's decision and comes out. (Q14)

## Pending

Open questions are in `QUESTIONS.md`. When one is answered and the answer is a decision, it gets a dated line above.
