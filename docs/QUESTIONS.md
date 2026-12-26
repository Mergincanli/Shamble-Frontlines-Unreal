# Open questions

Last updated: 2026-12-26 02:15 (Amsterdam)

Next question number: Q114

Cap: 1,200 words. Open or part-open questions only; numbers are permanent. An answer goes into [`DECISIONS.md`](DECISIONS.md) with its reason, and the question moves to [`archive/answered-questions.md`](archive/answered-questions.md). "Lean" is the advisor's suggestion, not a decision. Before you add or ask one, check [`DECISIONS.md`](DECISIONS.md) and, for match, money and buying, [`GAME_LOOP.md`](GAME_LOOP.md).

## Active (Needs Decision)

**Q55. How far do sounds carry, by ear, and where does the sound range live?** The reach is set; Mustafa still has to hear it, at the PC. The range stands at the first gym's east edge (Map 01 has a `BP_SoundRange` too). Open since the gym merge: it stays there, or gets a gym of its own.

**Q72. The TYPE-69's feel.** Mustafa's own, with the spray tool. He set 13 rounds and 0.1 s a shot (600 a minute) on 21 December: a magazine empties in 1.2 s; at 13 damage a round since 25 December, eight of the 13 bring a soldier down. Still open: whether spread builds while held (at this rate only with a recovery below 0.050 rad/s, or more per shot); hip fire (`AllowHipFire`, built, off); the active reload on a magazine gun; a reload sound; the extended magazine as a level-up.

**Q78. How does a kit show on the soldier?** Mustafa answered this on his walk of 22 December, but that walk's notes never reached this repo. Don't ask it again: it waits for the notes. The choice was weapon and carry only, or small look variants such as armour pads on the Peacekeeper with the shotgun.

**Q104. The fast turn's last settings.** The fast turn itself is decided (20 December). It gave up Run 13's planted feet (`bUseLegacyTurnClamp` brings them back). Open: how that looks at the game camera; `MoveTurnSpeedDegPerSec` 720 or 1440; whether a running soldier faces the cursor. Lean: 1440; no cursor-facing while running until a strafe set exists.

**Q105. The weapon table's last two settings.** Q88 already decided the rest (one table for the numbers, enums for the fire mode), so that is a task in [`OPEN.md`](OPEN.md). Open: whether the shot voices and the tracer and hit-mark times, now class defaults, move into the table too; angles in radians or degrees. Lean: they move; radians while the spray tool uses them.

**Q106. How does Epic's animation set come in?** Astra making the moves is off the list: animation is the Claude animation thread's (23 December). Left: (a) only the missing clips (strafe, crouched walk, starts, stops) into the game's animation Blueprint; (b) Epic's motion-matching character. Lean: (a) after a Lore check-in; (b) needs a 48-soldier measurement and his go for plugins.

**Q107. `Lvl_` or `L_` for new levels?** Mustafa's naming page has no level prefix ([`Namingconventions.md`](Namingconventions.md)). Six levels use `Lvl_` and three `L_`, both showcase gyms among them. Lean: `Lvl_`, as six of the nine have it; until he picks, a new level takes the prefix of the levels it belongs with.

**Q111. The BreakRifle's damage and tier.** Its job and its price are decided ([`DECISIONS.md`](DECISIONS.md)). It still runs on the AMK-9's numbers: 50 damage, 200 m, 2.9 s from shot to shot. Open: its damage against vehicles and against a soldier, its tier, and whether the aim line hides while the rifle is open. Lean: 100 damage of the type AntiTank: 2 hits for a soldier, 3 for the Hornet, 6 for the Leaper; Tier 2, because anti-tank becomes a must there.

**Q113. Does a pistol's short wait feel right?** A click while a pistol comes up waits 0.17 s, so the shot leaves a raised arm (`FireAfterAimS`, 0 switches it off). The rifles don't wait, which he chose. Lean: keep it unless it feels slow.

## Parked

Parked questions (Q70, Q82, Q84, Q85, Q99, Q100, Q101, and what is left of Q86 and Q102) are in [`PARKED.md`](PARKED.md), each with what it waits for.
