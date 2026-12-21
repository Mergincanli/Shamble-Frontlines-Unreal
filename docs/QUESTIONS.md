# Open questions

Last updated: 2026-12-21 16:47 (Amsterdam)

Next question number: Q109

Cap: 1,200 words. Open or part-open questions only; numbers are permanent. An answer goes into [`DECISIONS.md`](DECISIONS.md) with its reason, and the question moves to [`archive/answered-questions.md`](archive/answered-questions.md). "Lean" is the advisor's suggestion, not a decision.

## Active (Needs Decision)

**Q55. How far do sounds carry, by ear, and where does the sound range live?** The reach is set; Mustafa still has to hear it, at the PC. The range stands at the first gym's east edge (Map 01 has a `BP_SoundRange` too). Open since the gym merge: it stays there, or gets a gym of its own.

**Q72. The TYPE-69's feel.** Mustafa's own, with the spray tool: whether spread builds while held (recovery below 0.069 rad/s, or more per shot); hip fire (`AllowHipFire`, built, off); the active reload on a magazine gun; a reload sound; the slower rate (`ShotIntervalS`: 0.080 s is 750 a minute, 0.100 s is 600); a smaller magazine, with the extended one as a level-up.

**Q78. How does a kit show on the soldier?** Weapon and carry only, or small look variants such as armour pads on the Peacekeeper with the shotgun (with Q99).

**Q104. Does the fast turn stay?** It gave up Run 13's planted feet (`bUseLegacyTurnClamp` brings them back). Open: the look; `MoveTurnSpeedDegPerSec` 720 or 1440; whether a running soldier faces the cursor. Lean: judge at the game camera; 1440; no cursor-facing while running until a strafe set exists.

**Q105. The weapon table's loose ends.** `BP_SoundPost` still reads the AMK-9's old data asset; the AMK-9 ignores `FireMode`; shot voices and tracer and hit-mark times are class defaults; three old data assets remain; angles are in radians. Lean: sound posts read the row; the AMK-9 obeys `FireMode`; tuning values move into the table; radians while the spray tool uses them.

**Q106. How does Epic's animation set come in?** (a) only the missing clips (walk, strafe, crouched walk, starts, stops) into the game's animation Blueprint; (b) its motion-matching character; (c) Astra makes the moves. Lean: (a) after a Lore check-in; (b) needs a 48-soldier measurement and his go for plugins.

**Q107. `Lvl_` or `L_` for new levels?** Mustafa's naming page has no level prefix ([`Namingconventions.md`](Namingconventions.md)). Six levels use `Lvl_` and three `L_`, both showcase gyms among them. Lean: `Lvl_`, as six of the nine have it; until he picks, a new level takes the prefix of the levels it belongs with.

**Q108. The Leaper's leap circle: for the driver only, or gone?** One circle exists (`AimLeap`, 420 cm, while Space is held). Mustafa: "No warning. Nothing. Also not for the players." Assumed on his walk: the driver keeps it while he holds Space, since he aims the leap with it. Lean: driver only.

## Parked

Parked questions (Q70, Q82, Q84, Q85, Q99, Q100, Q101, and what is left of Q86 and Q102) are in [`PARKED.md`](PARKED.md), each with what it waits for.
