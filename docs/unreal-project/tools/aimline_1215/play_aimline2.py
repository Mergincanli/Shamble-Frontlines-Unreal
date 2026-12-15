# Aim line, second run: pressed against House A's front wall aiming into it at chest height (muzzle past the wall), and the floor
# beside a dummy. Two captures (the spares).
import unreal, json, os, math, time, traceback, datetime, importlib.util
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/AimLine_1215/'
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'tests': {}}
started = False

def r1(v): return [round(x, 1) for x in v.to_tuple()]

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    weapon = pawn.get_editor_property('Weapon'); line = pawn.get_editor_property('AimLine')
    lc = [c for c in line.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Line'][0]
    dc = [c for c in line.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Dot'][0]
    rmesh = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Mesh'][0]
    by = {a.get_actor_label(): a for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor)}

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

    async def aim_at(P, rounds=7):
        for i in range(rounds):
            cx, cy = project(P)
            comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
            await asyncio.sleep(0.42)

    def state():
        l = lc.get_world_location(); f = lc.get_forward_vector(); s = lc.get_world_scale(); half = s.x * 50.0
        a = l - f * half; b = l + f * half
        mz = rmesh.get_socket_location('Muzzle')
        return {'line_visible': lc.is_visible(), 'dot_visible': dc.is_visible(), 'start': r1(a), 'end': r1(b), 'len_cm': round(2 * half, 1), 'hit': bool(line.get_editor_property('bLineHit')),
                'muzzle': r1(mz), 'start_off_muzzle_cm': round((a - mz).length(), 2), 'aim_point': r1(pawn.get_editor_property('AimPoint')), 'shot_target': r1(weapon.get_editor_property('ShotTarget'))}

    async def shot(name):
        p = OUT + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(gw, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p)))

    def hold(seconds):
        return asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': seconds}))

    # pressed against House A's front wall (face at y 3200), aiming into it at chest height
    pawn.set_actor_location(V(1300, 3242, 92.15), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap'); await asyncio.sleep(0.5); await settle()
    h = hold(5.0); await asyncio.sleep(0.3)
    await aim_at((1300, 3200, 140), 7)
    st = state(); st['soldier'] = r1(pawn.get_actor_location()); st['muzzle_past_wall'] = st['muzzle'][1] < 3200.0
    chest = pawn.get_actor_location() + V(0, 0, 30)
    wh = unreal.SystemLibrary.line_trace_single(gw, chest, rmesh.get_socket_location('Muzzle'), unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
    st['rifle_wall_check_hits'] = bool(wh)
    st['rifle_wall_check_point'] = r1(wh.to_tuple()[5]) if wh else None
    res['tests']['pressed_against_wall'] = st
    await shot('aim_4_pressed_against_wall')
    await h
    # the floor beside the 8 m dummy, from near the start
    dl = by['Target_Near_8m'].get_actor_location()
    pawn.set_actor_location(V(0, 0, 92.15), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap'); await asyncio.sleep(0.5); await settle()
    h = hold(5.0); await asyncio.sleep(0.3)
    await aim_at((dl.x, dl.y + 170, 0.0), 7)
    res['tests']['floor_beside_dummy'] = state()
    await shot('aim_5_floor_beside_dummy')
    await h
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(OUT + 'play_results2.json', 'w'), indent=1, default=str)
RESULT = res
