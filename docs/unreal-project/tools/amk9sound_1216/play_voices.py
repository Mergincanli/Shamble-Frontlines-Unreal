# AMK-9 sound, in Play: voices while firing as fast as the rifle allows (a full magazine, a shot every BoltTimeS),
# with au.DumpActiveSounds right after the fifth shot and stat dumpave over the burst; then how fast Stop cuts the
# handling MetaSound: CancelReload called at a known game time during a Fill, its Level output watched.
import unreal, json, traceback, datetime
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/amk9sound_1216/'
LOG = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Logs/ShambleFrontlinesUnreal.log'
N = unreal.PropertyAccessChangeNotifyMode.NEVER
MBA = unreal.MetasoundOutputBlueprintAccess
res = {}
started = False
levels = []
def num(r):
    return [x for x in r if not isinstance(x, bool)][0] if isinstance(r, tuple) else r
async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)
try:
    log0 = sum(1 for _ in open(LOG, encoding='utf-8', errors='replace'))
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    cam = pawn.get_editor_property('ShambleCamera')
    cam.set_editor_property('bDebugCursorOverride', True, N); cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    await asyncio.sleep(2.0)
    rifle = pawn.get_editor_property('Weapon')
    ha = rifle.get_editor_property('HandlingAudio')
    now = lambda: unreal.GameplayStatics.get_time_seconds(w)
    mos = [s for s in unreal.ObjectIterator(unreal.MetaSoundOutputSubsystem) if s.get_world() == w][0]
    d = unreal.OnMetasoundOutputValueChanged(); d.bind_callable(lambda n, o: levels.append((now(), num(MBA.get_float(o)))))
    mos.watch_output(ha, 'Level', d)
    # 1 the burst
    for c in ('stat audio',):
        unreal.SystemLibrary.execute_console_command(w, c)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=200 -ms=0.0')
    shots = []
    while len(shots) < 5:
        if not rifle.get_editor_property('bBoltBusy') and not rifle.get_editor_property('bReloading') and rifle.get_editor_property('Ammo') > 0:
            rifle.call_method('Fire'); shots.append(round(now(), 3))
        await asyncio.sleep(0.005)
    await ticks(3)
    res['shots'] = shots
    res['playing_shot_voices'] = sum(1 for v in rifle.get_editor_property('ShotVoices') if v.is_playing())
    dump_at = len(open(LOG, encoding='utf-8', errors='replace').read().splitlines())
    unreal.SystemLibrary.execute_console_command(w, 'au.DumpActiveSounds')
    await ticks(5)
    unreal.SystemLibrary.execute_console_command(w, 'stat audio')
    # 2 the cut: the auto reload runs; 0.10 s into Fill 2, CancelReload at a known time
    await asyncio.wait_for(asyncio.sleep(0), 1)
    t0 = now()
    while now() - t0 < 6:
        names = [str(n) for n in rifle.get_editor_property('LogNames')]
        rounds = list(rifle.get_editor_property('LogRounds'))
        if ('Fill', 2) in list(zip(names, rounds)):
            break
        await asyncio.sleep(0.005)
    await asyncio.sleep(0.10)
    i0 = len(levels)
    t_cancel = now()
    rifle.call_method('CancelReload')
    await asyncio.sleep(0.3)
    res['level_from_cancel'] = [(round(t - t_cancel, 4), round(v, 5)) for t, v in levels[max(0, i0 - 2):] if t >= t_cancel - 0.05][:16]
    res['frame_s'] = round(unreal.GameplayStatics.get_world_delta_seconds(w), 4)
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            pass
    lines = open(LOG, encoding='utf-8', errors='replace').read().splitlines()
    res['active_sounds'] = [l.split('Display:')[-1].rstrip() for l in lines[log0:] if 'LogAudio: Display' in l and ('Active Sound' in l or 'MS_AMK9' in l)][:30]
    res['audio_stats'] = [l.split('LogStats:')[-1].strip()[:130] for l in lines[log0:] if 'LogStats' in l and any(k in l for k in ('STATGROUP_AudioMixer', 'STATGROUP_Audio ', 'STATGROUP_AudioThreadCommands', 'AudioMixerRenderThread', 'MetaSound'))][:40]
    json.dump(res, open(DOCS + 'voices_results.json', 'w'), indent=1, default=str)
RESULT = res
