# Latest status

Last updated: 2026-12-23 13:55 (Amsterdam)

Cap: 1,000 words. A snapshot, rewritten at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`GAME_LOOP.md`](GAME_LOOP.md) (match, money, buying), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). The advisor saw nothing below in Play: it comes from tool reports and the project's change log.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project, so far played by one player at a time. The follow camera, vision cone, see-through walls (House B only), aim line, menu and the AMK-9's active reload work. Not built yet: shared vehicle seats and the game loop (damage, money, the buy terminal, teams, bases), whose rules are decided and which is Mustafa's focus since 23 December.
- **Weapons:** the AMK-9 rifle, TYPE-69 SMG, SP-70 shotgun and, since 22 December, the BreakRifle sit on one parent, `BP_WeaponBase`, with their numbers in one table, `DT_Weapons`. The BreakRifle, a kind of anti-tank rifle for 400, still runs on the AMK-9's numbers (Q111). Four pistols joined on 23 December, still held like a rifle: the one-handed hold is next. Behind a test switch his soldier carries all eight and swaps with 1 to 8 or the wheel. The double barrel is shelved; the SP-70 is the shotgun until then.
- **Characters:** every faction's soldier is in. The Conscript (Soviets) runs on Run 20 and turns to the cursor in 0.1–0.2 s. The Imperial Soldier (Empire) walks and jogs on rifle clips since 23 December; the Allied Peacekeeper still on the unarmed ones.
- **Vehicles:** the Hornet (Empire, Tier 1) and the Leaper (Soviets, Tier 2) work, and rest while empty. The Soviets' Tier 1 armoured car, the Samovar, and their sidecar motorcycle, the Babushka, have no models yet.
- **Environment kits:** Astra's Townhouse Quarter, Urban Flora V2, Street Props, GroundEdge, Gründerzeit kit, GründerStreet, Viaduct & Works and Gründerzeit District are installed; STATE shows which Mustafa approved. Two showcase gyms, the district by day and at dusk, show the district, the railway examples and both brick finishes. All 330 imported kit assets match her library.
- **Waiting in Astra's library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted), the Allies' flag V01 and the Soviet HQ, which waits for Mustafa's look.
- **Performance:** with 48 soldiers the game thread is over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, before the ownership fix). Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC; the last check-in with a message: 22 December, 17:46. The animation work and pistols of 23 December are saved, not checked in.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Current possible weapon tiers

A snapshot Mustafa plays with, not a rule: "Everything is subject to change."

- **Tier 1, the same for every faction:** the AMK-9 bolt-action rifle; the TYPE-69 SMG, on 13 rounds for now, perhaps with the extended magazine as a level-up; a double-barrel shotgun (shelved).
- **No tier yet:** the BreakRifle (Q111).
- **Before Tier 1:** the basic soldier's pistol.
- **Higher up, maybe:** the SP-70 pump, as a higher level or a higher-tier gun. From Tier 2 up guns are faction-only, so whose it would be is open.
- **Levels during a match** make a gun better without turning it into another: a bigger magazine, a faster reload, slugs for the shotgun.
- The three Tier 1 guns are a playstyle choice, not hard counters: each wins in its own range.

## Recent work (last ~48 h, Astra + Claude)

- **The game loop on paper** (Mustafa's walk, 23 Dec, 13:30): the browser game's match and money rules count here too, you buy units, and a small two-team map comes first.
- **Soviet HQ** (Astra, 23 Dec): the Tech Bunker with opening doors and a radar, a proof in her library.
- **Conventional Fire** (Astra, 23 Dec, 01:14): the approved explosion's meshes and textures are in the project; the explosion follows once ink and colours are tested.
- **Four pistols** (Claude, 23 Dec, 01:00): keys 5 to 8, 8 rounds each and 6 in the revolver; untested with two players.
- **The soldiers' aim and walk** (Claude, 23 Dec, 00:40): the Imperial's feet no longer slide while he aims, rifles come up in 0.25 s, the shotgun's stock sits in the shoulder, the Conscript's elbow shows.
- **BreakRifle** (Astra's model; Unreal Assistant, 22 Dec, 17:42): in the game on key 4; three older swap and fade bugs fixed for every gun.
- **Blueprint review** (Unreal Assistant, 21 Dec, 22:52): 63 items. The soldiers' animation costs most.
- **Prompts written, not sent:** the handling sound, the cleanup, Astra's see-through and run component, the small tweaks.

## Up next

From [`OPEN.md`](OPEN.md), in Mustafa's order:

1. **Claude animation thread:** the one-handed pistol hold, first on one soldier.
2. **Mustafa:** the small two-team map in grey boxes; his go for damage as the loop's first step.
3. **Unreal Assistant:** the AMK-9's handling sound, then the cleanup.
4. **Astra:** Conventional Fire in the Gym; the see-through swap, then the run component, in a copy.
5. **Unreal Assistant:** shots Part B, on his go; then the damage table.

## Active blockers/risks

- **Game thread with 48 players:** over the proposed 9 ms target, and the budgets aren't signed.
- **One player only:** the ownership fix, the weapon parent and the Peacekeeper have never run over the network.
- **A standing soldier can't be hit:** his capsule and mesh ignore `Shot`, and unseen enemies' shots are hidden (Q59). The damage task and Part B fix them.
- **Mustafa's picks pending:** Q104, Q105, Q107, Q110, the BreakRifle's damage (Q111), the TYPE-69's feel (Q72), the large arches, the Allies' flag and the Soviet HQ.
