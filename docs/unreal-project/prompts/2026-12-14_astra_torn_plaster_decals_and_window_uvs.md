[$environment-tech-artist]\(C:\\\Users\\\MErgi\\\\.codex\\\skills\\\environment-tech-artist\\\SKILL.md) (load the skill before doing anything)\
\
Read D:\ChetGTP\outputs\AGENTS.md first.\
\
Damage set, stage 2 is approved: the painted run looks very good, the torn plaster round the breaks is the best part, and the stepped collision is right. Before stage 3, one kit-wide job: the torn-plaster patches. Then stop.\
\
Attached: Unreal screenshots of House B, a window and the shelf, and your stage 2 renders, with my circles.\
\
The problem: repetition\
\- The cream torn-plaster patches are painted into the brick of T_Kit_Quarter. So every brick wall shows the same patches in the same two bottom corners: every bay of House B, every piece on the shelf, every bay of the six-bay run.\
\- I like the effect. I want it under control: some walls clean (window walls too), some with a patch in one corner only, some running across the joint where a brick bay meets a plaster bay, some away from the edges.\
\- The same the other way round: on plaster walls I want brick showing through torn plaster away from the breaks too, like round your breaks (my circles on the plaster run).\
\
1\. Clean brick\
\- Repaint the brick regions of T_Kit_Quarter without the baked patches. Keep everything else as it is: the colours, the 40 x 17.5 cm bricks and their mortar, the cracks, the layout and the UVs.\
\- The damage set's intact faces use this atlas, so they go clean with it.\
\
2\. A decal set I place myself in Unreal\
\- One new texture holding all decals, named the kit's way.\
\- Torn plaster on brick: cream remnants like today's, shaped for a bottom corner (left and right), a top corner, a strip along the plinth or along the band under the cornice, a free island, and a few that straddle the joint between two bays.\
\- Brick through plaster: holes where the plaster has fallen off, small to large, for corners, edges and the middle of a wall, drawn like the torn plaster round your breaks.\
\- At least three shapes of each kind, so no two look alike.\
\- Paint the ink edges in, as on the breaks: kit pieces get no inner ink lines in Unreal.\
\- Brick and plaster in the exact colours and courses of T_Kit_Quarter. Give the brick its own mask, so Unreal can tint it per building later.\
\
3\. A short placement guide\
\- Where patches look natural (near the plinth, under sills, beside pilasters, where brick meets plaster), the size of each decal in cm, and how to line a straddling patch up across a joint.\
\
Also fix\
\- On an open window seen from above, the keystone has a teal face and the lintel two teal slivers (screenshot attached): probably UVs landing on the shutter green. Find the piece and fix its UVs.\
\
Don't change: any other mesh or UV, the bay grid, collision, names, the roof atlas, the damage set's break paint.\
\
Show me\
\- House B's front from its recipe at the gameplay camera, three versions side by side: as now, clean, and clean with a set of decals placed the way you'd recommend.\
\- The six-bay run in both finishes, clean and with decals.\
\- The decal sheet on one page, each decal labelled with its size.\
\
Report: which regions of T_Kit_Quarter changed, the decal texture's size and texel density, the decal list, and the Blender version you saved with.\
\
Work in place: same names, one zip of the current T_Kit_Quarter in \_archive first.\
\
Then stop. Stage 3 of the damage set comes after this.
