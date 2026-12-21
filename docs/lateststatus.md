# Latest status

Last updated: 2026-12-21 18:36 (Amsterdam)

Cap: 1,000 words. A one-page snapshot, rewritten in place at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md), [`PARKED.md`](PARKED.md) (what waits on purpose). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). Nothing below was seen in Play by the advisor: it comes from the tools' reports and the project's change log.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project, so far played by one player at a time. The follow camera, vision cone, see-through walls (House B only), aim line, menu and the AMK-9's active reload work. Not built yet: teams, the buy terminal, the damage table, shared vehicle seats and a `Shot` trace channel.
- **Weapons:** the AMK-9 rifle, TYPE-69 SMG and SP-70 shotgun sit on one parent, `BP_WeaponBase`, with their numbers in one table, `DT_Weapons`. The TYPE-69 uses Mustafa's spray-tool numbers. The Tier 1 shotgun becomes a double barrel, first as a stand-in on the SP-70's model.
- **Characters:** every faction's soldier is in. The Conscript (Soviets) runs on Run 20 and turns to the cursor in 0.1–0.2 s. The Imperial Soldier (Empire) and the Allied Peacekeeper have no runs of their own yet.
- **Vehicles:** the Hornet (Empire, Tier 1) and the Leaper (Soviets, Tier 2) work. The Soviets' Tier 1 armoured car, the Samovar, and their sidecar motorcycle, the Babushka, have no models yet.
- **Environment kits:** Astra's Townhouse Quarter, Urban Flora V2, Street Props, GroundEdge, Gründerzeit kit, GründerStreet, Viaduct & Works and Gründerzeit District are installed; STATE shows which Mustafa approved. Two showcase gyms, the district by day and at dusk, show the district, the railway examples and both brick finishes. All 312 imported kit assets match her library.
- **Waiting in Astra's library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted) and the Allies' flag V01.
- **Performance:** with 48 soldiers the game thread is over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, before the ownership fix). Mustafa's line: 60 FPS at least on the floor machine, built first and optimized over time. Astra's budgets aren't signed.
- **Version control:** Lore on Mustafa's PC. Everything since 16 December sits on the personal branch. The last check-in with a message is from 19 December, 21:47, and everything since is automatic backups, so a check-in comes first.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and anything new is named by [`Namingconventions.md`](Namingconventions.md).

## Current possible weapon tiers

A snapshot Mustafa plays with, not a rule: "Everything is subject to change."

- **Tier 1, the same for every faction:** the AMK-9 bolt-action rifle; the TYPE-69 SMG, perhaps with a smaller magazine and the extended one as a level-up; a double-barrel shotgun.
- **Higher up, maybe:** the SP-70 pump, as a higher level or a higher-tier gun. From Tier 2 up guns are faction-only, so whose it would be is open.
- **Levels during a match** make a gun better without turning it into another: a bigger magazine, a faster reload, slugs for the shotgun.
- The three Tier 1 guns are a playstyle choice, not hard counters: each wins in its own range.

## Recent work (last ~48 h, Astra + Unreal Assistant)

- **Two showcase gyms** (Unreal Assistant, 21 Dec, 14:45 to 15:25): the example levels merged into `L_Gruender_District` and `L_Gruender_District_Dusk`, and seven levels deleted, without a Lore check-in before it. Not run: Play and cost.
- **Mustafa's walk** (21 Dec): the double barrel, the Samovar, textures by quality setting, crouch and run B, and a park list.
- **Naming rules** (21 Dec): Mustafa's own, for anything new.
- **Weapon parent, `DT_Weapons` and SP-70 shotgun logic** (Unreal Assistant, 21 Dec, 00:57): installed. Mustafa asked for clean, commented Blueprints; six casts were removed.
- **Fast turn for the Conscript** (Unreal Assistant, 21 Dec, 00:14): installed, not reviewed; boots can slide (Q104).
- **Prompts written, not sent:** the debug weapon swap, the double barrel, shots, the small tweaks.
- **Allied Peacekeeper and SP-70 model** (Astra, 20 Dec, 19:26): installed, not seen in Play.
- **Factory and chimney bricks** (Astra, 20 Dec, 19:40): installed and approved.
- **Large viaduct arches** (Astra, 20 Dec, 18:53): installed, waiting for Mustafa's look.
- **District fix and curved bricks** (Astra, 20 Dec, 17:19 and 18:03): installed and approved.
- **Library check and cleanup** (20 to 21 Dec): 312 of 312 match.
- **Run 20** (Astra, 20 Dec, 15:07): installed; 17 test routes passed.
- **Performance Stage 1** (Astra, 20 Dec, 13:11): measuring only; Stage 2 is parked.
- **Ownership fix and Run 16** (Astra, 19 Dec, 21:32 and 21:55): installed; no network sign-off.
- **Allies' flag and insignia V01** (Astra, 19 Dec): in the library, waiting for review.

## Up next

From [`OPEN.md`](OPEN.md), in Mustafa's order:

1. **Mustafa:** a Lore check-in, before any further prompt.
2. **Unreal Assistant:** a debug weapon swap, so Mustafa's soldier carries all three guns.
3. **Unreal Assistant:** the double-barrel stand-in on the SP-70's model.
4. **Unreal Assistant:** shots, project-wide: send the written prompt.
5. **Unreal Assistant:** damage type against armour type, including a standing soldier's hit shape.

## Active blockers/risks

- **Game thread with 48 players:** over the proposed 9 ms target, and the budgets aren't signed. Every new system adds to it.
- **No restore point:** nothing since 19 December, 21:47 has a named Lore point: the weapon parent, table, shotgun, fast turn and the gym merge with its deleted levels. The shots prompt waits for a check-in.
- **One player only:** the ownership fix, the weapon parent and the Peacekeeper have never run over the network.
- **A standing soldier can't be hit:** his capsule and mesh ignore Visibility, and unseen enemies' shots are hidden (Q59). Tasks 3 and 4 fix both.
- **Mustafa's picks pending:** Q104, Q105, Q107 and Q108, the TYPE-69's feel (Q72), the large arches and the Allies' flag.
