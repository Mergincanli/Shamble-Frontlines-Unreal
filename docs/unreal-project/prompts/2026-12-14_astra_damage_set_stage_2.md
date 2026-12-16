[$environment-tech-artist]\(C:\\\Users\\\MErgi\\\\.codex\\\skills\\\environment-tech-artist\\\SKILL.md) (load the skill before doing anything)\
\
Read D:\ChetGTP\outputs\AGENTS.md first.\
\
Damage set, stage 1 is approved: the breaks run across the joints, the cornices end in broken stone, the exposed courses follow the wall's bricks. This is stage 2: final shapes for all 16 pieces and a paint proof on the damaged pieces of the six-bay run. Then stop.\
\
The goal: a ruin that reads as part of the same house. The old ruin pieces failed exactly there: bigger bricks, a more orange red, cornices cut straight at the joint.\
\
1\. Colour match by construction\
\- The intact faces of every damage piece use the same atlas regions, texel density and material set-up as the intact wall piece they replace. Then they match by construction, not by eye.\
\- New paint (exposed brick, broken stone, plaster edges, cracks) goes in one new atlas at the kit's texel density, as the second material slot. If it should go into free space in T_Kit_Quarter instead, tell me why before you do it. Don't change T_Kit_Quarter or any of the 124 kit files.\
\- The exposed brick is the Townhouse brick: the same red, the same 40 × 17.5 cm size and the same mortar as T_Kit_Quarter, never a new red. Sample it from the atlas.\
\- Both finishes the kit has: in a plaster bay the break shows a plaster edge with brick behind it; in a brick bay, broken bricks.\
\
2\. Paint what the ink won't draw\
\- In Unreal, kit pieces get only an outer outline, no inner lines. So everything inside the silhouette is painted: dark mortar joints in the exposed brick, a dark line where plaster breaks away from the brick, dark cracks, darker cavities between broken chunks.\
\- A few cracks running out from the breaks into the intact wall, as on the blockout. Never across a whole bay.\
\- A little soot and plaster dust near the breaks, fading out within about a metre. Subtle: the world stays calmer than the units.\
\- The inside face: plaster broken back near the break, with the same brick courses behind it, and a crack or two. The camera turns, so the inside is seen.\
\- The broken window in the ruin bay: painted like the intact window, chipped.\
\
3\. Final shapes and collision\
\- Keep the silhouettes, joints and brick courses from stage 1. Change shapes only where the paint needs it. Budget: under 3,000 triangles per piece.\
\- Collision: stepped UCX boxes that follow the break within about 25 cm, so shots and sight lines pass over the low parts. No box higher than the masonry under it.\
\- Breaks stay non-climbable for now (jagged, no clean ledge). Climbable breaks come later with vaulting.\
\
Don't change: the 124 existing kit files, the bay grid (400 cm bays, 350 cm storeys, 40 cm walls), the joint positions, the piece names.\
\
Show me\
\- The painted six-bay run at the gameplay camera, four turns, 1080p, in sun and in shade, next to the 1.80 m soldier. Its intact bays are the check: no colour step where intact meets damaged.\
\- J1 and J3 at three times size, outside and inside.\
\- One render of the run with the collision boxes shown.\
\
Export the damaged pieces of the run as FBX, with the new atlas, into a Proof folder, using the kit's export settings from PLACEMENT.md, so I can check them in Unreal next to the houses.\
\
Report: what each atlas holds, the texel density, the exposed brick's median colour next to the atlas brick, triangles and collision boxes per piece, the rubble this set would need at the foot of the breaks (suggest, don't build), and the Blender version you saved with.\
\
Folder: D:\ChetGTP\outputs\Environment\Quarter_Damage. Leave Quarter_Damage_Blockout as it is.\
\
Then stop. Stage 3 paints the other pieces and exports the full set.
