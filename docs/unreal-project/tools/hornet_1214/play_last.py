# LOD band while driving (no capture), then capture 12: side view of the full-charge slug (purple beam and the kick).
import unreal, json, os, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Hornet_1214/'
CAP = ROOT + 'captures/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

def hold(keys, dur):
    return asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur}))

try:
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    lps.set_editor_property('new_window_width', 1920); lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    hcls = unreal.load_asset('/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet').generated_class()
    h = unreal.GameplayStatics.get_all_actors_of_class(w, hcls)[0]
    mesh = h.get_editor_property('mesh')
    skm = unreal.load_asset('/Game/Shamble/Vehicles/Empire/Hornet/SK_Hornet')
    b = skm.get_bounds()
    dcls = unreal.load_asset('/Game/Shamble/Weapons/Targets/BP_TargetDummy').generated_class()
    d35 = [d for d in unreal.GameplayStatics.get_all_actors_of_class(w, dcls) if d.get_actor_label() == 'Hornet_Dummy_35m'][0]
    await ticks(10)
    hl = h.get_actor_location()
    pawn.set_actor_location(V(hl.x + 180, hl.y, 92.15), False, True); await ticks(10)
    await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'E'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
    await ticks(10)
    res['driven'] = h.get_editor_property('bDriven')

    def ss():
        c = pcm.get_camera_location()
        o = mesh.get_world_location() + V(0, 0, b.origin.z)
        return 2 * 0.5 / math.tan(math.radians(6.5)) * b.sphere_radius / (o - c).length()

    # 1 LOD band while driving, default camera, then while aiming (right mouse)
    h.set_editor_property('bAimOverride', False, N)
    h.set_actor_location_and_rotation(V(-3100, -2400, 141.0), unreal.Rotator(0, 0, 90.0), False, True)
    cam.call_method('ResetTurn'); cam.call_method('Snap'); await ticks(30)
    sizes = []
    t = hold(['W'], 2.4)
    while not t.done():
        await asyncio.sleep(0.02); sizes.append(ss())
    await t
    aim_sizes = []
    t = hold(['RightMouseButton', 'S'], 1.5)
    while not t.done():
        await asyncio.sleep(0.02); aim_sizes.append(ss())
    await t
    res['screen_size_driving'] = (round(min(sizes), 3), round(max(sizes), 3), len(sizes))
    res['screen_size_aiming'] = (round(min(aim_sizes), 3), round(max(aim_sizes), 3), len(aim_sizes))
    res['lod_bands'] = 'LOD0 above 0.672, LOD1 0.336-0.672, LOD2 0.134-0.336, LOD3 below'

    # 2 camera turned to look west (yaw 180): the lane runs across the picture
    await asyncio.sleep(0.5)
    h.set_actor_location_and_rotation(V(-3500, -2000, 141.0), unreal.Rotator(0, 0, 90.0), False, True)
    h.set_editor_property('Speed', 0.0, N); h.set_editor_property('LeanDeg', 0.0, N); h.set_editor_property('LeanVelDegS', 0.0, N)
    cam.call_method('ResetTurn'); cam.call_method('Snap'); await ticks(20)
    start = 0.18
    cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', start, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', True, N); await ticks(3)
    x = start; target = start - 0.0303 * 11.6
    while x > target + 1e-6:
        x = max(target, x - 0.03); cam.set_editor_property('DebugCursorX', x, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', False, N); await ticks(2)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(40)
    res['cam_yaw'] = round(pcm.get_camera_rotation().yaw, 1)
    if abs(((res['cam_yaw'] - 180.0) + 180.0) % 360.0 - 180.0) > 15.0:
        raise RuntimeError('camera not turned as planned; no capture spent')
    for n, v in (('TracerTimeS', 4.0), ('HitMarkTimeS', 4.0), ('BeamTimeS', 4.0)):
        h.set_editor_property(n, v, N)
    h.set_editor_property('AimOverride', d35.get_actor_location() + V(0, 0, 125), N)
    h.set_editor_property('bAimOverride', True, N)
    await ticks(20)
    before = d35.get_editor_property('Health')
    await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 1.15})
    await ticks(2)
    res['lean_at_capture'] = round(h.get_editor_property('LeanDeg'), 1)
    res['gun_yaw'] = round(h.get_editor_property('GunYawDeg'), 1)
    p = CAP + 'p3_slug_beam_kick_side.png'
    if os.path.exists(p): os.remove(p)
    unreal.SystemLibrary.execute_console_command(w, 'HighResShot 1920x1080 filename="%s"' % p)
    last = -1
    for _ in range(150):
        await asyncio.sleep(0.1)
        if os.path.exists(p):
            s = os.path.getsize(p)
            if s == last and s > 0: break
            last = s
    res['captures'].append(('p3_slug_beam_kick_side', os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0))
    res['dummy_35'] = (before, d35.get_editor_property('Health'))
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    try:
        lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
        lps.set_editor_property('new_window_width', res['window_before'][0]); lps.set_editor_property('new_window_height', res['window_before'][1])
    except Exception:
        pass
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'last_results.json', 'w'), indent=1, default=str)
RESULT = res
