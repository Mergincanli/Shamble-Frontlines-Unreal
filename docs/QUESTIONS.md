# Open questions

Last updated: 2026-12-28 02:30 (Amsterdam)

Next question number: Q129

Cap: 1,400 words. Open or part-open questions only; numbers are permanent. An answer goes into [`DECISIONS.md`](DECISIONS.md) with its reason, and the question moves to [`archive/answered-questions.md`](archive/answered-questions.md). "Lean" is the advisor's suggestion, not a decision. Before you add or ask one, check [`DECISIONS.md`](DECISIONS.md) and, for match, money and buying, [`GAME_LOOP.md`](GAME_LOOP.md); vehicles: [`VEHICLES.md`](VEHICLES.md).

## For the walk (28 December): answers here let Astra go on

**Q121. The four new trees.** Mustafa: "It has MEGA cooked", and "I do want to add some commentary tomorrow". What the advisor sees: the plane is best for avenues; the willow is a landmark for the canal, one at a time, its top leaves look like stars; the chestnut suits café squares, its flowers turn salmon from far; the ginkgo has the strongest colour, its fans become big flaps from the game camera. Pink chestnut (May) and golden ginkgo (November) don't belong on one map. Also: are the four earlier ones (poplar, birch, oak, pine) still wanted? Lean: try the plane first in Unreal; one more round for the ginkgo.

**Q123. The casino's ropes and gold.** The laurel ropes need two different designs: which plants or shapes (laurel with berries, oak leaves, fruit, cloth)? And is the strong gold the standard there, since the level plays at dusk and it looks better in the evening? Lean: strong as the standard.

**Q118. A second shutter colour** for the new town houses, so they differ from the Quarter house's green (`#638574`): ochre `#B4833C` on the cream house or pale sage `#A9B48C` on the brown one. Lean: ochre, as it stays apart from green trees. The quiet roof tile and the grey shapes of Astra's first piece wait for a yes too.

**Q124. The whole Allied base.** Mustafa picked "Departures" for the inside and saw step 1. Is the finished kit good enough to go into Unreal? Lean: into a test level first.

**Q122. The grey `L_MidtownMadness`.** How does it feel to walk? Two things to look at: the 5.4 m between the casino's corners and the hill's edge is tight for a Humvee; and does a tech box go to a deposit at another spot or home to the own base? Lean: another spot, so the team has to cross the map.

## To brainstorm

**Q114. Vehicle health and damage.** Mustafa wants to talk and try before numbers go in. A start to talk about: soldier 100, Hornet 400, Humvee 550, Leaper 900. With today's table (AntiTank does half to soldiers, 1.5 times to vehicles) the BreakRifle at 80 needs 3 hits for a soldier, 4 for the Hornet, 5 for the Humvee, 8 for the Leaper; at two thirds it needs 2 for a soldier. Normal bullets do half to light vehicles and nothing to medium ones.

**Q115. Chairs, bottles and other things in your hands.** Wanted: "some kind of cool melee pvp too with the chairs and such", its own throw for each kind of thing, and comic words ("BONK!"). Open: does the gun go away while you hold a chair; how many hits until it breaks; does a hit knock down or only push; may you walk at full speed with it? Lean: gun on the back, three hits, a push and a short stagger, slower while carrying.

**Q117. From which speed a vehicle kills.** Light 10 m/s follows Mustafa's "above like 10"; medium 4 and heavy 1 are the advisor's idea. The Humvee in the game kills from 8. Also open: a joke of its own in the comic panel for each vehicle ([`PARKED.md`](PARKED.md)).

## Quick yes or no

**Q106. Epic's animation set.** Mustafa wants vaulting, running, crouching and picking up a weapon from it (28 December). The pack is on the PC: 886 clips, among them 44 for vaulting and climbing, 213 crouching; none for picking up, weapons or sliding. Two things first: its page on Fab says "Allows usage with AI: No", and whether that covers an AI tool placing clips in the game is unclear, so Mustafa should read it and decide; and Motion Warping, the plugin that fits a vault to a wall, needs a yes. Lean: single clips, not its whole movement system, which is probably too heavy for 48 soldiers (not measured here).

**Q120. May the packaging fix go into the real project?** Without it no finished build runs. It leaves out one test sequence, saves the soldiers' animation file once with three plugins off, and limits Kimodo, AnimGenOffline and UnrealCanvas to the editor. Lean: yes, once somebody should get a build.

**Q125. The green outline of teammates behind walls** is decided (14 December) but not built. Go? Lean: yes, after the second player's shots.

**Q127. The project's `docs` folder into Lore?** It isn't, so it exists only on the PC. Lean: yes, at the next check-in.

**Q128. Sand-coloured dust on packed dirt and on the beach?** Today both count as earth. Lean: yes.

## Mustafa's picks, no hurry

**Q116. Deaths.** Nine examples on film (rifle, shotgun backflip, leg, SMG burst, back, side, headshot, explosion, "stiff as a plank"): as they are, crazier or more serious?

**Q119. Names.** On Mustafa's board the Samovar is the motorcycle and the Babushka the round armoured car; on 21 December it was the other way round (Q103). Also: a less cheesy name for Blyatillery (idea: Baba Yaga, the hut on legs), a name for the Empire's walker with two cannons (idea: Benkei), and what the Humvee is called in the game.

**Q126. The buy menu's prices and unit names.** All placeholders except 100 for a Tier 1 unit and 400 for the BreakRifle.

**Q55. How far do sounds carry, by ear, and where does the sound range live?** The reach is set; Mustafa still has to hear it, at the PC. The range stands at the first gym's east edge: it stays there, or gets a gym of its own.

**Q72. The TYPE-69's feel.** Mustafa's own, with the spray tool: 13 rounds, 600 a minute, eight rounds for a soldier. Open: whether spread builds while held (needs a recovery below 0.050 rad/s, or more per shot); hip fire (`AllowHipFire`, built, off); the active reload on a magazine gun; a reload sound; the extended magazine as a level-up.

**Q104. The fast turn's last settings.** It gave up planted feet (`bUseLegacyTurnClamp` brings them back). Open: how that looks at the game camera; `MoveTurnSpeedDegPerSec` 720 or 1440; whether a running soldier faces the cursor. Lean: 1440; no cursor-facing while running until a strafe set exists.

**Q105. The weapon table's last two settings.** Whether shot voices and tracer times move into the table; angles in radians or degrees. Lean: they move; radians while the spray tool uses them.

**Q111. The BreakRifle's tier,** and whether the aim line hides while the rifle is open. Lean: Tier 2, because anti-tank becomes a must there.

**Q107. `Lvl_` or `L_` for new levels?** Mustafa named the first real level `L_MidtownMadness` himself. Lean: `L_` from now on; old names stay.

**Q113 (b). Does a pistol's short wait feel right?** A click while it comes up waits 0.17 s (`FireAfterAimS`). Lean: keep it unless it feels slow.

**Q78. How does a kit show on the soldier?** Answered on the walk of 22 December, but the notes never reached this repo. Don't ask again.

## Parked

Parked questions (Q70, Q82, Q84, Q85, Q99, Q100, Q101, and what is left of Q86 and Q102) are in [`PARKED.md`](PARKED.md), each with what it waits for.
