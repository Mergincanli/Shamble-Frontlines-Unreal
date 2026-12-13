# Changelog

Newest entry on top. One entry per piece of work, six lines at most, with a link to the full write-up.

## 13 December 2026: painted foliage no longer culled by distance

- **Wrong:** the 183 painted moss clumps and leaves around the townhouse were cut by distance (clumps at 40 m, leaves at 20 m). The game camera sees ground from 40.5 m, so leaves never showed and clumps popped at the bottom edge of the picture.
- **Changed:** Cull Distance on 27 Foliage Types in `/Game/Level-Kit/Quarter/Foliage`: `FT_Fol_MossClump_01` to `_11` from 2500-4000 to 0-0, `FT_Fol_Leaf_01` to `_16` from 1200-2000 to 0-0.
- **Changed:** the 4 Instanced Foliage Actors in `Lvl_ThirdPerson` (51 components) from Start / End 1200 / 2000 and 2500 / 4000 to 0 / 0, and saved.
- **In the game:** every painted clump and leaf is now drawn at any distance; nothing else was touched. Cost: 183 instances of 2 triangles.
- **Known error in the write-up:** the "doorway" readings were taken with the soldier 3 m too high. Street and inside readings are correct.
- Full write-up: [FOLIAGE_POPPING.md](FOLIAGE_POPPING.md). Level and method notes: [LEVEL_NOTES.md](LEVEL_NOTES.md), [HOW_TO_MEASURE.md](HOW_TO_MEASURE.md).
