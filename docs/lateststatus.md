# Latest status

**Written: Monday 14 December 2026, 01:30 (Amsterdam time).** By Claude, the advisor chat, for Mustafa.

This is a one-page snapshot for a new chat that needs the context: what has been done, where each thing stands and what comes next. It is rewritten at every repo update. The details live in `STATE.md` (assets and settings), `OPEN.md` (next steps), `QUESTIONS.md` (open questions) and `DECISIONS.md`. A chat that takes over the advisor role reads `HANDOVER.md` first.

## In short

- The comic look, the game camera, two levels, the Townhouse Quarter kit and one soldier with a working rifle exist in Unreal Engine 5.9.
- On the night of 13 December the soldier got the AMK-9 rifle and can shoot target dummies. Since 00:25 he carries it across his body and aims only on right mouse.
- At 00:44 all content moved under `/Game/Shamble`, with a backup of the state before.
- Astra finished the big extension of the townhouse kit: roofs, a cut corner, balconies, pillars and shutters, 40 pieces. They are not in Unreal yet.
- Astra finished stage 1 of the Leaper (was Sickle), a Soviet four-legged walker: a grey blockout whose rig passed every motion test.
- Next: bring the kit in Unreal up to date and build the two test houses.

## What the project is

- Shamble Frontlines is Mustafa's team shooter with three factions (Soviets, Allies, the Empire), seen from a high camera. Look: "XIII meets Red Alert 3, lit like Planetary Annihilation", a living comic.
- The browser game continues and is being rewritten in Rust. The Unreal version is its own game with its own art rules.
- This repo holds text only. The Unreal project lives on his PC and is versioned with Lore.

| Tool | Job |
| --- | --- |
| Mustafa | Designs levels and tunes in Unreal, and makes every decision. |
| Unreal Assistant | Work inside Unreal. Its chats are not visible elsewhere, so it writes a file for every task. |
| Astra (ChatGPT / Codex) | Blender modelling, texturing and audits. Its outputs are in `D:\ChetGTP\outputs`. |
| Nano Banana (Gemini) | Concept art. |
| Advisor chat | Reviews reports and screenshots, checks them against the files, writes the prompts, keeps this repo. |
| Lore | Version control for the Unreal project, local server only. |

## Where each thing stands

| Item | Status | Next step |
| --- | --- | --- |
| Camera | Works, written down in `unreal-project/CAMERA_BUILD.md` | None |
| Comic look | Works. Motion blur off. Brick, unit outline and hatching stay as they are (Q14, Q16, Q17) | Darker interiors behind open doors and windows (Q15) |
| Design level | `Lvl_Design_01`: paper floor, shelf of kit pieces, example house, target dummies | Add the new kit pieces and the two test houses |
| Rifle | AMK-9 in his hand, shoots, version one. Carried across the body; aims only on right mouse | Walk and strafe set, front hand fitted |
| Townhouse kit in Unreal | The first import of 12 December only | Reimport the changes, import the 40 new pieces |
| Townhouse kit at Astra | Roofs, cut corner, balconies, pillars, shutters done and audited | Test under the comic look in Unreal |
| Foliage look | Settled, and applied in Astra's folder | Comes into Unreal with the reimport |
| Brick depth | Three versions stand in the design level | Q24 |
| Kit colour variation | Explained, nothing changed | Q25 |
| Leaper (was Sickle) | Stage 1 of 3 done: blockout and rig proof. Q26 a, b and d answered | Stage 2: prompt ready, its rear line waits for Q26 c |
| Hornet | Ready in Blender | Gun mount pass, then the import |
| Conscript | Fixed in Blender | Reimport and measure his colours |
| Half-timbered kit | Ready in Blender | Import and test under the comic look |
| Character movement | Manny's animations plus the template's rifle pose | Epic's Game Animation Sample |

## What was done on 13 December and that night

1. **Camera written down, foliage popping fixed, motion blur off.**
2. **Foliage look settled:** no engine ink on vegetation, a painted green-brown leaf edge (#383D24), leafy ground moss, vines as rebuilt.
3. **Voice brainstorm:** answers on the Hornet, the two games, ruins, folders and the animation plan.
4. **Design level made:** `Lvl_Design_01`, with a shelf to copy kit pieces from.
5. **Kit colour variation explained:** the kit material tints every piece by where it stands.
6. **Brick depth tested in Unreal:** current wall, projecting ledge and plinth, and a normal map.
7. **Openings fixed:** open windows and doorways got their modelled depth back, with square pillars as the kit standard.
8. **Townhouse kit extended in three stages:** grey blockout, final shapes with a paint proof, then paint and export. Green mansard roofs.
9. **Rifle in:** imported, attached, and shooting with a tracer, a hit mark and target dummies.
10. **Leaper (was Sickle), stage 1:** blockout and rig proof, 6.5 m wide, 29 bones, 833 motion samples passed.

## Decided

The full, dated list is in `DECISIONS.md`. New since the last snapshot:

- **Leaper** (was Sickle): the name everywhere, files included, no spaces. 6.50 m between the planted feet; streets about 10 m wide where it should go. Astra's leg limits. Triangle ceilings 32,000 / 16,000 / 7,200 / 2,800.
- **The brick stays** as it is and is the reference for brick kits. Astra's "muted and light" line for world reds comes out. Colour variants of the buildings come later.
- **No heavier outline on units.** The 3 px line stays.
- **Darker, cooler interiors** behind open doors and windows.
- **No hatching at the game camera.**

## Open questions

The full questions are in `QUESTIONS.md`. Open right now:

- Q26 c Leaper's rear: block the gun's dip over two small arcs, or shorter stacks?
- Q24 Which brick depth?
- Q25 How much may kit pieces differ in colour?
- Q07 How does the comic filter treat units with painted lines?
- Q18 How high is a ledge the soldier can get over?
- Q10 May this repo hold small images?
- Q11 Should the prompts that worked be saved in this repo?

## To do, in order

The full list is in `OPEN.md`.

1. Bring the kit in Unreal up to date and build the two test houses (prompt updated for the folder move on 14 December).
2. Rifle: walk and strafe set, then the front hand.
3. Leaper, stage 2 (prompt ready; its rear line waits for Q26 c).
4. Hornet: gun mount pass, then the import.
5. Game Animation Sample, conscript reimport, half-timbered kit.
6. Astra: take the "muted and light" line out of `AGENTS.md`; the Townhouse brick is the reference (prompt given 14 December).

## Risks and known problems

- Nothing of the new kit pieces is tested under the comic look: ink on roofs and pillars, the green against the red coat, speed with whole houses.
- Several Unreal Assistant chats worked in the project in one night, and one found files saved under it. One chat at a time, or reload from disk first.
- Nothing about the Hornet or the Leaper is tested in Unreal.
- Inside buildings the soldier is hidden at almost every camera turn. The cut-away is not built.
- The Lore store exists only on the PC, and a lot of new work is waiting for a check-in.

## Numbers worth knowing

| Thing | Value |
| --- | --- |
| Camera | 24.5 m up, 34.7 m back, 13 degree vertical lens, 30.7 degrees down |
| On screen at 1920 x 1080 | soldier 169 px tall, 1 m about 112 px, about 17 m of street across the screen |
| Kit grid | bay 400 cm, storey 350 cm, wall 40 cm, mansard roof 250 cm |
| Faction colours | Soviets #D41414, Allies #1F6FF0, Empire #993486 (starting point) |
| World palette | ground #B8AD98, stone #D0C2A2, plaster #E6DDC8, timber #4A3A2E, roof tile #A98470, mansard roof metal #75988A, foliage #7A9A62 |
| Rifle | 112 cm long, muzzle 86.4 cm ahead of the grip, one shot per 1.2 s, 50 damage |
| Hornet | 3.05 x 1.01 x 3.06 m |
| Leaper | 6.50 m between leg tips, hull 5.01 m, 3.82 m tall, 808 to 919 px wide on screen |

## How Mustafa works

- He often dictates by voice. Read for the intent.
- He wants short answers, an honest verdict and ready-to-paste prompts per tool.
- Decisions are his. Numbers are starting points.
- Judge every asset from the game camera, and judge colour and value in Unreal.
- For visual questions he wants a comparison page: the screenshot next to an edited mock-up.
