# Open questions

Last updated: 2026-12-21 16:21 (Amsterdam)

Next question number: Q107

Cap: 1,200 words. Open or part-open questions only; numbers are permanent. An answer goes into [`DECISIONS.md`](DECISIONS.md) with its reason, and the question moves to [`archive/answered-questions.md`](archive/answered-questions.md). "Lean" is the advisor's suggestion, not a decision.

## Active (Needs Decision)

**Q34. Hornet gun dip: 17.5° or 25°?** Unreal has 17.5° (`GunDownLimitDeg`); 25° needs Astra to rework the mount. Mustafa tunes it by eye at the PC in the reach view (G toggles it; Page Up/Down sets 10–30° per Play).

**Q55. How far do sounds carry, by ear?** The reach is set; Mustafa still has to hear it, once the sound gym exists (with Q97).

**Q67. Wall join: the shade step on the cap.** It comes from the kit material's per-piece `Variation Brightness` (0.07). (a) one variation per building; (b) 0; (c) smaller, such as 0.02; (d) leave it and always use the pilaster. Lean: (a), with (c) meanwhile. At the PC.

**Q72. The TYPE-69's feel.** Mustafa's own, with the spray tool: whether spread builds while held (recovery below 0.069 rad/s, or more per shot); hip fire (`AllowHipFire`, built, off); the active reload on a magazine gun; a reload sound; the slower rate (`ShotIntervalS`: 0.080 s is 750 a minute, 0.100 s is 600).

**Q78. How does a kit show on the soldier?** Weapon and carry only, or small look variants such as armour pads on the Peacekeeper with the shotgun (with Q99).

**Q79. What counts as "under fire" for run B?** Lean: a hit, or a shot passing within 3 m.

**Q84. Imperial soldier, points 3 to 9.** The landing pushes his left hand into the chest; the thigh clips the apron in the jog; ink and face at game size; the rifle left visible when he is hidden; his own physics asset; vision on the placed copy; five more captures. Lean: 3 and 4 to Astra, 6 with shots and teams.

**Q85. Astra's 48-player list, items 4 to 9.** (4) run-mesh detail levels, compressed clips, slower far animation, hidden-soldier behaviour; (5) a renderer trial (ray tracing, VSM, foliage wind); (6) a C++ module; (7) plugins (Animation Budget Allocator, Significance Manager, Iris); (8) project settings; (9) budgets and a 48-connection test. Lean: 4 before 5; 6 to 8 after a network test.

**Q86. What has to hold 60 FPS?** The floor machine is set. Open: how many soldiers on one screen (12 as placeholder), 1440p as its own target, and the laptop's power mode for Astra's runs. Lean: 12, and mains in Balanced, until her Stage 2.

**Q90. One folder plan for Astra's Environment library?** (a) one plan in her rules (`Structures`, `Props`, `Vegetation`); (b) each chat sorts its own kit; (c) stop after the Townhouse. Lean: (a), with Unreal's folder names.

**Q91. Old paths after a move.** Unreal stores 309 import paths; hidden links keep them working. (a) keep the links; (b) once folders settle, re-point Unreal in one pass between Lore check-ins; (c) drop the links. Lean: (a) now, (b) after Q90.

**Q92. The Recycle Bin and `_holding`: when do they go?** The bin is the last way back; `_holding` (499 MB) still feeds the Townhouse and workshop scripts. Lean: empty the bin after one look at the Gym; move what the Townhouse uses out of `_holding`, then delete the rest.

**Q93. Finished work not in the game: what goes in first?** The half-timbered kit (68 meshes), five corrected cut-corner walls, the damage set (4 of 16 painted). Lean: corner walls first; the half-timbered kit when Map 01 needs a second house type; the damage set when a map needs ruins.

**Q94. Who keeps the library's overview pages current?** (a) a line in Astra's rules: whoever changes a kit updates its row and writes a cleanup note; (b) the advisor, when asked; (c) a snapshot. Lean: (a).

**Q95. The vegetation folder is shortcuts: is that what was meant?** The plants stay in five folders; `Environment\Vegetation` holds 88 shortcuts and a catalogue. (a) fine as it is; (b) a real move, with Unreal's paths updated (Q91); (c) a move with hidden links. Lean: (a) now, (b) inside Q91's pass.

**Q96. The district's own comic-look material.** `M_PP_Gruend_Contact` fixed the "black needles" in the nine district maps only, softening close shadows there. (a) keep it local; (b) bring it into `PPV_ComicLook` everywhere; (c) remove it and fix the needles otherwise. Lean: look first; one look for the whole game.

**Q97. The one showcase level.** Twelve kit levels exist; day and dusk can't share one set of lights. (a) daytime in the Quarter brick with a Klinker sample, dusk separate; (b) both finishes in full; (c) switchable lights. Lean: (a); the sound range keeps its own gym.

**Q98. Who makes the crouched walk?** Crouch works standing still, only with the SP-70 (`bAllowsCrouch`); the Imperial soldier has none. (a) Astra makes the walk first; (b) a placeholder walk now; (c) crouch stays a standing pose. Lean: (a). Also open: which weapons and soldiers crouch.

**Q99. Faction traits: which trait for which soldier?** Examples: the conscript cheap, the Peacekeeper tough but slower, the Imperial fast but fragile. Lean: traits that cost no art first (health, price); a speed trait changes how every run looks.

**Q102. SP-70 numbers and reload.** Built with the advisor's start (8 pellets of 13, a ±4° fan, 6 shells, 0.5 s a shell). Open: his numbers or these; one sweet spot, one per shell or none; hold to repeat or a press per shell; five smaller points in its report. Lean: the Testlines' numbers if he has them; one sweet spot.

**Q103. Roster build order, and the Babushka.** No Babushka asset exists, so the Soviets have no Tier 1 vehicle yet. Lean: the damage table, then the Babushka, then an infantry anti-tank weapon before a second Tier 2 vehicle.

**Q104. Does the fast turn stay?** It gave up Run 13's planted feet (`bUseLegacyTurnClamp` brings them back). Open: the look; `MoveTurnSpeedDegPerSec` 720 or 1440; whether a running soldier faces the cursor. Lean: judge at the game camera; 1440; no cursor-facing while running until a strafe set exists.

**Q105. The weapon table's loose ends.** `BP_SoundPost` still reads the AMK-9's old data asset; the AMK-9 ignores `FireMode`; shot voices and tracer and hit-mark times are class defaults; three old data assets remain; angles are in radians. Lean: sound posts read the row; the AMK-9 obeys `FireMode`; tuning values move into the table; radians while the spray tool uses them.

**Q106. How does Epic's animation set come in?** (a) only the missing clips (walk, strafe, crouched walk, starts, stops) into the game's animation Blueprint; (b) its motion-matching character; (c) Astra makes the moves. Lean: (a) after a Lore check-in; (b) needs a 48-soldier measurement and his go for plugins.

## Parked

**Q70. Fitted runs for every soldier, or the conscript only?** Waits on the optimization pass.

**Q82. Progression brainstorm.** Weapon levels are its start; open: how a dropped gun shows (a Quake-style pickup, or an insignia when you walk over it).

**Q100. What do higher tiers add: new tricks or more strength?**

**Q101. Beasts and heroes?** Parked until the core game works.
