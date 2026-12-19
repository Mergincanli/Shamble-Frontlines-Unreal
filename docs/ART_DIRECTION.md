> Copy of Astra's rules file `D:\ChetGTP\outputs\AGENTS.md`, taken 19 December 2026, 20:20 (Amsterdam time). The file on the PC was last changed that day at 19:37: Astra added the section "UE 5.9 performance" after her profiling of 48 soldiers. The copy before this one was of 01:01 that day. Below this note it is word for word.
>
> It is here so Astra's cloud chats can read it. Since 19 December 2026 this file on GitHub's `main` is the master (Mustafa's answer to Q66). A change made on the PC is pushed here when it is ready, so the PC can be a step ahead in between; the routine is in `HANDOVER.md` under "Standing rules".
>
> **For a cloud chat:** nothing on `D:\` or `C:\` can be reached from the cloud. That touches four sections. "Task prompt archive" and "Unreal installations" need the PC: skip their steps and say so in your report. "UE 5.9 performance" links to the standards file on the PC: its copy is [`PERFORMANCE_AND_UE59_STANDARDS.md`](PERFORMANCE_AND_UE59_STANDARDS.md) here, and [`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md) is the page to read before it. The handover files that "Chat handover" links to (`Docs/README.md`, `Docs/ART_NOTES.md`, `Docs/WORKFLOW.md`) are in [`astra/`](astra/README.md) here, and the three skills are in `.agents/skills/` at the top of the repo. The notes are copies of 19 December, 20:20; the date of each skill is in `.agents/skills/README.md`.

# Shamble Frontlines · Art direction

Apply these rules to art in this project. Both `$senior-tech-artist` for units and `$environment-tech-artist` for the world read this file before work. Use the latest explicit brief for the requested change. Keep standing decisions here, asset-specific settings beside the asset, and general techniques in the skills. When a project decision changes, update this file once and refresh the requested assets only.
Use $animation-tech-artist for character animation, locomotion, weapon holds, animated clothing and Unreal motion proofs. Use $senior-tech-artist for unit construction and source asset changes.

## UE 5.9 performance

Read the [UE 5.9 performance standards](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/PERFORMANCE_AND_UE59_STANDARDS.md) before changing character ticks, animation, visibility, level density, rendering, networking or performance budgets. Keep those tables and the decisions log current after verification. The local 48-character evidence does not certify 48 networked players. A proposal grants no permission to edit the live game. Preserve the approved look and show matched comparisons before requesting a visual trade.

## Task prompt archive

- Before starting each task, save the user's original task prompt in `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal\docs\prompts`. Do the same for each follow-up that adds or changes work.
- Use one UTF-8 Markdown file per prompt, named `YYYY-MM-DD_astra_topic.md`. Use the date the user sent it in Europe/Amsterdam and a short, descriptive topic. Keep earlier files intact. If a different prompt would have the same name, add a number to the topic.
- Copy the user's text verbatim, preserving spelling, punctuation, formatting and line breaks. Include any pasted task brief in full in the same file. Omit automatic attachment listings, interface text and assistant messages. Add no headings, summaries or commentary.
- If the original is missing from the conversation, check the session logs and referenced pasted text. Report anything you cannot recover. Never reconstruct a prompt from memory.

## Chat handover

Use `D:\ChetGTP\outputs` as the main local library for game assets before Unreal import. Study existing work there for similar briefs. Keep shared project knowledge and source links in [Docs](Docs/README.md), with the detailed evidence beside each asset.

- At the start of every new chat, read the [current handover](Docs/README.md) before starting work. Read the relevant [art notes](Docs/ART_NOTES.md) and [workflow](Docs/WORKFLOW.md), then check the [visual references](Docs/Links/ArtHandover.html) for the work in scope. Carry forward settled decisions unless the latest brief changes them.
- After every significant milestone, update the handover before reporting completion. Milestones include an approved proof, a rollout, a changed decision or a fix that teaches us how to prevent a repeat mistake. Date the update, explain what changed and why, link the evidence, and record what was verified and what remains open. Distinguish proofs, approvals and installed changes.
- Keep the status in the handover README current. Add lessons and repeatable checks to the relevant notes and refresh affected visual links. Preserve useful earlier comparisons and label superseded guidance so the next chat can build on what worked.

## Unreal installations

These rules apply to every job that asks Astra to install or update anything in `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal`.

- Never install while the Unreal Assistant is working in the editor. If you are unsure whether it is working, ask the user first and wait for confirmation that the editor is available.
- Load each asset you intend to change fresh from disk. Preserve unsaved work and save only assets you added or changed.
- Add a new entry at the top of the Unreal project's `docs/CHANGELOG.md`, marked **Astra**. List every asset added or changed and every setting switched, including asset settings such as **Never Stream**. Record which asset each setting applies to and its new value.

## Gameplay camera

Judge readability, silhouette, colour separation, seams and detail at 100% on the gameplay frame. Use perspective with square pixels, zero roll and Blender Sensor Fit set to Vertical. Take the soldier’s feet or a marked point on the street as the origin. Measure horizontal offsets along the camera’s ground direction.

| Setting | Value |
|---|---:|
| Height above feet | 24.5 m |
| Distance behind feet | 34.7 m |
| Aim ahead of feet | 4.5 m |
| Aim height | 1.2 m |
| Vertical field of view | 13° |
| Heading relative to the map grid | 64° |
| Frame | 1920 × 1080 |

The offsets give a pitch of about 30.73° down. A 1.8 m soldier should be about 169 px tall and a wall gets roughly 1 px per cm. Check framing with a standing proxy. Keep the artwork match camera, close-ups and presentation lenses separate. Preserve approved proof cameras during revisions.

## Look order

The living comic direction is “XIII meets Red Alert 3, lit like Planetary Annihilation”. Keep scenes bright and readable, with bold ink and lush environments. Review the composition in this order.

1. **World.** The calmest layer. Keep streets, structures and foliage legible without competing for attention.
2. **Units.** The strongest colour and contrast. Test the silhouettes and all three teams against representative street, plaster, roof and foliage backgrounds, in light and shadow.
3. **Effects.** Glows and transient effects get the brightest values. Preserve readable unit shapes underneath them.

Unreal Engine 5.9 provides ink, cel bands and shadow hatching through the project post-process. Keep view-dependent outlines out of base colour. Buildings carry black lines on edges and openings only. Unit contours are heavier. Trees and vegetation use stencil 3 with no engine ink. Draw leaf edges in the foliage material. Default to 1.3 cm, deep green-brown #383D24 and strength 1, never near-black. For Townhouse vine starts, use the overlapping leaf knot in proof A as the shape reference. Screen strokes below about 1.5 px at the reference resolution can shimmer. Test movement and thin detail in the actual game.

Default to warm sunlight, cool shadows and gentle contact darkening so interiors read from above. Keep gameplay preview materials light-responsive and avoid emission as a shadow lift. Treat stylised Blender reference renders as separate proofs. Judge final colour, line width and values in Unreal under the game grade.

## Faction palette

These are **sRGB material inputs**. Convert to linear once for linear sockets. A lit pixel is a separate measurement. The owner may tune instance parameters in Unreal.

| Team | FactionPrimary | Use |
|---|---|---|
| The Empire | `#993486` | Plum starting point. Linear RGB ≈ (0.31855, 0.03434, 0.23840). Empire reference art clusters around 310–317° hue. |
| Soviets | `#D41414` | Implemented red. Match `PadColor` and `CoatAccent` where used. |
| Allies | `#1F6FF0` | Blue target. Retain the navy base `#003F88`. |

Hornet 11 belongs to the Empire. Keep the warm cream enamel, red blossom, dark print and numerals independent of faction colour. The hero-frame sample and its tolerance live in the Hornet review. Never infer ownership from a marking. Treat delivered asset palettes as snapshots of decisions here.

## Map one · World palette

Use these sRGB base colours. Keep weathering and local variation close enough to maintain each material’s role under gameplay lighting.

| Material | Base |
|---|---|
| Ground and street | `#B8AD98` |
| Stone | `#D0C2A2` |
| Plaster | `#E6DDC8` |
| Timber | `#4A3A2E` |
| Roof tile | `#A98470` |
| Mansard roof metal | `#75988A` |
| Foliage | `#7A9A62` |

Brick: the Townhouse Quarter brick as it is now (T_Kit_Quarter) is the reference for every brick kit. New brick buildings match it. Other colour variants of buildings come only when I ask for them, as variants beside it.

## Approved look and budgets

**Standing rule — “never trade an approved look for a budget without showing both”.**

Keep the approved version recoverable. If a cost cut changes the look, show the approved and proposed versions side by side at the gameplay camera, matching framing, lighting, exposure, grade, resolution and displayed scale. Name the visible loss and the measured saving per piece and at expected density. Give a recommendation. Preserve the approved version until the owner chooses a visible compromise. A candidate over a hard limit still fails that limit. Keep looking for a way to meet both goals and report any unresolved conflict.

## Map one · Construction and play

- The ruined town has half-timbered buildings with tiled roofs and plastered buildings with towers. Design interiors, upper floors, cutaways and rubble routes for play. When the occupied building opens up, entrances, floors and traversal must still read from above.
- Default damage progression goes from intact to damaged to exposed ruin. Debris and planks can create routes. Keep intended walks at or below 40° where possible. Test against the project movement settings. Unreal’s default walkable angle is about 44.8°.
- Use 400 cm bays, 350 cm storeys, 40 cm walls and a bottom-left kit pivot at the contact corner. Keep mating edges straight and snapped. Paint details below about 8 cm in all dimensions. Reserve modelling for visible shape, junctions and gameplay needs. Put unique story marks on variants or decals.
- Use one shared 4096 × 4096 atlas per kit, roughly 2.5 texels per cm and at least 16 px padding. Preserve existing UV roles and mask channels. Use `SM_Kit_<Kit>_<Name>`, `T_Kit_<Name>` and `M_Kit_<Name>`. Use simple `UCX_` boxes per kit mesh. Use the latest approved audit’s per-piece limits. A unit’s budget does not apply to a kit.
- Keep existing asset names and paths. Before revision, archive the affected originals in a verified ZIP under `_archive/`. Preserve originals until the new delivery is checked. Respect the owner’s export boundary and requested deliverables.
- The owner’s target tools are Blender 5.2.3 and Unreal Engine 5.9. Report the versions actually used and separate Blender evidence from engine tests. Keep handoffs short, with the result, proof and anything still unverified.
