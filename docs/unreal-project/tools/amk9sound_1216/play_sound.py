# AMK-9 sound, in Play, no captures. The rifle's own log (LogNames, LogRounds, LogTimes, LogClock) gives every reload
# event's time since the reload started and where the clock was. MS_AMK9_Handling's outputs are watched from here:
# LastFill (1 after a Fill A, 2 after a Fill B) and Level (an envelope of its mix, for how fast Stop cuts it).
# Shots go through the rifle's own Fire; R and E are real key presses.
import unreal, json, math, traceback, datetime
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/amk9sound_1216/'
LOG = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Logs/ShambleFrontlinesUnreal.log'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
MBA = unreal.MetasoundOutputBlueprintAccess
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False
fills, levels, waveidx = [], [], []

def num(r):
    if isinstance(r, tuple):
        return [x for x in r if not isinstance(x, bool)][0]
    return r
async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)
async def press(keys, dur=0.05):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur})

try:
    log0 = sum(1 for _ in open(LOG, encoding='utf-8', errors='replace'))
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_editor_property('ShambleCamera')
    cam.set_editor_property('bDebugCursorOverride', True, N); cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    await asyncio.sleep(2.0)
    rifle = pawn.get_editor_property('Weapon')
    ha = rifle.get_editor_property('HandlingAudio')
    clock = rifle.get_editor_property('ReloadClock')
    al = pawn.get_component_by_class(unreal.load_class(None, '/Game/Shamble/Core/Audio/BPC_AudioListener.BPC_AudioListener_C'))
    now = lambda: unreal.GameplayStatics.get_time_seconds(w)

    # MetaSound outputs, watched
    mos = None
    for sub in unreal.ObjectIterator(unreal.MetaSoundOutputSubsystem):
        try:
            if sub.get_world() == w:
                mos = sub
        except Exception:
            pass
    res['output_subsystem'] = str(mos)
    def on_fill(name, out):
        fills.append((round(now(), 4), num(MBA.get_int32(out))))
    def on_level(name, out):
        levels.append((round(now(), 4), round(num(MBA.get_float(out)), 5)))
    d1 = unreal.OnMetasoundOutputValueChanged(); d1.bind_callable(on_fill)
    d2 = unreal.OnMetasoundOutputValueChanged(); d2.bind_callable(on_level)
    res['watch'] = [mos.watch_output(ha, 'LastFill', d1), mos.watch_output(ha, 'Level', d2)]

    def log():
        return list(zip([str(n) for n in rifle.get_editor_property('LogNames')], list(rifle.get_editor_property('LogRounds')),
                        [round(t, 4) for t in rifle.get_editor_property('LogTimes')], [round(t, 4) for t in rifle.get_editor_property('LogClock')]))
    async def wait_until(cond, timeout):
        t0 = now()
        while not cond() and now() - t0 < timeout:
            await asyncio.sleep(0.01)
    async def fire_n(n):
        times = []
        for i in range(n):
            await wait_until(lambda: not rifle.get_editor_property('bBoltBusy') and not rifle.get_editor_property('bReloading'), 6.0)
            rifle.call_method('Fire'); times.append(round(now(), 4))
            await ticks(2)
        return times
    dts = []
    async def frame_sample():
        a = now(); await ticks(10); b = now()
        return (b - a) / 10.0
    def listener():
        r = unreal.GameplayStatics.get_closest_listener_location(w, pawn.get_actor_location(), 100000.0, False)
        loc = r[1] if isinstance(r, tuple) else r
        feet = pawn.get_actor_location().z - pawn.get_editor_property('capsule_component').get_scaled_capsule_half_height()
        return {'listener': [round(c, 1) for c in loc.to_tuple()], 'soldier_feet': [round(pawn.get_actor_location().x, 1), round(pawn.get_actor_location().y, 1), round(feet, 1)],
                'height_above_feet': round(loc.z - feet, 1), 'listener_yaw': round(al.get_world_rotation().yaw, 2), 'camera_yaw': round(pcm.get_camera_rotation().yaw, 2),
                'soldier_yaw': round(pawn.get_actor_rotation().yaw, 2), 'attached_to': pawn.get_attach_parent_actor().get_name() if pawn.get_attach_parent_actor() else None}
    res['listener_on_foot'] = listener()

    # 1 from empty at rate 1.0: five shots, the last empties it, the rifle reloads on its own
    res['shots_1'] = await fire_n(5)
    await wait_until(lambda: rifle.get_editor_property('bReloading'), 2.0)
    res['empty_reload_started_after_last_shot_s'] = round(clock.get_editor_property('StartTimeS') - res['shots_1'][-1], 4)
    fills.clear()
    await wait_until(lambda: not rifle.get_editor_property('bReloading'), 6.0)
    res['reload_empty'] = log(); res['fills_empty'] = list(fills); res['ammo_after_1'] = rifle.get_editor_property('Ammo')
    res['frame_s'] = round(await frame_sample(), 4)

    # 2 two rounds missing: two shots, R 0.5 s after the second (during the bolt): it waits for the bolt
    shots = await fire_n(2)
    await asyncio.sleep(0.5)
    t_r = now(); await press(['R'])
    res['queued_after_R'] = rifle.get_editor_property('bReloadQueued')
    await wait_until(lambda: rifle.get_editor_property('bReloading'), 2.0)
    res['partial_reload_started_after_shot_s'] = round(clock.get_editor_property('StartTimeS') - shots[-1], 4)
    fills.clear()
    await wait_until(lambda: not rifle.get_editor_property('bReloading'), 6.0)
    res['reload_two'] = log(); res['fills_two'] = list(fills); res['ammo_after_2'] = rifle.get_editor_property('Ammo')

    # 3 from empty, R again right after round 2 is in: the rest at 1.5
    await fire_n(5)
    await wait_until(lambda: rifle.get_editor_property('bReloading'), 2.0)
    fills.clear()
    await wait_until(lambda: ('RoundIn', 2) in [(n, r) for n, r, t, c in log()], 6.0)
    await press(['R'])
    res['rate_after_R'] = rifle.get_editor_property('ReloadRate')
    await wait_until(lambda: not rifle.get_editor_property('bReloading'), 6.0)
    res['reload_hook'] = log(); res['fills_hook'] = list(fills); res['rate_after_ready'] = rifle.get_editor_property('ReloadRate')

    # 4 fire during a reload: three shots, R, then fire 0.08 s after Fill 1 (the round being pushed goes in, then BoltClose)
    await fire_n(3)
    await wait_until(lambda: not rifle.get_editor_property('bBoltBusy'), 3.0)
    await press(['R'])
    await wait_until(lambda: ('Fill', 1) in [(n, r) for n, r, t, c in log()], 4.0)
    await asyncio.sleep(0.08)
    rifle.call_method('Fire')
    res['fire_during_fill_ammo_then'] = rifle.get_editor_property('Ammo')
    await wait_until(lambda: not rifle.get_editor_property('bReloading'), 4.0)
    res['reload_fire_in_fill'] = log(); res['ammo_after_4'] = rifle.get_editor_property('Ammo')
    #   and between rounds: one more shot, R, fire 0.1 s after RoundIn 1
    await fire_n(1)
    await wait_until(lambda: not rifle.get_editor_property('bBoltBusy'), 3.0)
    await press(['R'])
    await wait_until(lambda: ('RoundIn', 1) in [(n, r) for n, r, t, c in log()], 4.0)
    await asyncio.sleep(0.1)
    rifle.call_method('Fire')
    await wait_until(lambda: not rifle.get_editor_property('bReloading'), 4.0)
    res['reload_fire_between'] = log(); res['ammo_after_4b'] = rifle.get_editor_property('Ammo')
    #   the handling level after it all settles (nothing still sounding)
    await asyncio.sleep(1.0)
    res['level_idle'] = levels[-1] if levels else None

    # 5 into the Hornet during a reload: two shots, R, after RoundIn 2 he walks up to the Hornet and presses E
    hornet = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.BP_Hornet_C'))][0]
    await fire_n(2)
    await wait_until(lambda: not rifle.get_editor_property('bBoltBusy'), 3.0)
    await press(['R'])
    await wait_until(lambda: ('Fill', 3) in [(n, r) for n, r, t, c in log()], 6.0)
    await asyncio.sleep(0.05)
    lv_from = len(levels)
    hl = hornet.get_actor_location()
    pawn.set_actor_location(V(hl.x + 200, hl.y, 92.15), False, True)
    t_e = now(); await press(['E'])
    await ticks(10)
    res['hornet'] = {'driven': hornet.get_editor_property('bDriven'), 'reloading': rifle.get_editor_property('bReloading'), 'ammo': rifle.get_editor_property('Ammo'),
                     'clock_running': clock.get_editor_property('bRunning'), 'log': log()}
    res['level_after_E'] = [(round(t - t_e, 4), v) for t, v in levels[lv_from:] if t >= t_e - 0.1][:40]
    await asyncio.sleep(1.0)
    res['events_after_cancel'] = [x for x in log() if x[0] not in ('Cancel',)][-2:]
    res['listener_in_hornet'] = listener()
    res['hornet_loc'] = [round(c, 1) for c in hornet.get_actor_location().to_tuple()]
    await press(['E']); await ticks(10)

    # 6 House B: a shot inside (ground floor), then outside
    async def shot_at(x, y):
        pawn.set_actor_location(V(x, y, 95.0), False, True)
        await ticks(5)
        await wait_until(lambda: not rifle.get_editor_property('bBoltBusy') and not rifle.get_editor_property('bReloading'), 6.0)
        if rifle.get_editor_property('Ammo') == 0:
            await wait_until(lambda: rifle.get_editor_property('Ammo') > 0 and not rifle.get_editor_property('bReloading'), 6.0)
        idx = rifle.get_editor_property('NextShotVoice')
        voice = rifle.get_editor_property('ShotVoices')[idx]
        got = []
        dv = unreal.OnMetasoundOutputValueChanged(); dv.bind_callable(lambda n, o: got.append(num(MBA.get_int32(o))))
        mos.watch_output(voice, 'WaveIndex', dv)
        rifle.call_method('Fire')
        await ticks(6)
        mz = rifle.get_editor_property('Mesh').get_socket_location('Muzzle')
        return {'muzzle': [round(c) for c in mz.to_tuple()], 'indoor': rifle.get_editor_property('bLastShotIndoor'), 'metasound_wave_index': got[-1] if got else None,
                'listener': listener()['listener']}
    res['house_b_inside'] = await shot_at(5000, 5560)
    res['house_b_outside'] = await shot_at(3700, 5700)

    # 7 voices and audio cost while firing as fast as the rifle allows (one shot per BoltTimeS, the reload when empty)
    for c in ('stat audio', 'stat game'):
        unreal.SystemLibrary.execute_console_command(w, c)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=240 -ms=0.0')
    t0 = now()
    while now() - t0 < 6.5:
        if not rifle.get_editor_property('bBoltBusy') and not rifle.get_editor_property('bReloading') and rifle.get_editor_property('Ammo') > 0:
            rifle.call_method('Fire')
        await asyncio.sleep(0.01)
    unreal.SystemLibrary.execute_console_command(w, 'au.DumpActiveSounds')
    await ticks(5)
    for c in ('stat audio', 'stat game'):
        unreal.SystemLibrary.execute_console_command(w, c)
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    lines = open(LOG, encoding='utf-8', errors='replace').read().splitlines()[log0:]
    res['audio_stat_lines'] = [l.split('LogStats:')[-1].strip()[:160] for l in lines if 'LogStats' in l and any(k in l for k in ('Audio', 'audio', 'Sound', 'MetaSound', 'Metasound', 'Voice', 'Source'))][:80]
    res['active_sounds_dump'] = [l[-200:] for l in lines if 'ActiveSound' in l or 'Active Sound' in l or 'MS_AMK9' in l][:40]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(DOCS + 'sound_results.json', 'w'), indent=1, default=str)
RESULT = res
