# Open questions

Last updated: 2026-12-29 (Amsterdam)

Next question number: Q141

Cap: 1,400 words. Open or part-open questions only; numbers are permanent. An answer goes into [`DECISIONS.md`](DECISIONS.md) with its reason, and the question moves to [`archive/answered-questions.md`](archive/answered-questions.md). "Lean" is the advisor's suggestion, not a decision. Before you add or ask one, check [`DECISIONS.md`](DECISIONS.md) and, for match, money and buying, [`GAME_LOOP.md`](GAME_LOOP.md); vehicles: [`VEHICLES.md`](VEHICLES.md); maps, buildings and trees: [`PLACES.md`](PLACES.md).

## Waiting now

**Q122. `L_MidtownMadness`,** wider since 29 December: how does it feel to walk? And does a tech box go to a deposit at another spot or home to the own base? Lean: another spot, so the team has to cross the map.

**Q139. May three savings on the processor go in?** Together about 2 ms with 48 soldiers, and nothing you would see: soldiers nobody sees stop animating (0.6 ms measured), the run part rests while a soldier stands (0.5 to 1 ms expected), the see-through tool looks again only when something changed (about 1 ms expected). Each gets a switch. Lean: yes.

**Q140. Who makes the sounds for the chair fights?** Astra, with the prompt that is ready, or files of Mustafa's own. The project only has gun sounds.

**Q130. The ground of `L_MidtownMadness` as a Landscape?** It is a Blender mesh today. The brush that paints mixed grass and flowers only works on a Landscape. A small test on a copy first: may it run? Lean: yes, and change the ground before anybody dresses it.

## To brainstorm

**Q114. Vehicle health and damage.** Mustafa wants to talk and try before numbers go in. A start to talk about: soldier 100, Hornet 400, Humvee 550, Leaper 900. With today's table (AntiTank does half to soldiers, 1.5 times to vehicles) the BreakRifle at 80 needs 3 hits for a soldier, 4 for the Hornet, 5 for the Humvee, 8 for the Leaper; at two thirds it needs 2 for a soldier. Normal bullets do half to light vehicles and nothing to medium ones.

**Q115 (rest). Chairs and bottles: the rules nobody has decided.** The chair is in the Gym, built on the advisor's starting points, to change after playing: 25 damage for a swing or a throw, 45 over the head, 10 for the bonk; a chair lasts three hits; a block stops blows, not bullets; teammates aren't hit; light things stun, heavy ones knock down; after a knock-down three seconds in which nobody can do it again; the gun hangs on the back while you carry, and you can't shoot or vault; a chair that lies on the floor blocks nobody, a standing one does.

**Q117. From which speed a vehicle kills.** Light 10 m/s follows Mustafa's "above like 10"; medium 4 and heavy 1 are the advisor's idea. The Humvee in the game kills from 8. Also open: a joke of its own in the comic panel for each vehicle ([`PARKED.md`](PARKED.md)).

## Quick yes or no

**Q131. Keys for the new moves.** In the game since 29 December, picked by the advisor: Q throws what you hold, Space vaults when you run at a wall, window or table and jumps otherwise. Fine, or others? Lean: keep them.

**Q120. May the packaging fix go into the real project?** Without it no finished build runs. It leaves out one test sequence, saves the soldiers' animation file once with three plugins off, and limits Kimodo, AnimGenOffline and UnrealCanvas to the editor. Lean: yes, once somebody should get a build.

**Q125. The green outline of teammates behind walls** is decided (14 December) but not built. Go? Lean: yes.

**Q127. The project's `docs` folder into Lore?** It isn't, so it exists only on the PC. Lean: yes, at the next check-in.

**Q128. Sand-coloured dust on packed dirt and on the beach?** Today both count as earth. Lean: yes.

**Q133. Do roofs hide like real eyes too?** Closed floors do. From the middle of a roof you wouldn't see somebody close to the wall below. Lean: yes.

**Q135. Does a soldier under the weeping willow's branches count as hidden?** They hang down like a curtain. Lean: yes, and bullets go through.

**Q136. May a soldier jump out of an upstairs window?** Lean: not for now.

**Q137. Does anybody walk upstairs in the casino?** Lean: no, only the ground floor is playable.

## Mustafa's picks, no hurry

**Q116. Deaths.** Nine examples on film (rifle, shotgun backflip, leg, SMG burst, back, side, headshot, explosion, "stiff as a plank"): as they are, crazier or more serious?

**Q119. Names.** On Mustafa's board the Samovar is the motorcycle and the Babushka the round armoured car; on 21 December it was the other way round (Q103). Also: a less cheesy name for Blyatillery (idea: Baba Yaga, the hut on legs), a name for the Empire's walker with two cannons (idea: Benkei), and what the Humvee is called in the game.

**Q134. A larger see-through circle** that leans towards the aim? It reaches 2.5 m to each side now.

**Q138. Names for Astra's calm houses.** Working names: CamberHouse and ScrollHouse.

**Q126. The buy menu's prices and unit names.** All placeholders except 100 for a Tier 1 unit and 400 for the BreakRifle.

**Q55. How far do sounds carry, by ear, and where does the sound range live?** The reach is set; Mustafa still has to hear it, at the PC. The range stands at the first gym's east edge: it stays there, or gets a gym of its own.

**Q72. The TYPE-69's feel.** Mustafa's own, with the spray tool: 13 rounds, 600 a minute, eight rounds for a soldier. Open: whether spread builds while held (needs a recovery below 0.050 rad/s, or more per shot); hip fire (`AllowHipFire`, built, off); the active reload on a magazine gun; a reload sound; the extended magazine as a level-up.

**Q104. The fast turn's last settings.** It gave up planted feet (`bUseLegacyTurnClamp` brings them back). Open: how that looks at the game camera; `MoveTurnSpeedDegPerSec` 720 or 1440; whether a running soldier faces the cursor. Lean: 1440; no cursor-facing while running until a strafe set exists.

**Q105. The weapon table's last two settings.** Whether shot voices and tracer times move into the table; angles in radians or degrees. Lean: they move; radians while the spray tool uses them.

**Q111. The BreakRifle's tier,** and whether the aim line hides while the rifle is open. Lean: Tier 2, because anti-tank becomes a must there.

**Q107. `Lvl_` or `L_` for new levels?** Mustafa named the first real level `L_MidtownMadness` himself. Lean: `L_` from now on; old names stay.

**Q113 (b). Does a pistol's short wait feel right?** A click while it comes up waits 0.17 s (`FireAfterAimS`). Lean: keep it unless it feels slow.

**Q78. How does a kit show on the soldier?** Answered on the walk of 22 December, but the notes never reached this repo. Don't ask again.

**Q132. What happens to a soldier who falls into the canal?** Swims, climbs out or dies; needed once the canal is in a level.

## Parked

Parked questions (Q70, Q82, Q84, Q85, Q99, Q100, Q101, and what is left of Q86 and Q102) are in [`PARKED.md`](PARKED.md), each with what it waits for.
