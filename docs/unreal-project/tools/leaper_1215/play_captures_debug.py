# Leaper, Part 2: the two captures that need the debug drawings (HighResShot leaves out debug lines and text):
# 6 the Leaper's debug view (L) on the rubble mid-step, 7 his vision cone from the cabin (the vision debug view, V).
# Taken with "Shot showui" (the window as it is, 1920x1080), then moved next to the others.
import unreal, json, os, math, traceback, datetime, glob, shutil
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Leaper_1215/'
CAP = ROOT + 'captures/'
SHOTS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Screenshots/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'states': {}}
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
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_editor_property('ShambleCamera')
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    lp = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper_C'))][0]
    await ticks(10)
    unreal.SystemLibrary.execute_console_command(w, 'r.Streaming.FullyLoadUsedTextures')
    L = lp.get_actor_location()
    pawn.set_actor_location(V(L.x + 380, L.y, 92.15), False, True); await ticks(5)
    lp.call_method('TryEnter'); await ticks(10)
    lp.set_editor_property('bExternalInput', True, N)
    async def shot_ui(name):
        before = set(glob.glob(SHOTS + '**/*.png', recursive=True))
        unreal.SystemLibrary.execute_console_command(w, 'Shot showui')
        new = None
        for _ in range(100):
            await asyncio.sleep(0.1)
            now = set(glob.glob(SHOTS + '**/*.png', recursive=True)) - before
            if now:
                new = sorted(now)[-1]
                s1 = os.path.getsize(new); await asyncio.sleep(0.3)
                if os.path.getsize(new) == s1 and s1 > 0: break
        p = CAP + name + '.png'
        if new:
            if os.path.exists(p): os.remove(p)
            shutil.move(new, p)
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))
    def state(tag):
        res['states'][tag] = {'loc': [round(c, 1) for c in lp.get_actor_location().to_tuple()], 'pair': lp.get_editor_property('StepPair'), 'stepT': round(lp.get_editor_property('StepT'), 2),
                              'debug': lp.get_editor_property('bDebugView'), 'cam_yaw': round(pcm.get_camera_rotation().yaw, 1)}
    def put(x, y, yaw):
        lp.set_editor_property('MoveY', 0.0, N); lp.set_editor_property('TurnInput', 0.0, N)
        lp.set_actor_location_and_rotation(V(x, y, 0.0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=yaw), False, True)
        lp.call_method('PlantFeet')
    # 6 the debug view on the rubble, walking north at 3 m/s; the camera's own yaw (north) as in capture 2
    await press(['L']); await ticks(5)
    lp.set_editor_property('WalkSpeedCmS', 300.0, N)
    put(1200, 4200, 90.0); await ticks(10)
    lp.set_editor_property('MoveY', 1.0, N)
    for _ in range(600):
        await asyncio.sleep(0.02)
        if lp.get_actor_location().y > 4950 and lp.get_editor_property('StepPair') >= 0 and lp.get_editor_property('StepT') > 0.4:
            break
    state('6_debug'); await shot_ui('leaper_p2_6_debug_view')
    lp.set_editor_property('MoveY', 0.0, N)
    await press(['L']); await ticks(5)
    lp.set_editor_property('WalkSpeedCmS', 600.0, N)
    # 7 his vision cone from the cabin: at the vehicle spot facing north, the vision debug view on
    put(-400, 3000, 90.0); await ticks(30)
    vc.set_editor_property('bDebugView', True, N)
    await asyncio.sleep(2.0)
    state('7_vision'); await shot_ui('leaper_p2_7_vision_cone')
    vc.set_editor_property('bDebugView', False, N)
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'captures_part2_debug.json', 'w'), indent=1, default=str)
RESULT = res
