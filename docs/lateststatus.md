# Latest status

Last updated: 2026-12-22 17:56 (Amsterdam)

Cap: 1,000 words. A one-page snapshot, rewritten in place at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). Nothing below was seen in Play by the advisor: it comes from the tools' reports and the project's change log.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project, so far played by one player at a time. The follow camera, vision cone, see-through walls (House B only), aim line, menu and the AMK-9's active reload work. Shots have their own trace channel. Not built yet: teams, the buy terminal, the damage table and shared vehicle seats.
- **Weapons:** the AMK-9 rifle, TYPE-69 SMG, SP-70 shotgun and, since 22 December, the BreakRifle sit on one parent, `BP_WeaponBase`, with their numbers in one table, `DT_Weapons`. The BreakRifle, a break-action rifle with one heavy round, runs on the AMK-9's numbers as placeholders (Q111). The TYPE-69 has Mustafa's spray-tool spread and 13 rounds at 0.1 s a shot. Behind a test switch his soldier carries all four and swaps with 1 to 4 or the wheel. The double barrel is shelved; the SP-70 is the shotgun until then.
- **Characters:** every faction's soldier is in. The Conscript (Soviets) runs on Run 20 and turns to the cursor in 0.1–0.2 s. The Imperial Soldier (Empire) and the Allied Peacekeeper have no runs of their own yet.
- **Vehicles:** the Hornet (Empire, Tier 1) and the Leaper (Soviets, Tier 2) work, and rest while empty. The Soviets' Tier 1 armoured car, the Samovar, and their sidecar motorcycle, the Babushka, have no models yet.
- **Environment kits:** Astra's Townhouse Quarter, Urban Flora V2, Street Props, GroundEdge, Gründerzeit kit, GründerStreet, Viaduct & Works and Gründerzeit District are installed; STATE shows which Mustafa approved. Two showcase gyms, the district by day and at dusk, show the district, the railway examples and both brick finishes. Wooden chairs and linden trees came in on 22 December. All 330 imported kit assets match her library.
- **Waiting in Astra's library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted), the Allies' flag V01 and the Comic Blast explosion kit.
- **Performance:** with 48 soldiers the game thread is over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, before the ownership fix). Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC; all work is checked in (22 December, 17:46).
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Current possible weapon tiers

A snapshot Mustafa plays with, not a rule: "Everything is subject to change."

- **Tier 1, the same for every faction:** the AMK-9 bolt-action rifle; the TYPE-69 SMG, on 13 rounds for now, perhaps with the extended magazine as a level-up; a double-barrel shotgun (shelved).
- **No tier yet:** the BreakRifle (Q111).
- **Higher up, maybe:** the SP-70 pump, as a higher level or a higher-tier gun. From Tier 2 up guns are faction-only, so whose it would be is open.
- **Levels during a match** make a gun better without turning it into another: a bigger magazine, a faster reload, slugs for the shotgun.
- The three Tier 1 guns are a playstyle choice, not hard counters: each wins in its own range.

## Recent work (last ~48 h, Astra + Unreal Assistant)

- **BreakRifle** (Astra's model; Unreal Assistant, 22 Dec, 17:42): in the game on key 4, tested in Play with all four guns and three soldiers. Three older swap and fade bugs are fixed for every gun.
- **Wooden chairs and five linden finishes** (Astra, 22 Dec): in the Gym's museum.
- **Parked vehicles** (Unreal Assistant, 22 Dec, 01:00): an empty Leaper or Hornet at rest skips its Blueprint steps.
- **Three small fixes** (Unreal Assistant, 21 Dec, 23:59): the Hornet's debug reach view starts off, a put-away AMK-9 no longer reloads itself, a leaner reload clock. Open: at 30 fps a knock-down throws the body up to 80 m.
- **Blueprint review** (Unreal Assistant, 21 Dec, 22:52): 63 items. The soldiers' animation costs most.
- **Shots, Part A** (Unreal Assistant, 21 Dec, 22:25): the `Shot` channel. Leaper legs and shield stop shots, no longer sight.
- **Aim-elbow knob** (Unreal Assistant, 21 Dec, 20:10): built into `BPC_ConscriptRun`, default 0. It can't lower the elbow (Q109).
- **Debug weapon swap** (Unreal Assistant, 21 Dec, 19:41): the test loadout; 30 of 30 swaps passed. Not run: vehicles.
- **Two showcase gyms** (Unreal Assistant, 21 Dec, 14:45 to 15:25): the example levels merged into `L_Gruender_District` and `L_Gruender_District_Dusk`, and seven levels deleted. Not run: Play and cost.
- **Prompts written, not sent:** the handling sound, the cleanup, Astra's see-through and run component, the small tweaks.

## Up next

From [`OPEN.md`](OPEN.md), in Mustafa's order:

1. **Mustafa:** the BreakRifle's damage and role (Q111).
2. **Unreal Assistant:** the AMK-9's handling sound, then the cleanup.
3. **Astra:** the see-through swap, then the run component, in a copy.
4. **Unreal Assistant:** shots Part B, on his go; then damage type against armour type.

## Active blockers/risks

- **Game thread with 48 players:** over the proposed 9 ms target, and the budgets aren't signed. Every new system adds to it.
- **One player only:** the ownership fix, the weapon parent and the Peacekeeper have never run over the network.
- **A standing soldier can't be hit:** his capsule and mesh ignore `Shot`, and unseen enemies' shots are hidden (Q59). The damage task and Part B fix them.
- **Mustafa's picks pending:** Q104, Q105, Q107, Q108, the AMK-9's elbow (Q109), the cursor on the Leaper's legs (Q110), the BreakRifle (Q111), the TYPE-69's feel (Q72), the large arches and the Allies' flag.
