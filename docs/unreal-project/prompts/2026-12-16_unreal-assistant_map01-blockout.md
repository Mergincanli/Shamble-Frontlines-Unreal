Save this prompt word for word as docs/prompts/2026-12-16_unreal-assistant_map01-blockout.md before you start.

Read docs/README.md first, then docs/HANDOFF.md, the top of docs/CHANGELOG.md and FOLDERS.md. Astra works in this editor too, so reload from disk anything you change.

Task: a new, separate level with the blockout of Map 01, my first map for three teams. Build only the layout: ground, water, the raised centre, the hills, the ramps, harvester spots, placeholder structures and placeholder cover. I'll dress and populate it myself afterwards. Don't touch any other level.

Budget: about 90 minutes, at most 6 captures. If a step needs C++, a new plugin, a project-wide setting or more captures, stop and ask me first.

The layout is in docs/Claude outputs/Map01/. Map01_Layout.json holds every shape and spot in metres, traced from my sketch (Map01_Sketch.png) and made exactly symmetric; its readme block explains each field. Map01_Layout.png shows how it should look from above. Build from the JSON, not by eye, and don't change the layout itself: if something in it can't work, tell me. The map is about 370 m across, the centre about 110 m.

1. The level: /Game/Shamble/Maps/Lvl_Map01_Blockout, without World Partition. The same sun, sky, fog and comic post-process as Lvl_Design_01, with the post-process covering the whole map.
2. Build it with one script that reads the JSON, with Scale (1.0) and the heights as inputs, so the whole blockout can be rebuilt in a minute when the numbers change. Keep the script in docs/tools/map01_1216/. Generated meshes go in /Game/Shamble/Maps/Map01/Blockout, with collision that matches their shape (complex as simple is fine for a blockout).
3. What to build, in the JSON's frame (X up the sketch, Y to its right, origin at the map centre), so the top view looks like the sketch:
   - Ground: one slab from the coast outline with the six lakes cut out, top at 0, 2 m thick.
   - Water, placeholder: one flat, plain blue plane at −0.6 m, reaching about 1 km out. Water blocks walking, not sight: invisible walls 3 m high along every shore that block soldiers and vehicles only, not sight, shots or the camera.
   - The raised centre and the three hills: their outlines raised to 3.5 m, solid, with straight sides. Their outlines already have a slot where each ramp comes up.
   - Six ramps, three to the centre and one per hill, as given: foot at ground level, rising to the top, at most 15°.
   - Cover, placeholder: the nine cover shapes as solid blocks 3.5 m tall.
   - Structures, placeholder: twelve solid boxes as given, 7 m tall, each with a label on top saying its team and type (Barracks, Refinery, Power plant, Vehicle factory). The same set in every base.
   - Harvester spots: nine markers as given, each a flat green pad of the spot's size. Make one small Blueprint for them, BP_HarvesterSpot, wherever FOLDERS.md fits it, with Team (A, B, C) and Kind (First, Second, Third), so harvesters can find them later.
   - Team starts: three Player Starts at the team starts, facing the centre, tagged TeamA, TeamB and TeamC. Play should start at C; the other two may stay inactive for now. If the camera already has a setting for its starting turn, set it so the centre is up the screen; if not, tell me and leave the camera alone.
4. Materials: the template's prototype grid from LevelPrototyping, tinted like the sketch: ground brown, the centre yellow, hills light gold, ramps white, cover grey, structures dark grey, spots green. The grid lets me read sizes.
5. Outliner folders under Map01: Ground, Water, Centre, Hills, Ramps, Cover, Structures, HarvesterSpots, Starts.
6. Check, and report the numbers:
   - Walks in Play at 6.3 m/s from start C: to the foot of the nearest centre ramp (the layout says about 21 s), to C's first and second spots, and to start A (about 45 s).
   - The narrowest walkable gap on those routes. The layout measures 10.6 m to C's second spot and at least 15.8 m elsewhere.
   - That a soldier can't step into the water anywhere, and that sight and shots do cross it.
   - That every ramp works for the soldier and the Hornet.
7. Captures: one top-down view of the whole map, and from the game camera: base C, the foot of a centre ramp, the top of a hill and the centre.

Not in this task: buildings, props, foliage, lighting design, harvesters and the game loop.

Write it down: docs/MAP01.md (what was built, the script, how to rebuild at another scale, the measured walks and gaps, what's open) and an entry on top of docs/CHANGELOG.md.

When you're done, save the level and every new asset.
