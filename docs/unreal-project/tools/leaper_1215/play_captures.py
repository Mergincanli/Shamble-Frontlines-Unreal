# Leaper, Part 2: five captures at the game camera, 1920x1080, with the soldier inside (the camera follows him, so it
# follows the Leaper). 1 the 1 m ledge (front feet up, hull pitched), 2 the debug view on the rubble mid-step,
# 3 stopped in front of the 130 cm block (debug view: BLOCKED), 4 his vision cone from the cabin (the vision debug view),
# 5 the slope (rear feet on the ledge, front feet on the slope).
import unreal, json, os, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Leaper_1215/'
CAP = ROOT + 'captures/'
os.makedirs(CAP, exist_ok=True)
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'states': {}}
started = False
async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)
async def press(keys, dur=0.05):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur})
SKIP = globals().get('SKIP', set())
try:
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    lps.set_editor_property('new_window_width', 1920)
    lps.set_editor_property('new_window_height', 1080)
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
    # the soldier gets in (TryEnter, as E does)
    L = lp.get_actor_location()
    pawn.set_actor_location(V(L.x + 380, L.y, 92.15), False, True); await ticks(5)
    lp.call_method('TryEnter'); await ticks(10)
    res['driven'] = lp.get_editor_property('bDriven')
    lp.set_editor_property('bExternalInput', True, N)

    async def settle_cam():
        last = None; still = 0
        for _ in range(400):
            await asyncio.sleep(0.02)
            p = pcm.get_camera_location()
            if last is not None and (p - last).length() < 0.05:
                still += 1
                if still >= 15: return
            else:
                still = 0
            last = p
    async def drag(delta, x0=-0.02):
        cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', x0, N)
        await ticks(3)
        cam.set_editor_property('bTurnHeld', True, N)
        await ticks(3)
        cam.set_editor_property('DebugCursorX', x0 + delta, N)
        await ticks(3)
        cam.set_editor_property('bTurnHeld', False, N)
        await ticks(2)
        cam.set_editor_property('DebugCursorX', 0.0, N)
    async def face(yaw_target):
        k = None
        for _ in range(10):
            cur = pcm.get_camera_rotation().yaw
            diff = ((yaw_target - cur + 180) % 360) - 180
            if abs(diff) < 0.5:
                break
            dl = 0.1 if k is None else max(-0.9, min(0.9, diff / k))
            await drag(dl)
            await settle_cam()
            got = ((pcm.get_camera_rotation().yaw - cur + 180) % 360) - 180
            if abs(dl) > 1e-6 and abs(got) > 1e-3:
                k = got / dl
        await settle_cam()
        return round(pcm.get_camera_rotation().yaw, 1)
    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(w, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(200):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))
    def state(tag):
        res['states'][tag] = {'loc': [round(c, 1) for c in lp.get_actor_location().to_tuple()], 'yaw': round(lp.get_actor_rotation().yaw, 1),
                              'pitch': round(lp.get_editor_property('BodyPitchOut'), 2), 'roll': round(lp.get_editor_property('BodyRollOut'), 2),
                              'feet_z': [round(f.z, 1) for f in lp.get_editor_property('FootWorld')], 'blocked': lp.get_editor_property('bBlocked'),
                              'pair': lp.get_editor_property('StepPair'), 'cam_yaw': round(pcm.get_camera_rotation().yaw, 1), 'cam_pitch': round(pcm.get_camera_rotation().pitch, 1)}
    def put(x, y, yaw):
        lp.set_editor_property('MoveY', 0.0, N); lp.set_editor_property('TurnInput', 0.0, N)
        lp.set_actor_location_and_rotation(V(x, y, 0.0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=yaw), False, True)
        lp.call_method('PlantFeet')

    # 1 the ledge: front feet on the 1 m ledge, rear feet on the street; the camera looks east at the Leaper's right side
    if 1 not in SKIP:
        put(1200, 6600, 90.0); await ticks(30)
        await face(0.0)
        await asyncio.sleep(2.0)
        state('1_ledge'); await shot('leaper_p2_1_ledge')
    # 2 the debug view on the rubble, mid-step, walking north at 3 m/s; the camera looks north along the street
    await press(['L']); await ticks(5)   # the debug view, with its key
    res['debug_on'] = lp.get_editor_property('bDebugView')
    lp.set_editor_property('WalkSpeedCmS', 300.0, N)
    put(1200, 4200, 90.0); await ticks(10)
    await face(90.0)
    lp.set_editor_property('MoveY', 1.0, N)
    for _ in range(600):
        await asyncio.sleep(0.02)
        if lp.get_actor_location().y > 4950 and lp.get_editor_property('StepPair') >= 0 and lp.get_editor_property('StepT') > 0.4:
            break
    state('2_debug_rubble'); await shot('leaper_p2_2_debug_rubble')
    # 3 on to the 130 cm block, until it stops (still on 3 m/s), debug view on
    for _ in range(1500):
        await asyncio.sleep(0.02)
        if lp.get_editor_property('bBlocked') and lp.get_editor_property('StepPair') < 0 and abs(lp.get_editor_property('SpeedNow')) < 1:
            break
    await ticks(30)
    state('3_blocked'); await shot('leaper_p2_3_blocked')
    lp.set_editor_property('MoveY', 0.0, N)
    lp.set_editor_property('WalkSpeedCmS', 600.0, N)
    # 5 the slope: rear feet on the ledge top, front feet on the slope; the camera looks east
    put(1200, 7150, 90.0); await ticks(30)
    await press(['L']); await ticks(5)
    await face(0.0)
    await asyncio.sleep(2.0)
    state('5_slope'); await shot('leaper_p2_5_slope')
    # 4 his vision cone from the cabin, at the vehicle spot, facing north; the vision debug view (V) on
    put(-400, 3000, 90.0); await ticks(30)
    vc.set_editor_property('bDebugView', True, N)
    await face(90.0)
    await asyncio.sleep(2.0)
    state('4_vision'); await shot('leaper_p2_4_vision_from_cabin')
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
    json.dump(res, open(ROOT + 'captures_part2.json', 'w'), indent=1, default=str)
RESULT = res
