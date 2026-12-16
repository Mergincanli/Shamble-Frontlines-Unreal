[$environment-tech-artist]\(C:\\\Users\\\MErgi\\\\.codex\\\skills\\\environment-tech-artist\\\SKILL.md) (load the skill before doing anything)\
\
Read D:\ChetGTP\outputs\AGENTS.md first.\
\
Brick fidelity proof. Your diagnosis is right: on the ruin pieces the top courses have dark mortar, chipped corners and edge highlights, while the wall below is the flat painted brick, so the step shows. I want to try bringing every brick wall up to the top courses' standard. This is a proof only: don't replace anything yet. Then stop.\
\
1\. Two versions of T_Kit_Quarter, brick regions only\
\- A, full: like the ruin tops. Dark mortar, chipped and irregular corners, thin highlights on bevelled edges, a little variation per brick face.\
\- B, halfway: the same chips and highlights, with the mortar only half as dark as in A.\
\- Keep the brick colour (the Townhouse red is the reference), the 40 x 17.5 cm size, the layout and the UVs. Paint only: no normal map, no new geometry. The plaster, stone, trim and roof stay as they are.\
\
2\. Install them in Unreal as proofs\
\- Into /Game/Shamble/Proofs/Brick: the two textures, with every setting of T_Kit_Quarter, and two material instances of M_Kit_Quarter with only the atlas swapped.\
\- Don't change T_Kit_Quarter, M_Kit_Quarter, any level or any placed actor.\
\- Write me three lines on how to put a proof on a wall myself (which material slot to set).\
\- Add an entry on top of the project's docs/CHANGELOG.md, marked "Astra".\
\
3\. Show me, at the gameplay camera, 1080p\
\- One brick bay of House B in three versions side by side: today, A and B, with the 1.80 m soldier in his red coat standing in front.\
\- The same wall turning slowly through 20 degrees: does the mortar grid shimmer at 1 to 2 px?\
\- The ruin top next to each version: is the step gone?\
\
Report: the share of dark mortar pixels in today, A and B, against the ruin tops; how the soldier reads against each; and anything that shimmers.\
\
Then stop. If I pick one, the decals' brick gets the same treatment when we roll it out.
