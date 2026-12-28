# Latest status

Last updated: 2026-12-28 02:30 (Amsterdam)

Cap: 1,000 words. A snapshot, rewritten at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`GAME_LOOP.md`](GAME_LOOP.md) (match, money, buying), [`VEHICLES.md`](VEHICLES.md), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). Numbers come from tool reports and the project's change log; the advisor looked at pictures and films, not at a running game.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project. Camera, vision cone, see-through walls inside and outside, aim, damage with headshots, teams and factions, and a working buy menu for guns. Not built yet: vehicle health, buying vehicles, earning money, the tech box, base buildings that can fall.
- **First real level:** `L_MidtownMadness`, Allies against Soviets, as a grey version with both bases, hills, mountains and the floor of the casino. Base to base takes 24 s on foot.
- **Weapons:** nine guns, each with its own comic gunfire, sounds and damage. Headshots count 1.5 times. The AMK-9 needs three shots, or two with one in the head.
- **Headshot panels:** two comic pictures from the fight itself on every deadly headshot, for all three factions.
- **Characters:** every faction's soldier is in. The Conscript has a second look since tonight, with 25,500 triangles instead of 41,700.
- **Vehicles:** the Hornet, the Leaper and, since 27 December, the Allied Humvee (`AlliedIFV`) with a roof gun, tyre dust and one seat system for all. A fast Humvee kills, a Hornet only bumps.
- **Two players:** on one PC, both see their own base, soldier and team. Only the host's shots, vehicles and purchases count so far.
- **A finished game build:** doesn't run yet. The cause is known and a fix worked in a copy (Q120).
- **Performance:** with 48 soldiers the game thread was over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, 20 December, before the ownership fix). Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC; last check-in 27 December, 22:13, "Teams in MidtownMadness are in". The buy menu and the new Conscript are saved but not checked in.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Made outside Unreal, not in the game yet

- **Allied base "Departures"** (Astra): she reports the kit finished and packed for Unreal; not checked by the advisor.
- **Grand casino** (Astra): two finished slices of the front, the second one clean and worn, with both golds. The laurel ropes must be redone.
- **Town houses** (Astra and Claude): one finished 8 m piece each, made to stand in one street.
- **Four new trees** (Astra): plane, chestnut, willow, ginkgo. Mustafa: "It has MEGA cooked". Four study trees from the day before: poplar, birch, oak, pine.
- **The Allied buy terminal** (Astra); in the game all terminals are still the Soviet model.
- **Older, still in her library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted), the Allies' flag V01, a longer outdoor echo for the Garand, the smaller Tech Bunker (paused).

## Current possible weapon tiers

A snapshot Mustafa plays with, not a rule: "Everything is subject to change."

- **Tier 1, the same for every faction:** the AMK-9 bolt-action rifle; the TYPE-69 SMG, on 13 rounds for now; a double-barrel shotgun (shelved).
- **No tier yet:** the BreakRifle (Q111) and the M1 Garand.
- **Before Tier 1:** the basic soldier's pistol.
- **Higher up, maybe:** the SP-70 pump. From Tier 2 up guns are faction-only, so whose it would be is open.
- **Levels during a match** make a gun better without turning it into another: a bigger magazine, a faster reload, slugs for the shotgun.
- The three Tier 1 guns are a playstyle choice, not hard counters: each wins in its own range.

## Recent work (last ~48 h, Astra + Claude)

- **28 Dec:** the Conscript's second look (02:00). The buy menu, one look per faction (01:30).
- **27 Dec:** teams and factions (22:30). A calmer ink line on vehicles (20:05). `L_MidtownMadness` in grey (19:35). Vehicles bump, step on and run over soldiers, with three seconds of grace (18:25). Tyre dust (16:45). The Humvee drives (16:00). One seat part for all vehicles (14:00).
- **26 Dec:** new blossom tree and six hedge shapes (22:50). Headshot panels (21:15). Own sounds for the Beretta and Makarov (19:15). Headshots, AMK-9 to 45 damage (17:35). Sharper outline on soldiers (17:02). The see-through circle outside (15:20). Comic gunfire finished on all nine guns (14:00).

## Up next

From [`OPEN.md`](OPEN.md):

1. **The second player can shoot** in Midtown; then his vehicles, gas and buying.
2. **Mustafa's walk:** trees, houses and casino, so Astra can go on ([`QUESTIONS.md`](QUESTIONS.md)).
3. **The Allied base** and **both house pieces** into an Unreal test level.
4. **Vaulting,** then picking up and hitting with chairs and bottles.

## Active blockers/risks

- **Second player:** shots, gun swaps, aiming, reloads, vehicles, gas and buying don't reach the other PC. Never tried over a real network.
- **Not in Lore:** tonight's work, and the project's `docs` folder at all.
- **Game thread with 48 players:** over the proposed 9 ms when last measured packaged.
