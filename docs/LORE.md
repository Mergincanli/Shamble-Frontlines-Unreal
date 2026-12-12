# Lore version control

Local, single-user setup, done by Claude Code on 12 December 2026.

## What's installed
- `loreserver` 0.15.0 in `C:\Users\MErgi\bin`, next to `lore.exe`.
- Server folder `C:\loreserver`: a self-signed certificate (made with Git for Windows' openssl, valid until **11 December 2027**) and `config\local.toml`. Every port is bound to 127.0.0.1, with `trust_unsigned_identity = true`.
- Repository `lore://127.0.0.1:41337/TestSlop`, with identity `mustafa` in `.lore\config.toml`.
- `.loreignore` excludes `/Binaries/`, `/DerivedDataCache/`, `/Intermediate/` and `/Saved/`.
- Revision 1, "First save: conscript and comic look": 487 files (144.6 MiB), stored as about 65 MiB.

## Running it
- It starts automatically at login through the Task Scheduler task "Lore Server".
- Start it by hand: `powershell -ExecutionPolicy Bypass -File C:\loreserver\start-loreserver.ps1`
- Stop it: `Stop-Process -Name loreserver`
- Logs: `C:\loreserver\logs\loreserver.log`. The ObservableGauge and ObservableCounter ERROR lines are harmless.
- Health check: `http://127.0.0.1:41339/health_check` should return 200.
- Turn off auto-start: `Unregister-ScheduledTask -TaskName "Lore Server"`

## In Unreal
- Revision Control → Connect to Revision Control → Provider: Lore → Accept Settings.
- Use Check In Changes at every good milestone.

## How storage works
- Everything stays on this PC, in `C:\loreserver\store`. Lore stores only changed files, compressed. Binary assets (levels, textures) store a new copy each time they change, so the store grows slowly.

## Safety
- **This protects you from mistakes, not from a dead drive.** Every week or so, stop the server, copy `C:\loreserver\store` to an external drive or cloud folder, and start it again.
- Renew the certificate before 11 December 2027 with the same openssl command.
- `trust_unsigned_identity` is only safe on 127.0.0.1. Never bind to 0.0.0.0 with it on.
- If plugins are added to the project, also ignore `Plugins/*/Binaries/` and `Plugins/*/Intermediate/`.

## Docs
- https://epicgames.github.io/lore/tutorials/getting-started-with-lore-for-unreal-editor/
- https://epicgames.github.io/lore/how-to/deploy-local-lore-server/
