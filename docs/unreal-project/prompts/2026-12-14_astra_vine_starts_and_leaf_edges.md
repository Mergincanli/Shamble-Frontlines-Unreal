Task: two foliage fixes, from my screenshots (attached). The ivy leaves look great. The lumps where the vines start don't, and the leaf outline differs between pieces, with no way for me to tune it.\
\
This changes the settled foliage look of 13 December, at my request, in two places: the vine lumps get redone, and the leaf edge moves from the paint into the material. Everything else stays: no engine ink on foliage (stencil 3), edge colour #383D24, never near-black.\
\
Budget: about 1 hour 45 minutes. Part 1 first; if it passes 50 minutes, finish it, save, report and stop. If a step needs a project-wide setting, a plugin or a change outside the foliage, stop and ask me first. Don't work in the editor while the Unreal Assistant is working there. Take the captures as described in docs/HOW_TO_MEASURE.md.\
\
Part 1. The lumps where the vines start (proof)\
\- Now: the five vine pieces start from solid lumps wrapped in the big leaf-mass tiles of T_Kit_VinedMoss. Next to the crisp hanging leaves they read as a mossy sponge. Same for the moss pads along the top of the dense ivy curtain, whichever piece they belong to.\
\- They were made solid on 13 December because flat cards wider than about 25 cm read as crumpled paper from the game camera. That limit applies to these lumps, and it stays.\
\- Make two versions of SM_Fol_Moss_Swag:\
&#x20; \- A, leaf knot: same place and about the same size, built from the vine's own leaves at the size of the hanging ones, shingled tips down and outward, over a small dark core that only shows in the gaps.\
&#x20; \- B, no lump: the stems climb over the ledge and run along its top with a few leaves, the way real ivy grips a cornice.\
\- At most 2,000 triangles each. Install both in /Game/Shamble/Proofs/Foliage and place them next to the current swag in Lvl_Design_01. Leave the other four vine pieces alone until I've picked.\
\- Captures: game camera and close up; current, A and B side by side.\
\
Part 2. The leaf edge becomes a setting\
\- Now: the dark rim is painted into the leaf pictures. T_Kit_Ivy got the settled edge on 14 December; T_Kit_VinedMoss still has its older one. M_Fol_Ivy and M_Fol_VinedMoss only show the picture. So the rim grows and shrinks with each leaf, the vine pieces don't match the dense ivy, and I have nothing to tune.\
\- Wanted: one parent foliage material with three settings: Edge Width in cm, Edge Colour, and Edge Strength from 0 to 1. The width is the same in centimetres on every leaf, whatever the leaf's size or the mesh's scale.\
\- Defaults: the dense ivy curtain (SM_Fol_Ivy) looks the same as today from the game camera. Measure its rim in cm and use that (the settled number is 1.3 cm; tell me if it measures otherwise). Everything else starts from the same defaults, so it all matches. Also tell me what the vine pieces' rim measures today, in case I want them back.\
\- One material instance per family, in the foliage Materials folder, all at the defaults: the ivy curtain, the ground moss bush, the five vine pieces and the two proofs, the 16 painted leaves, the 11 painted clumps. Point the meshes at them. Leave M_Fol_Ivy and M_Fol_VinedMoss in place, unused, and list them so I can delete them later.\
\- Suggested method, yours to change: both leaf pictures without the painted outer rim, the colour padded out past each leaf's outline, and the alpha as a soft distance field with the outline at its middle. The material draws the rim from it and turns cm into texels with screen derivatives, so mesh scale doesn't matter. Painted veins and inner detail stay. Keep each atlas's layout so the UVs still fit. Keep the texture sizes and settings, apart from what the distance field needs (say which).\
\- Check: game camera and close up, before and after at the defaults. The ivy curtain must look the same; if it doesn't, stop and show me. Then show the edge at half and at double the default. Report the shader instruction count before and after.\
\
Write it down: a CHANGELOG entry, and a new docs/FOLIAGE.md, linked from README, that says in plain words which settings I have, where they are and what each does.\
\
Save only the assets you changed or made: read the dirty list first.
