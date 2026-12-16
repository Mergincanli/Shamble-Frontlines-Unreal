# AMK-9 sound, in Play, no captures: the bolt after a shot. Two shots with rounds left; the BoltClock's events
# (BoltOpen, Casing, BoltClose) timed from the shot by watching its NextIndex every few ms. Then BoltCycleSounds off
# (no bolt events), and R with a full magazine (nothing happens), by a real key press and by RequestReload.
import unreal, json, traceback
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/amk9sound_1216/'
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)
async def press(keys, dur=0.05):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur})

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    res['level'] = w.get_name()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    cam = pawn.get_editor_property('ShambleCamera')
    cam.set_editor_property('bDebugCursorOverride', True, N); cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    await asyncio.sleep(2.0)
    rifle = pawn.get_editor_property('Weapon')
    bolt = rifle.get_editor_property('BoltClock')
    now = lambda: unreal.GameplayStatics.get_time_seconds(w)
    res['bolt_time_s'] = rifle.get_editor_property('BoltTimeS')

    # 1 R with a full magazine: a real key press, then the function itself
    res['ammo_at_start'] = rifle.get_editor_property('Ammo')
    await press(['R']); await ticks(5)
    res['full_R_key'] = {'reloading': rifle.get_editor_property('bReloading'), 'queued': rifle.get_editor_property('bReloadQueued')}
    rifle.call_method('RequestReload'); await ticks(3)
    res['full_RequestReload'] = {'reloading': rifle.get_editor_property('bReloading'), 'queued': rifle.get_editor_property('bReloadQueued')}

    # 2 two shots with rounds left: the bolt's events, timed from the shot
    async def one_shot():
        t0 = None
        while t0 is None:
            if not rifle.get_editor_property('bBoltBusy') and not rifle.get_editor_property('bReloading'):
                rifle.call_method('Fire'); t0 = now()
            await asyncio.sleep(0.005)
        names = [str(n) for n in bolt.get_editor_property('EventNames')]
        seen, last, ready = [], bolt.get_editor_property('NextIndex'), None
        while now() - t0 < 1.6:
            ni = bolt.get_editor_property('NextIndex')
            if ni != last:
                for i in range(last, ni):
                    seen.append((names[i] if i < len(names) else '?', round(now() - t0, 4)))
                last = ni
            if ready is None and not rifle.get_editor_property('bBoltBusy'):
                ready = round(now() - t0, 4)
            await asyncio.sleep(0.003)
        return {'events': seen, 'times_at_rate_1': [round(t, 4) for t in bolt.get_editor_property('EventTimes')],
                'bolt_free_after_s': ready, 'ammo': rifle.get_editor_property('Ammo')}
    res['shot_1'] = await one_shot()
    res['shot_2'] = await one_shot()
    res['frame_s'] = round(unreal.GameplayStatics.get_world_delta_seconds(w), 4)

    # 3 BoltCycleSounds off: no bolt events after the shot
    rifle.set_editor_property('BoltCycleSounds', False)
    r3 = await one_shot()
    res['switch_off'] = {'events': r3['events'], 'clock_running': bolt.get_editor_property('bRunning'), 'ammo': r3['ammo']}
    rifle.set_editor_property('BoltCycleSounds', True)
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            pass
    json.dump(res, open(DOCS + 'bolt_results.json', 'w'), indent=1, default=str)
RESULT = res
