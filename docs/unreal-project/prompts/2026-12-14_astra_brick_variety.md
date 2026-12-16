Once you're done, the next task:  (regarding the earlier brick wall related)
Task: brick variety, from my notes on your brick proof. I want all three brick looks (today's flat, B half strength, A full mortar) as options I pick per wall. I also like raised bricks, but not the way they are on the 13 December test wall (Brick_B_Geometry in the Proof_Brick folder of Lvl_Design_01). The comic look draws an ink line around each raised brick, and the line flickers when the camera moves. The raised bricks sit in the same spots on every copy of that wall, and so do the painted crack and scratches, so a row of the same wall looks repetitive.\
\
This brings raised bricks back after my "plinth only" answer from earlier today, as an option per wall.\
\
Budget: about 1 hour 45 minutes. Do Part 1 first. If it passes 60 minutes, finish it, save, report and stop. If a step needs a project-wide setting, a plugin or a change to the comic look itself, stop and ask me first. Don't work in the editor while the Unreal Assistant is working there. Take the captures as described in docs/HOW_TO_MEASURE.md.\
\
Part 1. Raised bricks as a tool\
\- Raised bricks become separate small pieces instead of part of the wall mesh. Make three or four kinds (a whole brick, a chipped one, and so on), each the size of one painted brick, with no collision.\
\- Build a Blueprint I can add to a placed plain brick wall (SM_Kit_Wall_Brick first), whichever way is simplest for me. It needs three settings: Amount, Depth (how far the bricks stick out; start around 3 cm) and a Randomize button (or a Seed) that gives a new layout. It updates in the editor, not only in Play.\
\- Every piece lands exactly on a painted brick, using the course grid in docs/Placement_Guides/Decals/PLACEMENT.md. The pieces take the wall's own material, so they follow its brick look.\
\- No ink line on them, and no change to the comic look itself. Try custom depth off on the pieces first. If a line still shows, try stencil 3 (the foliage value). Tell me which one worked. If neither does, stop: the Unreal Assistant will add a rule to the comic look.\
\- Check in Play from the default game camera with a slow turn: no line and no flicker, including their small shadows. If the shadows shimmer, also try the pieces without cast shadows and show me both.\
\- Say what the other wall types (windows, doors, corners) would need.\
\- Captures at the game camera: a row of four plain walls, with the test wall next to the tool at different seeds and amounts.\
\
Part 2. The painted marks (proof)\
\- The crack and scratch marks are painted into the plain wall, so they repeat on every copy. Make a proof copy of the plain wall's paint without them, and turn the marks into six to eight decals (in the decal set or a small new one), placed the same way as the torn plaster.\
\- Show the same row of four walls: today's, and clean walls with the marks placed differently on each, plus the raised bricks from Part 1.\
\- Proof only: don't change T_Kit_Quarter, the brick proofs or any placed house.\
\
Write it down: a CHANGELOG entry, and a short page in docs/Placement_Guides, linked from its README, on how to use the tool: where it is and what each setting does.\
\
Save only the assets you changed or made: read the dirty list first.
