# Before you build: 48 players, performance and UE 5.9 architecture

For every chat that designs, builds or imports something for `ShambleFrontlinesUnreal`: Astra, the Unreal Assistant (Claude) and Gemini. From Mustafa, 19 December 2026, 17:36 (Amsterdam time). He sends a chat one line that points here, the way he loads a skill; the line is in `HANDOVER.md` under "The tools and their chats".

Where this page lives: in the GitHub repo `Mergincanli/Shamble-Frontlines-Unreal` as `docs/PERFORMANCE_GUARDRAIL.md`, and as a copy in the Unreal project's own `docs` folder on Mustafa's PC, next to the standards file. The repo's page is the master, and "this repo" below means the GitHub repo.

Why this page exists: the game is three teams of 16 on one map, and so far it has been built and played with one player. A cost that looks small on one soldier is paid 48 times, and logic written for the one local player breaks on the 47 others.

## Read the standards first

Before you design, build or import anything, read the project's performance and UE 5.9 standards in full:

- **On Mustafa's PC:** `D:\Unreal Engine\Projects\Project DingerDoot\ShambleFrontlinesUnreal\docs\PERFORMANCE_AND_UE59_STANDARDS.md`
- **From the cloud,** where `D:\` can't be reached: its copy in this repo, `docs/PERFORMANCE_AND_UE59_STANDARDS.md`.

It records three things: the verified findings, the budgets for 48 players, and the approved UE 5.9 architecture decisions. Work within all three.

> **19 December 2026, 20:20:** the standards file exists. Astra wrote it at 19:37 that day, at the end of her profiling of 48 soldiers, and its copy in this repo carries its own date on top, so it can be a step behind the file on the PC. Two things to know while you work by it. Its budgets are Astra's proposals and Mustafa has not signed them yet: use them as the yardstick and write "against the proposed budget". And its numbers come from one machine with one player and 47 local copies, not from 48 networked players. If you can't open the file, say so in one line and work by the four rules below, with its budgets left unguessed: a made-up number would be taken for a measured one.

## The four rules

1. **Design for 48 networked players (3 × 16), not for one solo pawn.** Keep what only the local player needs apart from what runs on remote simulated proxies and on the server: the camera, HUD widgets, the audio listener, the aim line, cursor traces and the local vision display are local-player-only. Local logic that runs on every pawn costs 48 times as much and misbehaves on a pawn nobody controls locally.
2. **Stay inside the budgets per character and per frame.** Follow the standards' rules for detail levels (LODs), morph targets, animation compression, a thread-safe AnimGraph and the Fast Path, switching Tick off, CustomDepth, VSM and WPO, and RT participation. Check the budget table before you add a per-frame `Tick` without a guard, a `GetActorOfClass` call, or a mesh with many morph targets and no LODs: each is cheap once and expensive 48 times.
3. **An approved look is not traded for performance quietly.** Astra's rules say "never trade an approved look for a budget without showing both" (her `AGENTS.md` on the PC, which is `ART_DIRECTION.md` in this repo; Mustafa's decision of 13 December): show both versions from the game camera and he picks. Ask him before you bring in C++, a new plugin, or a project-wide change in `DefaultEngine.ini`, because those change the project for every chat and are hard to take back.
4. **Keep the standards alive.** If your task adds a ticking system, a character, vehicle or weapon class, a shader pass or an optimization, or changes a measured baseline, measure its marginal cost again and update `docs/PERFORMANCE_AND_UE59_STANDARDS.md` (Findings, Budgets or Approved Decisions) and `docs/CHANGELOG.md` before you report the task as done. The next chat budgets against what that file says.

## How this page relates to Mustafa's own text

Mustafa gave these four rules as a block titled "Mandatory 48-Player UE 5.9 Performance & Architecture Guardrail". They are written here as plain sentences with their reasons, as the repo's rule of 18 December asks for anything that steers an AI tool (`DECISIONS.md`). Every point of his block is kept. Added here: the reason behind each rule, and what to do while the standards file can't be opened.
