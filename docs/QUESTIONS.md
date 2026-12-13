# Open questions

Last updated: 13 December 2026, 17:45.

Questions that need Mustafa's answer before work can go on, or that are worth talking through first. This is the one place for them.

**How this file works**

- Claude adds new questions at every repo update. A question keeps its number for good.
- When Mustafa brings an answer, it goes under its question with the date, and the question moves to "Answered". If the answer is a decision, it also gets a line in `DECISIONS.md`.
- If you are a chat talking these through with Mustafa: help him think, then give him the outcome as a short list with the question numbers ("Q03: ..."), so he can bring it back here.
- Numbers and colours in the options are starting points that Mustafa tunes.

## Open

### Foliage

**Q01. Do leaves get a dark rim?** Asked 13 December 2026.
- **Background:** the first foliage kit had a near-black rim around every leaf. It was removed because the look rule says vegetation gets no black outline. Since then the wall ivy and the ground moss read flat, and Mustafa prefers the first kit.
- **Options:** (A) no rim, as now. (B) a dark green rim, which stays inside the rule. (C) a near-black rim like the first kit, which breaks the rule, so the rule would have to change.
- **Think about:** the world is meant to be the calmest layer on screen. How much ink can it carry before it competes with the units?
- **Blocks:** the foliage roll-out and the moss lines in `KIT_SPEC.md`.
- **Best answered:** after Astra's proof sheets, which show A, B and C side by side at game size.
- **Answer:** open.

**Q02. Should the foliage colour move to the world palette?** Asked 13 December 2026.
- **Background:** the leaves are yellower and stronger (about #6F833C) than the palette's foliage (#7A9A62).
- **Options:** keep the current greens, pull them to the palette, or change the palette entry.
- **Blocks:** nothing urgent.
- **Best answered:** in Unreal, after Q01.
- **Answer:** open.

### Hornet

**Q03. Does the Hornet's gun turn separately from the wheel?** Asked 13 December 2026.
- **Background:** the rig allows both. In the design the Hornet leans forward when it starts, leans back when it reverses, and a full charged shot tips it backwards as its weak moment.
- **Options:** (A) like a tank: the wheel follows the movement and the gun follows the aim. (B) the whole unit faces where it aims.
- **Think about:** with A, a shot to the side would have to tip the body sideways, and the rig only tips forward and back. Which one feels more like a nimble one-wheeler, and which makes the tip-back read as a clear weak moment for the enemy?
- **Blocks:** the driving-feel work after the import.
- **Best answered:** now.
- **Answer:** open.

**Q04. Is the Hornet the right size, and should it show a pilot?** Asked 13 December 2026.
- **Background:** it was scaled up 1.5 times so it reads as if a pilot fits inside. It is now 3.05 m long. The hull is 48 cm wide and a 46 cm pilot fits only as a bare outline.
- **Options:** leave it, go to about 1.9 times (3.8 m long), or widen the hull, which changes the artwork's slim shape. Separately: add a hatch or a viewing slit so it reads as crewed, or not.
- **Blocks:** nothing until the import.
- **Best answered:** after seeing it next to the conscript in Unreal.
- **Answer:** open.

**Q05. Does the Hornet read as Empire from the game camera?** Asked 13 December 2026.
- **Background:** about 10% of its surface is purple from above and from the side, and about 5% head-on. The plum (#993486) is quieter than the Soviet red and the Allied blue. The roof is mostly cream. Astra invented the roof, because the artwork never shows it.
- **Options:** leave it, add purple to the roof, or push the plum brighter in Unreal.
- **Think about:** what should tell a player "Empire" at a glance from above: the colour, the cream enamel, the flower, or the shape?
- **Best answered:** after the import, with the eight camera captures.
- **Answer:** open.

**Q06. Who makes the detail levels for units?** Asked 13 December 2026.
- **Background:** `DECISIONS.md` says "Generate LODs in Unreal, not in Blender" (12 December). The Hornet has four levels made by hand in Blender. At game size the heaviest (17,728 triangles) and the third (3,996) look the same.
- **Options:** (A) hand-made levels for units, generated ones for kits and foliage. (B) generate everything in Unreal and drop the hand-made ones.
- **Blocks:** how the Hornet import sets up its levels, and what Astra builds for the next unit.
- **Best answered:** now.
- **Answer:** open.

**Q07. How does the comic filter treat units with painted lines?** Asked 13 December 2026.
- **Background:** the Hornet's texture already has drawn lines and dots, and the filter adds its own. The same question is open for the conscript (the PAINT-TEST question in `LOOK.md`).
- **Options:** stencil 2 (full ink rules, as for characters), stencil 4 (outer outline only, as for the kit), or a new value for painted units with a heavy outer line and no inner lines.
- **Best answered:** after the import, which captures stencil 2 and stencil 4 side by side.
- **Answer:** open.

### Look and rendering

**Q08. Motion blur off?** Asked 13 December 2026.
- **Background:** it is on in Play. `LOOK.md` already lists motion blur off as the fix for smeared outlines. A frame taken while the camera turns is about half as sharp, with anti-aliasing playing a part.
- **Options:** off, on, or a short test of both first.
- **Best answered:** now.
- **Answer:** open.

### Project and repo

**Q09. Does Shamble Frontlines move to Unreal or stay in the browser?** Pending since 12 December 2026.
- **Suggested test, from 12 December:** one to two weeks rebuilding the core loop in Unreal (one soldier, shooting, the comic look) plus a small web-export test, then compare honestly.
- **Answer:** open.

**Q10. May this repo hold small images?** Asked 13 December 2026.
- **Background:** the repo rule says no binaries, so the contact sheets and the before-and-after pictures stay in the Unreal project. Links to them from the copied docs lead nowhere here.
- **Options:** text only, as now, or allow a few small images.
- **Answer:** open.

**Q11. Should the prompts that worked be saved in this repo?** Asked 13 December 2026.
- **Background:** the repo's own rule 5 says to save them under `prompts/`. They are long, and Mustafa asked for no bloat.
- **Options:** save the ones that worked, save none, or save a short note per prompt with what it produced.
- **Answer:** open.

## Answered

None yet. Newest on top, each with the date of the answer.
