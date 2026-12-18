> **Copy for Astra's cloud chats.** These are Astra's handover notes from Mustafa's PC. This file is `D:\ChetGTP\outputs\Docs\Blender Modeler V1\README.md`, copied on 18 December 2026 at 22:25 (Amsterdam time); on the PC it was last changed that day at 22:06. Below this note it is word for word.
>
> Astra's chats on the PC add to these notes almost daily. The PC's files are the master, so this copy can be behind: go by its date, and ask Mustafa for a fresh copy when the work depends on the newest entries.
>
> **What works from GitHub.** `ART_NOTES.md` and `WORKFLOW.md` are next to this file. Where these notes link to `../../AGENTS.md` (Astra's rules), read [`../ART_DIRECTION.md`](../ART_DIRECTION.md): on GitHub that link opens the repo's own short `AGENTS.md` instead. The three skills are in [`.agents/skills/`](../../.agents/skills/) at the top of the repo, so the link to the animation skill in these notes works on GitHub too. Every other link (`file:///D:/...`, `../../Environment/...`, `../../Character/...`, `../../Vehicles/...`, `../../Weapons/...`, `../../../workshop/...`, `checks/`, `index.html`) leads to a file that is only on the PC. Nothing on `D:\` can be reached from the cloud, so say in your report which of those files you would have needed.

# Shamble Frontlines · Start here

**Art handover for Mustafa and the next Codex chat · 16 December 2026**  
[Visual guide](index.html) · [Decisions and mistakes](ART_NOTES.md) · [How to work and verify](WORKFLOW.md) · [Mustafa’s Unreal placement guides](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Placement_Guides/index.html)

Open [the dressed street after the flower rollout](../../Environment/Flower_Rollout/Views/After/Street.png) at 100%. Find the soldier first. Then look for deep openings, gaps in the greenery and variation across repeated pieces. Use [the earlier leaf-knot street](../../Environment/Quarter_UE/Foliage_Comparisons/Leaf_Knot/After/Example.png) to judge the hanging ivy.

## Find the right starting point

- **An environment asset needs a check.** [Six tested skill upgrades · 16 December](checks/Environment-skill.md) covers seams, repeated marks, camera matching, hanging plants, protected production data and rendering cost. Both skill copies are current. The five corner corrections still await rollout.
- **Character animation.** Start with [Animation Tech Artist](../../.agents/skills/animation-tech-artist/SKILL.md), including the Conscript run history, measured improvements and failure checks.
- **A vehicle needs work.** Start with [Leaper and Hornet](index.html#vehicles). For a paint or shape change, read [Vehicle appearance](ART_NOTES.md#vehicle-appearance). For source files, rigging, export or Play tests, use [Vehicle workflow](WORKFLOW.md#vehicle-workflow). For planted feet, [compare the same leg in 23 poses](checks/Leaper-contacts.html).
- **An image looks wrong.** [Diagnose a screenshot](ART_NOTES.md#diagnose-a-screenshot) pairs each mistake with a view that would have caught it.
- **A piece is missing from the shelf.** [Gym locations](WORKFLOW.md#gym-locations) gives the current rows and separates the Museum from the dressed examples.
- **A proof is approved.** [Prove a rollout](WORKFLOW.md#prove-a-rollout) shows how to find the full family and check what must survive. [Compare files on disk](checks/README.md) before trusting an old export.

**Source trap** · The production flower FBXs are in [Flower_Rollout](../../Environment/Flower_Rollout/FBX/). Re-exporting the older UrbanFlora_V2 study alone would lose the flower data in UV2–UV4.

## Open a new chat

Use `D:\ChetGTP` as the workspace. Paste the following, then add your brief. The files are the handover. The new chat can work without the old transcript.

```text
Continue Shamble Frontlines as Astra. Read D:\ChetGTP\outputs\AGENTS.md and D:\ChetGTP\outputs\Docs\Blender Modeler V1\README.md first. Archive my task prompt verbatim as directed. Load the relevant art skill and read the matching sections of ART_NOTES.md and WORKFLOW.md. Compare the newest delivery record with the actual source and a game-camera reference. Keep proofs separate from production and follow the stop point in my brief. If this is all I send, tell me where we left off and wait for my brief.
```

## What to read first

1. Follow the [prompt archive rule](../../AGENTS.md#task-prompt-archive) before work, including task-changing follow-ups. Save the original words in [docs/prompts](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/prompts/). [Art direction and installation rules](../../AGENTS.md) govern the project. This dated packet explains the decisions behind them. Check for newer instructions beside the work. The latest explicit brief sets the scope.
2. Load `$environment-tech-artist` for the world or `$senior-tech-artist` for units. Choose the relevant row below and inspect the actual image, asset and audit. [Art notes](ART_NOTES.md) explain what Mustafa saw and which changes held up.
3. For Unreal work, read the [project index](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/README.md), [engine handoff](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HANDOFF.md) and **newest entries** in the [changelog](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/CHANGELOG.md). The engine handoff predates several art revisions. Check the current files before relying on an old count or screenshot.

## Where the work stands

| Area | State at handover | Start with |
|---|---|---|
| Side-fed SMG · 18 Dec 2026 | Revision 02 for review. The magazine bends forward in plan only. The hold matches AMK-9 roll and clears Run 05 A. No Unreal import. | [Model review](../../Weapons/SMG/Review.html) · [Three views](../../Weapons/SMG/Review/Orientation.png) · [Equipped](../../Weapons/SMG/Review/Equipped.png) · [Handoff](../../Weapons/SMG/HANDOFF.md) · [Earlier concept](../../Weapons/SMG/Concept/Plan.md) |
| Soviet Conscript · 18 Dec 2026 | Run 10 for review. A’s sleeves clear the jacket and left shoulder through braking and idle. The same fit eases off on departure. A’s rifle dip, footwork and B are unchanged. No live change. | [Stop comparison](../../Character/Run_10/Review.html) · [A and B](../../Character/Run_10/Views/Conscript_Two_Runs.mp4) · [Blender](../../Character/Run_10/Blender/README.md) · [Run 09](../../Character/Run_09/Review.html) |
| Leaper · Soviets · 16 Dec 2026 | Blender Stage 2 delivered 14 Dec. Unreal Assistant imported all four levels on 15 Dec and recorded procedural walking in Play on 16 Dec. The old name Sickle and the “import pending” note predate that work. Full Blender skin and clearance sign-off remains unconfirmed. Part 3 awaits Q43–49 and approval. | [Blender handoff](../../Vehicles/The%20Soviets/Leaper/Handoff.md) · [Unreal §§1–16](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/LEAPER.md) · [Open decisions](https://github.com/Mergincanli/Shamble-Frontlines-Unreal/blob/78e5d0f822a33c4a241777e32a8d285b8cfb90e2/docs/OPEN.md) |
| Hornet 11 · Empire · 16 Dec 2026 | Unreal Assistant installed the enlarged vehicle on 14 Dec. In Lvl_Design_01 look under Vehicles/Hornet next to House A. Use the imported size for blocking. The early fitted camera and paint trials are comparison records. | [Source handoff](../../Vehicles/The%20Empire/Hornet/HANDOFF.md) · [FBX review](../../Vehicles/The%20Empire/Hornet/Review/FBX_Report.md) · [Unreal §§1–2](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/HORNET.md) |
| Petals · 15 Dec 2026 | Installed on all 14 V2 meshes. Shared MI_Flora_Petals, 195 heads, stable turns and mirrors. The old proof was isolated. | [Before and after](../../Environment/Flower_Rollout/Review.html) · [Current sources](../../Environment/Flower_Rollout/README.md) |
| Urban flora V2 · 15 Dec 2026 | Twelve rebuilt heroes plus blossom grass and fallen petals. Installed in the Gym at the original mesh paths. [Play views and saved actor list](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/UrbanFloraV2.md). | [Pre-petal comparison](../../Environment/UrbanFlora_V2/Audit.html#compare) · [Placement](../../Environment/UrbanFlora_V2/PLACEMENT.md) · [Checks](../../Environment/UrbanFlora_V2/Checks/Review.md) |
| Urban flora V1 · 15 Dec 2026 | Keep all six original ground scatter meshes. Twelve hero meshes were replaced in place by V2. | [Flora guide](../../Environment/UrbanFlora/Audit.html) · [Placement](../../Environment/UrbanFlora/PLACEMENT.md) · [Evidence](../../Environment/UrbanFlora/Checks/Review.md) |
| Street infrastructure · 15 Dec 2026 | The Unreal Assistant installed 14 meshes, four textures and two materials. All 20 saved packages matched the delivery on 16 Dec. | [Street review](../../Environment/StreetProps/Audit.html) · [Placement](../../Environment/StreetProps/PLACEMENT.md) · [Readback](../../Environment/StreetProps/Checks/StreetProps_UE59.json) |
| Townhouse | Production kit. Square door pillars, continuous pilasters, 240 cm cut and 250 cm mansard. Weathered green A is installed. | [Roof and houses](../../Environment/Quarter_UE/Audit_Roof.html) · [Openings](../../Environment/Quarter_UE/Audit_Openings.html) · [Placement](../../Environment/Quarter_UE/PLACEMENT.md) |
| Shutters | Bare, open and closed options. Straight balconies slide. Windows and diagonal balconies swing. | [Chooser · old shelf locations](../../Environment/Quarter_Opening_Choices/Openings.html) · [Sliding controls](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Placement_Guides/Sliding.html) |
| Plaster | Repeated cream corner patches removed. Thirty hand-placeable decals installed. The teal stone UV repair was on both **bare** window variants. | [Before, clean and dressed](../../Environment/Quarter_UE/Decals/Review.html) · [Sizes](../../Environment/Quarter_UE/Decals/PLACEMENT.md) |
| Brick | Flat, half and full are per-wall choices. Raised bricks and loose wear are installed as optional proofs. Clean wear-free paint covers the plain flat wall only. | [Mortar](../../Environment/Brick_Proof/Fidelity/Review.html) · [Tool and wear](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/Placement_Guides/Bricks.html) |
| Cut-corner brick alignment | Five corrected FBXs exist **separately**. The production files differ. Check the actual installed mesh before considering a rollout. | [Seam comparison](../../Environment/Brick_Proof/Fidelity/Joint/Before_After.png) · [Proof folder](../../Environment/Brick_Proof/Fidelity/Joint/) |
| Foliage | Leaf knot A installed on all five vine starts and the curtain pads. Adjustable material edges. Ground moss remains upright. | [Current audit](../../Environment/Quarter_UE/Foliage_Audit.html) · [Edge controls](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/FOLIAGE.md) |
| Damage | Stage 2 approved. Sixteen shapes, four painted in brick and plaster. Twelve still need new-surface paint. Stage 3 awaits a brief. | [Review and piece table](../../Environment/Quarter_Damage/Review.html) · [Proof only](../../Environment/Quarter_Damage/Proof/) |

**Latest delivery · 15 December 2026.** [The installed flower finish](../../Environment/Flower_Rollout/Review.html) uses the approved folds with individual rotations, mirrored strokes and warm grey-brown lines on white heads. Use [the current FBXs](../../Environment/Flower_Rollout/FBX/) for reimports. The old [three-plant proof](../../Environment/Flower_Proof/Review.html) was only in a separate project. No cleanup is needed in the live Gym. The geometry and actor checks passed. The added shader work is measured in instructions. Actual GPU time remains open.

**Production flora · 15 December 2026.** [Urban flora V2](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/UrbanFloraV2.md) is installed in Lvl_Design_01. Copy pieces from Museum/UrbanFlora at Y −5900. The twelve original hero mesh paths in UrbanFlora/Meshes now hold V2. Blossom grass and fallen petals sit beside the tree. The six old scatter types still use the original materials. V2 paints and materials live in UrbanFloraV2. The [standalone comparison](../../Environment/UrbanFlora_V2/Audit.html#compare) uses a separate mesh folder for preview. Avoid duplicating it into the live project. Four Play frames from a fresh disk copy show the installed meshes. The later [short turn](../../Environment/Flower_Rollout/Review.html#motion) covered seven roses. Wind, PCG distribution and GPU time still need separate tests.

**Earlier study · 15 December 2026.** [Urban flora V1](../../Environment/UrbanFlora/Audit.html) has a Blender street study, individual views and a separate UE 5.9 package. Use [the courtyard recipe](../../Environment/UrbanFlora/Courtyard.json) to recreate the plant placements. The kit has its own printed edges. Keep the existing adjustable ivy material and five vine pieces independent. Mustafa asked for a rebuild after finding the flowers flat, the masses solid and the leaves noisy. Use the comparison above.

**Street furniture · installed 15 December.** Compare [the earlier E7 Play view](file:///D:/Unreal%20Engine/Projects/Project%20DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/gym_play_E7_dressed_front.jpg) with the [Blender lighting studies](../../Environment/StreetProps/Audit.html). Keep the 14 mesh names, UV layout and independent glass control together if revising it. The original delivery page predates the Unreal Assistant’s installation.

**Brick variety.** The Blueprint, four meshes and twelve paint-proof assets live under `/Game/Shamble/Proofs/Brick/Variety`. The 1080p four-wall comparison used a private Play copy. The Gym has its own comparison at `Gallery/E6_BrickVariety` with a fourth wear example. The older `Proof_Brick` experiment is separate.

**No task is implied by this packet.** Keep the alternate finishes, the corner proof and the unfinished damage set separate until Mustafa requests a change. If he asks for the next damage stage, start with the [Stage 3 checklist](WORKFLOW.md#damage-stage-3).

## How to collaborate

- Take a detailed brief as the working agreement. Resolve routine choices from the files. Ask about a real ambiguity that affects the result, the agreed stop point or a required permission. Avoid asking Mustafa to choose a settled look again.
- He picks by eye in the game camera. Put a direct link to the comparison first. Explain the most visible change, what stayed fixed and any untested behaviour. A small table can support a choice. Never tune an image to a percentage.
- Preserve creative control. Prefer usable bare pieces, optional dressing, independent controls and repeatable seeds where variety matters. Keep the approved finish recoverable.
- If a miss shows up in a screenshot, explain the specific miss, inspect the related pieces and add a repeatable check. Only revise the pieces in scope. For a requested prompt, give one copyable block in chat.
- After a significant milestone update the affected row, the gallery caption and the linked evidence together. Record who installed what, when, and which questions remain open. Keep permanent rules in `outputs\AGENTS.md` and Unreal history in its own changelog. Earlier proofs are useful records of what was tried.

[Optional file comparison](checks/README.md) covers the 14 December baseline and the separate flower delivery. A later change deserves inspection. A matching file alone cannot prove it looks good.
