# Before the fixes: bug 1 (he faces away from the cursor inside House B) and bug 2 (the circle opens the far wall above his head).
# Two captures. The dummy is the Play copy of Vision_Window, moved in Play only.
import unreal, json, os, math, time, traceback, datetime, importlib.util
TAG = globals().get('TAG', 'before')
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1215/'
CAP = ROOT + 'captures/'
os.makedirs(CAP, exist_ok=True)
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
HB = (4600.0, 6200.0, 1.0)
res = {'tag': TAG, 'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False
lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win_before = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))

def W(lx, ly, lz):
    return V(HB[0] + lx, HB[1] + ly, HB[2] + lz)

try:
    lps.set_editor_property('new_window_width', 1920); lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    comp.set_editor_property('bTurnHeld', False, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    weapon = pawn.get_editor_property('Weapon')
    vision = [c for c in pawn.get_components_by_class(unreal.ActorComponent) if c.get_name() == 'Vision'][0]
    dummy = [a for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor) if a.get_actor_label() == 'Vision_Window'][0]

    async def settle(maxs=5.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.3)

    def project(P):
        pose = fp.cam_pose()
        rel = [P[i] - pose['loc'][i] for i in range(3)]
        X = sum(rel[i] * pose['f'][i] for i in range(3)); Y = sum(rel[i] * pose['r'][i] for i in range(3)); Z = sum(rel[i] * pose['u'][i] for i in range(3))
        th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * vs.y / vs.x
        return (Y / X) / th, (Z / X) / tv

    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(gw, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p), datetime.datetime.now().strftime('%H:%M:%S')))

    # ---- bug 1: ground floor, east room, dummy 350 cm to his +x, default camera
    pawn.set_actor_location(V(HB[0] + 800, HB[1] - 200, HB[2] + 92.15), False, True)
    dummy.set_actor_location(W(1150, -200, 0), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap')
    await asyncio.sleep(0.5); await settle()
    target = (HB[0] + 1150, HB[1] - 200, HB[2] + 120)
    hold = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 6.0}))
    await asyncio.sleep(0.3)
    for i in range(7):
        cx, cy = project(target)
        comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
        await asyncio.sleep(0.42)
    ap = pawn.get_editor_property('AimPoint'); pl = pawn.get_actor_location()
    rf = pawn.get_editor_property('RayFrom'); rd = pawn.get_editor_property('RayDir')
    h = unreal.SystemLibrary.line_trace_single(gw, rf, rf + rd * 40000.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
    first = None
    if h:
        t = h.to_tuple(); first = (t[9].get_actor_label() if t[9] else None, [round(x) for x in t[4].to_tuple()])
    want_yaw = math.degrees(math.atan2(target[1] - pl.y, target[0] - pl.x))
    try:
        eye = vision.call_method('GetEye')
        eye_yaw = round(eye[1], 1) if isinstance(eye, tuple) else str(eye)[:60]
    except Exception as e:
        eye_yaw = 'GetEye failed: ' + str(e)[:80]
    hp0 = dummy.get_editor_property('Health')
    res['bug1'] = {'cursor': [round(cx, 3), round(cy, 3)], 'aim_point': [round(v) for v in ap.to_tuple()], 'cursor_ray_first_hit': first,
                   'soldier_yaw': round(pawn.get_actor_rotation().yaw, 1), 'yaw_to_dummy': round(want_yaw, 1), 'vision_eye_yaw': eye_yaw,
                   'aim_held': bool(comp.get_editor_property('bAimHeld')), 'shot_target': [round(v) for v in weapon.get_editor_property('ShotTarget').to_tuple()]}
    chest = pl + V(0, 0, 30)
    unreal.SystemLibrary.draw_debug_line(gw, chest, ap, unreal.LinearColor(1, 0, 1, 1), 20.0, 3.0)
    fw = pawn.get_actor_forward_vector()
    unreal.SystemLibrary.draw_debug_arrow(gw, chest, chest + fw * 150.0, 40.0, unreal.LinearColor(1, 0.85, 0, 1), 20.0, 5.0)
    await asyncio.sleep(0.2)
    await shot('%s_1_facing_ground' % TAG)
    n0 = weapon.get_editor_property('ShotsFired')
    await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
    await asyncio.sleep(0.3)
    hm = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'HitMark'][0]
    res['bug1'].update({'shots': weapon.get_editor_property('ShotsFired') - n0, 'dummy_health': [hp0, dummy.get_editor_property('Health')],
                        'hit_mark': [round(v) for v in hm.get_world_location().to_tuple()]})
    await hold
    unreal.SystemLibrary.flush_persistent_debug_lines(gw)
    # ---- bug 2: back to the far (back) wall, west room, default camera
    dummy.set_actor_location(W(150, -640, 0), False, True)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    pawn.set_actor_location(V(HB[0] + 480, HB[1] - 795, HB[2] + 92.15), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap')
    await asyncio.sleep(0.5); await settle()
    pl = pawn.get_actor_location(); res['bug2_soldier'] = [round(v) for v in pl.to_tuple()]
    pose = fp.cam_pose(); C = pose['loc']
    feet = (pl.x, pl.y, pl.z - 92.15); S = (feet[0], feet[1], feet[2] + 90.0)
    d = [S[i] - C[i] for i in range(3)]; L = math.sqrt(sum(x * x for x in d)); d = [x / L for x in d]
    f = [pose['f'][0], pose['f'][1]]; fl = math.hypot(*f); f = [f[0] / fl, f[1] / fl]
    old = new = n = 0
    for dx in range(-200, 201, 25):
        for z in range(int(feet[2] + 130), int(HB[2] + 351), 20):
            P = (pl.x + dx, HB[1] - 840.0, z)
            v = [P[i] - C[i] for i in range(3)]; t = sum(v[i] * d[i] for i in range(3))
            r = math.sqrt(sum((v[i] - t * d[i]) ** 2 for i in range(3)))
            if r >= 250: continue
            n += 1
            if t < L: old += 1
            if (P[0] - C[0]) * f[0] + (P[1] - C[1]) * f[1] < (S[0] - C[0]) * f[0] + (S[1] - C[1]) * f[1] - 20.0: new += 1
    res['bug2_backwall_points_in_radius'] = n; res['bug2_cut_old_rule'] = old; res['bug2_cut_new_rule'] = new
    await shot('%s_2_backwall_ground' % TAG)
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    lps.set_editor_property('new_window_width', win_before[0]); lps.set_editor_property('new_window_height', win_before[1])
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + '%s_results.json' % TAG, 'w'), indent=1, default=str)
RESULT = res
