# The game loop

Last updated: 2026-12-28 02:30 (Amsterdam)

Cap: 1,000 words. How a match runs, what pays and what you buy. Tags as in [`DECISIONS.md`](DECISIONS.md): **[Settled]** is Mustafa's word for this game, **[Starting point]** his rule or number from the browser game, to be tuned by playing. Built so far: soldiers' damage, two or three teams with own bases, and terminals that sell guns (vehicles can only be looked at); nothing earns credits yet. Tasks: [`OPEN.md`](OPEN.md).

## Where the rules come from

Mustafa, 23 December 2026: "take these rules and these gameplay loops from the browser game. Like these were already set." They stand in that game's [`LOOP_V2.md`](https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/LOOP_V2.md) (the § numbers below), its units in [`UNITS.md`](https://github.com/Mergincanli/Shamble-Frontlines/blob/main/docs/UNITS.md). There, [DECIDED] is his and [DEFAULT] an advisor's or builder's pick.

Look there before you ask a rules question. It is "a different game" and "not finalized", so when the two clash, ask.

## The loop

You spawn as the basic soldier with a pistol. You fight and earn, buy a unit that comes with its weapon, and fight better. When you die the weapon drops, you keep your money, and you start again as the basic soldier.

## The match

- [Settled] **Last team standing wins.** A knocked-out team's players split over the other two, 8 and 8, so 16 v 16 v 16 becomes 24 v 24 (2026-12-23; §8).
- [Starting point] **Knocked out** means the team's last building has fallen (§8).
- [Starting point] **The split** goes by squads of 4, and each squad leader picks a side while it has room. Players keep their own faction's units and their upgrades, and restart with 600 (§3, §8).
- [Starting point] **Time limit**: 35 minutes. Then the most buildings standing wins; a tie goes to the highest tech tier, then to the most credits earned (§8).

## Spawning and dying

- [Settled] **You come back as the basic soldier with a pistol**, every time: "You don't lose your money", "you lose your weapon, it drops, and the enemy can use it", "so you have to rebuy the class", the unit "that comes with the weapon" (2026-12-23). This replaces the free pistol recruit for a broke player: nobody is ever locked out.
- [Starting point] **Where and when** (§2): in your own barracks, in front of the buy terminal, 10 s after you die. If the barracks has fallen: in its ruins, where the terminal is dead, or at the next standing building. The Soviets' barracks is the Headquarters, "infantry barracks", with room for 16 (2026-12-23).
- [Starting point] **Spawn protection** (§2): 3 s against everything; firing or using an ability ends it.
- [Starting point] **The camera** turns to the centre after each respawn, with a switch (§2).

## What you buy

- [Settled] **The terminal sells units, and the weapon is attached to the unit** (2026-12-23). The advisor's reading: at Tier 1 your faction's own soldier with the rifle, the SMG or the shotgun (Q71). The terminal's screen has three signs: helmet, rifle, tank.
- [Settled] **A terminal serves only its own faction**, and in a base only the team that lives there: "this way you can only swap in the base". A hit doesn't close the menu, dying does (2026-12-28).
- [Starting point] **Progression inside the match**: "you start as a normal soldier with a pistol", then buy your way to better weapons. More on top: Q82, [`PARKED.md`](PARKED.md).
- [Starting point] **Prices**: a Tier 1 unit 100 (§5), the BreakRifle 400. The vehicles have none yet.

## Money

- [Starting point] **Everyone has their own wallet** and starts with 300 (§3).
- [Starting point] **Damage pays**: 20% of the target's price, split by the damage each player did, and 25 for the last hit. A basic soldier counts as 100. Repairing pays too (§3).
- [Starting point] **The silo** at each base trickles 1 to 2 credits a second into every teammate's wallet, until it is destroyed (§3, §14).
- [Starting point] **Harvesters** pay every teammate 500 per run. They stay at their spot, shuttling between dig site and deposit, about 30 s a run; Mustafa prefers this to driving home, for now (Q40). The three centre spots are open to all. The first harvester is free, the second costs 1,000, each after that 500 more (Q39). A spot runs low after 20 runs but never dry (§14).
- [Starting point] **Rebuilding**: a destroyed deposit costs half the harvester's price; the first harvester always comes back free. Why: the comeback floor for a team being crushed (2026-12-16).
- [Settled] **Chip-in by purpose.** Harvesters take it from anywhere through a pop-up (F5 finished, Y while building). Why: "You don't want to walk all the way back just to press E to chip in." Repair bots stay local, at their building (2026-12-16, Q39).

## Buildings and tech

- [Starting point] **Every base building can be walked into** and has a core, apart from the buy terminal. Up to 4 repair bots attach to it, 300 each: hold E to buy alone, T for a team hologram (§14).
- [Starting point] **The tech box** appears after a minute, in `L_MidtownMadness` at one of three spots (2026-12-27). A team carries it to its deposit and holds it about 2 minutes; enemies steal it by holding E for 7 s. The first box gives Tier 1, two more Tier 2, three more Tier 3. A team without Tier 1 gets it free at minute 7 (§4).

## Where this game differs

This game's rule stands:

| | Browser game | Here |
|---|---|---|
| Classes | Buying a class makes you that faction's unit | You stay your own faction's soldier (Q71) |
| Gun levels | Stay with the player after death | Stay on the dropped gun, for whoever takes it (Q82) |
| Harvester chip-in | None, one player pays | Yes (Q39) |
| Destroyed deposit | Costs the full price again | Half the price (Q40) |
