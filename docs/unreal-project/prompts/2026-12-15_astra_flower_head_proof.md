[$environment-tech-artist](C:\Users\MErgi\\.codex\skills\environment-tech-artist\SKILL.md) (load the skill before doing anything) and then read the text below:\
Task: a small upgrade for the flowers in Urban Flora V2, as a proof first. Attached: my game-camera screenshot, close-ups of the roses and the hanging basket, and a reference rose.\
\
The flora already looks good from the game camera, and the leaves are great: don't change them. The flower heads (the red and pink roses, the yellow and peach flowers) read as faceted low-poly domes, a bit like little gems. Keep them low poly. What they lack is a subtle comic layer like the reference rose has: a few petal lines and some shading between the petals, so they read as layered petals and get a bit more punch.\
\
Budget: about an hour. Stop after the proof and show me. Nothing changes on the live assets until I say go. Don't work in the editor while the Unreal Assistant is working there.\
\
What I want:\
\- Petal lines: two or three dark strokes per flower head that mark the petal edges (crescents, a spiral for the rose), plus a thin outline along the flower's outer edge. Use a dark shade of the flower's own colour: deep crimson on red roses, dark rose on pink, warm amber-brown on yellow and peach. Never near-black, the same idea as the green-brown leaf edges.\
\- Shading: darker in the heart of the flower and in the folds between petals, lighter on the petal rims. The facets can stay; the paint should make them read as petals, not as cuts in a gem.\
\- Game camera first. A rose head is 11 to 23 pixels across there (18 typically), so every stroke must survive at that size: few and bold, no fine lines that turn to mush or shimmer. Judge it at the game camera first, then up close.\
\- Make the strength adjustable, like the leaf edge settings: petal lines, outline and heart shading as settings on the flower material, so I can turn them up or down.\
\- A suggestion for the outline on solid flower heads, yours to change: darken it in the material where the surface turns away from the camera, because a painted line can't follow the outline of a solid shape.\
\- Keep the triangle counts about the same (tell me if a flower head needs a few more), and keep the texture sizes.\
\
The proof:\
\- A red rose, a pink rose and a yellow flower, as proof copies in /Game/Shamble/Proofs/Foliage (for example the small rose pot and the hanging basket), placed on the museum shelf next to the originals.\
\- Captures in Unreal: the game camera like my screenshot, current and proof side by side, plus close-ups like mine.\
\- Don't change M_Flora_Opaque, M_Flora_Cards_Masked, their textures or the placed flora: copy whatever the proof needs.\
\
Write it down: a CHANGELOG entry, and a section in level_design_01/UrbanFloraV2.md with the settings and what each one does.\
\
Save only the assets you changed or made: read the dirty list first.
