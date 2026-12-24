# Latest status

Last updated: 2026-12-24 12:45 (Amsterdam)

Cap: 1,000 words. A snapshot, rewritten at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`GAME_LOOP.md`](GAME_LOOP.md) (match, money, buying), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). The advisor saw nothing below in Play: it comes from tool reports and the project's change log.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project. The follow camera, vision cone, see-through walls (House B and the Headquarters), aim line, menu and the AMK-9's active reload work. Not built yet: shared vehicle seats and the game loop (damage, money, the buy terminal, teams, bases), whose rules are decided and which is Mustafa's focus since 23 December.
- **Weapons:** nine guns sit on one parent, `BP_WeaponBase`, with their numbers in one table, `DT_Weapons`: the AMK-9 rifle, TYPE-69 SMG, SP-70 shotgun, BreakRifle (anti-tank, still on the AMK-9's numbers, Q111), four pistols and, since 23 December, the M1 Garand. The pistols are held in one hand, every gun throws its casing, and shots sound different near, far and indoors. Behind a test switch his soldier carries all nine: 1 to 9 or the wheel.
- **Characters:** every faction's soldier is in. The Conscript (Soviets) runs on Run 20 and turns to the cursor in 0.1–0.2 s. The Imperial Soldier (Empire) walks on rifle clips; the Allied Peacekeeper still on the unarmed ones.
- **Vehicles:** the Hornet (Empire, Tier 1) and the Leaper (Soviets, Tier 2) work, and rest while empty. The Soviets' Tier 1 armoured car, the Samovar, and their sidecar motorcycle, the Babushka, have no models yet.
- **First base building:** the Soviets' Headquarters (infantry barracks) stands in the Gym, `Lvl_Design_01`. Its gates open for a soldier; inside, the roof and the walls towards the camera go away on your own screen.
- **Environment kits:** eight of Astra's kits are installed, from the Townhouse Quarter to the Gründerzeit District; STATE shows which Mustafa approved. Two showcase gyms show the district by day and at dusk.
- **Waiting in Astra's library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted), the Allies' flag V01, a longer outdoor echo for the Garand, and the smaller Tech Bunker, paused.
- **Performance:** with 48 soldiers the game thread is over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, before the ownership fix). Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC; the last check-in with a message: 24 December, 01:55 ("Mostly sound changes and also added the Soviet Barracks"). The Headquarters' dropping walls came after it.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Current possible weapon tiers

A snapshot Mustafa plays with, not a rule: "Everything is subject to change."

- **Tier 1, the same for every faction:** the AMK-9 bolt-action rifle; the TYPE-69 SMG, on 13 rounds for now, perhaps with the extended magazine as a level-up; a double-barrel shotgun (shelved).
- **No tier yet:** the BreakRifle (Q111) and the M1 Garand.
- **Before Tier 1:** the basic soldier's pistol.
- **Higher up, maybe:** the SP-70 pump, as a higher level or a higher-tier gun. From Tier 2 up guns are faction-only, so whose it would be is open.
- **Levels during a match** make a gun better without turning it into another: a bigger magazine, a faster reload, slugs for the shotgun.
- The three Tier 1 guns are a playstyle choice, not hard counters: each wins in its own range.

## Recent work (last ~48 h, Astra + Claude)

- **The Headquarters** (Astra's model; Unreal Assistant, 23 Dec, 22:40): between House A and House B. Since 24 Dec, 11:55, its split version with a new back wall.
- **Seeing inside** (Mustafa, 24 Dec): from outside a house does nothing; he wants one global tool, no volumes per house. A plan waits for his go.
- **Sound** (24 Dec, 01:15): Astra's approved room shots and cleaned casing sounds; the SP-70's reload sounds. Not judged in the game yet.
- **Casings** (23 Dec, 23:30): Astra's five models, thrown by every gun; they lie 10.5 s.
- **M1 Garand** (23 Dec, 21:47): key 9, 8 rounds, two shot sounds in turn and the ping.
- **Pistols in one hand** (Claude animation thread, 23 Dec, 17:15): upright at the shoulder, up in 0.33 s with the left hand behind the back, on all three soldiers. The Conscript's hand now holds the rifle's grip.
- **Conventional Fire** (Astra, 23 Dec): the approved explosion runs in the Gym, J for one and K for five; no weapon uses it yet.
- **The game loop on paper** (Mustafa's walk, 23 Dec, 13:30): you buy units, and a small two-team map comes first.
- **Prompts written, not sent:** the handling sound, the cleanup, Astra's see-through and run component, the small tweaks.

## Up next

From [`OPEN.md`](OPEN.md), in Mustafa's order:

1. **Mustafa:** the small two-team map in grey boxes; his go for damage as the loop's first step, and for the see-through tool.
2. **Unreal Assistant:** the AMK-9's handling sound, then the cleanup.
3. **Astra:** the see-through swap, then the run component, in a copy.
4. **Unreal Assistant:** shots Part B, on his go; then the damage table.

## Active blockers/risks

- **Game thread with 48 players:** over the proposed 9 ms target, and the budgets aren't signed.
- **One player only:** the ownership fix, the weapons, the casings and the Headquarters have never run over the network.
- **A standing soldier can't be hit:** his capsule and mesh ignore `Shot`, and unseen enemies' shots are hidden (Q59). The damage task and Part B fix them.
- **Mustafa's picks pending:** Q104, Q105, Q107, Q110 to Q113, the TYPE-69's feel (Q72), the large arches and the Allies' flag.
