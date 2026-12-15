# Retake: spot 2 at House A's front door (turn 0) shade on/off, and the debug view at House B's corner with the camera turned to look north.
import unreal, json, os, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Vision_1214/'
CAP = ROOT + 'captures/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    lps.set_editor_property('new_window_width', 1920)
    lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(10)

    async def settle():
        last = None; still = 0
        for _ in range(250):
            await asyncio.sleep(0.02)
            p = pcm.get_camera_location()
            if last is not None and (p - last).length() < 0.05:
                still += 1
                if still >= 15:
                    break
            else:
                still = 0
            last = p
        return pcm.get_camera_location(), pcm.get_camera_rotation()

    async def place(x, y, snap=True):
        pawn.set_actor_location(V(x, y, 92.15), False, True)
        await ticks(3)
        if snap:
            cam.call_method('ResetTurn')
            cam.call_method('Snap')
        return await settle()

    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p):
            os.remove(p)
        unreal.SystemLibrary.execute_console_command(w, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0:
                    break
                last = s
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))

    def pose(loc, rot):
        en = list(vc.get_editor_property('Enemies'))
        return {'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'cam': [round(v, 1) for v in loc.to_tuple()],
                'cam_rot': [round(rot.pitch, 2), round(rot.yaw, 2)], 'look_yaw': round(vc.get_editor_property('LookYaw'), 1),
                'seen': {e.get_actor_label(): s for e, s in zip(en, list(vc.get_editor_property('Seen')))}}

    # spot 2: House A, street 2 m before the front door, turn 0 (the spot of quarter_houseA_turn000_street.jpg)
    loc, rot = await place(1100, 3400)
    res['spot2_pose'] = pose(loc, rot)
    # the soldier must be in the picture: check the line from the camera to his chest is free
    h = unreal.SystemLibrary.line_trace_single(w, loc, pawn.get_actor_location() + V(0, 0, 30), unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
    res['spot2_cam_to_soldier_blocked'] = bool(h.to_tuple()[0]) if h else False
    if res['spot2_cam_to_soldier_blocked']:
        raise RuntimeError('soldier hidden from the camera at spot 2')
    vc.set_editor_property('bShadeOn', True, N)
    await ticks(5)
    await shot('spot2_houseA_door_shade_on')
    vc.set_editor_property('bShadeOn', False, N)
    await ticks(5)
    await shot('spot2_houseA_door_shade_off')
    vc.set_editor_property('bShadeOn', True, N)

    # debug view: House B's south-east corner, stepped out to x = 5870; camera turned 154 degrees so it looks north
    loc, rot = await place(5870, 5000)
    start = -0.233
    cam.set_editor_property('bTurnHeld', False, N)
    cam.set_editor_property('DebugCursorX', start, N)
    await ticks(3)
    cam.set_editor_property('bTurnHeld', True, N)
    await ticks(3)
    x = start
    target = start + 0.0303 * 15.4
    while x < target - 1e-6:
        x = min(target, x + 0.03)
        cam.set_editor_property('DebugCursorX', x, N)
        await ticks(3)
    cam.set_editor_property('bTurnHeld', False, N)
    await ticks(2)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    loc, rot = await settle()
    await ticks(20)
    loc, rot = await settle()
    res['spot3_pose'] = pose(loc, rot)
    h = unreal.SystemLibrary.line_trace_single(w, loc, pawn.get_actor_location() + V(0, 0, 30), unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
    res['spot3_cam_to_soldier_blocked'] = bool(h.to_tuple()[0]) if h else False
    if res['spot3_cam_to_soldier_blocked'] or abs(((rot.yaw - 90.0) + 180) % 360 - 180) > 15:
        raise RuntimeError('spot 3 pose not as planned: yaw %.1f blocked %s' % (rot.yaw, res['spot3_cam_to_soldier_blocked']))
    vc.set_editor_property('bDebugView', True, N)
    await ticks(10)
    res['spot3_pose_debug'] = pose(loc, rot)
    await shot('spot3_houseB_corner_debug_view')
except Exception:
    res['error'] = traceback.format_exc()[-1200:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    try:
        lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
        lps.set_editor_property('new_window_width', res['window_before'][0])
        lps.set_editor_property('new_window_height', res['window_before'][1])
    except Exception:
        pass
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'shade2_results.json', 'w'), indent=1, default=str)
RESULT = res
