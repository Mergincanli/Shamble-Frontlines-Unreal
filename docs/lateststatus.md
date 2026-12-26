# Latest status

Last updated: 2026-12-26 02:15 (Amsterdam)

Cap: 1,000 words. A snapshot, rewritten at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`GAME_LOOP.md`](GAME_LOOP.md) (match, money, buying), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). Numbers come from tool reports and the project's change log; the advisor looked at pictures and films, not at a running game.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project. The follow camera, vision cone, see-through walls, aim, menu and the AMK-9's active reload work. Since 25 December soldiers have 100 health, can be hit, die and come back after 4 s (a test return). Not built yet: vehicle health, shared vehicle seats, and the rest of the game loop (money, buying, teams, bases), whose rules are decided.
- **Weapons:** nine guns sit on one parent, `BP_WeaponBase`, with their numbers in one table, `DT_Weapons`: the AMK-9 rifle, TYPE-69 SMG, SP-70 shotgun, BreakRifle (anti-tank, still on the AMK-9's numbers, Q111), four pistols and the M1 Garand. Every gun shows Astra's comic gunfire: flash, bullet, bullet holes per surface, words. Behind a test switch Mustafa's soldier carries all nine: 1 to 9 or the wheel.
- **Aim:** the shot goes exactly where you point. Two lines show it: a dark one to where the shot stops, a red one on to the cursor when something is in the way.
- **Characters:** every faction's soldier is in. The Conscript (Soviets) runs on Run 20. The Imperial Soldier (Empire) walks on rifle clips, the Allied Peacekeeper still on the unarmed ones.
- **Vehicles:** the Hornet (Empire, Tier 1) and the Leaper (Soviets, Tier 2) work. The Leaper has Astra's second model, fresh and damaged, and a heavy walk. The Soviets' Samovar and Babushka have no models yet.
- **First base building:** the Soviets' Headquarters (infantry barracks) stands in the Gym, `Lvl_Design_01`, furnished, with four buy terminals that only look right so far. Its gates open for a soldier; inside, the roof and the walls towards the camera go away on your own screen.
- **Environment kits:** eight of Astra's kits are installed, from the Townhouse Quarter to the Gründerzeit District; STATE shows which Mustafa approved. Two showcase gyms show the district by day and at dusk.
- **Waiting in Astra's library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted), the Allies' flag V01, a longer outdoor echo for the Garand, and the smaller Tech Bunker, paused.
- **Performance:** with 48 soldiers the game thread was over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, 20 December, before the ownership fix). Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC; last check-in 26 December, 01:35, with the comic gunfire on the nine guns.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Current possible weapon tiers

A snapshot Mustafa plays with, not a rule: "Everything is subject to change."

- **Tier 1, the same for every faction:** the AMK-9 bolt-action rifle; the TYPE-69 SMG, on 13 rounds for now; a double-barrel shotgun (shelved).
- **No tier yet:** the BreakRifle (Q111) and the M1 Garand.
- **Before Tier 1:** the basic soldier's pistol.
- **Higher up, maybe:** the SP-70 pump. From Tier 2 up guns are faction-only, so whose it would be is open.
- **Levels during a match** make a gun better without turning it into another: a bigger magazine, a faster reload, slugs for the shotgun.
- The three Tier 1 guns are a playstyle choice, not hard counters: each wins in its own range.

## Recent work (last ~48 h, Astra + Claude)

- **Comic gunfire** (Astra's art; built 25 Dec, on the guns 26 Dec, 01:30): one shared actor shows every shot. 48 soldiers firing without a pause add 58 draw calls and 0.38 ms on the graphics card. Damage, spread and hits are the same as before in 378 test shots.
- **Best version at the game camera** (25 Dec, 20:40): chairs, both trees and the Headquarters.
- **The furnished hall and four buy terminals** (Astra; 25 Dec, 19:12 and 20:12).
- **The new Leaper** (Astra; 25 Dec, 17:54): two paints, and shots stop on what you see.
- **Two aim lines** (25 Dec, 15:35), with a light edge as an option.
- **The Leaper's walk** (25 Dec, 15:00): 5 m/s, hull 60 cm higher.
- **A steady, exact aim** (25 Dec, 13:00): no flicker at walls; he takes the gun down when there is no room.
- **Damage, step 1** (25 Dec, 01:35), after a clean-up of the Blueprints it touches.

## Up next

From [`OPEN.md`](OPEN.md), on Mustafa's go, 26 December:

1. **Finish the gunfire on the guns:** all surfaces, two players, films.
2. **The see-through circle outside,** step 1 of the approved plan.
3. **Damage, step 2:** health for the Hornet and the Leaper; the BreakRifle becomes anti-tank.
4. **The buy menu:** a clickable mockup first, then in Unreal with Common UI.

## Active blockers/risks

- **Game thread with 48 players:** over the proposed 9 ms target when last measured packaged, and the budgets aren't signed.
- **One player only:** weapons, damage, casings, comic gunfire and the Headquarters have never run over a real network. The other player's shots don't reach the server yet.
- **Mustafa's picks pending:** Q104, Q105, Q107, Q111, Q113, the TYPE-69's feel (Q72), the large arches and the Allies' flag.
