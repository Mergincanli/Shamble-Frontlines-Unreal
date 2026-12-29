# Latest status

Last updated: 2026-12-29 (Amsterdam)

Cap: 1,000 words. A snapshot, rewritten at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`PLACES.md`](PLACES.md) (maps, houses, trees), [`GAME_LOOP.md`](GAME_LOOP.md) (match, money, buying), [`VEHICLES.md`](VEHICLES.md), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). Numbers come from tool reports and the project's change log; the advisor looked at pictures and films, not at a running game.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project. Camera, vision cone, see-through walls, aim, damage with headshots, teams and factions, and a working buy menu for guns. Not built yet: vehicle health, buying vehicles, earning money, the tech box, base buildings that can fall.
- **First real level:** `L_MidtownMadness`, Allies against Soviets: grey hills and the casino's floor, with both real bases since 28 December. It has no houses yet. A wider version is approved and queued: bases 24 m further out on each side, a 62 m wide hill.
- **A street in the Gym:** twelve town houses you can walk through, doors, stairs and upper floors included, beside Houses A and B; four new trees; a quay with boats, café tables and luggage on a canal whose water moves.
- **Sight works like real eyes:** a closed floor between two storeys hides an enemy. A trail or a hit mark shows even when its shooter doesn't.
- **See-through:** one clean hole through every storey of a tall house, also in the leaves of the new trees.
- **Weapons:** nine guns, each with its own comic gunfire, sounds and damage. Headshots count 1.5 times and show two comic panels.
- **Characters:** every faction's soldier is in, the Conscript in his second look.
- **Vehicles:** the Hornet, the Leaper and the Allied Humvee, with one seat system. A fast Humvee kills, a Hornet only bumps.
- **Two players:** in Midtown both shoot, reload, die and buy, tested on one PC with up to 120 ms of delay. Vehicles only work for the host.
- **A finished game build:** doesn't run yet. The cause is known and a fix worked in a copy (Q120).
- **Performance** (29 December, 48 soldiers, 16 shooting, in the editor): 5.3–5.5 ms graphics card in Midtown and in the Gym's street, about 21 ms game thread, 6 of it the editor. The soldiers cost, not the houses: animation 2.9–4.8 ms, all 14 houses 0.16 ms. Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC. Last check-in 29 December, 01:24; the work of 29 December is saved, not checked in.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Made outside Unreal, not in the game yet

- **Grand casino** (Astra): two finished 4 m slices of the front. The gold parts are in the game; the rest of the outside is the next prompt, the inside comes after it.
- **Chair fights and vaults:** eighteen animations for the Conscript, made for this game; being built after the performance sweep.
- **Plane tree** (Astra), liked, not imported. The golden chain is parked.
- **The tech box's looks:** a prompt exists, nothing drawn yet.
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

- **29 Dec:** stun stars over a knocked-down soldier (14:20). Speckled spots on the houses gone. Astra's street props and the moving canal (13:55). House A's walls drop inside. Cherry, willow, oak and horse chestnut (13:24). The casino's gold parts on a show wall (13:05). One clean see-through hole through every storey (13:00).
- **28 Dec:** closed floors hide enemies, Astra's calm houses, stairs in all twelve houses (21:05). Bigger doors (19:50). Mustafa's own comic words (evening). Ten grand houses (18:10). Both bases in Midtown (15:45). The second player shoots, reloads, dies and buys. The Conscript's second look (02:00). The buy menu (01:30).
- **27 Dec:** teams and factions. A calmer ink line on vehicles. `L_MidtownMadness` in grey. Vehicles bump, step on and run over soldiers. The Humvee drives.

## Up next

From [`OPEN.md`](OPEN.md):

1. **Chair fights and vaults,** first one chair, one hit and one jump with two players.
2. **The second player drives.**
3. **Vehicle health,** after a talk with Mustafa (Q114).
4. **Midtown wider,** then real houses in it.

## Active blockers/risks

- **Vehicles** aren't replicated, and nothing was ever tried over a real network.
- **The project's `docs` folder** isn't in Lore (Q127).
- **The game thread with 48 soldiers:** about 15 ms without the editor, and 60 FPS allows 16.7. Not measured in a finished build or on the floor machine.
