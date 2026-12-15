# Cost of BPC_Vision with 3 and 30 enemies, plus the V key. 22 TMP_ dummies are placed before Play and deleted after.
import unreal, json, time, traceback, datetime, os
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Vision_1214/cost_results.json'
LOG = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_log_dir()) + 'ShambleFrontlinesUnreal.log'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
cls = unreal.load_asset('/Game/Shamble/Weapons/Targets/BP_TargetDummy').generated_class()
tmp = []
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    pts = []
    for i, x in enumerate(range(3200, 7400, 700)):
        for j, y in enumerate(range(3600, 7400, 1000)):
            pts.append((x, y))
    pts = pts[:22]
    for k, (x, y) in enumerate(pts):
        a = eas.spawn_actor_from_class(cls, V(x, y, 0), unreal.Rotator(0, 0, 0))
        a.set_actor_label('TMP_VisionCost_%02d' % k)
        tmp.append(a)
    res['tmp_n'] = len(tmp)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    pawn.set_actor_location(V(5000, 4600, 92.15), False, True)
    await ticks(20)
    # V key: press twice
    vk = []
    for _ in range(2):
        r = await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'V'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
        await ticks(5)
        vk.append(vc.get_editor_property('bDebugView'))
    res['v_key'] = vk
    allen = list(vc.get_editor_property('Enemies'))
    res['enemies_all'] = len(allen)
    cost = {}
    keep = ['Target_Window', 'Target_Far_15m', 'Target_Near_8m']
    for n in (30, 3):
        if n == 3:
            for e in allen:
                if e.get_actor_label() not in keep:
                    e.destroy_actor()
            await ticks(3)
            vc.call_method('RefreshLists')
        await ticks(10)
        res['enemies_%d' % n] = [e.get_actor_label() for e in vc.get_editor_property('Enemies')]
        for hc in (False, True):
            vc.set_editor_property('HeightCounts', hc, N)
            for _ in range(5):
                vc.call_method('UpdateVision', (0.0167,))
            reps = 300
            t = time.perf_counter()
            for _ in range(reps):
                vc.call_method('UpdateVision', (0.0167,))
            ms = (time.perf_counter() - t) * 1000.0 / reps
            seen = list(vc.get_editor_property('Seen'))
            cost['%d_%s' % (n, 'on' if hc else 'off')] = {'ms_per_update': round(ms, 4), 'seen': sum(1 for s in seen if s), 'n': len(seen)}
        vc.set_editor_property('HeightCounts', False, N)
        # stat game over 120 frames with this many enemies
        size0 = os.path.getsize(LOG)
        unreal.SystemLibrary.execute_console_command(w, 'stat game')
        await ticks(30)
        unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0')
        await asyncio.sleep(4.0)
        unreal.SystemLibrary.execute_console_command(w, 'stat game')
        f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(size0); txt = f.read(); f.close()
        cost['%d_statlog' % n] = [l[:220] for l in txt.splitlines() if any(k in l for k in ('Tick', 'Blueprint', 'Game', 'Vision', 'Frame', 'World'))][:60]
    res['cost'] = cost
    # the same with the component ticking off, for the frame time
    res['world_delta'] = unreal.GameplayStatics.get_world_delta_seconds(w)
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    for a in tmp:
        try:
            eas.destroy_actor(a)
        except Exception:
            pass
    res['tmp_left'] = [a.get_actor_label() for a in eas.get_all_level_actors() if a.get_actor_label().startswith('TMP_')]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(OUT, 'w'), indent=1, default=str)
RESULT = res
