# Latest status

Last updated: 2026-12-21 16:21 (Amsterdam)

Cap: 1,000 words. A one-page snapshot, rewritten in place at every update. Details: [`STATE.md`](STATE.md) (assets and settings), [`OPEN.md`](OPEN.md) (tasks), [`QUESTIONS.md`](QUESTIONS.md), [`DECISIONS.md`](DECISIONS.md). A chat taking over the advisor role starts with [`HANDOVER.md`](HANDOVER.md). Nothing below was seen in Play by the advisor: it comes from the tools' reports and the project's change log.

## Where the project stands today

- **Gameplay:** a Blueprint-only Unreal Engine 5.9 project, so far played by one player at a time. The follow camera, vision cone, see-through walls (House B only), aim line, menu and the AMK-9's active reload work. Not built yet: teams, the buy terminal, the damage table, shared vehicle seats and a `Shot` trace channel.
- **Weapons:** the AMK-9 rifle, TYPE-69 SMG and SP-70 shotgun sit on one parent, `BP_WeaponBase`, with their numbers in one table, `DT_Weapons`. The TYPE-69 uses Mustafa's spray-tool numbers; the SP-70's are the advisor's until he picks (Q102).
- **Characters:** every faction's soldier is in. The Conscript (Soviets) runs on Run 20 and turns to the cursor in 0.1–0.2 s. The Imperial Soldier (Empire) and the Allied Peacekeeper have no runs of their own yet.
- **Vehicles:** the Hornet (Empire, Tier 1) and the Leaper (Soviets, now Tier 2) work. The Babushka (Soviets, Tier 1) has no model yet (Q103).
- **Environment kits:** Astra's Townhouse Quarter, Urban Flora V2, Street Props, GroundEdge, Gründerzeit kit, GründerStreet, Viaduct & Works and Gründerzeit District are installed, across twelve kit levels; STATE shows which Mustafa approved. All 312 imported kit assets match her library.
- **Waiting in Astra's library:** the half-timbered kit (68 meshes), five corrected corner walls, the damage set (4 of 16 painted) and the Allies' flag V01.
- **Performance:** with 48 soldiers the game thread is over the proposed 9 ms budget (13.94 ms at the 95th percentile, packaged, before the ownership fix). The floor machine is decided; Astra's budgets aren't signed yet (Q86).
- **Version control:** Lore on Mustafa's PC. Everything since 16 December sits on the personal branch, and nothing after 20 December, 19:26 has a named restore point, so a check-in comes first.
- **Rules for the AI tools:** a 48-player guardrail line opens every building chat ([`PERFORMANCE_GUARDRAIL.md`](PERFORMANCE_GUARDRAIL.md)), and rules are written as plain sentences with their reason.

## Recent work (last ~48 h, Astra + Unreal Assistant)

- **Weapon parent, `DT_Weapons` and SP-70 shotgun logic** (Unreal Assistant, 21 Dec, 00:57): installed. Mustafa asked for clean, commented Blueprints; six casts were removed.
- **Fast turn for the Conscript** (Unreal Assistant, 21 Dec, 00:14): installed, not reviewed; boots can slide (Q104).
- **Shots prompt** (`Shot` channel, unseen enemies' shots back): written, not sent.
- **Allied Peacekeeper and SP-70 model** (Astra, 20 Dec, 19:26): installed, not seen in Play.
- **Factory and chimney bricks** (Astra, 20 Dec, 19:40): installed and approved.
- **Large viaduct arches** (Astra, 20 Dec, 18:53): installed, waiting for Mustafa's look.
- **District fix and curved bricks** (Astra, 20 Dec, 17:19 and 18:03): installed and approved.
- **Library check and cleanup** (20 Dec): 312 of 312 match; Q90–Q95 open.
- **Run 20** (Astra, 20 Dec, 15:07): installed; 17 test routes passed.
- **Performance Stage 1** (Astra, 20 Dec, 13:11): measuring only; the Stage 2 prompt is written.
- **Gründerzeit District in Klinker at dusk** (Astra, 20 Dec, 01:05): installed, waiting for his look.
- **District and railway example levels** (Astra, 19 to 20 Dec, 23:51 to 00:39): installed and approved.
- **Ownership fix and Run 16** (Astra, 19 Dec, 21:32 and 21:55): installed; no network sign-off.
- **TYPE-69 and the Imperial Soldier** (Unreal Assistant, 19 Dec): installed.
- **Allies' flag and insignia V01** (Astra, 19 Dec): in the library, waiting for review.

## Up next

From [`OPEN.md`](OPEN.md), in Mustafa's order:

1. **Mustafa:** a Lore check-in, before any further prompt.
2. **Unreal Assistant:** weapon-parent leftovers, after Mustafa's picks on Q105 and Q102.
3. **Unreal Assistant:** shots, project-wide: send the written prompt.
4. **Unreal Assistant:** damage type against armour type, including a standing soldier's hit shape.
5. **Unreal Assistant:** crouch at half speed, once Q98 is answered.

## Active blockers/risks

- **Game thread with 48 players:** over the proposed 9 ms target, and the budgets aren't signed (Q86). Every new system adds to it.
- **No restore point:** the weapon parent, table, shotgun and fast turn have no named Lore point, and the shots prompt waits for a check-in.
- **One player only:** the ownership fix, the weapon parent and the Peacekeeper have never run over the network.
- **A standing soldier can't be hit:** his capsule and mesh ignore Visibility, and unseen enemies' shots are hidden (Q59). Tasks 2 and 3 fix both.
- **Mustafa's picks pending:** Q102, Q104 and Q105, Q97–Q103, the large arches and the Klinker Dusk level.
