# Open questions

Last updated: 2026-12-22 17:56 (Amsterdam)

Next question number: Q112

Cap: 1,200 words. Open or part-open questions only; numbers are permanent. An answer goes into [`DECISIONS.md`](DECISIONS.md) with its reason, and the question moves to [`archive/answered-questions.md`](archive/answered-questions.md). "Lean" is the advisor's suggestion, not a decision.

## Active (Needs Decision)

**Q55. How far do sounds carry, by ear, and where does the sound range live?** The reach is set; Mustafa still has to hear it, at the PC. The range stands at the first gym's east edge (Map 01 has a `BP_SoundRange` too). Open since the gym merge: it stays there, or gets a gym of its own.

**Q72. The TYPE-69's feel.** Mustafa's own, with the spray tool. He set 13 rounds and 0.1 s a shot (600 a minute) on 21 December: a magazine is 104 damage and empties in 1.2 s, so against 100 health every round has to hit, inside the 15 m before the falloff. Still open: whether spread builds while held (at this rate only with a recovery below 0.050 rad/s, or more per shot); hip fire (`AllowHipFire`, built, off); the active reload on a magazine gun; a reload sound; the extended magazine as a level-up.

**Q78. How does a kit show on the soldier?** Weapon and carry only, or small look variants such as armour pads on the Peacekeeper with the shotgun (with Q99).

**Q104. Does the fast turn stay?** It gave up Run 13's planted feet (`bUseLegacyTurnClamp` brings them back). Open: the look; `MoveTurnSpeedDegPerSec` 720 or 1440; whether a running soldier faces the cursor. Lean: judge at the game camera; 1440; no cursor-facing while running until a strafe set exists.

**Q105. The weapon table's loose ends.** `BP_SoundPost` still reads the AMK-9's old data asset; the AMK-9 ignores `FireMode`; shot voices and tracer and hit-mark times are class defaults; three old data assets remain; angles are in radians. Lean: sound posts read the row; the AMK-9 obeys `FireMode`; tuning values move into the table; radians while the spray tool uses them.

**Q106. How does Epic's animation set come in?** (a) only the missing clips (walk, strafe, crouched walk, starts, stops) into the game's animation Blueprint; (b) its motion-matching character; (c) Astra makes the moves. Lean: (a) after a Lore check-in; (b) needs a 48-soldier measurement and his go for plugins.

**Q107. `Lvl_` or `L_` for new levels?** Mustafa's naming page has no level prefix ([`Namingconventions.md`](Namingconventions.md)). Six levels use `Lvl_` and three `L_`, both showcase gyms among them. Lean: `Lvl_`, as six of the nine have it; until he picks, a new level takes the prefix of the levels it belongs with.

**Q108. The Leaper's leap circle: for the driver only, or gone?** One circle exists (`AimLeap`, 420 cm, while Space is held). Mustafa: "No warning. Nothing. Also not for the players." Assumed on his walk: the driver keeps it while he holds Space, since he aims the leap with it. Lean: driver only.

**Q109. The AMK-9's aim: does the elbow come down, and how?** The knob (`AimElbowDropDeg`) can't do it. With the hand on the stock, 42 cm from the shoulder, the elbow hangs as low as the arm lets it (17.9 cm, 0.2 cm of slack); larger values swing it outward and bend the wrist from 78° to 118°. In Mustafa's clip `A_ConscriptRifleRaise_Test` it hangs 25 cm low because the hand is 16 cm closer to the shoulder. Options: (a) lower the shoulder joint, as Run 19 did for the TYPE-69; (b) a hold with the hand closer, after his clip; (c) leave it. Also his: whether the knob stays, since at 0 it does nothing, and an arm pose for the half-way point of the raise, where the hand still twists (15° one way, 46° back). Lean: judge it at the game camera first; then (a), in Astra's next run and not as a second knob, because her install replaces the component both knobs sit in.

**Q110. Should the cursor stop on the Leaper's legs?** Since shots have their own channel, the cursor's ray passes a leg and lands on the ground behind it, so a shot aimed at a leg mostly hits the hull: 11 of 25 tries, the leg itself 1 (before: 5). Lean: yes, once damage per part exists; until then the hull takes the hit and nothing is lost.

**Q111. What is the BreakRifle for?** It runs on the AMK-9's numbers: 50 damage, 200 m, no falloff or spread, and 2.9 s from shot to shot against the AMK-9's 2.5 s. So today it is a slower AMK-9. Open: its damage, which the Unreal Assistant asks for first; its tier and who carries it; its own sounds; whether the aim line hides while the rifle is open. Lean: give it a job the AMK-9 can't do. Against 100 health a soldier takes two hits (then it stays the worse AMK-9) or one (then it rules long range), so make the heavy round a damage type of its own in the damage table, strong against Tier 1 vehicles, and try the one-hit kill only in a playtest.

## Parked

Parked questions (Q70, Q82, Q84, Q85, Q99, Q100, Q101, and what is left of Q86 and Q102) are in [`PARKED.md`](PARKED.md), each with what it waits for.
